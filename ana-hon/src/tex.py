# خامات اللعبة: كل خامة 512 بتتكرر بدون حد باين. الناتج شريط واحد tex.webp
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
S=512; rng=np.random.default_rng(7)
def noise(oct0=4,octs=6,p=.55,seed=0):
    r=np.random.default_rng(seed); o=np.zeros((S,S)); a=1;t=0
    for k in range(octs):
        n=oct0*2**k
        if n>S: break
        g=r.random((n,n)); g=np.pad(g,3,mode='wrap'); c=(np.arange(S)+.5)/S*n+2.5; X,Y=np.meshgrid(c,c); o+=a*map_coordinates(g,[Y,X],order=3); t+=a;a*=p
    o/=t; return (o-o.min())/(o.max()-o.min())
def G(a,s): return gaussian_filter(a,s,mode='wrap')
def relief(h,k=1.0,lx=-.5,ly=-.8):   # ظل خفيف محفور بالخامة
    dx=np.roll(h,-1,1)-np.roll(h,1,1); dy=np.roll(h,-1,0)-np.roll(h,1,0); return 1+k*(-dx*lx-dy*ly)*-1
def lerp(a,b,t): return a+(b-a)*t[...,None]
def col(*c): return np.array(c,float)/255
def warp(img,seed,amt):
    a,b=(noise(6,4,.5,seed)-.5)*amt,(noise(6,4,.5,seed+1)-.5)*amt; y,x=np.mgrid[:S,:S]
    return map_coordinates(img,[y+a,x+b],order=1,mode='wrap')
L=[]; HH=[]
def add(rgb,a=None,H=None,k=1.0):   # H ارتفاع بوحدة البكسل، k قوة النتوء
    HH.append((np.zeros((S,S)) if H is None else H*k)); a=np.ones((S,S)) if a is None else a; L.append(np.dstack([np.clip(rgb,0,1),np.clip(a,0,1)]))
# 0 حجر مدقوق بصفوف
def masonry(rows,jw,seed,rough):
    r=np.random.default_rng(seed); idm=np.zeros((S,S)); d=np.full((S,S),99.); hs=r.uniform(.8,1.25,rows); hs=np.round(np.cumsum(hs)/hs.sum()*S).astype(int); y0=0; i=0
    for y1 in hs:
        n=r.integers(4,7); ws=r.uniform(.65,1.4,n); xs=np.round(np.cumsum(ws)/ws.sum()*S).astype(int); off=r.integers(0,S); x0=0
        for x1 in xs:
            X=(np.arange(x0,x1)+off)%S; yy=np.arange(y0,y1); dx=np.minimum(np.arange(x1-x0)+.5,x1-x0-np.arange(x1-x0)-.5); dy=np.minimum(yy-y0+.5,y1-yy-.5)
            # زوايا مدوّرة
            D=np.minimum(dx[None],dy[:,None]); cr=9; q=np.maximum(cr-dx[None],0)**2+np.maximum(cr-dy[:,None],0)**2; D=np.minimum(D,cr-np.sqrt(q)); idm[np.ix_(yy,X)]=r.random(); d[np.ix_(yy,X)]=D; x0=x1; i+=1
        y0=y1
    d=warp(d,seed+3,7); idm=warp(idm,seed+3,7); n1=noise(8,6,.6,seed+5); n2=noise(32,4,.6,seed+6)
    h=np.clip((d-jw)/6,0,1); joint=1-np.clip((d-jw*.6)/2.5,0,1); H=h*5+(n2-.5)*rough*h+G(rng.random((S,S)),1)*1.6*h
    return h,joint,idm,n1,n2,H
h,j,idm,n1,n2,H=masonry(7,2.4,11,4.5)
b=lerp(col(214,196,162),col(178,158,126),idm); b=lerp(b,col(226,206,168),np.clip(n1*1.6-.8,0,1)*.6); b=lerp(b,col(150,136,110),np.clip(n2*2-1.15,0,1)*.7); b*= (.88+.24*idm)[...,None]; b=lerp(b,col(138,122,98),j*.75); gr_=noise(5,5,.6,91); b=lerp(b,b*col(170,150,118),np.clip(gr_*2-.9,0,1)*.7); b*=(.92+.16*noise(64,3,.7,92))[...,None]; add(b*relief(H,.03)[...,None],H=H+h*3,k=.9)
# 1 قصارة قديمة
n1,n2,n3=noise(3,7,.55,21),noise(12,5,.6,22),noise(64,3,.6,23); cr=np.clip(1-np.abs(noise(5,5,.5,24)-.5)*60,0,1)*np.clip(n1*3-1.6,0,1)
b=lerp(col(232,222,200),col(206,190,160),np.clip(n1*1.8-.6,0,1)); b=lerp(b,col(176,156,124),np.clip(n2*2.6-1.7,0,1)*.7); b=lerp(b,col(120,104,84),cr*.6); add(b*relief(n2*5+n3*3-cr*3,.04)[...,None],H=n2*9+n3*3.5-cr*4)
# 2 صخر
n1,n2=noise(3,8,.6,31),noise(9,6,.62,32); st=np.abs(noise(4,6,.55,33)-.5)*2; ck=np.clip(1-st*16,0,1); ck2=np.clip(1-np.abs(n2-.5)*22,0,1)*.6; b=lerp(col(150,140,122),col(104,97,88),n1); b=lerp(b,col(178,164,138),np.clip(n2*2-1,0,1)*.7); b=lerp(b,col(62,56,50),np.clip(ck+ck2,0,1)*.55); add(b*relief(n1*22+n2*14-ck*4,.035)[...,None],H=n1*46+n2*30+noise(40,4,.6,34)*7-ck*7)
# 3 بلاط حجر
def voro(n,seed):
    r=np.random.default_rng(seed); g=int(np.sqrt(n)); p=(np.stack(np.meshgrid(np.arange(g),np.arange(g)),-1).reshape(-1,2)+r.uniform(.12,.88,(g*g,2)))/g*S; P=np.concatenate([p+[a*S,b_*S] for a in(-1,0,1) for b_ in(-1,0,1)]); ids=np.tile(np.arange(len(p)),9); y,x=np.mgrid[:S,:S]; D,I=cKDTree(P).query(np.stack([x.ravel(),y.ravel()],1),k=2); A,B=P[I[:,0]],P[I[:,1]]; e=np.abs((D[:,1]**2-D[:,0]**2)/(2*np.linalg.norm(A-B,axis=1))); return e.reshape(S,S),r.random(len(p))[ids[I[:,0]]].reshape(S,S)
e,idm=voro(81,41); e=warp(e,42,5); n1=noise(16,5,.6,43); hh=np.clip((e-2)/6,0,1); b=lerp(col(186,170,142),col(142,130,110),idm); b*=(.86+.28*n1)[...,None]; b=lerp(b,col(104,90,70),(1-np.clip((e-.5)/2.5,0,1))*.85); b=lerp(b,b*col(190,172,146),np.clip(noise(6,5,.6,44)*2-.8,0,1)*.8); add(b*relief(hh*5+n1*3,.03)[...,None],H=hh*8+n1*7+idm*2+noise(48,4,.6,45)*3)
# 4 تراب
e,idm=voro(400,51); n1,n2=noise(4,7,.6,52),noise(24,4,.6,53); peb=(idm>.72)*np.clip((e-2.5)/4,0,1); b=lerp(col(158,126,88),col(122,94,64),n1); b=lerp(b,col(182,154,114),np.clip(n2*2-1,0,1)*.6); b=lerp(b,col(188,172,146),peb*.75); add(b*relief(n1*8+n2*6+peb*5,.04)[...,None],H=n1*14+n2*11+peb*9+noise(64,3,.6,54)*4)
# 5 عشب أرضي
def blades(n,ln,seed,cs,bg):
    im=Image.new('RGB',(S,S),bg); d=ImageDraw.Draw(im); r=np.random.default_rng(seed)
    for i in range(n):
        x,y=r.uniform(0,S,2); a=r.uniform(0,2*np.pi); l=r.uniform(.5,1)*ln; c=np.array(cs[r.integers(len(cs))])*r.uniform(.6,1.15); c=tuple(np.clip(c,0,255).astype(int)); x2,y2=x+np.cos(a)*l,y+np.sin(a)*l
        for ox in(-S,0,S):
            for oy in(-S,0,S): d.line([x+ox,y+oy,x2+ox,y2+oy],fill=c,width=int(r.integers(1,4)))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(.6))).astype(float)/255
g=blades(11000,20,61,[(88,100,56),(112,114,66),(70,86,46),(150,138,92),(112,102,66)],(52,52,32)); n1=noise(4,5,.6,62); add(g*(.75+.5*n1)[...,None],H=G(g.mean(2),.7)*17+n1*8)
# 6 خشب
y,x=np.mgrid[:S,:S]; pl=6; w=S/pl; pi=(x//w).astype(int); px=np.minimum(x%w,w-x%w); g=np.stack([zoom(rng.random((16,64)),(32,8),order=1,mode='wrap') for _ in range(1)])[0]; gr=G(rng.random((S,S)),(22,.8)); gr=(gr-gr.min())/(gr.max()-gr.min()); t=rng.random(pl)[pi]; b=lerp(col(132,96,62),col(94,66,42),gr); b*=(.78+.4*t)[...,None]; jn=np.clip(1-(px-.8)/2,0,1); b=lerp(b,col(30,20,14),jn*.9); add(b*relief(gr*10+np.clip(px/3,0,1)*3,.04)[...,None],H=gr*16+np.clip(px/3,0,1)*6)
# 7 لحا زيتون
n1=noise(4,6,.6,71); f=G(rng.random((S,S)),(14,2)); f=(f-f.min())/(f.max()-f.min()); f=warp(f,72,40); b=lerp(col(74,64,54),col(150,136,116),np.clip(f*1.8-.4,0,1)); add(b*(.75+.5*n1)[...,None]*relief(f*16,.05)[...,None],H=f*30+n1*8)
# 8 ورق زيتون، 9 مجنونة (وردي)، 10 أوراق كثيفة / سرو
def leaves(n,seed,cs,l,wd,flower=None,bias=0,edge=.5):
    K=2; im=Image.new('RGBA',(S*K,S*K),(0,0,0,0)); d=ImageDraw.Draw(im); r=np.random.default_rng(seed); 
    for i in range(n):
        rr=np.sqrt(r.random())*.47; a=r.uniform(0,2*np.pi); cx,cy=(.5+rr*np.cos(a))*S*K,(.5+rr*np.sin(a))*S*K; t=r.uniform(0,2*np.pi) if not bias else -np.pi/2+r.normal(0,.5); L_=l*K*r.uniform(.7,1.2); W=wd*K*r.uniform(.8,1.2); u=np.array([np.cos(t),np.sin(t)]); v=np.array([-u[1],u[0]]); c=np.array(cs[r.integers(len(cs))])*r.uniform(.7,1.15)*(.55+.45*i/n); c=np.clip(c,0,255).astype(int)
        p=[tuple(np.array([cx,cy])+u*L_*s+v*W*o) for s,o in((-.5,0),(-.2,.42),(.15,.5),(.5,0),(.15,-.5),(-.2,-.42))]; d.polygon(p,fill=(*c,255)); q=[p[0],p[3]]; d.line(q,fill=(*np.clip(c*1.25,0,255).astype(int),255),width=2)
        if flower and r.random()<.0: pass
    im=im.resize((S,S),Image.LANCZOS); a=np.asarray(im).astype(float)/255; m=a[...,3:]; c=a[...,:3]; bl=np.dstack([G(c[...,k]*m[...,0],6) for k in range(3)])/np.maximum(G(m[...,0],6),.02)[...,None]; return np.where(m>.3,c,np.clip(bl,0,1)),a[...,3]
add(*leaves(620,81,[(104,118,84),(134,146,112),(84,100,66),(160,168,140)],44,10))
add(*leaves(420,91,[(206,48,110),(232,78,140),(186,34,92),(240,120,160),(84,110,54)],34,24))
add(*leaves(900,101,[(44,62,38),(58,80,46),(36,52,32),(72,92,54)],40,8,bias=1))
# 11 تطريز: وحدات صلبان ونجوم على شبكة
U=64; g=np.zeros((U,U),int)
star=["...1.1...","..11.11..",".1.111.1.","11.121.11","..12221..","11.121.11",".1.111.1.","..11.11..","...1.1..."]
for oy,ox in((3,3),(3,19),(3,35),(3,51)): 
    for a,row in enumerate(star):
        for b_,c in enumerate(row):
            if c!='.': g[oy+a+2,ox+b_]=int(c)
for x in range(U):
    k=abs((x%8)-4); g[18-k//1,x]=3; g[19-k,x]=1; g[24,x]=1 if x%2 else 2; g[0,x]=2; g[26,x]=2
tree=["....1....","...111...","....3....","..11311..",".1..3..1.","..11311..",".1..3..1.","....3....","...131..."]
for ox in range(3,U,16):
    for a,row in enumerate(tree):
        for b_,c in enumerate(row):
            if c!='.': g[30+a,ox+b_]=int(c)
for x in range(U):
    k=abs((x%8)-4); g[45-k,x]=1; g[46-k,x]=2; g[50,x]=2 if x%2 else 1
pal=np.array([col(26,24,34),col(196,34,52),col(232,176,72),col(52,132,112)]); q=S//U; big=np.kron(g,np.ones((q,q),int)); b=pal[big]; yy,xx=np.mgrid[:S,:S]; u,v=(xx%q)-q/2+.5,(yy%q)-q/2+.5; th=np.minimum(np.abs(u-v),np.abs(u+v))<1.8; b=np.where((big>0)[...,None]&~th[...,None],b*.55,b); b*=(.85+.3*G(rng.random((S,S)),.7))[...,None]; add(b,H=np.where(th,2.5,0)*(big>0)+G(rng.random((S,S)),.7)*3)
# 12 فسيفساء نجوم مثمّنة
y,x=np.mgrid[:S,:S]; T_=128; u=(x%T_)-T_/2+.5; v=(y%T_)-T_/2+.5; sq=np.maximum(np.abs(u),np.abs(v)); di=(np.abs(u)+np.abs(v))/1.41421; st=np.minimum(np.maximum(sq,di)*0+np.where(sq<di,sq,di),999); star=np.minimum(sq,di)-46; inner=np.maximum(sq,di)-30; core=np.hypot(u,v)-12
b=np.empty((S,S,3)); b[:]=col(38,92,104); b[star<0]=col(222,206,170); b[inner<0]=col(196,120,44); b[core<0]=col(30,58,78)
for f_ in(star,inner,core): b[np.abs(f_)<1.7]=col(52,42,34)
e,idm=voro(1600,121); b*=(.8+.3*idm)[...,None]; b=lerp(b,col(60,52,42),(1-np.clip((e-.3)/1.4,0,1))*.55); n1=noise(5,5,.6,122); b=lerp(b,col(120,108,86),np.clip(n1*1.8-1,0,1)*.6); add(b,H=np.clip((e-.3)/2,0,1)*3.5+idm*1.5+n1*5)
# خريطة النتوء: ثلاث أعمدة رمادية (ميل x، ميل y، ارتفاع) حتى ضغط webp ما يخرّب الألوان
rows=[]
for H in HH:
    H=G(H,.6); dx=(np.roll(H,-1,1)-np.roll(H,1,1))/2; dy=(np.roll(H,-1,0)-np.roll(H,1,0))/2; q=1/np.sqrt(1+dx*dx+dy*dy); h=(H-np.percentile(H,1))/max(1e-6,np.percentile(H,99)-np.percentile(H,1)) if H.any() else H+.5
    rows.append(np.concatenate([-dx*q*.5+.5,-dy*q*.5+.5,h],1))
Image.fromarray((np.concatenate(rows,0)*255).clip(0,255).astype('u1')).save('../assets/nrm.webp',quality=60,method=4)
im=np.concatenate(L,0); print(im.shape)
Image.fromarray((im*255).astype('u1'),'RGBA').save('../assets/tex.webp',quality=86,method=4,alpha_quality=80)
o=Image.new('RGB',(4*256,3*256),(120,0,120))
for i,l in enumerate(L):
    t=Image.fromarray((l*255).astype('u1'),'RGBA').resize((256,256)); o.paste(t,(i%4*256,i//4*256),t)
o.save('../shots/tex.jpg',quality=88)
