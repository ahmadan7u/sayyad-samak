# خامات اللعبة: 16 طبقة من خاماتنا المرسومة بالكود + ورق شجر وعشب
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
A='/home/user/ref/hayat/assets/'; im=Image.open(A+'tex.webp').convert('RGBA'); S=512
P=[7,8,9,10,5,4,6,11,12,20,21,26,13,0,27,3]; o=Image.new('RGB',(S,S*16))
for i,p in enumerate(P):
    t=im.crop((0,p*S,S,p*S+S)).convert('RGB')
    if i==0: # عشب ناشف شوي، أفتح
        a=np.asarray(t).astype('f4'); l=a@[.3,.59,.11]; a=a*.62+(l[...,None]*np.array([1.18,1.06,.62]))*.38; t=Image.fromarray(np.clip(a*1.02,0,255).astype('u1'))
    if i==14: rng=np.random.default_rng(4); n=rng.normal(0,1,(S,S)); n=np.asarray(Image.fromarray(((n-n.min())/(n.max()-n.min())*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.2))).astype('f4'); n=(n-n.mean())/n.std()*5+238; t=Image.fromarray(np.clip(np.dstack([n]*3),0,255).astype('u1'))
    o.paste(t,(0,i*S))
o.save('../assets/tex.webp',quality=84,method=6); lf=Image.open(A+'leaf.webp').convert('RGBA'); L=Image.new('RGBA',(S,S*6))
for i in range(4): L.paste(lf.crop((0,i*S,S,i*S+S)),(0,i*S))
rng=np.random.default_rng(8)
def tuft(cols,n,h,seedhead):
    K=2; q=Image.new('RGBA',(S*K,S*K),(0,0,0,0)); d=ImageDraw.Draw(q); W=S*K
    for k in range(n):
        x=rng.uniform(.12,.88)*W; hh=rng.uniform(.45,1)*h*W; b=rng.uniform(-.28,.28)*hh; w=rng.uniform(5,11); c=np.array(cols[rng.integers(len(cols))])*rng.uniform(.8,1.15); pts=[];p2=[]
        for t in np.linspace(0,1,9): px=x+b*t*t; py=W-hh*t; ww=w*(1-t*.92); pts.append((px-ww,py)); p2.append((px+ww,py))
        d.polygon(pts+p2[::-1],fill=(*np.clip(c,0,255).astype(int),255))
        if seedhead and rng.random()<.35: d.ellipse([x+b-9,W-hh-40,x+b+9,W-hh+16],fill=(206,180,116,255))
    q=q.resize((S,S),Image.LANCZOS); a=np.asarray(q).astype('f4'); m=a[...,3:]/255; bl=np.asarray(q.filter(ImageFilter.GaussianBlur(9))).astype('f4'); c=np.where(m>.3,a[...,:3],np.clip(bl[...,:3]/np.maximum(bl[...,3:]/255,.03),0,255)); return Image.fromarray(np.dstack([c,a[...,3]]).clip(0,255).astype('u1'),'RGBA')
L.paste(tuft([(118,136,62),(146,150,76),(96,118,50),(172,160,92)],70,.86,1),(0,4*S)); L.paste(tuft([(190,164,96),(206,182,112),(168,144,82),(150,140,78)],64,.92,1),(0,5*S))
L.save('../assets/leaf.webp',quality=84,alpha_quality=86,method=6,exact=True)
sh=Image.new('RGB',(11*150,2*150)); 
for i in range(16): sh.paste(o.crop((0,i*S,S,i*S+S)).resize((150,150)),(i%11*150,i//11*150))
for i in range(6): t=L.crop((0,i*S,S,i*S+S)).resize((150,150)); sh.paste(t,((i+5)*150,150),t)
sh.save('/tmp/tx.png'); import os; print([os.path.getsize('../assets/'+f)//1024 for f in('tex.webp','leaf.webp')])
