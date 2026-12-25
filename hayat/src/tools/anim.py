# حركات: تسجيل حقيقي (CMU) + وضعيات مصنوعة باليد (زحلقة، غطسة حارس، احتفالات). تخزين: دوران محلي لكل عظمة
import json, sys
from base import *
from bvh import Bvh
from scipy.spatial.transform import Rotation as Ro, Slerp
OUT = '/home/user/hayat/assets/'; FPS = 30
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
def cyc(f, lo, hi):
    b = Bvh(f'/tmp/src/cmu/data/{int(f.split("_")[0]):03d}/{f}.bvh'); R, P = b.fk(np.arange(1, b.n)); l = (P - P[:, :1]).reshape(len(P), -1); s = max(1, int(.02 / b.dt)); best = min(((np.linalg.norm(l[i] - l[i + k]), i, k) for i in range(5, len(l) - int(lo / b.dt) - 30, s) for k in range(int(lo / b.dt), int(hi / b.dt)) if i + k + 12 * 4 < len(l)), key=lambda t: t[0]); return (best[1] + 1) * b.dt, (best[1] + 1 + best[2]) * b.dt

clip('idle', '140_06', 15.0, 18.0, loop=True, blend=12)
clip('walk', '35_01', *cyc('35_01', .85, 1.35), face='travel', loop=True, blend=4)
clip('jog', '35_17', *cyc('35_17', .55, .95), face='travel', loop=True, blend=4)
clip('run', '09_01', .10, .82, face='travel', loop=True, blend=4)
clip('jump', '118_05', 2.0, 3.1, ground=True)
clip('fall', '90_18', .55, 2.4, face='start', ground='const')
clip('getup', '140_08', 2.1, 5.0, ground='const', speed=1.5)
clip('win', '79_69', 2.9, 4.2, loop=True, blend=8)
clip('eat', '79_15', 1.1, 6.2)
clip('drink', '79_33', 1.0, 4.3)
clip('phone', '79_36', .9, 3.7)
clip('wave', '13_26', .7, 3.0)
clip('talk', '19_08', 1.0, 9.6, loop=True, blend=14)
clip('listen', '18_08', 3.0, 9.0, loop=True, blend=14)
clip('laugh', '13_14', 4.4, 8.4, loop=True, blend=12)
clip('sitdown', '143_18', .7, 1.75)
clip('situp', '143_18', 2.3, 3.05)
clip('sit', '143_18', 1.72, 2.25, loop=True, blend=6, speed=.35)
clip('sittalk', '86_15', 30.0, 40.0, loop=True, blend=14)
lo=dict(ground='const')
clip('crawl', '126_10', *cyc('126_10', 1.6, 3.2), face='travel', loop=True, blend=8)
clip('breast', '125_01', *cyc('125_01', 1.5, 4.5), face='travel', loop=True, blend=8)
# سالسا: الاتنين بنفس الإحداثيات
def duet(a, b, t0, t1):
    A, B2 = [Bvh(f'/tmp/src/cmu/data/{int(f.split("_")[0]):03d}/{f}.bvh') for f in (a, b)]; i = int(t0 / A.dt); PA, PB = A.fk([i])[1][0, 0], B2.fk([i])[1][0, 0]; mid = (PA + PB) / 2; d = PB - PA; Y = yaw(-math.atan2(d[0], d[2])); k = .0565
    o = mid @ Y.T
    clip('danceA', a, t0, t1, loop=True, blend=16, keep=(Y, o, k), ground='const'); clip('danceB', b, t0, t1, loop=True, blend=16, keep=(Y, o, k), ground='const')
duet('60_12', '61_12', 1.2, 13.4)
S = lambda d: {a.replace('_l', '_X').replace('_r', '_l').replace('_X', '_r'): (-v[0], v[1], v[2]) for a, v in d.items()}
def both(d): return {**{a + '_l': v for a, v in d.items()}, **{a + '_r': (-v[0], v[1], v[2]) for a, v in d.items()}}
crouch = dict(both(dict(thigh=(.32, -.82, .50), calf=(.02, -.85, -.42), foot=(.12, -.35, .9), ball=(.1, 0, 1), upperarm=(.62, -.72, .28), lowerarm=(.25, -.15, .95), hand=(.1, .25, .95))))
st = both(dict(thigh=(.10, -1, .05), calf=(.03, -1, -.04), foot=(.1, -.45, .9), ball=(.08, 0, 1)))

rl = {**st, 'upperarm_l': (.22, -.97, .02), 'lowerarm_l': (.10, -.97, .22), 'upperarm_r': (-.22, -.97, .02), 'lowerarm_r': (-.10, -.97, .22), 'thigh_l': (.13, -1, .03), 'thigh_r': (-.13, -1, .05)}
lp = lambda n, a, b, T=1.8, **k: hand(n, [(0, a), (T, b), (2 * T, a)], loop=True, **k)
P = pose
lp('stand', P(bend=(0, 2, 0), **rl), P(hip=(0, .915, 0), bend=(3, 5, 0), look=(8, 0, 0), **rl), gr='const')
lp('stand2', P(hip=(.02, .91, 0), body=(0, 0, -2), bend=(-3, 2, 4), look=(-10, 0, 3), **{**rl, 'thigh_r': (-.2, -1, .12), 'calf_r': (-.02, -1, -.1), 'upperarm_r': (-.35, -.9, -.1), 'lowerarm_r': (.35, -.6, .55)}), P(hip=(.025, .905, 0), body=(0, 0, -2), bend=(-4, 4, 4), look=(12, 0, 0), **{**rl, 'thigh_r': (-.2, -1, .12), 'calf_r': (-.02, -1, -.1), 'upperarm_r': (-.35, -.9, -.1), 'lowerarm_r': (.35, -.6, .55)}), gr='const')
lp('stairs', P(hip=(0, .92, 0), **st), P(hip=(0, .93, 0), **st), .2)
# سقوط بالهوا (سكاي دايف) ومظلة
sky = both(dict(thigh=(.32, -.90, -.35), calf=(.16, -.55, -.75), foot=(.1, -.3, -.9), ball=(0, -.2, -1), upperarm=(.95, .25, .1), lowerarm=(.45, .85, .25), hand=(.3, .9, .2)))
def rx(d, a): return {k: tuple(Ro.from_euler('x', a, degrees=True).apply(v)) for k, v in d.items()}
lp('dive', P(body=(0, 82, 0), hip=(0, .3, 0), look=(0, -40, 0), bend=(0, -14, 0), **sky), P(body=(0, 80, 3), hip=(0, .32, 0), look=(0, -36, 0), bend=(0, -18, 0), **{**sky, **both(dict(upperarm=(.92, .32, .0)))}), .7)
hang = {**both(dict(thigh=(.14, -.95, .28), calf=(.05, -.95, -.3), foot=(.05, -.8, .5), ball=(0, -.5, .8), upperarm=(.38, .88, .22), lowerarm=(.05, .97, .12), hand=(0, 1, 0)))}
lp('chute', P(hip=(0, .92, 0), look=(0, 8, 0), **hang), P(hip=(0, .92, 0), look=(6, 4, 0), bend=(0, 3, 0), **{**hang, 'thigh_l': (.14, -.9, .4), 'thigh_r': (-.14, -.97, .15)}), 1.2)
fl = {**both(dict(thigh=(.18, -.85, .45), calf=(.05, -.8, -.6), foot=(.05, -.8, .5), upperarm=(.85, -.1, .15), lowerarm=(.6, .1, .75), hand=(.4, .1, .8)))}
lp('air', P(hip=(0, .95, 0), bend=(0, 6, 0), **fl), P(hip=(0, .95, 0), bend=(0, 2, 0), **{**fl, 'thigh_r': (-.18, -.95, -.2), 'calf_r': (-.05, -.6, -.8)}), .35)
tr = lambda a, b: {**both(dict(foot=(.1, -.6, .5), upperarm=(.8, -.45, .35), hand=(.6, 0, .6))), 'thigh_l': (.25, -.8, .5 * a), 'calf_l': (.05, -.9, -.5 * b), 'thigh_r': (-.25, -.8, .5 * b), 'calf_r': (-.05, -.9, -.5 * a), 'lowerarm_l': (.55 + .35 * a, -.05, .7 - .4 * a), 'lowerarm_r': (-.55 - .35 * a, -.05, .7 - .4 * a)}
lp('tread', P(hip=(0, .95, 0), bend=(0, 5, 0), **tr(1, .1)), P(hip=(0, .97, 0), bend=(0, 5, 0), **tr(.1, 1)), .65)
# قعدة السيارة والكرسي
seat = both(dict(thigh=(.14, -.10, 1), calf=(.03, -.93, .36), foot=(.05, -.35, .95), ball=(0, 0, 1), upperarm=(.25, -.80, .45), lowerarm=(-.18, -.1, .95), hand=(-.2, -.05, .95)))
lp('car', P(body=(0, -12, 0), hip=(0, .5, 0), look=(0, 6, 0), **seat), P(body=(0, -12, 0), hip=(0, .5, 0), bend=(0, 2, 0), look=(0, 5, 0), **seat), 1.6)
relax = {**seat, **both(dict(thigh=(.16, -.02, 1), calf=(.03, -1, .08), foot=(.08, -.3, .95), upperarm=(.22, -.92, .22), lowerarm=(-.12, -.35, .92), hand=(-.12, -.2, .95)))}
lp('chair', P(body=(0, -4, 0), hip=(0, .5, 0), **relax), P(body=(0, -4, 0), hip=(0, .5, 0), bend=(2, 3, 0), look=(6, 0, 0), **relax), 1.9)
# نوم: على الظهر وعلى الجنب
def lie(yaw_, d): return {k: tuple(v) for k, v in d.items()}
bk = both(dict(thigh=(.10, -1, .02), calf=(.03, -1, .0), foot=(.2, -.6, .75), upperarm=(.40, -.9, .05), lowerarm=(-.35, -.75, .45), hand=(-.6, -.7, .2)))
Bk = lambda b: P(body=(0, -90, 0), hip=(0, .12, 0), bend=(0, b, 0), look=(0, 10, 0), **bk)
lp('lieback', Bk(1), Bk(-2.5), 2.1)
sd = {'thigh_l': (.10, -.80, .62), 'calf_l': (.05, -.72, -.70), 'foot_l': (0, -.9, .2), 'thigh_r': (-.06, -.95, .28), 'calf_r': (0, -.85, -.5), 'foot_r': (0, -.95, .2), 'upperarm_l': (.10, -.30, .95), 'lowerarm_l': (-.35, .25, .9), 'hand_l': (-.2, .1, .95), 'upperarm_r': (-.05, .15, .98), 'lowerarm_r': (.2, .92, .1), 'hand_r': (.2, .95, 0)}
Sd = lambda b: pose(body=(0, 0, 0), hip=(0, .17, 0), bend=(0, 10 + b, 0), look=(0, 12, 0), **sd)
def roll(p, R):
    W, h = p; return {n: R @ w for n, w in W.items()}, h
RS = Ro.from_euler('x', -90, degrees=True).as_matrix() @ Ro.from_euler('y', -90, degrees=True).as_matrix()   # على جنبه اليمين
lp('lieside', roll(Sd(0), RS), roll(Sd(-3), RS), 2.2)
# حضن وبوسة ومسكة: الإيدين النهائية بيلزقها محرك اللعبة عالجسم التاني
hg = {**st, 'upperarm_l': (.55, -.15, .85), 'lowerarm_l': (-.55, -.05, .85), 'hand_l': (-.9, -.1, .2), 'upperarm_r': (-.55, -.45, .75), 'lowerarm_r': (.65, -.1, .75), 'hand_r': (.9, 0, .2)}
lp('hugA', P(body=(0, 4, 0), hip=(0, .925, 0), bend=(0, 8, 2), look=(-14, 16, 10), **hg), P(body=(0, 4, 2), hip=(.012, .922, 0), bend=(0, 10, 3), look=(-15, 18, 11), **hg), 1.5, gr='const')
hf = {**st, 'upperarm_l': (.45, .15, .9), 'lowerarm_l': (-.5, .35, .8), 'hand_l': (-.9, -.1, .2), 'upperarm_r': (-.45, .05, .9), 'lowerarm_r': (.5, .3, .8), 'hand_r': (.9, 0, .2)}
lp('hugB', P(body=(0, 5, 0), hip=(0, .925, 0), bend=(0, 4, -2), look=(14, -6, -10), **hf), P(body=(0, 5, 2), hip=(.012, .922, 0), bend=(0, 6, -3), look=(15, -4, -11), **hf), 1.5, gr='const')
lp('hold', P(bend=(0, 4, 0), **{**rl, 'upperarm_r': (-.25, -.85, .4), 'lowerarm_r': (.2, -.1, .95), 'upperarm_l': (.25, -.85, .4), 'lowerarm_l': (-.2, -.1, .95)}), P(bend=(0, 5, 0), **{**rl, 'upperarm_r': (-.25, -.85, .4), 'lowerarm_r': (.2, -.12, .95), 'upperarm_l': (.25, -.85, .4), 'lowerarm_l': (-.2, -.12, .95)}), gr='const')
kn1 = {**st, 'thigh_l': (.12, -.12, 1), 'calf_l': (.02, -1, .02), 'foot_l': (.05, -.35, .95), 'thigh_r': (-.12, -1, -.1), 'calf_r': (-.02, -.12, -1), 'foot_r': (0, -.8, -.6), 'ball_r': (0, -1, .1), 'upperarm_r': (-.2, -.45, .85), 'lowerarm_r': (.25, .35, .9), 'hand_r': (.1, .2, .95), 'upperarm_l': (.3, -.75, .55), 'lowerarm_l': (-.35, .3, .85), 'hand_l': (-.3, .3, .9)}
hand('propose', [(0, P(**rl)), (.9, P(hip=(0, .52, 0), bend=(0, 4, 0), look=(0, -18, 0), **{**kn1, 'lowerarm_r': (.2, -.3, .9)})), (1.6, P(hip=(0, .515, 0), bend=(0, 2, 0), look=(0, -26, 0), **kn1)), (1.8, P(hip=(0, .515, 0), bend=(0, 2, 0), look=(0, -26, 0), **kn1))])
hu = {**rl, 'upperarm_l': (.55, .55, .35), 'lowerarm_l': (.12, 1, .1), 'hand_l': (0, 1, .1), 'upperarm_r': (-.55, .55, .35), 'lowerarm_r': (-.12, 1, .1), 'hand_r': (0, 1, .1)}
lp('handsup', P(**hu), P(bend=(0, 3, 0), **hu), 1.0, gr='const')
pick = {**st, 'thigh_l': (.15, -.75, .7), 'calf_l': (.05, -.8, -.6), 'thigh_r': (-.15, -.75, .7), 'calf_r': (-.05, -.8, -.6), 'upperarm_r': (-.2, -.6, .8), 'lowerarm_r': (.05, -.75, .65)}
hand('take', [(0, P(**rl)), (.4, P(hip=(0, .93, 0), bend=(0, 8, 0), **{**rl, 'upperarm_r': (-.2, -.35, .92), 'lowerarm_r': (.05, .05, 1), 'hand_r': (0, 0, 1)})), (.6, P(hip=(0, .93, 0), bend=(0, 8, 0), **{**rl, 'upperarm_r': (-.2, -.35, .92), 'lowerarm_r': (.05, .05, 1), 'hand_r': (0, 0, 1)})), (1.0, P(**rl))], gr='const')
lp('sleepsit', P(body=(0, -4, 0), hip=(0, .5, 0), look=(0, 30, 14), **relax), P(body=(0, -4, 0), hip=(0, .5, 0), bend=(0, 3, 0), look=(0, 34, 14), **relax), 2)
O = b''; M = {}
for n, (q, h, loop, ev) in C.items():
    F = len(q); M[n] = [len(O), F, int(loop), round(ev, 3)]; O += np.concatenate([np.round(h * 8000).clip(-32767, 32767), np.round(q.reshape(F, -1) * 32767)], 1).astype('<i2').tobytes()
json.dump(M, open(OUT + 'anim.json', 'w'), separators=(',', ':')); open(OUT + 'anim.bin', 'wb').write(O); print(len(O) // 1024, 'KB', sum(v[1] for v in M.values()), 'frames')
