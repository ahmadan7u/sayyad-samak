# نسخ خفيفة من صور الشخصيات للتلفونات الضعيفة (نص القياس). كل قناة لحالها لأنه الشفافية هون مش شفافية
import glob, os, sys; from PIL import Image
D='/home/user/nafas/assets/ch/'
for f in sorted(glob.glob(D+'*.webp')):
    n=os.path.basename(f)[:-5]
    if n.endswith('_s') or n.endswith('_n'): continue
    i=Image.open(f).convert('RGBA'); s=(i.width//2,i.height//2); o=Image.merge('RGBA',[c.resize(s,Image.LANCZOS) for c in i.split()]); o.save(D+n+'_s.webp',quality=86,alpha_quality=88,exact=True,method=6); print(n,s,os.path.getsize(D+n+'_s.webp')//1024,'KB',end=' | ')
