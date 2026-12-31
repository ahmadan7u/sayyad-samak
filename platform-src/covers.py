# أغلفة الألعاب من لقطاتها: shots/*.jpg -> src/hub/*.webp، وأيقونة المنصة
from PIL import Image
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
crop={'koora':(.16,0,.78,.92),'dodge':(.25,.1,.87,.86),'hayat':(.2,0,.82,.78),'ana-hon':(.1,.12,.82,.92),'nafas':(.10,0,.92,.90)}
for n,(a,b,c,d) in crop.items():
    im=Image.open(f'{D}/shots/{n}.jpg').convert('RGB'); w,h=im.size; im=im.crop((int(a*w),int(b*h),int(c*w),int(d*h)))
    if im.width>1000: im=im.resize((1000,round(im.height*1000/im.width)),Image.LANCZOS)
    im.save(f'{D}/src/hub/{n}.webp',quality=80,method=6); print(n,im.size)
for n in crop: # أيقونات الاختصارات
    im=Image.open(f'{D}/shots/{n}.jpg').convert('RGB'); s=min(im.size); x=(im.width-s)//2; im.crop((x,0,x+s,s)).resize((192,192),Image.LANCZOS).save(f'{D}/src/hub/s-{n}.png')
import sys
if len(sys.argv)>1: # مجلد صور tiles.py
    T=sys.argv[1]
    for f in os.listdir(T):
        if f=='icon.png':
            for z in(192,512): Image.open(f'{T}/{f}').convert('RGB').resize((z,z),Image.LANCZOS).save(f'{D}/src/hub/app-{z}.png')
        elif f.endswith('.png'): Image.open(f'{T}/{f}').convert('RGB').save(f'{D}/src/hub/t/{f[:-4]}.webp',quality=82,method=6)
