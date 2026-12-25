# حركات: تسجيل حقيقي (CMU) + وضعيات مصنوعة باليد (زحلقة، غطسة حارس، احتفالات). تخزين: دوران محلي لكل عظمة
import json, sys
from base import *
from bvh import Bvh
from scipy.spatial.transform import Rotation as Ro, Slerp
OUT = '/home/user/koora/assets/'; FPS = 30
pos, heads, tails, kix = skel('m'); Hd = {n: heads[names.index(n)] for n in KEEP}; Tl = {n: tails[names.index(n)] for n in KEEP}; ground = min(Hd['ball_l'][1], Hd['ball_r'][1]) - .03
MAP = dict(pelvis='Hips', spine_01='LowerBack', spine_02='Spine', spine_03='Spine1', neck_01='Neck', head='Head', clavicle_l='LeftShoulder', upperarm_l='LeftArm', lowerarm_l='LeftForeArm', hand_l='LeftHand', clavicle_r='RightShoulder', upperarm_r='RightArm', lowerarm_r='RightForeArm', hand_r='RightHand', thigh_l='LeftUpLeg', calf_l='LeftLeg', foot_l='LeftFoot', ball_l='LeftToeBase', thigh_r='RightUpLeg', calf_r='RightLeg', foot_r='RightFoot', ball_r='RightToeBase')
NEXT = dict(LeftArm='LeftForeArm', LeftForeArm='LeftHand', RightArm='RightForeArm', RightForeArm='RightHand', LeftUpLeg='LeftLeg', LeftLeg='LeftFoot', RightUpLeg='RightLeg', RightLeg='RightFoot')
def align(a, b):
    a, b = np.array(a) / np.linalg.norm(a), np.array(b) / np.linalg.norm(b); v = np.cross(a, b); c = a @ b
    if c < -.9999: return Ro.from_rotvec([0, 0, math.pi]).as_matrix()
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
yaw = lambda a: Ro.from_euler('y', a).as_matrix()
SOLE = {'foot': Hd['foot_l'][1] - pos[:, 1].min(), 'ball': Hd['ball_l'][1] - pos[:, 1].min()}
C = {}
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
def clip(name, f, t0, t1, face='chest', loop=False, speed=1.0, blend=5, ground='const', ev=None, rev=False):
    b = Bvh(f'/tmp/src/cmu/data/{int(f.split("_")[0]):03d}/{f}.bvh'); n = int(round((t1 - t0) / speed * FPS)); extra = blend if loop else 0
    ts = t0 + np.arange(n + 1 + extra) / FPS * speed; fr = np.clip((ts / b.dt).round().astype(int), 1, b.n - 1); fr = fr[::-1] if rev else fr
    R, P = b.fk(fr); RT, PT = b.fk([0]); RT, PT = RT[0], PT[0]; ix = b.idx; Dl = R @ np.transpose(RT, (0, 2, 1))[None]; hip = P[:, 0]; fw = Dl[:, ix['Spine1']] @ np.array([0, 0, 1.])
    if face == 'chest': d = fw.mean(0)
    elif face == 'travel': d = hip[-1] - hip[0]
    elif face == 'start': d = fw[:3].mean(0)
    elif face == 'foot': k = np.argmin(abs(ts - ev)); d = P[k + 1, ix['RightFoot']] - P[k - 1, ix['RightFoot']]
    Y = yaw(-math.atan2(d[0], d[2])); Dl = Y @ Dl; hip = hip @ Y.T; leg = lambda a, b1, c: np.linalg.norm(a - b1) + np.linalg.norm(b1 - c)
    k = leg(Hd['thigh_l'], Hd['calf_l'], Hd['foot_l']) / leg(PT[ix['LeftUpLeg']], PT[ix['LeftLeg']], PT[ix['LeftFoot']]); hip = (hip - hip[0] * [1, 0, 1]) * k
    trav = np.linalg.norm((hip[-1 - extra] - hip[0])[[0, 2]]) / ((len(ts) - 1 - extra) / FPS)
    if loop: hip[:, [0, 2]] -= np.linspace(0, 1, len(hip))[:, None] * (hip[-1] - hip[0])[[0, 2]]; hip[:, [0, 2]] -= hip[:, [0, 2]].mean(0)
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
    print('  speed', round(trav, 2), end=' '); store(name, W, hip, loop, 0 if ev is None else (ev - t0) / speed, ground)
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
clip('idle', '140_06', 15.0, 18.0, loop=True, blend=12)
B_ = Bvh('/tmp/src/cmu/data/035/35_01.bvh')
def cyc(f, lo, hi):
    b = Bvh(f'/tmp/src/cmu/data/{int(f.split("_")[0]):03d}/{f}.bvh'); R, P = b.fk(np.arange(1, b.n)); l = (P - P[:, :1]).reshape(len(P), -1); s = max(1, int(.02 / b.dt)); best = min(((np.linalg.norm(l[i] - l[i + k]), i, k) for i in range(5, len(l) - int(lo / b.dt) - 30, s) for k in range(int(lo / b.dt), int(hi / b.dt)) if i + k + 12 * 4 < len(l)), key=lambda t: t[0]); return (best[1] + 1) * b.dt, (best[1] + 1 + best[2]) * b.dt
clip('walk', '35_01', *cyc('35_01', .85, 1.35), face='travel', loop=True, blend=4)
clip('jog', '35_17', *cyc('35_17', .55, .95), face='travel', loop=True, blend=4)
clip('run', '09_01', .10, .82, face='travel', loop=True, blend=4)
clip('side', '102_27', .62, 1.22, loop=True, blend=4)
clip('shot', '11_01', 3.10, 4.05, face='foot', ev=3.42)
clip('pass', '10_01', 4.74, 5.65, face='foot', ev=5.04)
clip('drive', '10_03', .88, 1.75, face='foot', ev=1.16)
clip('jump', '118_05', 2.0, 3.1, ground=True)
clip('fall', '90_18', .55, 2.4, face='start', ground='const')
clip('sad', '142_05', 52.8, 55.0, loop=True, blend=10)
clip('win', '79_69', 2.9, 4.2, loop=True, blend=8)
clip('gkcatch', '141_11', 1.62, 2.12)
S = lambda d: {a.replace('_l', '_X').replace('_r', '_l').replace('_X', '_r'): (-v[0], v[1], v[2]) for a, v in d.items()}
def both(d): return {**{a + '_l': v for a, v in d.items()}, **{a + '_r': (-v[0], v[1], v[2]) for a, v in d.items()}}
crouch = dict(both(dict(thigh=(.32, -.82, .50), calf=(.02, -.85, -.42), foot=(.12, -.35, .9), ball=(.1, 0, 1), upperarm=(.62, -.72, .28), lowerarm=(.25, -.15, .95), hand=(.1, .25, .95))))
hand('gkset', [(0, pose(hip=(0, .80, 0), bend=(0, 26, 0), look=(0, -18, 0), **crouch)), (.6, pose(hip=(0, .77, 0), bend=(0, 30, 0), look=(0, -22, 0), **crouch)), (1.2, pose(hip=(0, .80, 0), bend=(0, 26, 0), look=(0, -18, 0), **crouch))], loop=True, gr='const')
up = dict(upperarm_l=(.28, .95, .1), lowerarm_l=(.08, 1, .12), hand_l=(0, 1, .1), upperarm_r=(-.28, .95, .1), lowerarm_r=(-.08, 1, .12), hand_r=(0, 1, .1))
st = both(dict(thigh=(.10, -1, .05), calf=(.03, -1, -.04), foot=(.1, -.45, .9), ball=(.08, 0, 1)))
# غطسة لليسار (بتنعكس لليمين باللعبة): الجسم بيميل لحد ما يصير بالعرض
dl = dict(thigh_l=(.25, -.93, .25), calf_l=(.05, -.8, -.6), foot_l=(.1, -.7, .6), thigh_r=(-.35, -.93, .05), calf_r=(-.1, -.98, -.15), foot_r=(0, -.9, .4))
hand('dive', [(0, pose(hip=(0, .80, 0), bend=(0, 26, 0), look=(0, -18, 0), **crouch)), (.13, pose(body=(0, 8, -24), hip=(.12, .66, 0), bend=(0, 22, -8), **{**crouch, 'upperarm_l': (.8, .3, .5), 'lowerarm_l': (.6, .5, .5), 'upperarm_r': (-.1, -.2, .9), 'lowerarm_r': (.6, .3, .7)})), (.36, pose(body=(0, 4, -74), hip=(.55, .98, 0), look=(0, -8, 12), **{**dl, **up})), (.62, pose(body=(0, 2, -88), hip=(.85, .62, 0), look=(0, -8, 14), **{**dl, **up})), (.80, pose(body=(0, 6, -92), hip=(1.0, .17, 0), look=(0, 0, 10), **{**dl, **up})), (1.25, pose(body=(0, 22, -92), hip=(1.05, .15, 0), bend=(0, 20, 0), **{**crouch, 'thigh_r': (-.2, -.9, .3), 'upperarm_l': (.3, .3, .9), 'lowerarm_l': (0, .2, 1), 'upperarm_r': (-.3, .1, .9), 'lowerarm_r': (.2, .2, 1)})), (1.9, pose(hip=(1.05, .62, 0), bend=(0, 40, 0), **{**crouch, 'thigh_l': (.25, -.35, .9), 'calf_l': (0, -1, -.1), 'thigh_r': (-.2, -.95, -.1), 'calf_r': (0, -.3, -.95)}))], ev=.42)
hand('high', [(0, pose(hip=(0, .74, 0), bend=(0, 20, 0), **crouch)), (.22, pose(hip=(0, 1.22, 0), look=(0, -30, 0), **{**st, **up})), (.45, pose(hip=(0, 1.20, 0), look=(0, -25, 0), **{**st, **up})), (.75, pose(hip=(0, .80, 0), bend=(0, 26, 0), **{**crouch, 'upperarm_l': (.5, -.4, .7), 'lowerarm_l': (-.35, .25, .9), 'upperarm_r': (-.5, -.4, .7), 'lowerarm_r': (.35, .25, .9)}))], ev=.28)
hold = {**st, 'upperarm_l': (.35, -.85, .35), 'lowerarm_l': (-.45, .15, .85), 'hand_l': (-.6, .1, .7), 'upperarm_r': (-.35, -.85, .35), 'lowerarm_r': (.45, .15, .85), 'hand_r': (.6, .1, .7)}
hand('hold', [(0, pose(hip=(0, .93, 0), bend=(0, 6, 0), **hold)), (1, pose(hip=(0, .925, 0), bend=(0, 9, 0), **hold)), (2, pose(hip=(0, .93, 0), bend=(0, 6, 0), **hold))], loop=True, gr='const')
sl = dict(thigh_r=(-.12, .02, 1), calf_r=(0, -.10, 1), foot_r=(-.1, .45, .9), ball_r=(0, .7, .7), thigh_l=(.55, -.05, .75), calf_l=(-.75, -.12, -.35), foot_l=(-.8, 0, -.4), upperarm_l=(.75, -.45, -.5), lowerarm_l=(.35, -.9, -.1), upperarm_r=(-.8, .25, -.1), lowerarm_r=(-.6, .5, .5))
sl0 = dict(thigh_r=(-.1, -.5, .85), calf_r=(0, -.6, .5), foot_r=(0, 0, 1), thigh_l=(.2, -.9, .2), calf_l=(0, -.4, -.9), foot_l=(0, -.9, -.2), upperarm_l=(.7, -.6, -.3), lowerarm_l=(.5, -.5, .6), upperarm_r=(-.8, -.2, -.3), lowerarm_r=(-.5, .2, .7))
W0 = lambda y, b, d, z=0: pose(body=(0, b, 0), hip=(0, y, z), look=(0, 25, 0), **{a: tuple(Ro.from_euler('x', -b, degrees=True).apply(v)) for a, v in d.items()})
hand('slide', [(0, W0(.86, 6, sl0)), (.16, W0(.45, -24, sl)), (.30, W0(.17, -46, sl)), (.75, W0(.16, -42, sl)), (1.0, W0(.19, -25, {**sl, 'calf_r': (0, -.5, .85)})), (1.35, W0(.55, 14, {**sl0, 'thigh_l': (.2, -.7, -.5), 'calf_l': (0, -.35, -.9)})), (1.6, W0(.88, 6, {**st, 'upperarm_l': (.4, -.9, 0), 'upperarm_r': (-.4, -.9, 0)}))], ev=.3)
kn = dict(both(dict(thigh=(.28, -.72, .62), calf=(.05, -.12, -1), foot=(.05, -.1, -1), ball=(0, -.3, -1))), upperarm_l=(.85, .45, -.15), lowerarm_l=(.7, .7, .1), upperarm_r=(-.85, .45, -.15), lowerarm_r=(-.7, .7, .1))
hand('knees', [(0, W0(.86, 4, {**sl0})), (.25, pose(body=(0, -12, 0), hip=(0, .42, 0), bend=(0, -12, 0), look=(0, -20, 0), **kn)), (1.3, pose(body=(0, -18, 0), hip=(0, .40, 0), bend=(0, -22, 0), look=(0, -30, 0), **kn)), (2.4, pose(body=(0, -14, 0), hip=(0, .41, 0), bend=(0, -16, 0), look=(0, -22, 0), **kn))])
wide = dict(upperarm_l=(1, .12, 0), lowerarm_l=(1, .16, .05), hand_l=(1, .05, 0), upperarm_r=(-1, .12, 0), lowerarm_r=(-1, .16, .05), hand_r=(-1, .05, 0))
hand('wide', [(0, pose(**{**st, **wide})), (.1, pose(**{**st, **wide}))], loop=True)
hand('throwin', [(0, pose(bend=(0, 0, 0), **{**st, 'upperarm_l': (.35, .5, .75), 'lowerarm_l': (-.2, .9, .35), 'upperarm_r': (-.35, .5, .75), 'lowerarm_r': (.2, .9, .35)})), (.45, pose(bend=(0, -26, 0), **{**st, 'upperarm_l': (.4, .95, -.1), 'lowerarm_l': (-.25, .15, -.95), 'upperarm_r': (-.4, .95, -.1), 'lowerarm_r': (.25, .15, -.95)})), (.62, pose(bend=(0, 8, 0), **{**st, 'upperarm_l': (.3, .9, .5), 'lowerarm_l': (-.12, .8, .6), 'upperarm_r': (-.3, .9, .5), 'lowerarm_r': (.12, .8, .6)})), (.85, pose(bend=(0, 26, 0), **{**st, 'upperarm_l': (.3, .1, .95), 'lowerarm_l': (.05, -.2, 1), 'upperarm_r': (-.3, .1, .95), 'lowerarm_r': (-.05, -.2, 1)}))], ev=.64, gr='const')
lift = {**st, 'upperarm_l': (.22, .85, .4), 'lowerarm_l': (-.1, .95, .15), 'hand_l': (0, 1, 0), 'upperarm_r': (-.22, .85, .4), 'lowerarm_r': (.1, .95, .15), 'hand_r': (0, 1, 0)}
hand('lift', [(0, pose(bend=(0, -6, 0), look=(0, -22, 0), **lift)), (.5, pose(hip=(0, .96, 0), bend=(0, -12, 0), look=(0, -30, 0), **lift)), (1, pose(bend=(0, -6, 0), look=(0, -22, 0), **lift))], loop=True, gr='const')
cr = {**st, 'upperarm_l': (.42, -.85, .3), 'lowerarm_l': (-.93, .1, .32), 'hand_l': (-1, .1, .1), 'upperarm_r': (-.42, -.85, .3), 'lowerarm_r': (.93, -.04, .40), 'hand_r': (1, 0, .1), 'thigh_l': (.17, -1, .03), 'thigh_r': (-.17, -1, .03)}
rl = {**st, 'upperarm_l': (.22, -.97, .02), 'lowerarm_l': (.10, -.97, .22), 'upperarm_r': (-.22, -.97, .02), 'lowerarm_r': (-.10, -.97, .22), 'thigh_l': (.13, -1, .03), 'thigh_r': (-.13, -1, .05)}
hand('stand', [(0, pose(bend=(0, 2, 0), **rl)), (1.6, pose(hip=(0, .915, 0), bend=(3, 5, 0), look=(8, 0, 0), **rl)), (3.2, pose(bend=(0, 2, 0), **rl))], loop=True, gr='const')
hand('arms', [(0, pose(**cr)), (1.5, pose(bend=(0, -3, 0), look=(4, -2, 0), **cr)), (3, pose(**cr))], loop=True, gr='const')
O = b''; M = {}
for n, (q, h, loop, ev) in C.items():
    F = len(q); M[n] = [len(O), F, int(loop), round(ev, 3)]; O += np.concatenate([np.round(h * 8000).clip(-32767, 32767), np.round(q.reshape(F, -1) * 32767)], 1).astype('<i2').tobytes()
json.dump(M, open(OUT + 'anim.json', 'w'), separators=(',', ':')); open(OUT + 'anim.bin', 'wb').write(O); print(len(O) // 1024, 'KB', sum(v[1] for v in M.values()), 'frames')
