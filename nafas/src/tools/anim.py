# حركات: تسجيل حقيقي (CMU) + وضعيات مصنوعة باليد (زحلقة، غطسة حارس، احتفالات). تخزين: دوران محلي لكل عظمة
import json, sys
from base import *
from bvh import Bvh
from scipy.spatial.transform import Rotation as Ro, Slerp
OUT = '/home/user/nafas/assets/'; FPS = 30
pos, heads, tails, kix = skel('m'); Hd = {n: heads[names.index(n)] for n in KEEP}; Tl = {n: tails[names.index(n)] for n in KEEP}; ground = min(Hd['ball_l'][1], Hd['ball_r'][1]) - .03
MAP = dict(pelvis='Hips', spine_01='LowerBack', spine_02='Spine', spine_03='Spine1', neck_01='Neck', head='Head', clavicle_l='LeftShoulder', upperarm_l='LeftArm', lowerarm_l='LeftForeArm', hand_l='LeftHand', clavicle_r='RightShoulder', upperarm_r='RightArm', lowerarm_r='RightForeArm', hand_r='RightHand', thigh_l='LeftUpLeg', calf_l='LeftLeg', foot_l='LeftFoot', ball_l='LeftToeBase', thigh_r='RightUpLeg', calf_r='RightLeg', foot_r='RightFoot', ball_r='RightToeBase')
NEXT = dict(LeftArm='LeftForeArm', LeftForeArm='LeftHand', RightArm='RightForeArm', RightForeArm='RightHand', LeftUpLeg='LeftLeg', LeftLeg='LeftFoot', RightUpLeg='RightLeg', RightLeg='RightFoot')
def align(a, b):
    a, b = np.array(a) / np.linalg.norm(a), np.array(b) / np.linalg.norm(b); v = np.cross(a, b); c = a @ b
    if c < -.9999: return Ro.from_rotvec([0, 0, math.pi]).as_matrix()
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
yaw = lambda a: Ro.from_euler('y', a).as_matrix()
SOLE = {'foot': Hd['foot_l'][1] - pos[:, 1].min(), 'ball': Hd['ball_l'][1] - pos[:, 1].min()}
C = {}; SP = {}
def fkpos(W, hip):
    P = {}
    for i, n in enumerate(KEEP): P[n] = hip if KP[i] < 0 else P[KEEP[KP[i]]] + np.einsum('fij,j->fi', W[KEEP[KP[i]]], Hd[n] - Hd[KEEP[KP[i]]])
    return P
def store(name, W, hip, loop, ev=0, gr=True):
    P = fkpos(W, hip)
    if gr:
        low = np.min([P[n][:, 1] - SOLE[n[:4]] for n in ('foot_l', 'foot_r', 'ball_l', 'ball_r')], 0)
        if gr == 'const': low = np.full(len(low), np.percentile(low, 5))
        hip = hip.copy(); hip[:, 1] -= low
    q = np.stack([Ro.from_matrix(W[n] if KP[i] < 0 else np.transpose(W[KEEP[KP[i]]], (0, 2, 1)) @ W[n]).as_quat() for i, n in enumerate(KEEP)], 1)
    for f in range(1, len(q)): s = np.sign((q[f] * q[f - 1]).sum(1)); s[s == 0] = 1; q[f] *= s[:, None]
    C[name] = (q, hip, loop, ev); print(name, len(q), 'hip y', hip[:, 1].min().round(2), hip[:, 1].max().round(2))
def clip(name, f, t0, t1, face='chest', loop=False, speed=1.0, blend=5, ground='const', ev=None, rev=False, keep=None):
    b = Bvh(f'/tmp/src/cmu/data/{int(f.split("_")[0]):03d}/{f}.bvh'); n = int(round((t1 - t0) / speed * FPS)); extra = blend if loop else 0
    ts = t0 + np.arange(n + 1 + extra) / FPS * speed; fr = np.clip((ts / b.dt).round().astype(int), 1, b.n - 1); fr = fr[::-1] if rev else fr
    R, P = b.fk(fr); RT, PT = b.fk([0]); RT, PT = RT[0], PT[0]; ix = b.idx; Dl = R @ np.transpose(RT, (0, 2, 1))[None]; hip = P[:, 0]; fw = Dl[:, ix['Spine1']] @ np.array([0, 0, 1.])
    if face == 'chest': d = fw.mean(0)
    elif face == 'travel': d = hip[-1] - hip[0]
    elif face == 'start': d = fw[:3].mean(0)
    elif face == 'foot': k = np.argmin(abs(ts - ev)); d = P[k + 1, ix['RightFoot']] - P[k - 1, ix['RightFoot']]
    Y = yaw(-math.atan2(d[0], d[2])) if keep is None else keep[0]; ORG = hip[0].copy(); Dl = Y @ Dl; hip = hip @ Y.T; leg = lambda a, b1, c: np.linalg.norm(a - b1) + np.linalg.norm(b1 - c)
    k = leg(Hd['thigh_l'], Hd['calf_l'], Hd['foot_l']) / leg(PT[ix['LeftUpLeg']], PT[ix['LeftLeg']], PT[ix['LeftFoot']]); hip = (hip - (hip[0] if keep is None else keep[1]) * [1, 0, 1]) * (k if keep is None else keep[2])
    trav = np.linalg.norm((hip[-1 - extra] - hip[0])[[0, 2]]) / ((len(ts) - 1 - extra) / FPS)
    if keep is not None: pass
    elif loop: hip[:, [0, 2]] -= np.linspace(0, 1, len(hip))[:, None] * (hip[-1] - hip[0])[[0, 2]]; hip[:, [0, 2]] -= hip[:, [0, 2]].mean(0)
    else: hip[:, [0, 2]] = 0
    W = {}
    for n in KEEP:
        s = MAP[n]; al = align(Tl[n] - Hd[n], PT[ix[NEXT[s]]] - PT[ix[s]]) if s in NEXT else np.eye(3); W[n] = Dl[:, ix[s]] @ al
    if loop:
        n0 = len(ts) - 1 - extra
        for n in W:
            q = Ro.from_matrix(W[n]); o = q.as_matrix()
            for i in range(extra): o[i] = Slerp([0, 1], Ro.from_matrix(np.stack([W[n][n0 + i], W[n][i]])))((i + 1) / (extra + 1)).as_matrix()
            W[n] = o[:n0]
        for i in range(extra): t = (i + 1) / (extra + 1); hip[i] = hip[n0 + i] * (1 - t) + hip[i] * t
        hip = hip[:n0]
    SP[name] = round(float(trav * len(W['pelvis']) / FPS), 3); print('  speed', round(trav, 2), 'stride', SP[name], end=' '); store(name, W, hip, loop, 0 if ev is None else (ev - t0) / speed, ground)
# --- وضعيات باليد: اتجاه كل طرف بالعالم (x يسار اللاعب، y فوق، z قدام)
def pose(body=(0, 0, 0), hip=(0, .92, 0), **k):
    B_ = Ro.from_euler('yxz', [body[0], body[1], body[2]], degrees=True).as_matrix(); W = {}; bend = k.pop('bend', (0, 0, 0)); hd = k.pop('look', (0, 0, 0))
    for i, n in enumerate(KEEP):
        p = W[KEEP[KP[i]]] if KP[i] >= 0 else None
        if n == 'pelvis': W[n] = B_; continue
        if n.startswith('spine'): W[n] = p @ Ro.from_euler('yxz', np.array(bend) / 3, degrees=True).as_matrix(); continue
        if n in ('neck_01', 'head'): W[n] = p @ Ro.from_euler('yxz', np.array(hd) / 2, degrees=True).as_matrix(); continue
        if n in k: r = p @ (Tl[n] - Hd[n]); W[n] = align(r, B_ @ np.array(k[n], 'f8')) @ p
        else: W[n] = p
    return W, np.array(hip, 'f8')
def hand(name, keys, loop=False, ev=0, gr=False):
    T_ = [k[0] for k in keys]; n = int(round(T_[-1] * FPS)); ts = np.arange(n + (0 if loop else 1)) / FPS; W = {}
    e = lambda t: next((T_[i] + (T_[i + 1] - T_[i]) * (lambda u: u * u * (3 - 2 * u))((t - T_[i]) / (T_[i + 1] - T_[i])) for i in range(len(T_) - 1) if t <= T_[i + 1] + 1e-9), T_[-1]); te = np.clip([e(t) for t in ts], 0, T_[-1])
    L = {}
    for i, b in enumerate(KEEP):
        q = [Ro.from_matrix(k[1][0][b] if KP[i] < 0 else k[1][0][KEEP[KP[i]]].T @ k[1][0][b]) for k in keys]; L[b] = Slerp(T_, Ro.concatenate(q))(te).as_matrix(); W[b] = L[b] if KP[i] < 0 else W[KEEP[KP[i]]] @ L[b]
    hip = np.stack([np.interp(te, T_, [k[1][1][a] for k in keys]) for a in range(3)], 1); store(name, W, hip, loop, ev, gr)
def cyc(f, lo, hi, mv=0):
    b = Bvh(f'/tmp/src/cmu/data/{int(f.split("_")[0]):03d}/{f}.bvh'); R, P = b.fk(np.arange(1, b.n)); l = (P - P[:, :1]).reshape(len(P), -1); s = max(1, int(.02 / b.dt)); g = lambda i, k: np.linalg.norm((P[i + k, 0] - P[i, 0])[[0, 2]]) * .0565 / (k * b.dt)
    best = min(((np.linalg.norm(l[i] - l[i + k]), i, k) for i in range(5, len(l) - int(lo / b.dt) - 30, s) for k in range(int(lo / b.dt), int(hi / b.dt), 2) if i + k + 12 * 4 < len(l) and g(i, k) > mv), key=lambda t: t[0]); return (best[1] + 1) * b.dt, (best[1] + 1 + best[2]) * b.dt


P = pose
clip('idle', '140_06', 15.0, 18.0, loop=True, blend=12)
clip('walk', '35_01', *cyc('35_01', .85, 1.35), face='travel', loop=True, blend=4)
clip('jog', '35_17', *cyc('35_17', .55, .95), face='travel', loop=True, blend=4)
clip('run', '09_01', .10, .82, face='travel', loop=True, blend=4)
clip('bwalk', '136_03', *cyc('136_03', .8, 1.6, .5), loop=True, blend=5)
clip('cwalk', '136_09', *cyc('136_09', .8, 1.6, .6), face='travel', loop=True, blend=5)
clip('cback', '136_11', *cyc('136_11', .8, 1.6, .5), loop=True, blend=5)
clip('swim', '125_01', *cyc('125_01', 1.5, 4.5), face='travel', loop=True, blend=8)
def both(d): return {**{a + '_l': v for a, v in d.items()}, **{a + '_r': (-v[0], v[1], v[2]) for a, v in d.items()}}
lp = lambda n, a, b, T=1.8, **k: hand(n, [(0, a), (T, b), (2 * T, a)], loop=True, **k)
rl = {**both(dict(thigh=(.12, -1, .04), calf=(.03, -1, -.04), foot=(.12, -.45, .9), ball=(.08, 0, 1), upperarm=(.22, -.97, .02), lowerarm=(.10, -.97, .22)))}
# وقفة قتال: رجل اليسار قدام والركب مرنة
bs = {**rl, 'thigh_l': (.16, -.95, .26), 'calf_l': (.02, -.97, -.18), 'foot_l': (.10, -.42, .9), 'thigh_r': (-.24, -.96, -.02), 'calf_r': (-.10, -.92, -.38), 'foot_r': (-.45, -.42, .8), 'ball_r': (-.4, 0, .9)}
lp('stand', P(body=(-14, 3, 0), hip=(0, .88, 0), bend=(-6, 4, 0), look=(18, -4, 0), **bs), P(body=(-14, 3, 0), hip=(0, .872, 0), bend=(-6, 6, 0), look=(18, -6, 0), **bs), 1.7)
kn = {**rl, 'thigh_l': (.22, -.18, .96), 'calf_l': (-.02, -1, -.02), 'foot_l': (.06, -.36, .93), 'thigh_r': (-.40, -.90, .02), 'calf_r': (.02, -.22, -.97), 'foot_r': (0, -.86, -.5), 'ball_r': (0, -.7, .7)}
lp('kneel', P(body=(-20, 6, 0), hip=(0, .47, 0), bend=(-4, 8, 0), look=(20, -10, 0), **kn), P(body=(-20, 6, 0), hip=(0, .465, 0), bend=(-4, 10, 0), look=(20, -12, 0), **kn), 1.8)
# انبطاح وزحف
pr = lambda a, b: {**both(dict(foot=(.35, -.9, -.15), ball=(.1, -.9, -.4), upperarm=(.62, .55, .60), lowerarm=(-.35, .85, .35), hand=(-.3, .9, .2))), 'thigh_l': (.26 + .62 * a, -.95 + .55 * a, .02), 'calf_l': (.12 - .1 * a, -1 , -.05), 'thigh_r': (-.26 - .62 * b, -.95 + .55 * b, .02), 'calf_r': (-.12 + .1 * b, -1, -.05)}
pz = lambda a, b, ro=0, y=.145: P(body=(0, 84, 0), hip=(0, y, 0), bend=(ro, -34, 0), look=(0, -36, 0), **pr(a, b))
lp('prone', pz(0, 0), pz(0, 0, 0, .148), 1.6)
hand('crawl', [(0, pz(1, 0, 9)), (.28, pz(.35, .35, 0, .155)), (.56, pz(0, 1, -9)), (.84, pz(.35, .35, 0, .155)), (1.12, pz(1, 0, 9))], loop=True)
SP['crawl'] = 1.30
sky = both(dict(thigh=(.40, -.90, -.10), calf=(.12, -.74, -.66), foot=(.04, -.72, -.69), ball=(0, -.8, -.6), upperarm=(.95, .06, -.30), lowerarm=(.34, .92, -.16), hand=(.22, .97, -.05)))
s2 = {**sky, **both(dict(thigh=(.44, -.89, -.02), calf=(.16, -.80, -.58), upperarm=(.93, .14, -.34), lowerarm=(.40, .90, -.08)))}; s3 = {**sky, 'upperarm_l': (.96, -.02, -.27), 'lowerarm_l': (.26, .95, -.16), 'thigh_r': (-.36, -.93, -.06), 'calf_r': (-.10, -.66, -.74)}
hand('dive', [(0, P(body=(0, 80, 0), hip=(0, .3, 0), look=(0, -44, 0), bend=(0, -16, 0), **sky)), (.55, P(body=(0, 78, 4), hip=(0, .33, 0), look=(4, -40, 0), bend=(0, -20, 0), **s2)), (1.2, P(body=(0, 81, -3), hip=(0, .30, 0), look=(-3, -42, 0), bend=(0, -15, 0), **s3)), (1.8, P(body=(0, 80, 0), hip=(0, .3, 0), look=(0, -44, 0), bend=(0, -16, 0), **sky))], loop=True)
# غطسة سريعة: الراس لتحت والإيدين لورا
dl = both(dict(thigh=(.15, -.985, -.06), calf=(.07, -.95, -.28), foot=(.04, -.90, -.42), ball=(0, -.95, -.3), upperarm=(.50, -.84, -.20), lowerarm=(.30, -.94, -.14), hand=(.18, -.98, -.05)))
lp('delta', P(body=(0, 112, 0), hip=(0, .3, 0), look=(0, -34, 0), bend=(0, -8, 0), **dl), P(body=(0, 109, 3), hip=(0, .32, 0), look=(0, -30, 0), bend=(0, -11, 0), **{**dl, **both(dict(upperarm=(.56, -.80, -.22)))}), .6)
hang = {**both(dict(thigh=(.14, -.95, .28), calf=(.05, -.95, -.3), foot=(.05, -.8, .5), ball=(0, -.5, .8), upperarm=(.38, .88, .22), lowerarm=(.05, .97, .12), hand=(0, 1, 0)))}
lp('chute', P(hip=(0, .92, 0), look=(0, 8, 0), **hang), P(hip=(0, .92, 0), look=(6, 4, 0), bend=(0, 3, 0), **{**hang, 'thigh_l': (.14, -.9, .4), 'thigh_r': (-.14, -.97, .15)}), 1.2)
fl = {**rl, **both(dict(thigh=(.16, -.88, .42), calf=(.05, -.80, -.6), foot=(.05, -.8, .5), upperarm=(.55, -.6, .25), lowerarm=(.3, -.2, .85)))}
lp('air', P(hip=(0, .95, 0), bend=(0, 8, 0), **{**fl, 'thigh_l': (.16, -.70, .68)}), P(hip=(0, .95, 0), bend=(0, 5, 0), **{**fl, 'thigh_l': (.16, -.78, .6), 'thigh_r': (-.16, -.97, -.12), 'calf_r': (-.05, -.7, -.7)}), .35)
# قفز فوق حاجز
va = lambda a, b, c: {**fl, 'thigh_l': (.30, -.55 + .2 * a, .8), 'calf_l': (.05, -.75, -.6 + a * .5), 'thigh_r': (-.45, -.55, .55 * b), 'calf_r': (-.1, -.55, -.8), 'upperarm_l': (.25, -.75, .55), 'lowerarm_l': (.0, -.9, .35), 'upperarm_r': (-.25, -.75, .55), 'lowerarm_r': (0, -.9, .35)}
hand('vault', [(0, P(body=(0, 12, 0), hip=(0, .80, 0), bend=(0, 14, 0), **va(0, .2, 0))), (.22, P(body=(0, 28, 6), hip=(0, .92, 0), bend=(0, 22, 0), look=(0, -20, 0), **va(.2, .8, 0))), (.48, P(body=(0, 18, 8), hip=(0, .95, 0), bend=(0, 12, 0), look=(0, -14, 0), **va(1, 1, 0))), (.75, P(body=(0, 4, 0), hip=(0, .86, 0), bend=(0, 8, 0), **bs))])
O = b''; M = {}
for n, (q, h, loop, ev) in C.items():
    F = len(q); M[n] = [len(O), F, int(loop), SP.get(n, 0)]; O += np.concatenate([np.round(h * 8000).clip(-32767, 32767), np.round(q.reshape(F, -1) * 32767)], 1).astype('<i2').tobytes()
json.dump(M, open(OUT + 'anim.json', 'w'), separators=(',', ':')); open(OUT + 'anim.bin', 'wb').write(O); print(len(O) // 1024, 'KB', sum(v[1] for v in M.values()), 'frames')
