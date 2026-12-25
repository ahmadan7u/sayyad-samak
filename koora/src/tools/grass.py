import numpy as np, math
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(5);S=1024;im=Image.new('L',(S,S),96);d=ImageDraw.Draw(im)
for i in range(52000):
    x,y=rng.random(2)*S;a=rng.normal(math.pi/2,.75);l=rng.uniform(8,26);c=int(np.clip(rng.normal(60+130*i/52000,26),15,255));w=2 if rng.random()<.6 else 1
    for ox in(-S,0,S):
        for oy in(-S,0,S):
            if -40<x+ox<S+40 and -40<y+oy<S+40: d.line([x+ox,y+oy,x+ox+math.cos(a)*l,y+oy+math.sin(a)*l],fill=c,width=w)
from scipy.ndimage import gaussian_filter as g
a=np.asarray(im.resize((512,512),Image.LANCZOS)).astype('f4')/255;b=g(rng.random((512,512)),18,mode='wrap');b=(b-b.mean())/b.std();c=g(rng.random((512,512)),60,mode='wrap');c=(c-c.mean())/c.std()
o=np.stack([a,np.clip(.5+b*.16,0,1),np.clip(.5+c*.16,0,1)],2);Image.fromarray((o*255).astype('u1')).save('/home/user/koora/assets/grass.webp',quality=78)
