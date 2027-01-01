# صور الخرائط: بتضغط اللي طلّعه gen.mjs، وبترسم خريطة الشاشة (ظل تلال، بحر بعمق، غابات، طرق، بيوت)
import numpy as np, json, gzip, sys
from PIL import Image, ImageDraw, ImageFilter
A='/home/user/nafas/assets/'; M=lambda n,s: np.fromfile('/tmp/m_%s.bin'%n,'u1').reshape(s,s)
ao=M('ao',2048); Image.fromarray(ao).save(A+'m_ao.webp',quality=72,method=6)
Image.fromarray(M('top',2048)).save(A+'m_top.webp',quality=78,method=6)
at=np.zeros((2048,3072),'u1')
for i,n in enumerate(['dirt','cob','asph','forest','field']): at[(i//3)*1024:(i//3)*1024+1024,(i%3)*1024:(i%3)*1024+1024]=M(n,1024)
Image.fromarray(at).save(A+'m_x.webp',quality=80,method=6)
# ---- خريطة الشاشة
b=gzip.open(A+'world.bin').read(); n=int.from_bytes(b[:4],'little'); J=json.loads(b[4:4+n]); G=json.load(open('/tmp/gen.json')); q=961*961; lo=np.frombuffer(b,'u1',q,4+n).astype('i4'); hi=np.frombuffer(b,'u1',q,4+n+q).astype('i4'); r=hi<<8|lo; d=((r>>1)^-(r&1)).reshape(961,961); H=np.cumsum(np.cumsum(d,0),1)*.02
S=2048; K=S/2400; h=np.asarray(Image.fromarray(H.astype('f4')).resize((S,S),Image.BICUBIC)); gy,gx=np.gradient(h,1/K); sh=np.clip(1-(gx*.75+gy*.75)*.95,.45,1.5); f=lambda n:np.asarray(Image.fromarray(M(n,1024)).resize((S,S),Image.BICUBIC)).astype('f4')/255
rng=np.random.default_rng(1); nz=np.asarray(Image.fromarray((rng.uniform(0,1,(256,256))*255).astype('u1')).resize((S,S),Image.BICUBIC)).astype('f4')/255-.5
t=np.clip(h/85,0,1)[...,None]; L=np.array([112,122,78.])*(1-t)+np.array([168,158,134.])*t; L=L*(1+nz[...,None]*.10); sl=np.hypot(gx,gy); k=np.clip((sl-.55)/.5,0,1)[...,None]; L=L*(1-k)+np.array([150,142,126.])*k; fi=f('field')[...,None]; L=L*(1-fi*.5)+np.array([158,146,88.])*fi*.5; di=np.clip((f('dirt')-.42)*3.4,0,1)[...,None]; L=L*(1-di*.55)+np.array([176,154,116.])*di*.55
be=np.clip((2.2-h)/1.0,0,1)[...,None]; L=L*(1-be)+np.array([206,190,146.])*be; fo=np.clip(f('forest')*1.25,0,1)[...,None]; L=L*(1-fo*.62)+np.array([58,80,46.])*fo*.62; L=L*sh[...,None]; a=np.asarray(Image.fromarray(ao).resize((S,S))).astype('f4')/255; L=L*(.62+.38*a[...,None])
w=np.clip(-h/9,0,1)[...,None]; sea=np.array([104,158,168.])*(1-w**.55)+np.array([38,74,98.])*w**.55; m=np.clip(h*3.2+.5,0,1)[...,None]; C=L*m+sea*(1-m); foam=np.exp(-((h+.1)/.30)**2)[...,None]*.35; C=C*(1-foam)+np.array([236,236,226.])*foam
im=Image.fromarray(np.clip(C,0,255).astype('u1')); Z=2; big=im.resize((S*Z,S*Z),Image.BICUBIC); D=ImageDraw.Draw(big); P=lambda x,z:((x+1200)*K*Z,(z+1200)*K*Z)
for ps in (0,1):
    for r in sorted(J['roads'],key=lambda r:0 if r['k']=='d' else 1 if r['k']=='c' else 2):
        p=[P(*q) for q in r['P']]; wd=r['w']*2*K*Z
        col={'a':((52,52,50),(214,208,192)),'c':((84,74,60),(200,186,158)),'d':((92,78,54),(190,166,122))}[r['k']][ps]; D.line(p,fill=col,width=int(wd+(5 if ps==0 else 0)),joint='curve')
        for e in (p[0],p[-1]): R=(wd+(5 if ps==0 else 0))/2; D.ellipse([e[0]-R,e[1]-R,e[0]+R,e[1]+R],fill=col)
for ps in (0,1):
    for k,x,z,yw,w,dd in G['homes']:
        c,s=np.cos(yw),np.sin(yw); e=0 if ps else 1.2; W,Dp=w/2+e,dd/2+e; pts=[P(x+a*W*c+b*Dp*s,z-a*W*s+b*Dp*c) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))]; ru=k=='ruin'; D.polygon(pts,fill=(40,38,34) if ps==0 else (150,142,128) if ru else (224,218,204) if k not in('ware','fact','hangar','barn','shed','barr') else (172,182,184))
big=big.resize((1536,1536),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,60,2)); big.save(A+'hud.webp',quality=80,method=6); big.save('/tmp/hud.jpg',quality=90)
import os; print([ (f,os.path.getsize(A+f)//1024) for f in ('world.bin','m_top.webp','m_ao.webp','m_x.webp','hud.webp','tex.webp','texh.webp')])
