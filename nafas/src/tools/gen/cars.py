# سيارات اللعبة من ملف سيارات حياتنا (OpenX Assets, CC BY 4.0): python cars.py <مجلد assets تبع hayat> <ملف الخروج> [full]
import sys, json, struct, gzip
src, out = sys.argv[1], sys.argv[2]; J = json.load(open(src + '/cars.json')); b = open(src + '/cars.bin', 'rb').read(); M = J['mesh']
names = []; full = len(sys.argv) > 3
for k in ['suv', 'pickup', 'van', 'teal']: names += [k + '_l', k + '_f', k + '_g', 'wl_' + k] + ([k, 'w_' + k] if full else [])
o = bytearray(); H = {}
for n in names:
    m = M[n]; v = b[m['o']:m['o'] + m['nv'] * 16]; i = b[m['io']:m['io'] + m['ni'] * 2]
    while len(o) % 4: o.append(0)
    a = len(o); o += v; c = len(o); o += i; H[n] = {'o': a, 'nv': m['nv'], 'io': c, 'ni': m['ni']}
h = json.dumps(H, separators=(',', ':')).encode(); h += b' ' * (-(len(h) + 4) % 4)
d = gzip.compress(struct.pack('<I', len(h)) + h + bytes(o), 9); open(out, 'wb').write(d); print(len(names), len(o), len(d))
