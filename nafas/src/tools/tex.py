# خامات اللعبة من صور حقيقية (ambientCG، رخصة CC0): 24 طبقة لون + خريطة ارتفاع، ومعها ورق الشجر (بيضل نفسه)
# الصور الأصلية: /tmp/cg/NAME_c.jpg و NAME_h.jpg (أسماء الخامات مكتوبة تحت)
import numpy as np, os, sys
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS=None
S=512; A='/home/user/nafas/assets/'; C='/tmp/cg/'
def rd(n,t='c',s=S):
    p=C+n+'_'+t+'.jpg'; 
    if not os.path.exists(p): return None
    im=Image.open(p); im=im.convert('RGB') if t=='c' else im.convert('I;16' if im.mode.startswith('I') else 'L').convert('L') if im.mode!='L' else im
    return np.asarray(im.resize((s,s),Image.LANCZOS)).astype('f4')/255
LW=np.array([.3,.59,.11],'f4')
def lum(a): return a@LW
def norm(a,mean,k=1.,sat=1.):
    l=lum(a)[...,None]; a=l+(a-l)*sat; m=a.mean((0,1)); a=(a-m)*k+m; return np.clip(a/np.maximum(m,1e-3)*np.array(mean,'f4'),0,1)
def blur(a,r): # ضبابية بتلف على الحواف
    q=np.pad(a,[(64,64),(64,64)]+([(0,0)] if a.ndim==3 else []),mode='wrap'); im=Image.fromarray((np.clip(q,0,1)*255).astype('u1')).filter(ImageFilter.GaussianBlur(r)); return (np.asarray(im).astype('f4')/255)[64:-64,64:-64]
def flat(a,r=40): l=lum(a); b=blur(l,r); return a*(l.mean()/np.maximum(b,.05))[...,None] # شيل بقع الإضاءة الكبيرة عشان ما يبين التكرار
def hn(h): h=h-h.mean(); return np.clip(.5+h/(h.std()*5.2),0,1)
def H(n,a): h=rd(n,'h'); return hn(h if h is not None else lum(a))
rng=np.random.default_rng(3); L=[]
def add(c,h): L.append((np.clip(c,0,1),np.clip(h,0,1)))
def ph(n,mean,k=1.,sat=1.,f=1): a=rd(n); a=flat(a) if f else a; add(norm(a,mean,k,sat),H(n,a))
g1,g2=flat(rd('Ground037')),flat(rd('Grass004')); add(norm(g1,(.41,.42,.235),1.05,.92)*.62+norm(g2,(.37,.41,.20),1.,.9)*.38,H('Ground037',g1)*.55+H('Grass004',g2)*.45) #0
ph('Ground080',(.84,.75,.58),1.5,.8) #1 رمل
ph('Rocks011',(.60,.545,.465),1.25,.9) #2 صخر
d,gr=flat(rd('Ground054')),rd('Gravel023'); m=np.clip((blur(lum(rd('Ground023')),2)-.40)*6,0,1)[...,None]; c=norm(d,(.60,.485,.35),2.2,.9); c=c*(1-m*.55)+norm(gr,(.56,.48,.38),.9,.6)*m*.55; add(c,hn(rd('Ground054','h'))*.5+H('Gravel023',gr)*.5*m[...,0]+.25*(1-m[...,0])) #3 تراب وحصى
ph('Bricks076A',(.81,.735,.60),1.18,.75) #4 حجر مدقوق
p,q=rd('Plaster001'),rd('PaintedPlaster017'); add(norm(p*.5+q*.5,(.875,.85,.80),1.5,.7),H('PaintedPlaster017',q)*.6+H('Plaster001',p)*.4) #5 قصارة
a=rd('Concrete034'); s=rd('Concrete016'); add(norm(norm(a,(.66,.65,.62),1.6,.6)*(.55+.45*lum(s)[...,None]/lum(s).mean()),(.66,.65,.62)),H('Concrete034',a)) #6
# 7 قرميد مقبّب: الشكل محسوب واللون من صورة قرميد حقيقية
t=rd('RoofingTiles006',s=S); nx,ny=10,6; yy,xx=np.mgrid[0:S,0:S]/S; u=xx*nx; v=yy*ny; iu,iv=np.floor(u).astype(int),np.floor(v).astype(int); fu,fv=u-iu,v-iv; up=np.sqrt(np.clip(1-((fu-.5)/.52)**2,0,1)); vall=np.clip(1-up,0,1); hh=up*.72+.28*(1-fv); 
ox=rng.integers(0,S,(ny,nx)); oy=rng.integers(0,S,(ny,nx)); px=(ox[iv%ny,iu%nx]+(fu*46).astype(int))%S; py=(oy[iv%ny,iu%nx]+(fv*80).astype(int))%S; c=t[py,px]; tint=rng.uniform(.91,1.07,(ny,nx,1))*np.stack([np.ones((ny,nx)),rng.uniform(.96,1.05,(ny,nx)),rng.uniform(.94,1.07,(ny,nx))],-1); c=c*tint[iv%ny,iu%nx]; sh=(.42+.62*up)*(1-.5*np.clip((fv-.86)/.14,0,1)); c=norm(c*sh[...,None],(.60,.345,.235),1.,.95); add(c,hh) 
ph('Planks037A',(.56,.445,.33),1.1,.72,0) #8 خشب
mc,ms=rd('CorrugatedSteel007A'),rd('CorrugatedSteel005'); mh=rd('CorrugatedSteel007A','h'); hh=hn(mh); gx=np.roll(hh,-2,1)-np.roll(hh,2,1); gy=np.roll(hh,-2,0)-np.roll(hh,2,0); print('metal grad x/y',np.abs(gx).mean(),np.abs(gy).mean()); c=norm(mc,(.64,.64,.64),1.6,.1)*(.50+.50*lum(ms)[...,None]/lum(ms).mean())*(.80+.34*hh[...,None]); add(norm(c,(.63,.63,.635),1.,1.),hh) #9
ph('PavingStones070',(.56,.515,.445),1.05,.7) #10
ph('Bark014',(.50,.42,.335),1.1,.6) #11
ph('Planks012',(.60,.44,.29),1.15,1.) #12
ph('Asphalt012',(.315,.315,.315),1.25,.12) #13
n=rng.normal(0,1,(S,S)).astype('f4'); n=blur(np.clip(.5+n*.16,0,1),1.1); n=(n-n.mean())/n.std(); w=lum(rd('Fabric026')); w=(w-blur(w,6)); w/=w.std(); add(np.repeat((.93+n*.012+w*.012)[...,None],3,2),.5+w*.1) #14
ph('PavingStones128',(.69,.645,.57),.9,.8) #15
ph('Bricks059',(.60,.43,.35),.9,.85) #16
ph('Bricks084',(.77,.705,.575),1.15,.95) #17
ph('Rust004',(.50,.315,.21),1.5,.8) #18
ph('Ground023',(.45,.37,.28),1.05,.9) #19
a=np.rot90(rd('ThatchedRoof001A')).copy(); add(norm(flat(a),(.74,.62,.38),1.35,1.3),np.rot90(H('ThatchedRoof001A',a))) #20
yy,xx=np.mgrid[0:S,0:S]/S-.5; r=np.hypot(xx,yy)*(1+.03*np.sin(np.arctan2(yy,xx)*3+1)+.02*np.sin(np.arctan2(yy,xx)*7)); nn=blur(rng.uniform(0,1,(S,S)).astype('f4'),5); ring=.5+.5*np.sin((r+nn*.05)*150); ra=np.sin(np.arctan2(yy,xx)*41+nn*9)*.5+.5; c=np.array([.80,.655,.455])*(.84+.16*ring[...,None])*(.95+.06*ra[...,None])*(1-.25*np.clip((.06-r)/.06,0,1)[...,None]); add(c,ring*.4+.3) #21
ph('Rock030',(.575,.53,.47),1.3,.7) #22
ph('Grass004',(.375,.43,.20),1.05,.95) #23
o=np.concatenate([(x[0]*255).astype('u1') for x in L]); h=np.concatenate([(x[1]*255).astype('u1') for x in L]); print(len(L),o.shape)
Image.fromarray(o).save(A+'tex.webp',quality=int(sys.argv[1]) if len(sys.argv)>1 else 76,method=6); Image.fromarray(h).save(A+'texh.webp',quality=58,method=6)
for i,x in enumerate(L): print(i,x[0].mean((0,1)).round(2),end=' ')
print([os.path.getsize(A+f)//1024 for f in ('tex.webp','texh.webp')])
# ورقة معاينة: كل طبقة مكررة مرتين عشان يبين التكرار
W=8; T=250; sh=Image.new('RGB',(W*T,3*T))
for i,x in enumerate(L): k=Image.fromarray((np.tile(x[0],(2,2,1))*255).astype('u1')).resize((T,T),Image.LANCZOS); sh.paste(k,(i%W*T,i//W*T))
sh.save('/tmp/cgs/tx.jpg',quality=90)
