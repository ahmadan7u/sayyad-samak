# جسم MakeHuman (CC0): قراءة الملفات والقياسات المشتركة
import json, gzip, math, numpy as np
from PIL import Image
A = '/tmp/src/vrm/web/assets/'
T = {'f': 'f4', 'I': 'u4', 'h': 'i2', 'H': 'u2'}
def J(f): return json.load(open(A + f))
def B(f): return gzip.open(A + f).read()
def view(buf, L):
    off, n, k = L[:3]; a = np.frombuffer(buf, 'u1', n * np.dtype(T[k]).itemsize, off)
    if len(L) > 3:
        a = np.frombuffer(np.stack([a[:n], a[n:]], 1).tobytes(), T[k])
        if L[3] == 'xyz': a = a.reshape(3, -1).T.ravel()
        return a.copy()
    return np.frombuffer(a.tobytes(), T[k]).copy()
bi, bb = J('base.json'), B('base.bin.gz'); mi, mb = J('macros.json'), B('macros.bin.gz'); rig, sb = J('rig.json'), B('skin.bin.gz')
N = bi['vertexCount']; bones = rig['bones']; names = [b['name'] for b in bones]; par = [b['parent'] for b in bones]
bj, bw = view(sb, rig['layout']['joints']).reshape(-1, 4), view(sb, rig['layout']['weights']).reshape(-1, 4)
KEEP = [n for n in names if not any(n.startswith(f) for f in ('index', 'middle', 'ring', 'pinky', 'thumb', 'eye', 'Root'))]
to = []
for i, n in enumerate(names):
    j = i
    while names[j] not in KEEP and par[j] >= 0: j = par[j]
    to.append(KEEP.index('pelvis') if names[j] == 'Root' else KEEP.index(names[j]))
to = np.array(to); KP = [KEEP.index(names[par[names.index(n)]]) if names[par[names.index(n)]] in KEEP else -1 for n in KEEP]
def shape(g, age, muscle, weight):
    pos = view(bb, bi['layout']['positions']).reshape(-1, 3).astype('f8')
    def add(name, w):
        L = mi['layout']
        if name + ':g' not in L: return
        idx = np.cumsum(view(mb, L[name + ':g']).astype(int)) - 1; pos[idx] += view(mb, L[name + ':d']).reshape(-1, 3) * w * mi['quant']
    def comp(k, v):
        o = []
        for p in mi['macro']['macrotargets'][k]['parts']:
            if p['lowest'] < v < p['highest']: t = (v - p['lowest']) / (p['highest'] - p['lowest']); o += [(p['low'], 1 - t), (p['high'], t)]
        return [(a, b) for a, b in o if a]
    gs, ag, mu, we = comp('gender', g), comp('age', age), comp('muscle', muscle), comp('weight', weight)
    for r, rw in (('caucasian', .8), ('african', .12), ('asian', .08)):
        for a, aw in ag:
            for gg, gw in gs: add(f'{r}-{gg}-{a}', rw * aw * gw)
    for gg, gw in gs:
        for a, aw in ag:
            for m, mw in mu:
                for w, ww in we: add(f'universal-{gg}-{a}-{m}-{w}', gw * aw * mw * ww)
    pos /= 10.0
    pt = lambda s: pos[rig['cubes'][s['cube']]].mean(0) if 'cube' in s else pos[s['mean']].mean(0)
    return pos, np.array([pt(b['head']) for b in bones]), np.array([pt(b['tail']) for b in bones])
SHAPES = dict(m=(1, .42, .66, .10), f=(0, .40, .62, .20))
def skel(k):
    pos, h, t = shape(*SHAPES[k]); ix = [names.index(n) for n in KEEP]; fl = pos[:, 1].min(); return pos, h, t, ix
