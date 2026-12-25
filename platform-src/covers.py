# أغلفة الألعاب من لقطاتها: shots/*.jpg -> src/hub/*.webp، وأيقونة المنصة
from PIL import Image, ImageDraw
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
crop={'koora':(.12,.12,.93,1),'dodge':(0,0,1,1),'hayat':(0,0,1,1),'ana-hon':(.02,.04,1,1)}
for n,(a,b,c,d) in crop.items():
    im=Image.open(f'{D}/shots/{n}.jpg').convert('RGB'); w,h=im.size; im=im.crop((int(a*w),int(b*h),int(c*w),int(d*h)))
    if im.width>1000: im=im.resize((1000,round(im.height*1000/im.width)),Image.LANCZOS)
    im.save(f'{D}/src/hub/{n}.webp',quality=80,method=6); print(n,im.size)
S=1024; k=Image.new('RGB',(S,S),'#3b0a1e')
def heart(cx,cy,r,col):
    m=Image.new('L',(S,S),0); g=ImageDraw.Draw(m); import math
    g.polygon([(cx+r*16*math.sin(t/60)**3/16, cy-r*(13*math.cos(t/60)-5*math.cos(t/30)-2*math.cos(t/20)-math.cos(t/15))/16) for t in range(377)],fill=255)
    k.paste(col,(0,0),m); return m
from PIL import ImageChops
a=heart(415,505,225,'#3d9bff'); b=heart(609,505,225,'#ff5c9a'); k.paste('#ffc23d',(0,0),ImageChops.multiply(a,b))
for z in (192,512): k.resize((z,z),Image.LANCZOS).save(f'{D}/src/hub/icon-{z}.png')
