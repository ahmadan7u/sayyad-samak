# أطلس ورق الشجر والعشب من صور أوراق حقيقية (ambientCG CC0): python -I leaf.py مجلد_الصور leaf.webp
import sys, math, random
import numpy as np
from PIL import Image, ImageFilter
SRC, OUT = sys.argv[1], sys.argv[2]; S = 1024; random.seed(5); R = random.random
def load(n):
    a = Image.open(f'{SRC}/{n}_c.jpg').convert('RGB'); m = Image.open(f'{SRC}/{n}_o.jpg').convert('L')
    if a.size[0] > 2048: a = a.resize((2048, 2048), Image.LANCZOS)
    m = m.resize(a.size, Image.LANCZOS); return np.dstack([np.asarray(a), np.asarray(m)])
def parts(n, mn=4000):  # كل ورقة لحالها
    from scipy import ndimage as nd
    a = load(n); l, c = nd.label(nd.binary_dilation(a[:, :, 3] > 90, iterations=3)); o = []
    for i, s in enumerate(nd.find_objects(l)):
        k = a[s].copy(); k[:, :, 3] = np.where(l[s] == i + 1, k[:, :, 3], 0)
        if (k[:, :, 3] > 90).sum() > mn: o.append(k)
    return o
# تلوين الورقة حسب إضاءتها: بيضل تفصيل الصورة والعروق
def tint(k, col, mix=.75, con=1.15):
    f = k.astype(np.float32); L = f[:, :, :3] @ np.array([.3, .59, .11]); M = f[:, :, 3] > 120; m = L[M].mean() if M.any() else 90; g = (L / m - 1) * con + 1; g = np.clip(g, .25, 2.2)[:, :, None]
    t = np.array(col, np.float32)[None, None] * g; own = f[:, :, :3] / f[:, :, :3][M].mean(0) * np.array(col, np.float32); f[:, :, :3] = np.clip(t * mix + own * (1 - mix), 0, 255); return f.astype(np.uint8)
def sprite(k, L, W=None, bend=0):  # طول وعرض بالبكسل، والقاعدة تحت
    h, w = k.shape[:2]; im = Image.fromarray(k, 'RGBA'); W = W or L * w / h; im = im.resize((max(2, round(W)), max(4, round(L))), Image.LANCZOS)
    if bend:
        a = np.asarray(im); H, Ww = a.shape[:2]; pad = int(abs(bend)) + 2; o = np.zeros((H, Ww + pad * 2, 4), np.uint8)
        for y in range(H): d = int(round(bend * (1 - y / H) ** 2)) + pad; o[y, d:d + Ww] = a[y]
        im = Image.fromarray(o, 'RGBA')
    return im
class Cell:
    def __init__(s): s.c = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    # قاعدة الورقة عند x,y واتجاهها a (0 = لفوق)، br إضاءة
    def put(s, im, x, y, a, br=1, sh=.45):
        w, h = im.size; c = Image.new('RGBA', (2 * h + 8, 2 * h + 8), (0, 0, 0, 0)); c.paste(im, (h + 4 - w // 2, 4)); c = c.rotate(-math.degrees(a), Image.BICUBIC)
        A = np.asarray(c).astype(np.float32); A[:, :, :3] = np.clip(A[:, :, :3] * br, 0, 255); c = Image.fromarray(A.astype(np.uint8), 'RGBA'); X, Y = int(x - h - 4), int(y - h - 4)
        if sh:  # ظل خفيف عاللي وراها بس
            m = c.split()[3].filter(ImageFilter.GaussianBlur(7)); d = np.asarray(m).astype(np.float32) * sh; b = np.asarray(s.c).astype(np.float32).copy(); x0, y0 = max(0, X + 5), max(0, Y + 9); x1, y1 = min(S, X + 5 + d.shape[1]), min(S, Y + 9 + d.shape[0])
            if x1 > x0 and y1 > y0: q = d[y0 - Y - 9:y1 - Y - 9, x0 - X - 5:x1 - X - 5]; b[y0:y1, x0:x1, :3] *= (1 - q / 255)[:, :, None]; s.c = Image.fromarray(b.astype(np.uint8), 'RGBA')
        t = Image.new('RGBA', (S, S), (0, 0, 0, 0)); t.paste(c, (X, Y)); s.c = Image.alpha_composite(s.c, t)
    def line(s, p, w0, w1, col):
        from PIL import ImageDraw
        d = ImageDraw.Draw(s.c)
        for i in range(len(p) - 1):
            t = i / len(p); w = w0 + (w1 - w0) * t; k = .8 + R() * .35; d.line([tuple(p[i]), tuple(p[i + 1])], fill=tuple(int(v * k) for v in col) + (255,), width=max(1, round(w)))
def pick(L): return L[int(R() * len(L))]
def twig(x, y, a, L, n=14, curl=.25):  # خط غصن متعرج
    p = [(x, y)]; k = (R() - .5) * curl * 2
    for i in range(n): a += k / n + (R() - .5) * .10; x += math.sin(a) * L / n; y -= math.cos(a) * L / n; p.append((x, y))
    return p
def dirat(p, i): i = min(max(i, 0), len(p) - 2); return math.atan2(p[i + 1][0] - p[i][0], -(p[i + 1][1] - p[i][1]))
L1, L2, L4, L24, F1 = parts('L001'), parts('L002'), parts('L004'), parts('L024'), parts('F001', 2500)
print(len(L1), len(L2), len(L4), len(L24), len(F1)); L2 = [k for k in L2 if k.shape[0] > k.shape[1]]
cells = []
# غصن فيه فروع وورق: القاعدة تحت بالنص
def branch(leaf, n1, L0, sp, lw, ll, cols, dens, spread, wood=(92, 78, 60), tip=1.0):
    C = Cell(); main = twig(S / 2, S - 6, 0, L0, 22, .3); tw = [(main, 1)]
    for i in range(n1):
        t = .12 + .82 * (i + R() * .6) / n1; j = int(t * (len(main) - 1)); s = -1 if i % 2 else 1; a = dirat(main, j) + s * (spread * (1 - t * .45) + (R() - .5) * .3); tw.append((twig(*main[j], a, L0 * (.62 - t * .30) * (.8 + R() * .35), 12, .5), 0))
    todo = []
    for p, mn in tw:
        C.line(p, 7 if mn else 4, 2, wood)
        for q in range(int(len(p) * dens)):
            t = (q + R()) / (len(p) * dens); t = t ** .75; j = int(t * (len(p) - 1)); d = dirat(p, j); s = -1 if q % 2 else 1; todo.append((p[j][0] + (R() - .5) * 4, p[j][1] + (R() - .5) * 4, d + s * (sp + (R() - .5) * .7), ll * (.72 + R() * .45) * (1.12 - t * .25), .55 + .5 * R()))
        todo.append((*p[-1], dirat(p, 99) + (R() - .5) * .3, ll * .95, 1.05))
    random.shuffle(todo); todo.sort(key=lambda q: q[4])
    for x, y, a, l, b in todo: C.put(sprite(tint(pick(leaf), pick(cols)), l, l * lw * (.8 + R() * .4)), x, y, a, .62 + b * .48)
    return C.c
# ---- 0 سعفة نخل
def palm():
    C = Cell(); N = 74; rib = [(S / 2 + 10 * math.sin(i / 20 * 2.2), S - 4 - i / 20 * (S - 60)) for i in range(21)]
    for i in range(N):
        t = i / N; y = S - 60 - t * (S - 150); x = S / 2 + 10 * math.sin(t * 2.2)
        for s in (-1, 1):
            l = (150 + 260 * math.sin(min(1, t * 1.15 + .18) * math.pi) ** .7) * (.9 + R() * .15); a = s * (1.12 - t * .78 + (R() - .5) * .12); C.put(sprite(tint(pick(F1), pick([(98, 116, 58), (84, 104, 52), (112, 126, 66), (122, 128, 76)])), l, 13 + R() * 5, s * 26 * R()), x, y + R() * 8, a, .7 + R() * .5, .3)
    C.line(rib, 13, 4, (150, 140, 88)); return C.c
# ---- 3 صنوبر: خصل إبر على روس الأغصان
def needles(cols, L0, nl, n1, spread, per, wid):
    C = Cell(); main = twig(S / 2, S - 6, 0, L0, 20, .35); tw = [main]
    for i in range(n1):
        t = .15 + .8 * (i + R() * .6) / n1; j = int(t * (len(main) - 1)); s = -1 if i % 2 else 1; tw.append(twig(*main[j], dirat(main, j) + s * (spread + (R() - .5) * .3), L0 * (.55 - t * .28) * (.8 + R() * .4), 9, .6))
    todo = []
    for p in tw:
        C.line(p, 5, 2, (96, 74, 54))
        for q in range(per):
            t = .25 + .75 * (q / per) ** .8; j = int(t * (len(p) - 1)); d = dirat(p, j); w = .25 + .75 * R(); todo.append((p[j][0], p[j][1], d + (-1 if q % 2 else 1) * w * (1.15 if t < .95 else .8), nl * (.75 + R() * .4), .5 + .55 * R()))
    todo.sort(key=lambda q: q[4])
    for x, y, a, l, b in todo: C.put(sprite(tint(pick(F1), pick(cols), .85), l, wid * (.8 + R() * .5), (R() - .5) * 26), x, y, a, .5 + b * .62, .22)
    return C.c
# ---- 7 سرو: رش ناعم متراكب لفوق
def cypress():
    C = Cell(); todo = []
    for i in range(46):
        t = R(); x = S / 2 + (R() - .5) * S * .70 * (1 - .55 * t); y = S - 20 - t * (S - 330); p = twig(x, y, (x - S / 2) / S * 1.1 + (R() - .5) * .25, 250 + R() * 90, 10, .4); b = .45 + .6 * R(); todo.append((b, p))
    todo.sort(key=lambda q: q[0])
    for b, p in todo:
        for q in range(24):
            t = q / 24; j = int(t * (len(p) - 1)); d = dirat(p, j); C.put(sprite(tint(pick(L2), pick([(58, 76, 44), (50, 68, 40), (66, 84, 50)]), .9), 58 * (1.1 - t * .5), 26 * (1.1 - t * .5)), p[j][0], p[j][1], d + (-1 if q % 2 else 1) * (.55 + R() * .3), .5 + b * .55, .28 if q % 3 == 0 else 0)
    return C.c
# ---- عشب
def grass(cols, n, dry):
    C = Cell(); todo = []
    for i in range(n): x = S / 2 + (R() + R() - 1) * S * .40; l = S * (.38 + .55 * R() * (1 - abs(x - S / 2) / S * .9)); todo.append((R(), x, l))
    todo.sort()
    for b, x, l in todo: C.put(sprite(tint(pick(F1), pick(cols), .7), l, 15 + R() * 14, (x - S / 2) * .30 + (R() - .5) * 150), x, S + 6, (x - S / 2) / S * .75 + (R() - .5) * .22, .55 + b * .55, .18)
    return C.c
import time; t0 = time.time()
G = {0: palm,
 1: lambda: branch(L24 + L4, 7, 700, .85, .74, 118, [(74, 92, 44), (64, 84, 40), (88, 104, 52), (58, 74, 38)], 1.35, .95),
 2: lambda: branch(L24 + L4, 7, 700, .8, .80, 100, [(196, 38, 104), (176, 28, 90), (214, 66, 128), (160, 26, 80), (196, 38, 104), (74, 96, 46)], 1.6, .95),
 3: lambda: needles([(74, 92, 50), (62, 82, 44), (88, 104, 58)], 640, 150, 7, .85, 64, 9),
 4: lambda: grass([(104, 122, 56), (92, 112, 50), (118, 132, 64), (132, 136, 74)], 74, 0),
 5: lambda: grass([(176, 158, 104), (160, 140, 90), (190, 172, 120), (146, 134, 86)], 66, 1),
 6: lambda: branch(L1, 8, 730, .62, .22, 128, [(98, 110, 74), (88, 101, 66), (112, 122, 86), (140, 148, 118), (80, 94, 60)], 1.9, .8, (108, 98, 82)),
 7: cypress}
only = [int(v) for v in sys.argv[3].split(',') if v.isdigit()] if len(sys.argv) > 3 else range(8)
from scipy.ndimage import uniform_filter as uf
from multiprocessing import Pool
def run(i): random.seed(40 + i); im = G[i](); im.save(f'/tmp/leafc_{i}.png'); return i
if __name__ == '__main__':
    with Pool(4) as p: print(p.map(run, only), round(time.time() - t0, 1))
    A = Image.new('RGBA', (1024, 2048), (0, 0, 0, 0))
    for i in range(8):
        im = Image.open(f'/tmp/leafc_{i}.png').convert('RGBA'); a = np.asarray(im).astype(np.float32); al = a[:, :, 3:] / 255; p = np.dstack([a[:, :, :3] * al, a[:, :, 3]]); sm = np.stack([np.asarray(Image.fromarray(p[:, :, k], 'F').resize((512, 512), Image.BOX)) for k in range(4)], -1); rgb = sm[:, :, :3] / np.maximum(sm[:, :, 3:] / 255, 1e-3)
        # لون الأطراف بيمتد للفراغ حتى ما يطلع إطار غامق
        w = (sm[:, :, 3:] > 60).astype(np.float32); c = rgb * w
        for it in range(7):
            k = 2 ** it; cb = np.stack([uf(c[:, :, j], 2 * k + 1, mode='constant') for j in range(3)], -1); wb = uf(w[:, :, 0], 2 * k + 1, mode='constant')[:, :, None]; f = (w < .5) & (wb > 1e-4); c = np.where(f, cb / np.maximum(wb, 1e-4), c); w = np.where(f, 1, w)
        A.paste(Image.fromarray(np.dstack([np.clip(c, 0, 255), sm[:, :, 3]]).astype(np.uint8), 'RGBA'), ((i % 2) * 512, (i // 2) * 512))
    A.save('/tmp/leaf.png'); A.save(OUT, quality=82, method=6, alpha_quality=70, exact=True)
    o = Image.new('RGB', (4 * 400, 800), (126, 150, 176))
    for i in range(8): c = A.crop(((i % 2) * 512, (i // 2) * 512, (i % 2) * 512 + 512, (i // 2) * 512 + 512)).resize((400, 400)); o.paste(c, ((i % 4) * 400, (i // 4) * 400), c.split()[3])
    o.save('/tmp/leafp.jpg', quality=88); import os; print(os.path.getsize(OUT))
