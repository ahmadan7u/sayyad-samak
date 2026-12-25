# لمسات أخيرة على صور الشخصيات (مرة وحدة بعد mkppl.sh): قماش التنورة سادة، وتنعيم جلد الجسم اللي تحت الملابس
import sys, glob
from PIL import Image, ImageFilter
import numpy as np
for f in sorted(glob.glob('/home/user/hayat/assets/ch/*.webp')):
    im = Image.open(f).convert('RGBA'); W, H = im.size; k = W / 2048; t = f.split('/')[-1][:2]
    b = tuple(int(v * k) for v in (165, 85, 632, 760)); r, g, bl, a = im.split(); rgb = Image.merge('RGB', (r, g, bl)); rgb.paste(rgb.crop(b).filter(ImageFilter.GaussianBlur(26 * k)), b[:2])
    if t in ('l1', 'n6'):
        c = {'l1': (44, 58, 88), 'n6': (92, 78, 58)}[t]; s = tuple(int(v * k) for v in (1731, 322, 2048, 702)); q = np.asarray(rgb.crop(s)).astype('float32'); m = q.mean(2, keepdims=True); rng = np.random.default_rng(3); n = rng.normal(0, 3, m.shape); yy = np.arange(m.shape[1])[None, :, None]; o = np.array(c) * (1 + .05 * np.sin(yy * .9)) + n + (m - m.mean()) * .05; rgb.paste(Image.fromarray(o.clip(0, 255).astype('uint8')), s[:2])
    Image.merge('RGBA', (*rgb.split(), a)).save(f, quality=88, method=5, exact=True)
