# توزيع المدينة، الأماكن اللي بتندخل، والحساب النهائي
def room(x0, z0, x1, z1, y0, y1, ops={}, **k):
    wall(x0, z1, x1, z1, y0, y1, ops.get('s', ()), **k); wall(x1, z1, x1, z0, y0, y1, ops.get('e', ()), **k); wall(x1, z0, x0, z0, y0, y1, ops.get('n', ()), **k); wall(x0, z0, x0, z1, y0, y1, ops.get('w', ()), **k)
def slab(x0, z0, x1, z1, y, y0=CY - .5, col='#e2ddd2', lay='concrete'): box(x0, y0, z0, x1, y, z1, col, lay, 'nsew'); solid_(x0, y0, z0, x1, y, z1)
def perim(b, fl_, sty=None, shops='', D=14, seed=0, roofs=('flat',)):
    x0, z0, x1, z1 = b; r = np.random.default_rng(seed); W = x1 - x0; H_ = z1 - z0; y = lambda: int(r.integers(fl_[0], fl_[1] + 1)); st = lambda: sty or ['shut', 'shut', 'stone'][r.integers(3)]
    c = [x0, x0 + W * r.uniform(.28, .36), x0 + W * r.uniform(.62, .70), x1]
    for a, b_ in zip(c[:-1], c[1:]):
        for zz, sd in ((z0, 'n'), (z1 - D, 's')): bld(a, zz, b_, zz + D, y(), st(), shops=sd if sd in shops else '', roof=roofs[r.integers(len(roofs))]) if r.random() > .06 else None
    zc = [z0 + D, z0 + D + (H_ - 2 * D) * r.uniform(.42, .58), z1 - D]
    for a, b_ in zip(zc[:-1], zc[1:]): bld(x0, a, x0 + D, b_, y(), st(), shops='w' if 'w' in shops else '', roof=roofs[r.integers(len(roofs))]); bld(x1 - D, a, x1, b_, y(), st(), shops='e' if 'e' in shops else '', roof=roofs[r.integers(len(roofs))])
    for q in range(5): tree('tree', x0 + D + 4 + r.random() * (W - 2 * D - 8), SW, z0 + D + 4 + r.random() * (H_ - 2 * D - 8), 1)
# --- عمارات سكنية
perim(block(0, 0), (3, 6), shops='se', seed=1); perim(block(1, 0), (3, 7), shops='sew', seed=2); perim(block(0, 1), (4, 7), shops='nes', seed=3); perim(block(0, 2), (3, 6), shops='nes', seed=4); perim(block(3, 2), (3, 6), shops='nws', seed=5)
b = block(3, 1); perim(b, (6, 11), shops='nws', seed=6, sty=None)
# --- فندق
x0, z0, x1, z1 = block(0, 3); bld(x0 + 6, z0 + 14, x1 - 6, z0 + 34, 9, 'glass', shops='s', signs=['فندق النورس']); bld(x0, z0, x0 + 26, z0 + 12, 3, 'shut', shops='n'); bld(x1 - 30, z0, x1, z0 + 12, 4, 'stone', shops='n'); sign('فندق النورس', (x0 + x1) / 2, SW + GH + 9 * FH + 2.2, z0 + 34, 16, 0)
flatq(x0 + 6, z0 + 38, x1 - 6, z1 - 1, SW + .02, 'grass', '#ffffff', (0, 0, 30, 9)); [tree('palm', x0 + 10 + i * 10, SW, z1 - 6) for i in range(7)]; [inst('planter', x0 + 14 + i * 12, SW, z0 + 36.6) for i in range(5)]
# --- سوق البلد
x0, z0, x1, z1 = block(1, 3, 'cobble', '#f0e6d4'); flatq(x0, z0, x1, z1, SW + .015, 'cobble', '#f2e8d6', (0, 0, 32, 24)); Zm = 180
for (a, b_, c, d, f, sh, sg) in ((x0, z0, -58, Zm - 7.5, 1, 'se', ['عطارة الشام', 'أقمشة وعبايات', 'مخبز البركة', 'مكتبة حرف', 'حلاق الباشا']), (-42, z0, x1, Zm - 7.5, 2, 'sw', ['كنافة أبو الليل', 'فلافل الحارة', 'مخبز البركة', 'مجوهرات قمر', 'صيدلية النور']), (x0, Zm + 7.5, -58, z1 - 3, 1, 'nes', ['خضار وفواكه', 'زهور لولو', 'مكتبة حرف', 'أقمشة وعبايات', 'مخبز البركة', 'حلاق الباشا', 'عطارة الشام', 'صيدلية النور']), (-42, Zm + 7.5, x1, z1 - 3, 1, 'nws', ['حلاق الباشا', 'مكتبة حرف', 'صيدلية النور', 'عطارة الشام', 'أقمشة وعبايات', 'مخبز البركة', 'خضار وفواكه', 'زهور لولو'])): bld(a, b_, c, d, f, 'stone', '#ffffff', shops=sh, signs=sg)
ST = [('fruit', 'خضار وفواكه', -84, -1, 'fruit'), ('spice', 'عطارة الشام', -78, 1, 'spice'), ('cloth', 'أقمشة وعبايات', -70, -1, 'cloth'), ('fruit', 'خضار وفواكه', -64, 1, 'fruit'), ('sweets', 'كنافة أبو الليل', -36, -1, 'sweets'), ('sweets', 'فلافل الحارة', -28, 1, 'falafel'), ('spice', 'عطارة الشام', -22, -1, 'spice'), ('fruit', 'خضار وفواكه', -15, 1, 'fruit')]
for pn, sg, x, sd, t in ST:
    z = Zm + sd * 4.9; yaw = 0 if sd < 0 else 180; put('stall', x, SW, z, yaw, solid=(1.4, .75, 1.0), tint=['#ffffff', '#9ad0b0', '#a8c8f0', '#ffe0a0'][abs(x) % 4]); put(pn, x, SW, z, yaw); sign(sg, x, SW + 2.95, z - sd * 1.0, 2.2, yaw); pt(t, x, SW, Zm + sd * 2.9, yaw + 180, seller=[x, SW, z + sd * 1.35, yaw]); ILAMP.append([x, SW + 2.2, z, 5, .7])
for x in (-88, -60.5, -39.5, -12): box(x - .5, SW, Zm - 7.5, x + .5, SW + 5.2, Zm - 6.4, '#fff8ea', 'stone', solid=True); box(x - .5, SW, Zm + 6.4, x + .5, SW + 5.2, Zm + 7.5, '#fff8ea', 'stone', solid=True); box(x - .5, SW + 4.2, Zm - 6.4, x + .5, SW + 5.2, Zm + 6.4, '#fff8ea', 'stone', 'nsewtb', sub=3)
sign('سوق البلد', -88.6, SW + 4.7, Zm, 5, -90); sign('سوق البلد', -11.4, SW + 4.7, Zm, 5, 90)
for i in range(9): x = -84 + i * 9; ILAMP.append([x, SW + 4, Zm, 9, .55]); [box(x - .11, SW + 3.9, Zm + q - .11, x + .11, SW + 4.2, Zm + q + .11, ['#ffd27a', '#ff9a5a', '#ffe9b0'][(i + j) % 3], 'white', fl=8) for j, q in enumerate((-3, 0, 3))]; box(x - .01, SW + 4.2, Zm - 7, x + .01, SW + 4.22, Zm + 7, '#2a2a2a', 'white', 'ewt')
lathe_ = lambda n, *a, **k: put(n, *a, **k)
for x, z in ((-50, 157), (-50, 203)): inst('planter', x, SW, z); inst('bench', x + 3.4, SW, z, -90, solid=(.85, .4, .5)); pt('bench', x + 3.4, SW, z, -90, seat=1)
# --- الساحة والنافورة والكافيه والبوتيك والمجوهرات
x0, z0, x1, z1 = block(2, 3, 'marble', '#efe6d6'); fx, fz = 50, 166
def disc(cx, cz, r0, r1, y0, y1, col, lay, n=28, fl=0):
    a = np.linspace(0, 2 * np.pi, n + 1)
    for i in range(n): p = lambda r, q, y: (cx + r * math.cos(a[q]), y, cz + r * math.sin(a[q])); quad(p(r1, i + 1, y0), p(r1, i, y0), p(r1, i, y1), p(r1, i + 1, y1), col, lay); quad(p(r1, i + 1, y1), p(r1, i, y1), p(r0, i, y1), p(r0, i + 1, y1), col, lay); r0 > .05 and quad(p(r0, i, y0), p(r0, i + 1, y0), p(r0, i + 1, y1), p(r0, i, y1), col, lay)
disc(fx, fz, 4.4, 5, SW, SW + .55, '#f2ead8', 'marble'); disc(fx, fz, 0, 4.4, SW, SW + .06, '#7fb8b4', 'cobble'); disc(fx, fz, .0, .5, SW, SW + 1.5, '#f2ead8', 'marble', 12); disc(fx, fz, 0, 1.9, SW + 1.5, SW + 1.75, '#f2ead8', 'marble', 20); disc(fx, fz, 0, .28, SW + 1.75, SW + 2.5, '#f2ead8', 'marble', 10); disc(fx, fz, 0, .8, SW + 2.5, SW + 2.65, '#f2ead8', 'marble', 14); pt('fountain', fx, SW + .42, fz, r=4.4)
for i in range(8): a = i / 8 * 6.2832; COL.append([fx + 4.7 * math.cos(a), fz + 4.7 * math.sin(a), .35, 1.95, -a, SW, SW + .55, 0])
for i in range(4): a = i * 90 + 45; x, z = fx + 9 * math.sin(math.radians(a)), fz + 9 * math.cos(math.radians(a)); inst('bench', x, SW, z, a + 180, solid=(.85, .4, .5)); pt('bench', x, SW, z, a + 180, seat=1); inst('planter', fx + 11.5 * math.sin(math.radians(a - 22)), SW, fz + 11.5 * math.cos(math.radians(a - 22)))
def shop(x0, z0, x1, z1, name, lay='parquet', ci='#f0e6d6', hgt=3.6, up=2, tint='#f4ead6', door=None, sgw=None):
    y = SW; door = door or (x1 - x0) / 2; dw = 1.1; box(x0, y, z0, x1, y + .06, z1, '#d8d0c0', 'concrete', 's'); floor(x0, z0, x1, z1, y + .03, lay); room(x0, z0, x1, z1, y, y + hgt, dict(s=[(.5, door - dw, y + .5, y + 3.0), (door - dw, door + dw, y, y + 3.0), (door + dw, x1 - x0 - .5, y + .5, y + 3.0)]), ci=ci, co=tint, lo='stone'); glass(x0 + .5, z1, x0 + door - dw, z1, y + .5, y + 3); glass(x0 + door + dw, z1, x1 - .5, z1, y + .5, y + 3); ceil(x0, z0, x1, z1, y + hgt - .02); top = y + hgt
    if up: T_ = top + up * FH; [bld_up(x0, z0, x1, z1, top, up, tint)]
    else: roofslab(x0 - .3, z0 - .3, x1 + .3, z1 + .3, top)
    sign(name, x0 + door, y + hgt - .28, z1 + .12, sgw or min(5, x1 - x0 - 1), 0); [light(x0 + (x1 - x0) * a, y + hgt - .06, z0 + (z1 - z0) * b_) for a in (.25, .75) for b_ in (.3, .75)]
def bld_up(x0, z0, x1, z1, y, n, tint):
    global SW, GH; s, g = SW, GH; SW, GH = y - .001, .001; top = bld(x0 - .1, z0 - .1, x1 + .1, z1 + .1, n, 'stone', tint); SW, GH = s, g; COL[:] = [c for c in COL if not (c[5] == CY and abs(c[0] - (x0 + x1) / 2) < .01 and abs(c[1] - (z0 + z1) / 2) < .01)]; solid_(x0 - .1, y, z0 - .1, x1 + .1, top, z1 + .1)
shop(12, 184, 34, 202, 'كافيه عالبحر', 'parquet', '#e6d6bf', tint='#ffffff'); put('counter', 17, SW + .03, 187, 0, 2, solid=(1.1, .4, 1.1)); put('counter', 19.1, SW + .03, 187, 0, 2, solid=(1.1, .4, 1.1)); put('cooler', 23, SW + .03, 185.0, 0, 2, solid=(.7, .4, 2)); pt('cafe', 18, SW + .03, 188.4, 180, seller=[18, SW + .03, 185.9, 0]); put('plant', 32.8, SW + .03, 185.4, 0, 2); put('plant', 13.2, SW + .03, 200.6, 0, 2)
def tset(x, y, z, yaw, fl=0, um=False):
    inst('table', x, y, z, yaw, solid=(.35, .35, .8))
    if um: inst('umbrella', x, y, z, yaw)
    for s in (-1, 1): r = math.radians(yaw); cx, cz = x + math.sin(r) * .72 * s, z + math.cos(r) * .72 * s; inst('chair', cx, y, cz, yaw + (180 if s > 0 else 0)); pt('seat', cx, y, cz, yaw + (180 if s > 0 else 0), pair=1 if s > 0 else 0, tb=[round(x, 2), round(y + .77, 2), round(z, 2)])
[tset(26 + i * 3.2, SW + .03, 190 + j * 5, 90 * (j % 2), 2) for i in range(2) for j in range(2)]; [tset(13.5 + i * 4.6, SW, 206.5, 90, um=True) for i in range(5)]
shop(38, 186, 56, 202, 'بوتيك لمسة', 'marble', '#f6eee6', tint='#f6e2d4'); [put('rack', 41 + i * 4, SW + .03, 190, 0, 2, solid=(.8, .25, 1.4)) for i in range(3)]; put('rack', 41, SW + .03, 195, 90, 2, solid=(.8, .25, 1.4)); put('counter', 52.5, SW + .03, 189, 0, 2, solid=(1.1, .4, 1.1)); put('sofa', 53.5, SW + .03, 196.5, -90, 2, solid=(1.1, .5, .6)); put('wardrobe', 44, SW + .03, 186.6, 0, 2, solid=(1, .3, 2)); pt('clothes', 52.5, SW + .03, 190.5, 180, seller=[52.5, SW + .03, 187.9, 0])
shop(60, 188, 74, 202, 'مجوهرات قمر', 'marble', '#e2dcee', tint='#e8e2ee'); put('counter', 65, SW + .03, 192, 0, 2, solid=(1.1, .4, 1.1)); put('counter', 69, SW + .03, 192, 0, 2, solid=(1.1, .4, 1.1)); [put('cooler', 62 + i * 3, SW + .03, 188.7, 0, 2, solid=(.7, .4, 2), tint='#e8d8a8') for i in range(3)]; pt('jewel', 67, SW + .03, 193.6, 180, seller=[67, SW + .03, 190.7, 0])
bld(78, 184, 90, 203, 4, 'shut', shops='sn'); bld(10, z0, 30, z0 + 12, 4, 'stone', shops='ns'); bld(70, z0, 90, z0 + 14, 5, 'shut', shops='ns')
for x, z in ((36, 160), (64, 160), (36, 174), (64, 174), (20, 172), (82, 172)): tree('tree', x, SW, z, .9)
# --- الحديقة
x0, z0, x1, z1 = block(1, 1, 'grass', '#ffffff'); PX, PZ = -50, -10
flatq(x0, z0, x1, z1, SW + .01, 'grass', '#ffffff', (0, 0, 28, 28), sub=(4, 4)); flatq(x0, PZ - 1.8, x1, PZ + 1.8, SW + .03, 'pave', '#f0e6d4', (0, 0, 40, 1.8)); flatq(PX - 1.8, z0, PX + 1.8, z1, SW + .035, 'pave', '#f0e6d4', (0, 0, 1.8, 40)); disc(PX, PZ, 0, 9, SW, SW + .05, '#f0e6d4', 'pave', 32)
disc(PX, PZ, 0, 5.2, SW, SW + .35, '#fff6e6', 'marble', 24); COL.append([PX, PZ, 4.6, 4.6, .4, SW, SW + .35, 0])
for i in range(8): a = i / 8 * 6.2832; x, z = PX + 4.8 * math.cos(a), PZ + 4.8 * math.sin(a); box(x - .13, SW + .35, z - .13, x + .13, SW + 3.7, z + .13, '#fffaf0', 'marble', solid=True); a2 = a + math.pi / 4; ILAMP.append([x, SW + 3.4, z, 7, .45]); box(x - .09, SW + 3.5, z - .09, x + .09, SW + 3.68, z + .09, '#ffe6b0', 'white', fl=8)
a_ = np.linspace(0, 6.28319, 17); [tris([(PX, SW + 5.6, PZ), (PX + 5.6 * math.cos(a_[i + 1]), SW + 3.7, PZ + 5.6 * math.sin(a_[i + 1])), (PX + 5.6 * math.cos(a_[i]), SW + 3.7, PZ + 5.6 * math.sin(a_[i]))], (math.cos(a_[i]) * .32, .94, math.sin(a_[i]) * .32), (255, 250, 245), [(0, 0), (1, 3), (-1, 3)], 'roof') for i in range(16)]; [tris([(PX, SW + 5.5, PZ), (PX + 5.6 * math.cos(a_[i]), SW + 3.68, PZ + 5.6 * math.sin(a_[i])), (PX + 5.6 * math.cos(a_[i + 1]), SW + 3.68, PZ + 5.6 * math.sin(a_[i + 1]))], (0, -1, 0), (190, 150, 110), [(0, 0), (1, 3), (-1, 3)], 'wood') for i in range(16)]
pt('dance', PX, SW + .35, PZ, 0)
for i in range(8): a = i * 45 + 22.5; x, z = PX + 12.5 * math.sin(math.radians(a)), PZ + 12.5 * math.cos(math.radians(a)); inst('bench', x, SW, z, a + 180, solid=(.85, .4, .5)); pt('bench', x, SW, z, a + 180, seat=1)
r_ = np.random.default_rng(8)
for i in range(46):
    x, z = r_.uniform(x0 + 2, x1 - 2), r_.uniform(z0 + 2, z1 - 2)
    if abs(x - PX) < 4 or abs(z - PZ) < 4 or math.hypot(x - PX, z - PZ) < 15: continue
    tree(['tree', 'tree', 'cyp', 'boug'][i % 4], x, SW, z, 1.0 if i % 4 < 2 else .8)
# --- برج القمر + أسانسير بانوراما
x0, z0, x1, z1 = block(2, 1, 'marble', '#e6dfd2'); TWX, TWZ, TF = 50, -12, 24; bld(38, -24, 62, 0, TF, 'glass', shops='ewn'); TOPY = SW + GH + TF * FH; print('tower', TOPY)
COL[:] = [c for c in COL if not (abs(c[0] - 50) < .1 and abs(c[1] + .11) < .02 and c[5] > 60)]; solid_(38, TOPY, -.22, 48.7, TOPY + .9, 0); solid_(51.3, TOPY, -.22, 62, TOPY + .9, 0)
sign('برج القمر', 50, TOPY + 3.6, -8, 14, 0); box(44, TOPY, -9.5, 56, TOPY + 2.6, -8.3, '#3a4450', 'metal', solid=True); sign('برج القمر', 50, SW + GH + .6, .2, 8, 0)
for x in (48.6, 51.4): box(x - .12, SW, .1, x + .12, TOPY + 3, .5, '#c8ccd0', 'metal', 'nsewt', det=0)
LIFT = [50, SW, 1.35, TOPY]; solid_(48.6, SW - .3, .15, 51.4, SW, 2.5); [box(x - .06, TOPY, z - .06, x + .06, TOPY + 1.1, z + .06, '#c8ccd0', 'white') for x in (48.7, 51.3) for z in (0,)]
pt('lift0', 50, SW, 3.6, 180); pt('lift1', 50, TOPY, -1.6, 0); [inst('bench', 44 + i * 6, TOPY, -4.2, 0, solid=(.85, .4, .5)) for i in (0, 2)]; [pt('bench', 44 + i * 6, TOPY, -4.2, 0, seat=1) for i in (0, 2)]; inst('planter', 40, TOPY, -2); inst('planter', 60, TOPY, -2); pt('chute', 58.5, TOPY, -5, 90); put('suitcase', 58.5, TOPY, -5.8, 20, tint='#ff8a4a'); sign('نادي المظلات', 58.5, TOPY + 1.7, -6.6, 3, 0); [ILAMP.append([x, TOPY + 3, -4, 10, .8]) for x in (43, 50, 57)]
for i in range(6): inst('planter', 28 + i * 9, SW, 14); tree('palm', 28 + i * 9, SW, 24)
bld(x0, z0, x0 + 20, z0 + 40, 5, 'glass', shops='w'); bld(x1 - 20, z0 + 6, x1, z0 + 44, 7, 'glass', shops='e')
# --- السوبرماركت
x0, z0, x1, z1 = block(1, 2, 'asphalt', '#ffffff'); y = SW; mx0, mz0, mx1, mz1 = -84, 54, -46, 80; floor(mx0, mz0, mx1, mz1, y + .03, 'marble'); room(mx0, mz0, mx1, mz1, y, y + 4.4, dict(s=[(1, 16, y + .4, y + 3.2), (17, 21, y, y + 3.2), (22, 37, y + .4, y + 3.2)]), co='#e4ece4'); glass(mx0 + 1, mz1, mx0 + 16, mz1, y + .4, y + 3.2, mull=2.5); glass(mx0 + 22, mz1, mx0 + 37, mz1, y + .4, y + 3.2, mull=2.5); ceil(mx0, mz0, mx1, mz1, y + 4.38); roofslab(mx0 - .4, mz0 - .4, mx1 + .4, mz1 + 1.6, y + 4.4, .6); sign('سوبرماركت الكرمل', (mx0 + mx1) / 2, y + 4.75, mz1 + 1.65, 9, 0, 1.4); [light(mx0 + 5 + i * 9.4, y + 4.34, mz0 + 5 + j * 8, 8, .9) for i in range(4) for j in range(3)]
[put('shelfu', mx0 + 7 + i * 5, y + .03, mz0 + 6.5 + j * 2.45, 90, 2, solid=(1.2, .27, 1.9)) for i in range(5) for j in range(4)]; [put('cooler', mx0 + 3 + i * 1.6, y + .03, mz0 + .6, 0, 2, solid=(.7, .4, 2)) for i in range(16)]; put('counter', -56, y + .03, 74, 180, 2, solid=(1.1, .4, 1.1)); put('counter', -51.5, y + .03, 74, 180, 2, solid=(1.1, .4, 1.1)); pt('market', -56, y + .03, 72.4, 0, seller=[-56, y + .03, 75.2, 180]); [put('ac', mx0 + 4 + i * 6, y + 5.0, mz0 + 6, 90, sc=1.6) for i in range(5)]; [(put('fruit', -72 + i * 3, y + .03, 75.5, 0, 2), box(-73.3 + i * 3, y, 75.1, -70.7 + i * 3, y + .95, 76.2, '#b98a58', 'wood', fl=2, solid=True)) for i in range(2)]
def lot(x0, z0, x1, z1, y): flatq(x0, z0, x1, z1, y, 'asphalt', Cc, (0, 0, (x1 - x0) / 4, (z1 - z0) / 4), sub=(2, 2))
def bays(x, z, n, yaw, y, st=3.0):   # خطوط مواقف
    dx, dz = math.cos(math.radians(yaw)), -math.sin(math.radians(yaw))
    for i in range(n + 1): cx, cz = x + dx * (i - n / 2) * st, z + dz * (i - n / 2) * st; ln = 2.5; hx, hz = (.06, ln) if yaw % 180 == 0 else (ln, .06); flatq(cx - hx, cz - hz, cx + hx, cz + hz, y + .02, 'white', '#f4f2ea', (0, 0, 1, 1))
    for i in range(n): PARK.append([round(x + dx * (i - n / 2 + .5) * st, 2), y, round(z + dz * (i - n / 2 + .5) * st, 2), round(math.radians(yaw), 3)])
lot(x0, 84, x1, 129, SW + .012); bays(-60, 94, 10, 0, SW + .012); bays(-60, 118, 10, 180, SW + .012); bld(-40, z0, x1, z0 + 30, 4, 'shut', shops='esw'); tree('tree', -84, SW, 106); tree('tree', -36, SW, 88); tree('tree', -16, SW, 106); [pt('exitcar', -50, SW, 134, 0)]
# --- مكاتب ومطعم الساحة الوسطى
perim(block(2, 2), (4, 8), shops='nsew', seed=9)
perim(block(3, 3), (3, 6), shops='nsew', seed=12)
# --- الشرطة
x0, z0, x1, z1 = block(2, 0, 'pave', '#d8d4cc'); y = SW; a, b_, c, d = 24, -146, 52, -124; floor(a, b_, c, d, y + .03, 'marble'); room(a, b_, c, d, y, y + 4, dict(s=[(2, 11.5, y + .8, y + 3), (12.8, 15.2, y, y + 3), (16.5, 26, y + .8, y + 3)]), ci='#dfe6ee', co='#dfe6f0'); glass(a + 2, d, a + 11.5, d, y + .8, y + 3); glass(a + 16.5, d, a + 26, d, y + .8, y + 3); ceil(a, b_, c, d, y + 3.98); bld_up(a, b_, c, d, y + 4, 2, '#dfe6f0'); sign('شرطة مرسى الورد', 38, y + 3.6, d + .15, 9, 0, 1.1); [light(a + 5 + i * 9, y + 3.94, b_ + 5 + j * 11, 8) for i in range(3) for j in range(2)]
put('counter', 38, y + .03, -136, 0, 2, solid=(1.1, .4, 1.1)); put('counter', 40.1, y + .03, -136, 0, 2, solid=(1.1, .4, 1.1)); pt('police', 38, y + .03, -134.4, 180, seller=[39, y + .03, -137.4, 0]); [box(28 + i * .22, y, -138.03, 28.04 + i * .22, y + 3.2, -137.97, '#5a6068', 'white', fl=2) for i in range(22) if not 9 <= i <= 13]; solid_(24, y, -138.05, 30, y + 3.2, -137.95); solid_(31, y, -138.05, 32.7, y + 3.2, -137.95); wall(32.8, -138, 32.8, -146, y, y + 4, fo=2); pt('cell', 28, y + .03, -142, 0); put('sofa', 47, y + .03, -126, 180, 2, solid=(1.1, .5, .6))
lot(56, -146, x1, -78, SW + .012); bays(74, -136, 8, 0, SW + .012); bays(74, -98, 8, 180, SW + .012); [tree('palm', 14 + i * 8, SW, -112) for i in range(5)]; flatq(12, -118, 54, -78, SW + .012, 'grass', '#ffffff', (0, 0, 14, 13)); flatq(35, -124, 41, -72, SW + .03, 'pave', '#ffffff', (0, 0, 3, 26)); [tree('tree', 18 + i * 9, SW, -92, .9) for i in range(5) if i != 2]
# --- معرض السيارات + محطة الوردة
x0, z0, x1, z1 = block(3, 0, 'asphalt', '#ffffff'); y = SW; lot(x0, z0, x1, z1, SW + .012); a, b_, c, d = 114, -148, 156, -122; floor(a, b_, c, d, y + .03, 'marble', '#ffffff'); wall(c, b_, a, b_, y, y + 5, ci='#e8e6e2', co='#d0d4d8'); wall(a, b_, a, d, y, y + 5, ci='#c8402e', co='#d0d4d8'); glass(c, d, c, b_, y, y + 4.6, mull=3); glass(a, d, 131.5, d, y, y + 4.6, mull=3); glass(138.5, d, c, d, y, y + 4.6, mull=3); ceil(a, b_, c, d, y + 4.98); roofslab(a - .6, b_ - .6, c + .6, d + 2, y + 5, .7); sign('معرض الوادي للسيارات', 135, y + 5.35, d + 2.06, 14, 0, 1.5); [light(a + 5 + i * 8, y + 4.94, b_ + 6 + j * 8, 9, 1.0) for i in range(5) for j in range(3)]; put('counter', 117.5, y + .03, -126, 90, 2, solid=(1.1, .4, 1.1)); pt('cars', 119.2, y + .03, -126, -90, seller=[116.3, y + .03, -126, 90]); put('sofa', 118, y + .03, -133, 90, 2, solid=(1.1, .5, .6)); put('plant', 115.2, y + .03, -146.6, 0, 2)
SHOW = [[124 + i * 7.6, SW + .05, -135 - (i % 2) * 4, round(math.radians(35), 3)] for i in range(4)]; [disc(q[0], q[2], 0, 3.1, SW + .03, SW + .05, '#3a3d42', 'marble', 26, 2) for q in SHOW]; bays(136, -112, 11, 180, SW + .012); bays(136, -80, 11, 0, SW + .012)
gx, gz = 174, -96; box(gx - 11, SW + 4.6, gz - 7, gx + 11, SW + 5.4, gz + 7, '#f4f2ee', 'white', 'nsewtb', sub=3, col_top='#d8d4cc'); solid_(gx - 11, SW + 4.6, gz - 7, gx + 11, SW + 5.4, gz + 7); sign('محطة الوردة', gx, SW + 5.0, gz + 7.05, 6, 0, .72); sign('محطة الوردة', gx, SW + 5.0, gz - 7.05, 6, 180, .72); [box(x - .25, SW, z - .25, x + .25, SW + 4.6, z + .25, '#d8322a', 'white', solid=True) for x in (gx - 8, gx + 8) for z in (gz - 3.6, gz + 3.6)]; [(put('pump', gx + x, SW, gz + z, 0, solid=(.65, .4, 2)), pt('fuel', gx + x, SW, gz + z, 0)) for x in (-4, 4) for z in (-3.4, 3.4)]; [ILAMP.append([gx + x, SW + 4.4, gz + z, 8, .8]) for x in (-6, 0, 6) for z in (-3, 3)]; bld(162, -148, 188, -134, 0, 'shut', '#f2e2c6', shops='s', signs=['محطة الوردة'])
# ============ الكورنيش والشاطئ والمرسى ============
quad((-206, SW, 232.6), (76, SW, 232.6), (76, SW, 226), (-206, SW, 226), '#efe6d6', 'pave', (0, 0, 120, 3), 1, 0, (20, 1)); solid_(-206, CY - 2.5, 226, 76, SW, 232.6); quad((-206, 1.6, 232.6), (76, 1.6, 232.6), (76, SW, 232.6), (-206, SW, 232.6), '#fff6e4', 'stone', (0, 0, 90, .8), 0, 0, (30, 1)); quad((-206, SW, 226), (76, SW, 226), (76, CY, 226), (-206, CY, 226), '#d8d2c6', 'concrete', (0, 0, 80, .1)); quad((76, CY, 226), (-206, CY, 226), (-206, SW, 226), (76, SW, 226), '#d8d2c6', 'concrete', (0, 0, 80, .1))
def rail(xa, za, xb, zb, y):   # درابزين
    A, B_ = np.array([xa, y, za], 'f8'), np.array([xb, y, zb], 'f8'); L = np.linalg.norm(B_ - A); D = (B_ - A) / L; n = max(1, round(L / 2)); lo, hi = np.minimum(A, B_), np.maximum(A, B_)
    box(lo[0] - .04, y + .98, lo[2] - .04, hi[0] + .04, y + 1.05, hi[2] + .04, '#f2f0ea', 'white', 'nsewtb', det=1); box(lo[0] - .02, y + .5, lo[2] - .02, hi[0] + .02, y + .54, hi[2] + .02, '#f2f0ea', 'white', 'nsewt', det=1); [box(p[0] - .045, y, p[2] - .045, p[0] + .045, y + 1.0, p[2] + .045, '#f2f0ea', 'white', 'nsew', det=1) for p in (A + (B_ - A) * i / n for i in range(n + 1))]; m = (A + B_) / 2; COL.append([m[0], m[2], .08, L / 2, math.atan2(D[0], D[2]), y - .2, y + 1.05, 0])
gaps = [-170, -100, -30, 40]; xs = -206
for g_ in gaps + [None]:
    e = 76 if g_ is None else g_ - 2.5; rail(xs, 232.3, e, 232.3, SW); xs = None if g_ is None else g_ + 2.5
for g_ in gaps:
    for i in range(8): y1 = SW - (i + 1) * .19; box(g_ - 2.5, 1.2, 232.6 + i * .42, g_ + 2.5, y1, 232.6 + (i + 1) * .42, '#fff6e4', 'stone', 'sewt')
    ramp(g_, 232.6 + 1.75, 2.5, 1.75, math.pi, 2.55, SW)
for i in range(23): x = -200 + i * 12; tree('palm', x, SW, 228.2, 1.05); 
for i in range(11): x = -194 + i * 24; inst('bench', x, SW, 229.6, 0, solid=(.85, .4, .5)); pt('bench', x, SW, 229.6, 0, seat=1); i % 2 or inst('bin', x + 1.6, SW, 229.6)
r_ = np.random.default_rng(4)
for i in range(26):
    x = -198 + i * 10.4; z = 246 + r_.uniform(0, 14); g_ = G_(x, z)
    if min(abs(x - q) for q in gaps) < 4: continue
    inst('umbrella', x, g_, z); [inst('lounger', x + s, G_(x + s, z + .3), z + .3, r_.uniform(-6, 6)) for s in (-1.1, 1.1)]; [pt('sunbed', x + s, G_(x + s, z + .3), z + .3, 0) for s in (-1.1, 1.1)]
# رصيف المرسى
quad((76, SW, 236), (212, SW, 236), (212, SW, 226), (76, SW, 226), '#e6ddcc', 'cobble', (0, 0, 60, 4.5), 1, 0, (12, 1)); solid_(76, -6, 226, 212, SW, 236); quad((76, -6, 236), (212, -6, 236), (212, SW, 236), (76, SW, 236), '#d8ccb4', 'stone', (0, 0, 44, 3.4), 0, 0, (14, 3)); quad((76, -6, 226), (76, -6, 236), (76, SW, 236), (76, SW, 226), '#d8ccb4', 'stone'); quad((212, CY, 226), (76, CY, 226), (76, SW, 226), (212, SW, 226), '#d8d2c6', 'concrete', (0, 0, 40, .1)); solid_(76, -6, 232.6, 76.4, SW, 236)
quad((212, -6, 236), (212, -6, 200), (212, SW, 200), (212, SW, 236), '#d8ccb4', 'stone')
# الدولاب
box(86, SW - .5, 236, 134, SW, 288, '#efe6d6', 'pave', 'nsewt', s=.5, sub=6, col_top='#efe6d6', lay_top='wood'); solid_(86, SW - .6, 236, 134, SW, 288); [box(x - .5, -7, z - .5, x + .5, SW - .5, z + .5, '#b8b0a0', 'concrete', 'nsew') for x in (88, 104, 118, 132) for z in (246, 264, 286)]; WHL = [110, SW + 26.4, 264]
for a_1, b_1, c_1, d_1 in ((86, 236.4, 86, 288), (86, 288, 134, 288), (134, 288, 134, 236.4)): rail(a_1, b_1, c_1, d_1, SW)
for s in (-1, 1):
    for t in (-1, 1): A, B_ = np.array([110 + t * 10, SW, 264 + s * 5.0]), np.array([110, WHL[1], 264 + s * 2.1]); [quad(tuple(A + o1), tuple(A + o2), tuple(B_ + o2 * .6), tuple(B_ + o1 * .6), '#f2f2f0', 'white', (0, 0, 1, 8), 32, 0, (1, 8)) for o1, o2 in ((np.array(p) * .5, np.array(q) * .5) for p, q in (((-1, 0, 1), (1, 0, 1)), ((1, 0, 1), (1, 0, -1)), ((1, 0, -1), (-1, 0, -1)), ((-1, 0, -1), (-1, 0, 1))))]; solid_(A[0] - .8, SW, A[2] - .8, A[0] + .8, SW + 4, A[2] + .8)
box(106, SW, 262.2, 114, SW + .5, 265.8, '#d83a6a', 'white', solid=True); sign('دولاب الهوا', 110, SW + 3.3, 245, 7, 180, 1.0); [box(x - .12, SW, 244.9, x + .12, SW + 4, 245.1, '#d83a6a', 'white', solid=True) for x in (106.2, 113.8)]; pt('wheel', 110, SW, 260.8, 0); put('stall', 96, SW, 250, 90, solid=(1.4, .75, 1), tint='#ffb0c8'); put('sweets', 96, SW, 250, 90); pt('icecream', 98.2, SW, 250, -90, seller=[94.6, SW, 250, 90]); [ILAMP.append([x, SW + 4, z, 10, .7]) for x in (94, 110, 126) for z in (248, 262, 280)]
# لسان المرسى والقوارب
def pier(x0, z0, x1, z1, y): box(x0, y - .25, z0, x1, y, z1, '#e8d8c0', 'wood', 'nsewt', s=.5, sub=6); solid_(x0, y - .3, z0, x1, y, z1); [box(x - .14, -6, z - .14, x + .14, y + .5, z + .14, '#8a7458', 'wood') for x in (x0 + .1, x1 - .1) for z in np.arange(z0 + 3, z1, 7)]
pier(150, 236, 154, 304, 1.1); pier(180, 236, 184, 304, 1.1); [(ramp(x + 2, 239.6, 1.6, 3.6, math.pi, 1.1, SW), [box(x + .4, .7, 236 + i * .48, x + 3.6, SW - i * .2, 236.5 + i * .48, '#e8d8c0', 'wood', 'sewt') for i in range(15)]) for x in (150, 180)]; [COL.append([x + 2 + s * 1.7, 239.6, .06, 3.6, 0, 1, SW + .9, 0]) for x in (150, 180) for s in (-1, 1)]
MOOR = [[157, 0, 252 + i * 9, 0] for i in range(5)] + [[187, 0, 252 + i * 9, 0] for i in range(5)]; pt('marina', 152, 1.1, 262, 90); sign('المرسى', 152, SW + 3.0, 234.6, 5, 180); [box(x - .1, SW, 234.5, x + .1, SW + 3.6, 234.7, '#f2f0ea', 'white', solid=True) for x in (149.6, 154.4)]; rail(76.4, 235.8, 86, 235.8, SW); rail(134, 235.8, 149, 235.8, SW); rail(155, 235.8, 179, 235.8, SW); rail(185, 235.8, 212, 235.8, SW); [tree('palm', 82 + i * 14, SW, 228.5) for i in range(10)]
# ============ بيت حمود ولولو ============
x0, z0, x1, z1 = 287, 158, 305, 172; y = 4.3; y2 = 7.5; y3 = 10.6; WL = dict(ci='#f6efe2', co='#fbf6ea', lo='plaster')
slab(x0 - .1, z0 - .1, x1 + .1, z1 + 5, y, CY - .4); quad((x0 - .1, y, z1 + 5), (x1 + .1, y, z1 + 5), (x1 + .1, y, z1), (x0 - .1, y, z1), '#f0dcc0', 'wood', (0, 0, 9, 2.5), 0, 0, (5, 2)); floor(x0, z0, x1, z1, y + .012, 'parquet'); box(x0 + 8, CY - .2, z0 - 1.6, x0 + 11, CY + .15, z0 - .1, '#e8e0d0', 'concrete', 'nsewt', solid=True)
room(x0, z0, x1, z1, y, y2, dict(n=[(1.5, 5, y + 1.0, y + 2.4), (8.0, 9.4, y, y + 2.3), (11.5, 15.5, y + 1.2, y + 2.3)], s=[(1.2, 4.4, y, y + 2.6), (5.2, 8.4, y, y + 2.6), (11, 15.5, y + .95, y + 2.5)], e=[(3, 6.5, y + 1.0, y + 2.4)], w=[(4, 9, y + .8, y + 2.5)]), **WL)
glass(x1 - 1.5, z0, x1 - 5, z0, y + 1, y + 2.4); glass(x1 - 11.5, z0, x1 - 15.5, z0, y + 1.2, y + 2.3); glass(x0 + 5.2, z1, x0 + 8.4, z1, y, y + 2.6); glass(x0 + 11, z1, x0 + 15.5, z1, y + .95, y + 2.5); glass(x1, z1 - 3, x1, z1 - 6.5, y + 1, y + 2.4); glass(x0, z0 + 4, x0, z0 + 9, y + .8, y + 2.5)
stx0, stx1 = x0 + 1.2, x0 + 7.4; so = (stx0 + .3, z0 + .1, stx1, z0 + 1.5)
for i in range(14): xx = stx0 + i * (stx1 - stx0) / 14; box(xx, y, z0 + .1, xx + (stx1 - stx0) / 14, y + (i + 1) * (y2 - y) / 14, z0 + 1.4, '#e2b884', 'wood', 'nsewt', fl=2, s=.6)
ramp((stx0 + stx1) / 2, z0 + .75, .65, (stx1 - stx0) / 2, math.pi / 2, y, y2); solid_(stx0 + 2.4, y, z0 + 1.38, stx1, y2, z0 + 1.46); solid_(stx1 - .02, y, z0 + .1, stx1 + .05, y2 - .4, z0 + 1.4)
for a, b_, c, d in ((x0, z0, so[0], so[3]), (so[2], z0, x1, so[3]), (x0, so[3], x1, z1)): ceil(a, b_, c, d, y2 - .16); floor(a, b_, c, d, y2, 'parquet', '#f4e2cc'); solid_(a, y2 - .2, b_, c, y2, d)
quad((so[0], y2 - .16, so[3]), (so[2], y2 - .16, so[3]), (so[2], y2, so[3]), (so[0], y2, so[3]), '#f4f0e8', 'white', None, 2); quad((so[2], y2 - .16, so[3]), (so[2], y2 - .16, z0), (so[2], y2, z0), (so[2], y2, so[3]), '#f4f0e8', 'white', None, 2)
[box(so[0] + i * .4, y2, so[3] + .02, so[0] + .03 + i * .4, y2 + .95, so[3] + .05, '#3a3d42', 'white', fl=2, det=1) for i in range(16)]; box(so[0], y2 + .95, so[3], so[2], y2 + 1.0, so[3] + .07, '#c8945c', 'wood', fl=2); solid_(so[0], y2, so[3], so[2], y2 + 1, so[3] + .08)
room(x0, z0, x1, z1, y2, y3, dict(n=[(2, 5, y2 + 1.2, y2 + 2.3), (9, 12, y2 + 1.2, y2 + 2.3)], s=[(1.5, 5.5, y2, y2 + 2.5), (6.5, 10.5, y2 + .9, y2 + 2.4), (13, 16, y2 + 1.2, y2 + 2.3)], w=[(6, 11, y2 + .9, y2 + 2.4)], e=[(8, 11, y2 + 1.2, y2 + 2.3)]), **WL)
glass(x1 - 2, z0, x1 - 5, z0, y2 + 1.2, y2 + 2.3); glass(x1 - 9, z0, x1 - 12, z0, y2 + 1.2, y2 + 2.3); glass(x0 + 6.5, z1, x0 + 10.5, z1, y2 + .9, y2 + 2.4); glass(x0 + 13, z1, x0 + 16, z1, y2 + 1.2, y2 + 2.3); glass(x0, z0 + 6, x0, z0 + 11, y2 + .9, y2 + 2.4); glass(x1, z1 - 8, x1, z1 - 11, y2 + 1.2, y2 + 2.3)
wall(x0 + 11.6, z1, x0 + 11.6, z0 + 3.4, y2, y3, [(6.5, 7.7, y2, y2 + 2.2)], ci='#e6eef0', co='#f6efe2', fo=2); wall(x0 + 11.6, z0 + 3.4, x1, z0 + 3.4, y2, y3, ci='#e6eef0', co='#f6efe2', fo=2) if 0 else wall(x1, z0 + 3.4, x0 + 11.6, z0 + 3.4, y2, y3, ci='#e6eef0', co='#f6efe2', fo=2); floor(x0 + 11.7, z0 + 3.5, x1, z1, y2 + .012, 'marble'); ceil(x0, z0, x1, z1, y3 - .02); box(x0 - .35, y3, z0 - .35, x1 + .35, y3 + .3, z1 + .35, '#f2eadc', 'plaster', 'nsewtb', sub=3); solid_(x0 - .35, y3, z0 - .35, x1 + .35, y3 + .3, z1 + .35)
bx0, bx1 = x0 + .5, x0 + 6.5; box(bx0, y2 - .2, z1, bx1, y2, z1 + 2.2, '#f2eadc', 'plaster', 'sewtb', col_top='#f0dcc0', lay_top='wood'); solid_(bx0, y2 - .2, z1, bx1, y2, z1 + 2.2); rail(bx0, z1 + 2.15, bx1, z1 + 2.15, y2); rail(bx0, z1 + .1, bx0, z1 + 2.15, y2); rail(bx1, z1 + .1, bx1, z1 + 2.15, y2); [box(x - .1, y, z1 + 2.0, x + .1, y2 - .2, z1 + 2.2, '#fbf6ea', 'plaster', solid=True) for x in (bx0 + .1, bx1 - .1)]
for lx, lz in ((290, 166), (294.5, 166), (300, 162), (301, 168)): light(lx, y2 - .19, lz, 7, .85)
for lx, lz in ((290, 166.5), (295, 166.5), (301.5, 167), (299, 159.6)): light(lx, y3 - .05, lz, 7, .75)
put('sofa', 289.6, y, 167.2, 90, 2, solid=(1.1, .46, .5)); [pt('sofa', 289.7, y - .02, 167.2 + s, 90, seat=1) for s in (-.47, .47)]; put('coffee', 291.7, y, 167.2, 90, 2, solid=(.58, .32, .42)); put('tv', 295.2, y, 167.2, -90, 2, solid=(1, .25, .6)); quad((288.6, y + .025, 169.4), (293.8, y + .025, 169.4), (293.8, y + .025, 165.0), (288.6, y + .025, 165.0), '#ffffff', 'tatreez', (0, 0, 3, 3), 2); pt('tv', 294.3, y, 167.2, 90); put('plant', 288, y, 171, 0, 2); put('plant', 296, y, 171.2, 40, 2)
put('kitchen', 301.6, y, 158.42, 0, 2, solid=(2, .33, .95)); put('fridge', 298.9, y, 158.5, 0, 2, solid=(.42, .36, 1.9)); pt('fridge', 298.9, y, 159.6, 180); pt('cook', 301.6, y, 159.4, 180); put('dining', 301.2, y, 165.6, 0, 2, solid=(.85, .46, .77)); [(put('chair', 301.2 + s, y, 165.6 + t * .82, 180 if t > 0 else 0, 2), pt('seat', 301.2 + s, y, 165.6 + t * .82, 180 if t > 0 else 0, tb=[301.2, y + .78, 165.6])) for s in (-.45, .45) for t in (-1, 1)]
BD = (291.4, 168.4); put('bed', BD[0], y2, BD[1], 0, 2, solid=(1.0, 1.1, .55)); pt('bed', BD[0], y2, BD[1], 0); [put('night', BD[0] + s * 1.3, y2, BD[1] - .9, 0, 2, solid=(.24, .2, .5)) for s in (-1, 1)]; [ILAMP.append([BD[0] + s * 1.3, y2 + .9, BD[1] - .85, 3.5, .6]) for s in (-1, 1)]; quad((288.9, y2 + .02, 170.9), (293.9, y2 + .02, 170.9), (293.9, y2 + .02, 168.2), (288.9, y2 + .02, 168.2), '#ffffff', 'tatreez', (0, 0, 2.6, 1.4), 2)
box(BD[0] - 3.2, y2, BD[1] - 1.42, BD[0] + 3.2, y2 + 2.3, BD[1] - 1.26, '#a8764a', 'wood', fl=2, s=.6, solid=True); put('wardrobe', 297.6, y2, 165.2, -90, 2, solid=(1, .31, 2.2)); pt('wardrobe', 296.6, y2, 165.2, 90); put('sinkv', 300, y2, 161.75, 0, 2, solid=(.45, .25, .9)); put('toilet', 302, y2, 161.9, 0, 2, solid=(.22, .3, .5)); put('bath', 302.4, y2, 170.9, 0, 2, solid=(.9, .48, .5)); pt('shower', 302.4, y2, 169.6, 0); put('plant', 298.0, y2, 170.8, 0, 2)
# الحديقة والمسبح والكراج
flatq(280, 146, 322, 158, CY + .03, 'grass', '#ffffff', (0, 0, 14, 4)); flatq(280, 158, 287, 206, CY + .03, 'grass', '#ffffff', (0, 0, 2.3, 16)); flatq(305, 158, 322, 178, CY + .03, 'grass', '#ffffff', (0, 0, 5.6, 6.6)); flatq(287, 177, 306.5, 206, CY + .03, 'grass', '#ffffff', (0, 0, 6.5, 10)); flatq(306.5, 196, 322, 206, CY + .03, 'grass', '#ffffff', (0, 0, 5, 3.3)); flatq(295, 145, 298, 156.4, CY + .05, 'pave', '#ffffff', (0, 0, 1.5, 6)); flatq(307, 145, 314, 160, CY + .05, 'pave', '#ffffff', (0, 0, 3.5, 7.5)); PARK_HOME = [[308.8, CY + .05, 152, 0], [312.3, CY + .05, 152, 0]]
px0, pz0, px1, pz1 = POOL; [flatq(*q, CY + .06, 'marble', '#fff6ea', (0, 0, (q[2] - q[0]) / 1.5, (q[3] - q[1]) / 1.5)) for q in ((px0 - 4, pz0 - 3, px1 + 4, pz0), (px0 - 4, pz1, px1 + 4, pz1 + 3), (px0 - 4, pz0, px0, pz1), (px1, pz0, px1 + 4, pz1))]; pb = CY - 1.7; TQ = '#a8e8ec'
quad((px0, pb, pz1), (px1, pb, pz1), (px1, pb, pz0), (px0, pb, pz0), TQ, 'pave', (0, 0, 7, 12), 0, 0, (4, 6)); quad((px0, pb, pz0), (px1, pb, pz0), (px1, CY + .06, pz0), (px0, CY + .06, pz0), TQ, 'pave', (0, 0, 7, 1.8), 0, 0, (4, 1)); quad((px1, pb, pz1), (px0, pb, pz1), (px0, CY + .06, pz1), (px1, CY + .06, pz1), TQ, 'pave', (0, 0, 7, 1.8), 0, 0, (4, 1)); quad((px0, pb, pz1), (px0, pb, pz0), (px0, CY + .06, pz0), (px0, CY + .06, pz1), TQ, 'pave', (0, 0, 12, 1.8), 0, 0, (6, 1)); quad((px1, pb, pz0), (px1, pb, pz1), (px1, CY + .06, pz1), (px1, CY + .06, pz0), TQ, 'pave', (0, 0, 12, 1.8), 0, 0, (6, 1))
[inst('lounger', px1 + 1.8, CY + .06, pz0 + 2 + i * 2, 90) for i in range(3)]; [pt('sunbed', px1 + 1.8, CY + .06, pz0 + 2 + i * 2, 90) for i in range(3)]; inst('umbrella', px1 + 2.6, CY + .06, pz0 + 3.1); tset(296, y, 174.6, 90); [tree('palm', a, CY, b_) for a, b_ in ((283, 150), (319.6, 150), (308, 199), (321, 200))]; [tree('boug', a, CY, b_, .9) for a, b_ in ((285.6, 160), (306.4, 160.5), (285, 171))]; tree('tree', 291, CY, 192, 1.1); inst('bench', 291, CY + .03, 201, 0, solid=(.85, .4, .5)); pt('bench', 291, CY + .03, 201, 0, seat=1)
def hedge(x0, z0, x1, z1, y, h_=1.25): box(x0, y, z0, x1, y + h_, z1, '#8ab068', 'grass', 'nsewt', s=.6, sub=max(1, int(max(x1 - x0, z1 - z0) / 4))); solid_(x0, y - 1, z0, x1, y + h_, z1)
hedge(279, 146, 280, 206, CY - .1); hedge(322, 146, 323, 206, CY - .1); hedge(279, 146, 294, 147, CY - .1); hedge(299, 146, 306, 147, CY - .1); hedge(315, 146, 323, 147, CY - .1); [ILAMP.append([a, CY + 2.5, b_, 9, .5]) for a, b_ in ((296, 176), (309, 187), (319, 187))]
for i, (a, b_, sd) in enumerate(((222, 158, 1), (250, 158, 1), (338, 158, 1), (366, 156, 1), (222, 118, -1), (250, 116, -1), (278, 118, -1), (350, 118, -1))): w = 16 + i % 3 * 2; bld(a - w / 2, b_ - 1, a + w / 2, b_ + 12, 1, 'shut', TINT[(i * 3) % 9], bal=True, roof='tile'); flatq(a - 13, b_ - 10 if sd > 0 else b_ + 12, a + 13, b_ - 1 if sd > 0 else b_ + 15, CY + .04, 'grass', '#ffffff', (0, 0, 8, 4)); tree('palm', a - 11, CY, b_ - 6 if sd > 0 else b_ + 14); tree('boug', a + w / 2 + 1.4, CY, b_ + 2, .8); tree('tree', a + 12, CY, b_ + 9)
# ============ المطار ============
A5 = 5.0; quad((-232, A5 + .05, -317), (232, A5 + .05, -317), (232, A5 + .05, -343), (-232, A5 + .05, -343), '#c8c8c8', 'asphalt', (0, 0, 116, 6.5), 1, 0, (24, 1)); lot(-96, -317, 116, -262, A5 + .04); [flatq(-222 + i * 14, -330.35, -214 + i * 14, -329.65, A5 + .075, 'white', '#f4f2ea', (0, 0, 1, 1)) for i in range(32)]; [flatq(s * 224 - 6, -341 + i * 3.1, s * 224 + 6, -339.4 + i * 3.1, A5 + .075, 'white', '#f4f2ea', (0, 0, 1, 1)) for s in (-1, 1) for i in range(8)]; [box(x - .1, A5, z - .1, x + .1, A5 + .35, z + .1, '#ffe9b0' if 1 else 0, 'white', fl=8) for x in range(-228, 230, 24) for z in (-344, -316)]
bld(28, -290, 88, -268, 2, 'glass', shops='sn', signs=['مطار مرسى الورد']); sign('مطار مرسى الورد', 58, A5 + GH + 2 * FH + 1.6, -268, 16, 0); disc(104, -276, 0, 3, A5, A5 + 19, '#f2f0ea', 'concrete', 18); disc(104, -276, 0, 4.6, A5 + 19, A5 + 22.5, '#8fb0c4', 'fglass', 14); disc(104, -276, 0, 5.2, A5 + 22.5, A5 + 23.2, '#f2f0ea', 'concrete', 18); solid_(101, A5, -279, 107, A5 + 23, -273)
hx0, hz0, hx1, hz1 = -74, -292, -44, -268; wall(hx0, hz1, hx1, hz1, A5, A5 + 7, ci='#c8ccd0', co='#b8c4cc', li='metal', lo='metal'); wall(hx1, hz1, hx1, hz0, A5, A5 + 7, ci='#c8ccd0', co='#b8c4cc', li='metal', lo='metal'); wall(hx0, hz0, hx0, hz1, A5, A5 + 7, ci='#c8ccd0', co='#b8c4cc', li='metal', lo='metal'); ceil(hx0, hz0, hx1, hz1, A5 + 6.98, '#a8b0b6'); box(hx0 - .5, A5 + 7, hz0 - .5, hx1 + .5, A5 + 7.6, hz1 + .5, '#d83a2a', 'metal', 'nsewt', sub=3); solid_(hx0, A5 + 7, hz0, hx1, A5 + 7.6, hz1); [light(hx0 + 6 + i * 9, A5 + 6.9, -280, 11, .8) for i in range(3)]; sign('نادي المظلات', -59, A5 + 7.3, hz0 - .55, 9, 180, .9)
PLANES = [[-20, A5 + .05, -286, math.pi], [-59, A5 + .05, -281, math.pi], [6, A5 + .05, -290, math.pi]]; pt('airport', -20, A5, -279, 180); [inst('cone', x, A5 + .04, -300) for x in (-32, -8, 18)]
pt('parcel', 40, A5, -293, 0)
# ============ المنارة والقمة ============
lx, lz = -372, 234; gl_ = 3.6
for i in range(10): r0, r1 = 3.4 - i * .13, 3.4 - (i + 1) * .13; n = 18; a = np.linspace(0, 2 * np.pi, n + 1); [quad((lx + r0 * math.cos(a[j + 1]), gl_ + i * 2.3, lz + r0 * math.sin(a[j + 1])), (lx + r0 * math.cos(a[j]), gl_ + i * 2.3, lz + r0 * math.sin(a[j])), (lx + r1 * math.cos(a[j]), gl_ + (i + 1) * 2.3, lz + r1 * math.sin(a[j])), (lx + r1 * math.cos(a[j + 1]), gl_ + (i + 1) * 2.3, lz + r1 * math.sin(a[j + 1])), '#fbfaf6' if i % 2 else '#d8382e', 'plaster') for j in range(n)]
disc(lx, lz, 0, 3.2, gl_ + 23, gl_ + 23.3, '#fbfaf6', 'plaster', 18); disc(lx, lz, 0, 1.4, gl_ + 23.3, gl_ + 26, '#ffe9b0', 'white', 14, 8); disc(lx, lz, 0, 1.9, gl_ + 26, gl_ + 26.8, '#d8382e', 'plaster', 14); solid_(lx - 3, 0, lz - 3, lx + 3, gl_ + 23, lz + 3); disc(lx, lz, 3, 14, gl_ - .3, gl_ + .05, '#efe6d6', 'cobble', 30); inst('bench', lx - 6, gl_ + .05, lz + 9, 0, solid=(.85, .4, .5)); pt('bench', lx - 6, gl_ + .05, lz + 9, 0, seat=1); pt('lighthouse', lx, gl_, lz + 8, 0)
MT = H0 - 1.2; disc(MX, MZ, 0, 27, MT - .4, MT + .06, '#efe6d6', 'pave', 44)
for i in range(30):
    a, b_ = i / 30 * 6.2832, (i + 1) / 30 * 6.2832
    if math.cos(a - (a_[0] + 0)) > 2: continue
    P1, P2 = [np.array([MX + 26.4 * math.cos(q), MT + .06, MZ + 26.4 * math.sin(q)]) for q in (a, b_)]; m_ = (P1 + P2) / 2
    if min(np.hypot(ROADP['mount'][0][:, 0] - m_[0], ROADP['mount'][0][:, 2] - m_[2])) < 6 or abs(i - 18) < 1: continue
    dv = P2 - P1; L = np.linalg.norm(dv); n = np.cross(dv, [0, 1, 0]) / L
    for yy, t in ((.95, .08), (.5, .05)): [quad(tuple(P1 + [0, yy, 0]), tuple(P2 + [0, yy, 0]), tuple(P2 + [0, yy + t, 0]), tuple(P1 + [0, yy + t, 0]), '#f2f0ea', 'white', None, 0, 1), quad(tuple(P2 + [0, yy, 0]), tuple(P1 + [0, yy, 0]), tuple(P1 + [0, yy + t, 0]), tuple(P2 + [0, yy + t, 0]), '#f2f0ea', 'white', None, 0, 1)]
    box(P1[0] - .05, P1[1], P1[2] - .05, P1[0] + .05, P1[1] + 1, P1[2] + .05, '#f2f0ea', 'white', det=1); COL.append([m_[0], m_[2], .08, L / 2, math.atan2(dv[0], dv[2]), MT - .5, MT + 1.05, 0])
for i, a in enumerate((195, 215, 235, 250)): x, z = MX + 21 * math.sin(math.radians(a)), MZ + 21 * math.cos(math.radians(a)); inst('bench', x, MT + .06, z, a, solid=(.85, .4, .5)); pt('bench', x, MT + .06, z, a, seat=1, view=1)
pt('summit', MX - 16, MT + .06, MZ, -90); pt('chute', MX - 8, MT + .06, MZ + 16, 0); put('suitcase', MX - 8, MT + .06, MZ + 17, 0, tint='#ff8a4a'); [bays(MX + 8, MZ - 4, 5, 90, MT + .06)]
# ============ أضواء الشوارع، شجر الشوارع، إشارات ============
def slamp(x, y, z, yaw): inst('lamp', x, y, z, yaw, solid=(.1, .1, 4)); r = math.radians(yaw); LAMPS.append([x + 1.35 * math.cos(r), y + 4.6, z - 1.35 * math.sin(r)])
for x in SX:
    for z0_, z1_ in zip(SZ[:-1], SZ[1:]):
        for k, z in enumerate(np.linspace(z0_ + 20, z1_ - 20, 3)): sd = 1 if k % 2 else -1; slamp(x + sd * (hr + .7), SW, z, 180 if sd > 0 else 0)
        for z in np.arange(z0_ + 13, z1_ - 12, 11):
            for sd in (-1, 1):
                if abs(x) == 200 and sd * x > 0: continue
                if rng.random() < .62 and abs((z - z0_ - 20) % 20) > 2.5: tree('tree', x + sd * (hr + 1.0), SW, z, .72)
for z in SZ:
    for x0_, x1_ in zip(SX[:-1], SX[1:]):
        for k, x in enumerate(np.linspace(x0_ + 20, x1_ - 20, 3)): sd = -1 if (k % 2 or z == 220) and z != -160 else 1; slamp(x, SW, z + sd * (hr + .7), 90 if sd > 0 else -90)
        if z in (-60, 40, 140):
            for x in np.arange(x0_ + 13, x1_ - 12, 11):
                for sd in (-1, 1):
                    if rng.random() < .55: tree('tree', x, SW, z + sd * (hr + 1.0), .72)
for i in range(12): slamp(-190 + i * 24, SW, 231.4, 90)
for i in range(5): slamp(90 + i * 26, SW, 227, -90)
for k in RD:
    p, w = ROADP[k]; d_ = np.gradient(p, axis=0)
    for i in range(6, len(p) - 4, 13 if k in ('mount', 'ring') else 9): s = np.array([-d_[i][2], 0, d_[i][0]]); s /= np.linalg.norm(s); q = p[i] + s * (w / 2 + 1.2); slamp(q[0], p[i][1] - .05, q[2], math.degrees(math.atan2(s[2], -s[0])))
SIGN_ = []
for x in SX:
    for z in SZ:
        for sx, sz, yaw, face, ax_n in ((-1, 1, 90, 180, 0), (1, 1, 180, -90, 1), (1, -1, -90, 0, 0), (-1, -1, 0, 90, 1)):
            inst('signal', x + sx * (hr + .6), SW if abs(x + sx * 6) < 213 else CY, z + sz * (hr + .6), yaw, solid=(.1, .1, 4)); r = math.radians(yaw); SIGN_.append([x + sx * (hr + .6) + math.sin(r) * 3.6, SW + 4.35, z + sz * (hr + .6) + math.cos(r) * 3.6, face, ax_n])
r_ = np.random.default_rng(6)
for i in range(4):
    for j in range(4): x, z = SX[i] + hr + .8, SZ[j] + hr + 9; inst('hydrant', x, SW, z, solid=(.15, .15, .7)); inst('bin', SX[i + 1] - hr - 2.6, SW, SZ[j] + hr + 12)
# ريف: زيتون وسرو ونخيل وصخور
cnt = 0
for i in range(5200):
    x, z = r_.uniform(-480, 412, 1)[0], r_.uniform(-405, 268, 1)[0]; ix_, iz_ = int(x + 511.5), int(z + 511.5)
    if DIST[iz_, ix_] < 14 or rdist[iz_, ix_] < 3.5 or (-214 < x < 214 and -174 < z < 300) or (-262 < x < 262 and -392 < z < -256) or (204 < x < 392 and 104 < z < 208) or math.hypot(x - MX, z - MZ) < 34 or math.hypot(x + 372, z - 234) < 17: continue
    n_ = n1[iz_, ix_]; g_ = gnd[iz_, ix_]
    if r_.random() > ss(.36, .62, np.array(n_)) * .85 + .05: continue
    s_l = abs(gnd[iz_, ix_ + 2] - gnd[iz_, ix_ - 2]) + abs(gnd[iz_ + 2, ix_] - gnd[iz_ - 2, ix_])
    if s_l > 4.5: continue
    tree('cyp' if r_.random() < .3 else 'tree' if r_.random() < .8 else 'boug', x, g_ - .1, z, 1.0); cnt += 1
print('city', len(V_), 'inst', {k: len(v) for k, v in INST.items()}, 'cols', len(COL), 'pts', len(PTS), 'lamps', len(LAMPS), len(ILAMP), round(time.time() - T0, 1))
_D=np.concatenate(D_);_L=np.concatenate(L_);print(sorted(CNT.items(),key=lambda t:-t[1])[:12]);print('det',(_D>0).sum()//3,'main',(_D==0).sum()//3,'terrain',(_L==200).sum()//3)
exec(open('/home/user/hayat/tools/bake.py').read())
