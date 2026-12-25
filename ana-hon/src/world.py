# بناء الجزيرة: أرض + عمارة + أشجار + إضاءة محسوبة بأشعة حقيقية. الناتج world.bin + world.json + light.webp
import numpy as np, math, json, sys, time
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
import trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
T0=time.time(); rng=np.random.default_rng(12)
HAR,HUB,MILL,TOWN,VAL,CAS,LIG=0,1,2,3,4,5,6
MAS,PLA,ROC,COB,DIR,GRA,WOO,BAR,LEA,BOU,CYP,TAT,MOS=range(13)
# ================= الأرض =================
CS=1.5; N=240; X0=-CS*(N-1)/2; ax=X0+np.arange(N)*CS; GX,GZ=np.meshgrid(ax,ax)   # [z,x]
def fbm(sc,octs,seed):
    r=np.random.default_rng(seed); o=np.zeros((N,N)); a=1;t=0
    for k in range(octs):
        n=int(sc*2**k)+4; g=r.random((n+4,n+4)); c=(np.arange(N)+.5)/N*sc*2**k+1.5; X,Y=np.meshgrid(c,c); o+=a*map_coordinates(g,[Y,X],order=3); t+=a; a*=.5
    return o/t*2-1
ss=lambda a,b,x: (lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
n1,n2=fbm(4,5,1),fbm(12,4,2); R=np.hypot(GX*.98,GZ*1.02); shore=138+n1*24; land=ss(0,34,shore-R)
h=-5+land*8.2+n1*2.0*land+n2*.7*land
def hill(cx,cz,r,H,flat=.0,p=1.0):
    global h; d=np.hypot(GX-cx,GZ-cz)+n2*3; t=1-ss(flat,r,d); h=np.where(t>0,np.maximum(h,h*(1-t**p)+H*t**p),h)
def flat(cx,cz,r0,r1,H):
    global h; t=1-ss(r0,r1,np.hypot(GX-cx,GZ-cz)); h=h*(1-t)+H*t
def rect(x0,x1,z0,z1,H,s=1.5):
    global h; d=np.maximum(np.maximum(x0-GX,GX-x1),np.maximum(z0-GZ,GZ-z1)); t=1-ss(0,s,d); h=h*(1-t)+H*t
hill(-100,-4,50,21,12,1.15)
tz=1-ss(30,52,np.hypot(GX+100,GZ+4)); st=2.3; q=h/st; f=q-np.floor(q); hq=(np.floor(q)+ss(.72,1,f)+f*.12)*st; TERR=(tz>.15)&(h>4)&(h<19.5); h=np.where(TERR,h*(1-tz)+hq*tz,h)
hill(-64,-78,50,17,30,.8); hill(46,-52,46,8.5,30); hill(102,6,32,17,20,.6); hill(0,-112,24,17,17,.55)
hill(118,-46,22,9,4); hill(28,78,1,0)
flat(0,30,17,24,5.0); flat(46,-52,30,44,8.5); flat(102,6,19,23,17); flat(0,-112,15,18,17); flat(-100,-6,10,15,20.6); flat(-66,-78,14,18,4.2)
mask=np.zeros((N,N))      # الطرق
def path(P,w,soft=3.0,k=1.0):
    global h,mask
    P=np.array(P,float); best=np.full((N,N),1e9); H=np.zeros((N,N))
    for a,b in zip(P[:-1],P[1:]):
        d=b-a; L=d[0]**2+d[2]**2; t=np.clip(((GX-a[0])*d[0]+(GZ-a[2])*d[2])/L,0,1); D=np.hypot(GX-a[0]-t*d[0],GZ-a[2]-t*d[2]); m=D<best; best[m]=D[m]; H[m]=(a[1]+t*d[1])[m]
    t=(1-ss(w,w+soft,best))*k; h=h*(1-t)+H*t; mask=np.maximum(mask,1-ss(w-.7,w+.5,best+n2*.8))
GATE=(-20,72)
path([(-20,2.4,74),(-20,3,66),(-16,4,54),(-8,5,42),(0,5,34)],2.4)
path([(-14,5,30),(-34,5.5,28),(-52,6.2,30),(-68,8,27),(-80,11,31),(-94,14,34),(-107,17,26),(-112,19.6,13),(-106,20.6,2)],2.9,2.6)
path([(6,5,14),(8,5.5,0),(14,7,-18),(24,8.3,-32),(36,8.5,-42)],2.4)
path([(14,5,32),(34,5,40),(56,6,42),(76,8.5,38),(94,12,40),(108,14.6,36),(106,17,24)],2.8,2.6)
path([(-2,5,14),(-8,5,0),(-10,5,-22),(-6,6,-48),(-2,8.5,-68),(0,12,-82),(0,17,-97)],2.3,2.6)
path([(-10,5,-24),(-24,4.6,-36),(-38,4.3,-50),(-48,4.2,-63),(-58,4.2,-73)],2.6,1.6)
for (a_,b_,c_,d_) in((33.8,37.6,-73,-42),(33,69,-49.8,-44.6),(34,50.5,-69,-66.8),(44.8,50.6,-68,-44)):
    dd=np.maximum(np.maximum(a_-GX,GX-b_),np.maximum(c_-GZ,GZ-d_)); mask=np.maximum(mask,1-ss(0,1.2,dd+n2*.6))
rect(-34,34,72,104,2.0); rect(-9.2,9.2,75,190,-3.6,1.2); t=ss(103,110,GZ)*(np.abs(GX)<60); h=h*(1-t)+(-4)*t
rect(-35,35,69,72.5,3.0,2)
inland=(R<shore-20)&(np.abs(GX)>12)&(GZ<70); h=np.where((R<shore-26)&(GZ<69),np.maximum(h,2.2),h)
h=np.clip(h,-6,60)
def hy(x,z):
    fx=np.clip((np.asarray(x,float)-X0)/CS,0,N-1.001); fz=np.clip((np.asarray(z,float)-X0)/CS,0,N-1.001); i=fx.astype(int);j=fz.astype(int); u=fx-i;v=fz-j
    a,b,c,d=h[j,i],h[j,i+1],h[j+1,i],h[j+1,i+1]; return np.where(u+v<1,a+(b-a)*u+(c-a)*v,d+(c-d)*(1-u)+(b-d)*(1-v))
H1=lambda x,z: float(hy(x,z))
# ================= الباني =================
Vp,Vn,Vu,Vl,Vc,Vr,Ve,Tr,Gr=[],[],[],[],[],[],[],[],[]; nv=0
st_=dict(reg=HUB,cls='solid',tint=(1,1,1),lay=MAS,em=0,wind=0)
COL=[]; LAMPS=[]; MARK={}; OCC=[]; TREES=[]
class on:
    def __init__(s,**k): s.k=k
    def __enter__(s): s.o=dict(st_); st_.update(s.k)
    def __exit__(s,*a): st_.clear(); st_.update(s.o)
def emit(p,n,u,t,tint=None,lay=None):
    global nv
    p=np.asarray(p,float).reshape(-1,3); k=len(p); c=np.array(st_['tint'] if tint is None else tint,float); c=np.broadcast_to(c,(k,3)) if c.ndim==1 else c
    u=np.asarray(u,float).reshape(-1,2); u=u-np.floor(u.min(0)); Vp.append(p);Vn.append(np.asarray(n,float).reshape(-1,3));Vu.append(u);Vl.append(np.full(k,st_['lay'] if lay is None else lay));Vc.append(c);Vr.append(np.full(k,st_['reg']));Ve.append(np.tile([st_['em'],st_['wind']],(k,1)))
    t=np.asarray(t).reshape(-1,3); Tr.append(t+nv); Gr.append((st_['cls'],len(t),p.mean(0))); nv+=k
def quad(a,b,c,d,s=2.4,sub=2.2,uo=None,**k):     # a→b أفقي، a→d عمودي، عكس عقارب الساعة من برا
    a,b,c,d=[np.array(v,float) for v in(a,b,c,d)]; W=np.linalg.norm(b-a);Hh=np.linalg.norm(d-a); nu=max(1,int(math.ceil(W/sub)));nvv=max(1,int(math.ceil(Hh/sub))); u=np.linspace(0,1,nu+1);v=np.linspace(0,1,nvv+1); U,V=np.meshgrid(u,v)
    P=(a+(b-a)*U[...,None])*(1-V[...,None])+(d+(c-d)*U[...,None])*V[...,None]; n=np.cross(b-a,d-a); 
    if np.linalg.norm(n)<1e-9: n=np.cross(c-b,d-b)
    n/=np.linalg.norm(n)
    if uo is None: uo=(a[0]*.37+a[2]*.61, a[1]/s)
    uv=np.stack([U*W/s+uo[0]%1,-(V*Hh/s+uo[1]%1)],-1); i=np.arange(nvv*(nu+1)).reshape(nvv,nu+1)[:,:-1].ravel(); m=nu+1
    emit(P,np.tile(n,(P.shape[0]*P.shape[1],1)),uv,np.concatenate([np.stack([i,i+1,i+m+1],1),np.stack([i,i+m+1,i+m],1)]),**k)
def rot(x,z,yaw): c,s=math.cos(yaw),math.sin(yaw); return x*c+z*s,-x*s+z*c
def tf(cx,cz,yaw): return lambda x,y,z:(cx+rot(x,z,yaw)[0],y,cz+rot(x,z,yaw)[1])
def colbox(cx,y0,cz,w,H,d,yaw=0,slope=0,act=None): COL.append([round(float(v),3) for v in(cx,y0+H/2,cz,w/2,H/2,d/2,yaw,slope)]+[act or 0])
def box(cx,y0,cz,w,H,d,yaw=0,col=True,lay=None,top=None,taper=0,s=2.4,bottom=False,act=None,sub=2.2,tint=None):
    f=tf(cx,cz,yaw); a,b=w/2,d/2; A,B=a-taper,b-taper; y1=y0+H; k=dict(lay=lay,tint=tint)
    quad(f(-a,y0,b),f(a,y0,b),f(A,y1,B),f(-A,y1,B),s,sub,**k); quad(f(a,y0,-b),f(-a,y0,-b),f(-A,y1,-B),f(A,y1,-B),s,sub,**k)
    quad(f(a,y0,b),f(a,y0,-b),f(A,y1,-B),f(A,y1,B),s,sub,**k); quad(f(-a,y0,-b),f(-a,y0,b),f(-A,y1,B),f(-A,y1,-B),s,sub,**k)
    quad(f(-A,y1,B),f(A,y1,B),f(A,y1,-B),f(-A,y1,-B),s,sub,lay=top if top is not None else lay,tint=tint)
    if bottom: quad(f(-a,y0,-b),f(a,y0,-b),f(a,y0,b),f(-a,y0,b),s,sub,**k)
    if col: colbox(cx,y0,cz,w,H,d,yaw,0,act)
def lathe(cx,y,cz,prof,seg=14,lay=None,tint=None,s=2.4,a0=0,a1=2*math.pi,yaw=0):
    pr=np.array(prof,float); A=np.linspace(a0,a1,seg+1); m=len(pr); P=np.zeros((m,seg+1,3)); P[...,0]=cx+pr[:,0:1]*np.sin(A);P[...,2]=cz+pr[:,0:1]*np.cos(A);P[...,1]=y+pr[:,1:2]
    dr=np.gradient(pr[:,0]);dy=np.gradient(pr[:,1]); nn=np.stack([dy,-dr],1); nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9); NN=np.stack([nn[:,0:1]*np.sin(A),np.repeat(nn[:,1:2],seg+1,1),nn[:,0:1]*np.cos(A)],-1)
    L=np.concatenate([[0],np.cumsum(np.hypot(np.diff(pr[:,0]),np.diff(pr[:,1])))]); rr=max(pr[:,0].max(),.05); nrep=max(1,round((a1-a0)*rr/s)) if rr*6.28>s*.6 else .5
    uv=np.stack(np.broadcast_arrays((A-a0)/(a1-a0)*nrep,-(L/s)[:,None]),-1); 
    if m==2 and abs(pr[0,1]-pr[1,1])<1e-6: uv=np.stack([P[...,0],P[...,2]],-1)/s
    elif abs(pr[-1,1]-pr[-2,1])<1e-6 and pr[-1,0]<1e-6 and pr[-2,0]>1: lathe(cx,y,cz,pr[-2:],seg,lay,tint,s,a0,a1); pr=pr[:-1]; m-=1; P=P[:-1];NN=NN[:-1];uv=uv[:-1]
    i=(np.arange(m-1)[:,None]*(seg+1)+np.arange(seg)).ravel(); emit(P,NN,uv,np.concatenate([np.stack([i,i+1,i+seg+2],1),np.stack([i,i+seg+2,i+seg+1],1)]),lay=lay,tint=tint)
def colcyl(cx,cz,r,y0,y1): COL.append([round(float(v),3) for v in(cx,cz,r,y0,y1)])
def dome(cx,y,cz,r,H=None,lay=PLA,tint=None):
    H=H or r*.85; a=np.linspace(0,math.pi/2,8); lathe(cx,y,cz,[(r*math.cos(t),H*math.sin(t)) for t in a],18,lay,tint)
_ico=trimesh.creation.icosphere(2)
def rock(cx,cy,cz,r,seed,sy=.75,lay=ROC,col=True,tint=(1,1,1)):
    q=np.random.default_rng(seed); V=_ico.vertices.copy()
    for k in range(11):                       # صخرة مكسّرة: بنقصّها بمستويات عشوائية
        w=q.normal(size=3); w/=np.linalg.norm(w); V-=np.maximum(0,V@w-q.uniform(.5,.82))[:,None]*w
    V=V*(1.08+.05*np.sin(V[:,0:1]*7+seed)*np.sin(V[:,2:3]*6+V[:,1:2]*5))*[1,sy,1]*q.uniform(.85,1.2,3); V=V*r+[cx,cy,cz]; m=trimesh.Trimesh(V,_ico.faces,process=False); n=m.vertex_normals
    ax=np.abs(m.face_normals).argmax(1); key=_ico.faces*3+ax[:,None]; uq,inv=np.unique(key.ravel(),return_inverse=True); vi=uq//3; ai=uq%3; P=V[vi]
    uv=np.where((ai==0)[:,None],P[:,[2,1]],np.where((ai==1)[:,None],P[:,[0,2]],P[:,[0,1]]))/2.6
    emit(P,n[vi],uv,inv.reshape(-1,3),lay=lay,tint=tint)
    if col: colcyl(cx,cz,r*.82,cy-r,cy+r*sy*.72)
def stairs(cx,y0,cz,run,rise,w,yaw,n=None,lay=COB,side=MAS,act=None,solid=True):   # بيطلع باتجاه +x المحلي
    n=n or max(2,round(rise/.24)); f=tf(cx,cz,yaw); dx=run/n; dy=rise/n; b=w/2
    for i in range(n):
        x0=-run/2+i*dx; x1=x0+dx; y=y0+(i+1)*dy; quad(f(x0,y-dy,-b),f(x0,y-dy,b),f(x0,y,b),f(x0,y,-b),lay=lay,sub=9); quad(f(x0,y,b),f(x1,y,b),f(x1,y,-b),f(x0,y,-b),lay=lay,sub=9)
        yb=y0 if solid else y-dy-.35
        quad(f(x0,yb,b),f(x1,yb,b),f(x1,y,b),f(x0,y,b),lay=side,sub=9); quad(f(x1,yb,-b),f(x0,yb,-b),f(x0,y,-b),f(x1,y,-b),lay=side,sub=9)
    if solid: quad(f(run/2,y0,b),f(run/2,y0,-b),f(run/2,y0+rise,-b),f(run/2,y0+rise,b),lay=side)
    sl=rise/run; hh=rise/2+.2; COL.append([round(float(v),3) for v in(cx,y0+rise/2+dy*.5-hh,cz,run/2,hh,b,yaw,sl)]+[act or 0])
def arch(cx,y0,cz,W,H,d,yaw,open_w,open_h,lay=MAS,pointed=True,col=True,seg=10,tint=None):   # حيط بفتحة قوس مدبب
    f=tf(cx,cz,yaw); a=W/2;o=open_w/2;b=d/2; sp=open_h-o*(1.15 if pointed else 1)
    pts=[]
    for i in range(seg+1):
        t=i/seg*math.pi; x=-o*math.cos(t); y=sp+(o*1.15*math.sin(t)**.8 if pointed else o*math.sin(t)); pts.append((x,y))
    for s_ in(1,-1):
        F=lambda x,y,z,s_=s_: f(x*s_,y0+y,z*s_)
        quad(F(-a,0,b),F(-o,0,b),F(-o,H,b),F(-a,H,b),lay=lay,tint=tint,uo=(0,0)); quad(F(o,0,b),F(a,0,b),F(a,H,b),F(o,H,b),lay=lay,tint=tint,uo=((o+a)/2.4,0))
        P=[];U=[]
        for x,y in pts: P+=[F(x,y,b),F(x,H,b)];U+=[((x+a)/2.4,-y/2.4),((x+a)/2.4,-H/2.4)]
        n=np.cross(np.subtract(F(1,0,b),F(0,0,b)),(0,1,0)); T=[]
        for i in range(seg): j=i*2;T+=[(j,j+2,j+3),(j,j+3,j+1)]
        emit(P,np.tile(n,(len(P),1)),U,T,lay=lay,tint=tint)
    full=[(-o,0)]+pts+[(o,0)]
    for (x0,ya),(x1,yb) in zip(full[:-1],full[1:]):
        if abs(x0-x1)+abs(ya-yb)>1e-6: quad(f(x0,y0+ya,b),f(x0,y0+ya,-b),f(x1,y0+yb,-b),f(x1,y0+yb,b),lay=lay,tint=tint,sub=9)
    quad(f(-a,y0+H,b),f(a,y0+H,b),f(a,y0+H,-b),f(-a,y0+H,-b),lay=lay,tint=tint)
    quad(f(a,y0,b),f(a,y0,-b),f(a,y0+H,-b),f(a,y0+H,b),lay=lay,tint=tint); quad(f(-a,y0,-b),f(-a,y0,b),f(-a,y0+H,b),f(-a,y0+H,-b),lay=lay,tint=tint)
    if col:
        for s_ in(-1,1): x,_,z=f(s_*(a+o)/2,0,0); colbox(x,y0,z,a-o,H,d,yaw)
        x,_,z=f(0,0,0); colbox(x,y0+open_h-.3,z,open_w,H-open_h+.3,d,yaw)
def lamp(x,y,z,r=8,k=1.0): LAMPS.append((x,y,z,r,k,st_['reg']))
def lampmesh(x,y,z,s=1.0):
    with on(lay=TAT,tint=(.0,.0,.0)):
        lathe(x,y+.18*s,z,[(.13*s,0),(.15*s,.02*s),(.02*s,.16*s),(.0,.2*s)],6); lathe(x,y-.2*s,z,[(.0,0),(.09*s,.0),(.12*s,.05*s)],6)
    with on(lay=PLA,tint=(1.6,1.15,.55),em=1): lathe(x,y-.15*s,z,[(.08*s,0),(.11*s,.12*s),(.11*s,.26*s),(.09*s,.33*s)],6)
def wall_lamp(x,y,z,nx,nz,r=8): 
    with on(lay=WOO,tint=(.4,.35,.3)): box(x+nx*.22,y+.42,z+nz*.22,.06+abs(nx)*.44,.05,.06+abs(nz)*.44,col=False,sub=9)
    lampmesh(x+nx*.42,y+.0,z+nz*.42); lamp(x+nx*.6,y,z+nz*.6,r)
def post(x,z,r=9):
    y=H1(x,z); 
    with on(lay=WOO,tint=(.7,.6,.5)): box(x,y-.3,z,.14,3.1,.14,col=False,sub=9); box(x+.3,y+2.6,z,.7,.09,.09,col=False,sub=9)
    colcyl(x,z,.14,y,y+2.6); lampmesh(x+.55,y+2.3,z); lamp(x+.55,y+2.2,z,r)
def crenel(x0,z0,x1,z1,y,th=.5,step=1.7,H=.85):
    L=math.hypot(x1-x0,z1-z0); n=max(1,int(L/step)); yaw=-math.atan2(z1-z0,x1-x0)
    for i in range(n): t=(i+.5)/n; box(x0+(x1-x0)*t,y,z0+(z1-z0)*t,step*.56,H,th,yaw,col=False,sub=9)
def wall(x0,z0,x1,z1,y0,H,th=1.0,cr=True,lay=None):
    L=math.hypot(x1-x0,z1-z0); yaw=-math.atan2(z1-z0,x1-x0); box((x0+x1)/2,y0,(z0+z1)/2,L+th*.9,H,th,yaw,lay=lay)
    if cr: crenel(x0,z0,x1,z1,y0+H,th*.6)
def window(f,x,y,z,w,H,lit=True,arched=True):     # على وجه z+ المحلي
    o=.05; tr=(.92,.86,.76)
    with on(lay=PLA,tint=tr):
        for s_ in(-1,1): quad(f(s_*w/2-.09,y-.05,z+o+.03),f(s_*w/2+.09,y-.05,z+o+.03),f(s_*w/2+.09,y+H,z+o+.03),f(s_*w/2-.09,y+H,z+o+.03),sub=9)
        quad(f(-w/2-.2+x*0,y-.16,z+.12),f(w/2+.2,y-.16,z+.12),f(w/2+.2,y-.04,z+.12),f(-w/2-.2,y-.04,z+.12),sub=9); quad(f(-w/2-.2,y-.04,z+.12),f(w/2+.2,y-.04,z+.12),f(w/2+.2,y-.04,z),f(-w/2-.2,y-.04,z),sub=9)
    P=[f(-w/2,y,z+o),f(w/2,y,z+o)]; seg=6; pts=[(-w/2*math.cos(i/seg*math.pi),H-w/2+w/2*math.sin(i/seg*math.pi)*1.1) for i in range(seg+1)] if arched else [(-w/2,H),(w/2,H)]
    P=[f(0,y+H*.4,z+o)]+[f(-w/2,y,z+o)]+[f(a,y+b,z+o) for a,b in pts]+[f(w/2,y,z+o)]; n=np.cross(np.subtract(f(1,0,0),f(0,0,0)),(0,1,0)); T=[(0,i+1,i) for i in range(1,len(P)-1)]+[(0,1,len(P)-1)]
    U=[(p[0]*.4+p[2]*.4,p[1]*.4) for p in P]; 
    with on(lay=WOO if not lit else PLA,tint=(.35,.3,.28) if not lit else (1.5,1.0,.45),em=0 if not lit else .85): emit(P,np.tile(n,(len(P),1)),U,T)
    with on(lay=WOO,tint=(.5,.34,.22)):
        for k in(-.17,.17): quad(f(k*w-.025,y,z+o+.02),f(k*w+.025,y,z+o+.02),f(k*w+.025,y+H*.93,z+o+.02),f(k*w-.025,y+H*.93,z+o+.02),sub=9)
        for k in(.3,.62): quad(f(-w/2,y+H*k,z+o+.02),f(w/2,y+H*k,z+o+.02),f(w/2,y+H*k+.05,z+o+.02),f(-w/2,y+H*k+.05,z+o+.02),sub=9)
def door(f,x,y,z,w=1.15,H=2.25,tint=(.30,.52,.60)):
    g=lambda a,b,c: f(x+a,b,c)
    with on(lay=MAS,tint=(1.12,1.08,1.0)):
        for i in range(9):
            t0,t1=i/9*math.pi,(i+1)/9*math.pi; r0,r1=w/2,w/2+.26; c=lambda r,t:(-r*math.cos(t),y+H-w/2+r*math.sin(t)); (ax_,ay),(bx,by),(cx_,cy),(dx,dy)=c(r0,t0),c(r0,t1),c(r1,t1),c(r1,t0); quad(g(ax_,ay,z+.07),g(bx,by,z+.07),g(cx_,cy,z+.07),g(dx,dy,z+.07),sub=9,s=1.5)
        for s_ in(-1,1): quad(g(s_*(w/2+.13)-.13,y,z+.07),g(s_*(w/2+.13)+.13,y,z+.07),g(s_*(w/2+.13)+.13,y+H-w/2,z+.07),g(s_*(w/2+.13)-.13,y+H-w/2,z+.07),sub=9,s=1.5)
    pts=[(-w/2*math.cos(i/8*math.pi),H-w/2+w/2*math.sin(i/8*math.pi)) for i in range(9)]; P=[g(0,y+1,z+.03),g(-w/2,y,z+.03)]+[g(a,y+b,z+.03) for a,b in pts]+[g(w/2,y,z+.03)]; n=np.cross(np.subtract(f(1,0,0),f(0,0,0)),(0,1,0)); T=[(0,i+1,i) for i in range(1,len(P)-1)]+[(0,1,len(P)-1)]; U=[((i and (p_[0] if i>1 and i<len(P)-1 else (-w/2 if i==1 else w/2)) or 0)/1.6,0) for i,p_ in enumerate([(0,0),(0,0)]+pts+[(0,0)])]; U=[(u[0],-(p[1]-y)/1.6) for u,p in zip(U,P)]
    with on(lay=WOO,tint=np.array(tint)*2.0): emit(P,np.tile(n,(len(P),1)),U,T)
def cards(cx,cy,cz,rx,ry,rz,n,size,lay,seed,tint=(1,1,1),wind=1.0,norm_up=.35):
    q=np.random.default_rng(seed)
    for i in range(n):
        d=q.normal(size=3); d/=np.linalg.norm(d); p=np.array([cx,cy,cz])+d*[rx,ry,rz]*q.uniform(.55,1); a=q.uniform(0,2*math.pi); u=np.array([math.cos(a),q.uniform(-.5,.5),math.sin(a)]); u/=np.linalg.norm(u); v=np.cross(u,d+q.normal(size=3)*.5); v/=np.linalg.norm(v); s_=size*q.uniform(.75,1.25)/2; nn=d+[0,norm_up,0]; nn/=np.linalg.norm(nn); c=np.array(tint)*(.62+.45*(d[1]*.5+.5))
        with on(wind=wind): emit([p-u*s_-v*s_,p+u*s_-v*s_,p+u*s_+v*s_,p-u*s_+v*s_],np.tile(nn,(4,1)),[(0,1),(1,1),(1,0),(0,0)],[(0,1,2),(0,2,3)],lay=lay,tint=c)
def boug(x,y,z,w,H,nx,nz,seed):
    q=np.random.default_rng(seed); tx,tz=nz,-nx
    for i in range(int(7+w*H*1.1)): t,k=q.uniform(-.5,.5),q.random(); xx=x+tx*t*w*(1-.4*k); zz=z+tz*t*w*(1-.4*k); cards(xx+nx*.22,y+H*(1-k*k*.95),zz+nz*.22,.4,.35,.4,3,1.05,BOU,int(q.integers(1e6)),(1.1,1.0,1.05),.5)
HN=0
def house(cx,cz,w,d,H,yaw=0,y=None,dom=False,lay=MAS,tint=(1,1,1),lit=(1,1,1,1),dr=0,rail=True,lampf=None,vine=None,roofcol=True):
    global HN; HN+=1; q=np.random.default_rng(HN*7+1)
    c=[rot(sx*w/2,sz*d/2,yaw) for sx in(-1,1) for sz in(-1,1)]; ys=[H1(cx+a,cz+b) for a,b in c]; yf=y if y is not None else H1(cx,cz); y0=min(ys+[yf])-.6; f0=tf(cx,cz,yaw); top=yf+H
    with on(tint=tint):
        box(cx,y0,cz,w,top-y0,d,yaw,lay=lay,top=PLA)
        with on(lay=MAS,tint=(.9,.88,.84)): box(cx,y0,cz,w+.24,yf+.45-y0,d+.24,yaw,col=False)     # أساس
        if rail:
            for x,z,W,D in((0,d/2-.14,w,.28),(0,-d/2+.14,w,.28),(w/2-.14,0,.28,d-.56),(-w/2+.14,0,.28,d-.56)): a,_,b=f0(x,0,z); box(a,top,b,W,.42,D,yaw,lay=lay,col=False,sub=4)
        with on(tint=(1.1,1.06,.98)): box(cx,top-.3,cz,w+.16,.16,d+.16,yaw,col=False,lay=MAS,sub=9,s=1.4)
    if dom: dome(cx,top+.0,cz,min(w,d)*.40,lay=PLA,tint=(1.06,1.04,1.0)); colcyl(cx,cz,min(w,d)*.38,top,top+2)
    dc=[(.30,.55,.62),(.26,.42,.34),(.52,.30,.20),(.26,.38,.62)][HN%4]
    for k in range(4):
        W,D=(w,d) if k%2==0 else(d,w); fy=yaw+k*math.pi/2; ff=tf(cx,cz,fy)
        if k==dr: door(ff,-W*.18 if W>4 else 0,yf,D/2,tint=dc); a,_,b=ff(-W*.18 if W>4 else 0,0,D/2+.45); box(a,yf-.6,b,1.9,.62+.08,.9,fy,lay=COB,col=True)
        nw=max(1,int(W/3.4))
        for s_ in range(int(H//3)):
            for i in range(nw):
                xx=(i+.5)/nw*W-W/2
                if s_==0 and k==dr and abs(xx+W*.18)<1.5: continue
                if q.random()<.18: continue
                g=(lambda xx,ff: lambda a,b,c: ff(a+xx,b,c))(xx,ff); L=bool(lit[k]) and q.random()<.62; window(g,0,yf+1.15+s_*3,D/2,.82,1.35,L)
        if lampf and k in lampf: a,_,b=ff(W*.12,0,D/2); nx,nz=rot(0,1,fy); wall_lamp(a,yf+2.45,b,nx,nz)
        if vine and k in vine: a,_,b=ff(W*.28,0,D/2); nx,nz=rot(0,1,fy); boug(a,yf+.6,b,2.6,H-.3,nx,nz,HN*31+k)
    return yf,top
DYN=[]
def jar(x,z,s=1.0,y=None,t=(1.0,.72,.5)):   # بتندفع وبتنكسر: things.js
    y=H1(x,z) if y is None else y; DYN.append([1,x,round(float(y),3),z,s,0]); return
    with on(lay=PLA,tint=t): lathe(x,y-.03,z,[(.12*s,0),(.27*s,.22*s),(.30*s,.42*s),(.2*s,.66*s),(.12*s,.74*s),(.16*s,.82*s),(.1*s,.80*s)],10)
def crate(x,z,s=.7,yaw=0,y=None): y=H1(x,z) if y is None else y; DYN.append([0,x,round(float(y),3),z,s,yaw])
def boat(x,z,yaw,s=1.0,col=(.30,.55,.75)):
    n=9; P=[];U=[]; prof=[(0,-.42),(.55,-.34),(.86,.05),(.98,.5)]; f=tf(x,z,yaw)
    for i in range(n):
        t=i/(n-1)*2-1; w_=(1-abs(t)**2.6)*1.0; r=.28*abs(t)**2.2
        for a,b in [(-q_[0],q_[1]) for q_ in prof[::-1]]+list(prof[1:]): P.append(f(a*w_*s,.25+(b+r*(1.7 if b>0 else .8))*s,t*2.5*s)); U.append((b*.5+.2,t*1.0))
    m=7; T=[]
    for i in range(n-1):
        for j in range(m-1): a=i*m+j; T+=[(a,a+m,a+m+1),(a,a+m+1,a+1)]
    P=np.array(P); T=np.array(T); tm=trimesh.Trimesh(P,T,process=False); nn=tm.vertex_normals; c=np.tile(np.array(col)*2,(len(P),1)); 
    with on(lay=WOO): emit(P,nn,U,T,tint=c); emit(P*[1,1,1]-nn*.05,-nn,U,T[:,::-1],tint=(1.1,.95,.8)); 
    for t in(-.9,.2,1.1): a,_,b=f(0,0,t*s); box(a,.45*s+.1,b,1.6*s,.07,.32,yaw,lay=WOO,col=False,sub=9)
def cactus(x,z,seed):
    q=np.random.default_rng(seed); y=H1(x,z)
    for i in range(9):
        a=q.uniform(0,6.28); r=q.uniform(0,.75); b=y+q.uniform(.25,1.5)*(1-r*.4); s_=q.uniform(.26,.4); yaw=q.uniform(0,3.14); V=_ico.vertices[:]*[s_*.85,s_*1.15,.09]; c,s=math.cos(yaw),math.sin(yaw); V=np.stack([V[:,0]*c+V[:,2]*s,V[:,1],-V[:,0]*s+V[:,2]*c],1); n=_ico.vertices*[1,.8,6]; n=np.stack([n[:,0]*c+n[:,2]*s,n[:,1],-n[:,0]*s+n[:,2]*c],1); n/=np.linalg.norm(n,axis=1,keepdims=True); ic=trimesh.creation.icosphere(1); 
        k=len(ic.vertices); emit(V[:k]+[x+r*math.cos(a),b,z+r*math.sin(a)],n[:k],V[:k,:2]*1.2,ic.faces,lay=GRA,tint=(1.0,1.5,1.1))
def fieldwall(P,H=.8):
    for (x0,z0),(x1,z1) in zip(P[:-1],P[1:]):
        L=math.hypot(x1-x0,z1-z0); n=max(1,int(L/2.4)); yaw=-math.atan2(z1-z0,x1-x0)
        for i in range(n): t=(i+.5)/n; x,z=x0+(x1-x0)*t,z0+(z1-z0)*t; y=H1(x,z); box(x,y-.7,z,L/n+.1,H+.7+rng.uniform(-.12,.12),.55,yaw+rng.uniform(-.03,.03),taper=.06,sub=3,s=1.9)
def sign(name,x,z,yaw,y=None): MARK.setdefault('signs',[]).append([name,x,round(H1(x,z) if y is None else y,2),z,yaw])
def M(k,*v): MARK[k]=[round(float(a),3) for a in v]
# ================= الميناء =================
with on(reg=HAR):
    for sx in(-1,1):
        for z in np.arange(76,104,4): box(sx*8.9,-4,z+2,.9,6.12,4,lay=MAS,top=COB)       # حافة الرصيف
        box(sx*21,-4,104.2,25,6.12,1,lay=MAS,top=COB)
        for z in np.arange(76,104,4): box(sx*11.2,-2.5,z+2,3.7,4.58,4,lay=COB,s=2.4)      # بلاط الرصيف
        for x in np.arange(13.05,33,4): box(sx*(x+2),-2.5,102.4,4,4.58,2.6,lay=COB,s=2.4)
        wall(sx*34.5,72,sx*34.5,105,0,7.2,1.3)
    wall(-34.5,71.6,-23.4,71.6,0,7.2,1.3); wall(-16.6,71.6,34.5,71.6,-3,10.2,1.3)
    arch(-20,1.9,71.6,7,7.6,2.0,0,3.6,4.6); crenel(-23.5,71.6,-16.5,71.6,9.5,.9)
    colbox(0,-4,107,60,.1,.1)
    # الجسر المكسور
    for s_ in(-1,1):
        box(s_*7.0,1.55,86,4.6,.6,3.4,lay=COB,bottom=True); box(s_*7.0,2.1,84.45,4.6,.75,.34,sub=9); box(s_*7.0,2.1,87.55,4.6,.75,.34,sub=9); box(s_*7.3,-4,86,2.4,5.7,3.0,taper=-.3)
        rock(s_*4.9,1.7,86.7,.55,40+s_,col=False); rock(s_*4.7,1.65,85.2,.45,42+s_,col=False); rock(s_*3.4,-3.2,86,1.5,44+s_,col=False)
    with on(cls='past:bridge'):
        box(0,1.55,86,9.5,.6,3.4,lay=COB,bottom=True,act='past',s=2.4); box(0,2.1,84.45,9.5,.75,.34,act='past'); box(0,2.1,87.55,9.5,.75,.34,act='past')
        arch(0,-2.6,86,11.4,4.3,3.0,0,9.2,4.0,col=False,pointed=False,seg=14)
    M('bridge',0,2.1,86); M('spawn_h',-16.5,2.1,91.5,1.2); M('spawn_l',16.5,2.1,91.5,-1.2); M('gate0',-20,2.2,71.6)
    house(-29.5,79.5,7.4,9,4.4,math.pi/2,2.0,dom=True,lampf=[0],vine=[0],lit=(1,0,1,1)); house(-28,97.5,8.5,8,6.6,math.pi/2,2.0,lay=PLA,tint=(1.0,.97,.92),lampf=[0]); 
    house(29.5,80,7.4,9.4,6.6,-math.pi/2,2.0,lampf=[0],vine=[0]); house(28.2,97.4,8,8.4,4.4,-math.pi/2,2.0,dom=True,lay=PLA,tint=(1.0,.98,.95),lampf=[0]); house(16,76.2,7,5,4.2,0,2.0,lampf=[0]); house(-11.6,75.6,4.4,4.6,3.6,0,2.0)
    boat(-5.4,95.5,.12); boat(5.6,99,-.2,1.0,(.75,.35,.28)); boat(5.4,79.6,.05,.85,(.62,.55,.3)); boat(-5.2,80.2,-.1,.8,(.35,.5,.36))
    for x,z,s in((-12,99,1),(-12.8,99.6,.8),(-23.5,83.5,1.1),(-24.2,84.6,.8),(12,95,1),(12.7,94.1,.75),(24,84.8,1.1),(-14.5,79.3,.9)): jar(x,z,s,2.05)
    for x,z,s,a in((-11.4,92,.8,.3),(-12.2,91.2,.65,.9),(-11.6,91.7,.55,.1),(11.6,90,.8,.5),(12.3,89.1,.6,1.1),(13.5,100.5,.9,.2)): crate(x,z,s,a,2.05 if s!=.55 else 2.8)
    for x,z in((-10.4,103),(10.4,103),(-10.4,82),(10.4,82)): post(x,z,10)
    for x,z in((-10.2,96),(10.2,97),(-10.2,88.6),(10.2,93)):
        with on(lay=MAS): lathe(x,2.0,z,[(.2,0),(.17,.35),(.24,.4),(.24,.5),(0,.55)],8)
# ================= الساحة =================
with on(reg=HUB):
    y=5.0
    with on(lay=COB): lathe(0,y-.9,30,[(15.6,0),(15.6,1.0),(0,1.0)],48,lay=COB); COL.append([0,30,0,0,0]); COL.pop()
    MARK['hubdisc']=[0,30,15.6,5.1]
    with on(lay=MOS): lathe(0,y+.115,30,[(6.2,0),(3.6,0)],48,s=3.0)
    lathe(0,y,30,[(3.2,0),(3.2,.55),(2.85,.6),(2.85,.3),(0,.3)],24,lay=MAS); colcyl(0,30,3.2,4,5.62)   # حوض
    lathe(0,y,30,[(.5,0),(.42,1.5),(.9,1.75),(.95,1.9),(.2,1.8),(.18,2.7),(.5,2.85),(.1,2.8)],14,lay=MAS); colcyl(0,30,.7,4,8)
    for i in range(4):
        a=math.pi/4+i*math.pi/2; x,z=10.5*math.sin(a),30+10.5*math.cos(a); lathe(x,y+.1,z,[(.62,0),(.62,.25),(.4,.35),(.33,2.3),(.55,2.5),(.6,2.75),(.45,2.8)],12,lay=MAS); colcyl(x,z,.55,5,8); MARK.setdefault('basins',[]).append([round(x,2),7.95,round(z,2)])
    for a in(.0,math.pi): 
        for s_ in(-1,1): x,z=13.6*math.sin(a+s_*.5),30+13.6*math.cos(a+s_*.5); box(x,5.1,z,2.4,.5,.7,a+s_*.5,lay=MAS,s=1.4)
    for i in range(10):
        a=.32+i*.6283
        if min(abs(math.sin(a-b)) if math.cos(a-b)>0 else 9 for b in(0,math.pi,math.pi/2,-math.pi/2))<.26: continue
        x,z=16.6*math.sin(a),30+16.6*math.cos(a); box(x,4.4,z,4.6,1.55,.55,a,taper=.05)
    house(20,14,8,7,4.4,-.7,dom=True,lampf=[0],vine=[0]); house(-19,13,7.5,7,6.6,.8,lay=PLA,tint=(1,.96,.9),lampf=[0],vine=[3]); house(-21.5,43,7,7,4.2,2.3,lampf=[0]); house(22,49,7.6,7,4.4,3.7,dom=True,lay=PLA,tint=(1,.97,.93),lampf=[0],vine=[0]); 
    for x,z in((-6,45.5),(6.5,45),(-13,22),(13.2,22)): post(x,z,10)
    for x,z,s in((15.5,19.5,1.1),(16.3,20.1,.8),(-14.6,18.2,1),(-17.2,38.4,1.1)): jar(x,z,s)
    M('hub',0,5.1,30)
# ================= الطاحونة والمدرجات =================
with on(reg=MILL):
    ax0,az0=-94,-8; ang=math.atan2(30,26); dxx,dzz=math.cos(ang),math.sin(ang); yaw=-ang; Y=20.9; A=lambda t,o=0:(ax0+dxx*t-dzz*o,az0+dzz*t+dxx*o); MARK['aq']=[ax0,az0,ang,Y]
    def seg(t0,t1,cls=None):
        x,z=A((t0+t1)/2); L=t1-t0; k=dict(act='past') if cls else {}
        with on(cls=cls or 'solid'):
            box(x,Y-.9,z,L,.9,2.6,yaw,bottom=True,lay=MAS,top=COB,**k)
            for o in(-1,1): a,b=A((t0+t1)/2,o*.42); box(a,Y,b,L,.3,.2,yaw,sub=9,col=False)
    segs=[(-3,9),(15,25),(31,37)]
    for a,b in segs: seg(a,b)
    seg(9,15,'past:gap1'); seg(25,31,'past:gap2'); M('gap1',A(12)[0],Y,A(12)[1]); M('gap2',A(28)[0],Y,A(28)[1])
    for t in(9.3,15,20,25,31,36.6):
        x,z=A(t); g=H1(x,z)-1; box(x,g,z,1.5,Y-.9-g,2.5,yaw,taper=-.0,lay=MAS)
    for t0,t1,c in((15.7,19.3,0),(20.7,24.3,0),(31.7,35.9,0),(9.9,14.4,'past:gap1'),(25.7,30.4,'past:gap2')):
        x,z=A((t0+t1)/2)
        with on(cls=c or 'solid'): arch(x,Y-3.4,z,t1-t0+.3,2.6,2.0,yaw,t1-t0-.5,2.2,col=False,pointed=False)
    # الخزان والحوض
    x,z=A(-6); 
    for o,a_,b_ in((0,-9.4,'x'),): pass
    for (t,o,L,D) in((-9.5,0,.6,8),(-3,2.9,.6,2.2),(-3,-2.9,.6,2.2),(-6.2,3.9,7,.6),(-6.2,-3.9,7,.6)): a,b=A(t,o); box(a,Y-1.6,b,L,2.7,D,yaw)
    a,b=A(-6.2); MARK['cis']=[round(a,2),round(b,2),6.2,7.2,yaw,Y+.75]
    a,b=A(20); 
    for t,o,L,D in((17.6,0,.0,0),): pass
    a1,b1=A(20,2.6); box(a1,Y-1.2,b1,4.6,1.0,2.6,yaw,bottom=True); box(*[A(20,3.75)[0],Y-.2,A(20,3.75)[1]],4.6,.8,.3,yaw); 
    for t in(17.85,22.15): a2,b2=A(t,2.55); box(a2,Y-.2,b2,.3,.8,2.4,yaw)
    a2,b2=A(20,4.4); g=H1(*A(20,2.6))-1; box(*[A(20,2.6)[0],g,A(20,2.6)[1]],3.2,Y-1.2-g,2.2,yaw)
    MARK['basin']=[round(a1,2),round(b1,2),4.0,2.2,yaw,Y-.1]
    M('leverA',*[A(-1,-1.0)[0],Y,A(-1,-1.0)[1]]); M('leverB',*[A(23.2,-1.0)[0],Y,A(23.2,-1.0)[1]])
    # بيت الطاحونة والدولاب
    mx,mz=A(41.5,-5.2); my=H1(*A(41.5,-3)); house(mx,mz,8,7,5,yaw,dom=False,lampf=[0,1],vine=[1],dr=0,lit=(1,1,1,1)); M('wheel',A(39.2)[0],Y-5.6,A(39.2)[1],yaw); M('ember_mill',A(41.5,1.8)[0],H1(*A(41.5,1.8))+1.2,A(41.5,1.8)[1])
    flat_y=H1(*A(39.2)); 
    x,z=-108,30; fieldwall([(-86,36.5),(-96,40),(-108,35)])
    with on(cls='thorn:t1'): MARK.setdefault('thorns',{})['t1']=[-107,17.0,26,3.6,-1.1]
    house(-60,38,8,7,4.2,2.6,lampf=[0],vine=[0]); post(-54,26); post(-83,28); post(-108,8); jar(-56.5,33); jar(-55.8,33.7,.8)
    fieldwall([(-40,33.5),(-50,35.5),(-54,36)]); fieldwall([(-36,22.5),(-50,24)])
# ================= البلدة القديمة =================
with on(reg=TOWN):
    y=8.5
    D=dict; 
    house(30,-48,7,8,6.6,0,y,lampf=[1],vine=[1],dr=1); house(30,-58.5,7,8,4.2,0,y,lay=PLA,tint=(1,.95,.88),dr=1,lampf=[1]); house(29.5,-69,8,8,6.6,0,y,dr=1,lampf=[1],dom=True)
    house(40.5,-72.5,8,7,4.2,0,y,dr=0,lampf=[0],lay=PLA,tint=(1,.98,.94)); house(51.5,-75,9,7,6.6,0,y,dr=0,vine=[0]); 
    house(41.5,-54,6.5,7,6.6,0,y,dr=3,lampf=[3,0],vine=[3]); house(41.5,-63.5,6.5,6.5,4.2,0,y,dr=3,lay=PLA,tint=(1,.93,.84),lampf=[3])
    house(47,-41,7,6.5,4.2,0,y,dr=2,lampf=[2],dom=True); house(57,-39,8,7,6.6,0,y,dr=2,lampf=[2],vine=[2],lay=PLA,tint=(1,.97,.92)); house(68,-44,8,8,4.2,-.3,y,dr=3,lampf=[3]); house(73,-55,6,9,6.6,0,y,dr=3)
    # الخان
    kx,kz=59.5,-59; w=17; 
    wall(kx-w/2,kz-w/2,kx+w/2,kz-w/2,y-1,6.4,.9); wall(kx+w/2,kz-w/2,kx+w/2,kz+w/2,y-1,6.4,.9); wall(kx-w/2,kz+w/2,kx+w/2,kz+w/2,y-1,6.4,.9); wall(kx-w/2,kz-w/2,kx-w/2,kz-2.9,y-1,6.4,.9); wall(kx-w/2,kz+2.9,kx-w/2,kz+w/2,y-1,6.4,.9)
    arch(kx-w/2,y-.05,kz,5.8,6.6,1.5,math.pi/2,3.0,4.0,tint=(1.08,1.04,.98)); crenel(kx-w/2,kz-2.7,kx-w/2,kz+2.7,y+6.55,.8)
    for i in range(3):
        for s_ in(-1,1): arch(kx-5.2+i*5.2,y,kz+s_*(w/2-2.6),5.2,4.2,.5,0,3.7,3.4,lay=PLA,tint=(1,.96,.9)); 
    for s_ in(-1,1): box(kx,y+4.2,kz+s_*(w/2-1.45),w-1,.3,2.9,0,lay=PLA,col=True,bottom=True)
    with on(lay=MOS): lathe(kx,y+.05,kz,[(3.4,0),(1.5,0)],32,s=2.4)
    lathe(kx,y,kz,[(1.3,0),(1.3,.5),(1.05,.55),(1.05,.25),(0,.25)],16,lay=MAS); colcyl(kx,kz,1.25,y-1,y+.55); M('ember_town',kx,y+1.5,kz); M('khan',kx-w/2,y,kz); 
    for s_ in(-1,1): wall_lamp(kx-w/2-.75,y+3.0,kz+s_*2.2,-1,0,9)
    MARK['dials']=[[kx-w/2-2.6,y,kz+s_] for s_ in(-3.9,-2.3,2.3,3.9)]
    for x,_,z in MARK['dials']: lathe(x,y-.2,z,[(.42,0),(.42,.2),(.3,.3),(.28,1.0),(.46,1.12),(.46,1.2),(0,1.2)],12,lay=MAS); colcyl(x,z,.42,y-1,y+1.2)
    # لوحات الرموز: [x,y,z, yaw]
    SG=[]
    SG.append([26.45,y+.2,-53.2,0]) ; 
    with on(lay=MAS): box(26.3,y-.3,-53.25,.4,3.0,2.0,0)
    SG[-1]=[26.52,y+1.4,-53.25,math.pi/2]
    # سطح بيت (30,-69) درج من زمان
    with on(cls='past:stA'): stairs(37.2,y,-67.6,5.6,6.6,1.5,math.pi*.5*0+math.pi,22,act='past',solid=True)
    box(30.2,y+6.6,-72.2,1.8,2.2,.4,0); SG.append([30.2,y+7.75,-71.98,0]); 
    # سطح بيت (57,-39) درجات سرّية
    with on(cls='secret:stB',lay=TAT,tint=(1.6,2.2,2.6)):
        for i in range(8): box(51.9+.0,y+.55+i*.82,-34.0-i*.72 if False else -35-i*.0,1.5,.2,1.5,0,act='secret',sub=9,bottom=True) if False else None
        for i in range(7): box(62.6,y+.7+i*.9,-34.4-i*1.35,1.6,.22,1.25,0,act='secret',sub=9,bottom=True)
    box(55.2,y+6.6,-42.0,1.8,2.2,.4,0); SG.append([55.2,y+7.75,-41.78,0])
    box(64.8,y-.3,-71.6,1.8,3.0,.4,0); SG.append([64.8,y+1.4,-71.38,0]); 
    MARK['glyphs']=[[round(v,3) for v in s] for s in SG]
    for x,z in((36,-46),(36,-66.5),(62,-48.5)): post(x,z,10)
    lathe(46.8,y,-47.6,[(1.0,0),(1.0,.8),(.78,.85),(.78,-.4)],14,lay=MAS); colcyl(46.8,-47.6,1.0,y-1,y+.85)     # بير
    with on(lay=WOO):
        for s_ in(-1,1): box(46.8+s_*.95,y,-47.6,.13,2.3,.13,col=False,sub=9)
        box(46.8,y+2.2,-47.6,2.3,.13,.13,col=False,sub=9)
    for x,z,s in((34.6,-51,1),(35.0,-52,.8),(44.4,-46.9,1),(38.4,-68.0,.9),(49.6,-54.6,1.1),(65.5,-49.6,1)): jar(x,z,s,y)
    for x,z,s,a in((34.6,-61,.8,.2),(35.2,-61.8,.6,.8),(53,-46.8,.8,.4),(63.6,-47.6,.7,.1)): crate(x,z,s,a,y)
    arch(35.8,y,-55.5,5.4,6.0,1.4,0,3.4,4.4); arch(36.8,y,-64.6,3.6,5.2,1.0,0,2.4,3.8) 
# ================= وادي الهمس =================
with on(reg=VAL):
    vx,vz=-66,-78; y=4.2; q=np.random.default_rng(5); ST=[]
    for i in range(5):
        a=math.radians(-150+i*46-20); x,z=vx+8.4*math.sin(a),vz+8.4*math.cos(a); Hh=2.7+(i%3)*.45; box(x,y-.4,z,1.25,Hh+.4,.75,a,taper=.14,lay=ROC,s=2.0,sub=1.2,tint=(1.15,1.1,1.05)); ST.append([round(x,3),y,round(z,3),round(a,4),Hh])
    MARK['stones']=ST; lathe(vx,y-.1,vz,[(3.0,0),(3.0,.28),(0,.28)],24,lay=COB); colcyl(vx,vz,3.0,y-1,y+.18); M('oud',vx,y+.18,vz); M('ember_val',vx+4.6,y+1.3,vz+4.4)
    with on(lay=MOS): lathe(vx,y+.2,vz,[(2.8,0),(2.0,0)],24,s=2.0)
    for i in range(26):
        a=q.uniform(0,6.28); r=q.uniform(14.5,21); x,z=vx+r*math.sin(a),vz+r*math.cos(a)
        if x>vx+6 and z>vz+4 and abs((x-vx)-(z-vz)*.9)<9: continue
        rock(x,H1(x,z)+.2,z,q.uniform(1.2,2.8),100+i,q.uniform(.8,1.5))
    for i,(x,z) in enumerate(((-27.6,-46.5),(-35.8,-42.6),(-40,-58.6),(-49.8,-53),(-55,-68.5+2))): 
        if i<4: rock(x,H1(x,z)+.4,z,2.2,150+i,1.5)
    MARK['thorns']['t2']=[-30.5,4.5,-43,4.6,-math.pi/4]
    post(-21,-29.5); post(-45,-66,8)
# ================= القلعة =================
with on(reg=CAS):
    cx,cz=102,4; y=17.0; w=17
    # السور
    a=w
    wall(cx-a,cz-a,cx+a,cz-a,y-6,10.5,1.4); wall(cx+a,cz-a,cx+a,cz+a,y-6,10.5,1.4); wall(cx-a,cz-a,cx-a,cz+a,y-6,10.5,1.4); wall(cx-a,cz+a,cx+.6,cz+a,y-6,10.5,1.4); wall(cx+7.4,cz+a,cx+a,cz+a,y-6,10.5,1.4)
    arch(cx+4,y-.1,cz+a,6.8,6.4,2.2,0,3.6,4.6); crenel(cx+.8,cz+a,cx+7.2,cz+a,y+6.3,1.0)
    for sx in(-1,1):
        for sz in(-1,1): X_,Z_=cx+sx*a,cz+sz*a; lathe(X_,y-9,Z_,[(3.1,0),(2.7,6),(2.6,15.2),(2.95,15.6),(2.95,16.4),(2.5,16.4),(2.5,15.8),(0,15.8)],18,lay=MAS); colcyl(X_,Z_,2.8,y-9,y+7.4)
    K=6.2; top=y+13.4; box(cx,y-.5,cz,K*2,13.9,K*2,0,lay=MAS,top=COB,taper=.0); crn=.5
    for (x0,z0,x1,z1) in((-K,-K,K,-K),(K,-K,K,K),(-K,K,K,K)): crenel(cx+x0,cz+z0,cx+x1,cz+z1,top,.5)
    for (x,z,ya) in((0,K,0),(K,0,math.pi/2),(0,-K,math.pi),(-K,0,-math.pi/2)):
        for o in(-3,3):
            for hh in(5.2,9.6): f_=tf(cx+x,cz+z,ya); window((lambda f_,o:lambda a,b,c:f_(a+o,b,c))(f_,o),0,y+hh,0,.6,1.5,rng.random()<.5)
    PL=[]; 
    def plat(x,yy,z,kind,s=2.1):
        with on(cls=(kind+':p%d'%len(PL)) if kind!='solid' else 'solid',lay=COB if kind!='secret' else TAT,tint=(1,1,1) if kind!='secret' else (1.6,2.2,2.6)): box(x,yy-.35,z,s,.35,s,0,bottom=True,act=kind if kind!='solid' else None,sub=1.2)
        if kind=='solid':
            with on(lay=WOO): box(x,y-.2,z,.24,yy-.35-y+.2,.24,col=True,sub=4) if yy-y<9 else None
        PL.append([round(x,2),round(yy,2),round(z,2),kind])
    o1=K+1.7; dy=.80; yy=y+.0
    # جهة 1 (جنوب، من الغرب للشرق)
    for i,k in enumerate(('solid','past','solid','past')): yy+=dy; plat(cx-5.4+i*3.5,yy,cz+o1,k)
    yy+=dy; plat(cx+K+2.0,yy,cz+K+1.6,'solid',3.0); L1=yy
    for i in range(3): yy+=dy; plat(cx+o1,yy,cz+K-2.4-i*3.9,'past')
    yy+=dy; plat(cx+K+1.8,yy,cz-K-1.7,'solid',3.0)
    for i in range(3): yy+=dy; plat(cx+K-2.4-i*4.0,yy,cz-o1,'secret')
    yy+=dy; plat(cx-K-2.9,yy,cz-K-2.0,'solid',4.4)
    for i in range(3):
        yy+=dy; plat(cx-K-1.35,yy,cz-K+2.6+i*3.6,'secret',2.1); plat(cx-K-4.7,yy,cz-K+2.6+i*3.6,'past',2.1)
    print('top',yy,top); yy+=dy; plat(cx-K-2.9,yy,cz+K+.6,'solid',4.4); 
    # من آخر منصّة لسطح البرج
    rise=top-yy; stairs(cx-K-.0+1.2-2.6,yy,cz+K+1.75,3.4,rise,1.9,0,solid=False); box(cx-K+1.9,top-.35,cz+K+.9,3.2,.35,3.6,0,lay=COB,bottom=True)
    MARK['plats']=PL; M('keep',cx,y,cz,K,top); M('br1',cx-4.6,top,cz-4.6); M('br2',cx+4.6,top,cz+4.6); M('ember_cas',cx,top+1.4,cz)
    for k in('br1','br2'): x,yy_,z=MARK[k]; lathe(x,yy_,z,[(.7,0),(.6,.2),(.35,.35),(.35,.9),(.75,1.15),(.8,1.35),(.5,1.25)],12,lay=MAS); colcyl(x,z,.6,top-1,top+1.3)
    for x,z,nx,nz in((cx-K-.02,cz+2,-1,0),(cx+K+.02,cz-1,1,0),(cx+2,cz+K+.02,0,1),(cx-1,cz-K-.02,0,-1)): wall_lamp(x,y+2.9,z,nx,nz,10)
    for s_ in(-1,1): wall_lamp(cx+4+s_*2.4,y+3,cz+a+1.1,0,1,10)
    for x,z,s in((cx-12,cz+12,1.1),(cx-11,cz+12.8,.8),(cx+13,cz-11,1)): jar(x,z,s,y)
    for x,z,s,b in((cx-12.6,cz-9,.9,.2),(cx-12.4,cz-10,.7,.5),(cx+12.5,cz+9,.8,.2)): crate(x,z,s,b,y)
    post(75,34); post(56,38.5); post(92,36.5)
# ================= المنارة =================
with on(reg=LIG):
    lx,lz=0,-113; y=17.0
    arch(0,16.2,-95.5,9,8.4,2.2,0,3.4,5.0,tint=(1.06,1.03,.98)); crenel(-4.4,-95.5,4.4,-95.5,24.6,1.0); M('ldoor',0,17,-95.5)
    for s_ in(-1,1): wall(s_*4.4,-95.5,s_*14,-99,12,9.5,1.2); wall_lamp(s_*2.6,20.2,-94.4,0,1,10)
    MARK['sockets']=[[s_*1.0+o,22.3,-94.3] for s_,o in((-1.95,0),(-.65,0),(.65,0),(1.95,0))]
    prof=[(5.6,-1),(5.6,.6),(5.1,.8),(4.35,8),(3.9,15),(3.9,15.0)]; lathe(lx,y,lz,prof,28,lay=PLA,tint=(1.08,1.06,1.03)); colcyl(lx,lz,4.7,y-1,y+15)
    for k,yy in enumerate((4,9.5)): r=5.1-(yy-.8)*.105; lathe(lx,y+yy,lz,[(r+.02,0),(r-.12,1.6)],28,lay=TAT,s=1.62)
    # درج لولبي
    G=15.0; n=30; turns=1.28; a0=math.pi*.10; r=6.35; wd=2.3; STEP=[]
    for i in range(n):
        t=(i+.5)/n; ang=a0+t*turns*2*math.pi; L=turns*2*math.pi*r/n; rise=G/n; x,z=lx+r*math.sin(ang),lz+r*math.cos(ang); yb=y+rise*i
        stairs(x,yb,z,L+.18,rise+.0,wd,ang,n=2,solid=False,lay=COB)
        if i%5==2: g=yb-.4; x2,z2=lx+(r+.75)*math.sin(ang),lz+(r+.75)*math.cos(ang); box(x2,y-.5,z2,.4,g-y+.5,.4,ang,col=True,sub=3)
    aE=a0+turns*2*math.pi; MARK['stair']=[a0,turns,r,G,y,lx,lz,aE]
    # الشرفة
    R2=8.2; gap=.36
    seg=36
    A=[aE+k/seg*(2*math.pi-1.35) for k in range(seg+1)]
    for k in range(seg):
        a,b=A[k],A[k+1]; p=lambda r,t,yy:(lx+r*math.sin(t),yy,lz+r*math.cos(t)); yt=y+G
        quad(p(R2,a,yt),p(R2,b,yt),p(3.6,b,yt),p(3.6,a,yt),lay=COB,sub=3); quad(p(3.6,a,yt-.5),p(3.6,b,yt-.5),p(R2,b,yt-.5),p(R2,a,yt-.5),lay=PLA,sub=3); quad(p(R2,a,yt-.5),p(R2,b,yt-.5),p(R2,b,yt),p(R2,a,yt),lay=MAS,sub=3)
        m=(a+b)/2; colbox(lx+5.9*math.sin(m),yt-.5,lz+5.9*math.cos(m),1.6,.5,4.7,m)
        quad(p(R2,a,yt+.86),p(R2,b,yt+.86),p(R2,b,yt+.98),p(R2,a,yt+.98),lay=PLA,sub=9); quad(p(R2-.3,b,yt+.86),p(R2-.3,a,yt+.86),p(R2-.3,a,yt+.98),p(R2-.3,b,yt+.98),lay=PLA,sub=9); quad(p(R2,a,yt+.98),p(R2,b,yt+.98),p(R2-.3,b,yt+.98),p(R2-.3,a,yt+.98),lay=PLA,sub=9)
        x,_,z=p(R2-.15,m,0); lathe(x,yt,z,[(.13,0),(.08,.2),(.13,.45),(.07,.75),(.13,.86)],6,lay=PLA); colbox(x,yt,z,1.5,1.1,.3,m)
    for k in(0,seg):
        x,_,z=p(5.9,A[k],0)
        if k==seg: colbox(x,yt,z,.2,1.1,4.6,A[k])
    # غرفة الضو
    lathe(lx,y+G,lz,[(3.6,0),(3.6,1.0),(3.3,1.1)],24,lay=PLA); colcyl(lx,lz,3.6,y+G-1,y+G+7)
    for k in range(8): a=k/8*2*math.pi; box(lx+3.2*math.sin(a),y+G+1.0,lz+3.2*math.cos(a),.16,3.2,.16,a,col=False,lay=TAT,tint=(.05,.05,.06),sub=9)
    lathe(lx,y+G+4.2,lz,[(3.7,0),(3.75,.25),(2.9,1.0),(1.5,1.9),(.3,2.4),(.18,3.4),(0,3.5)],24,lay=PLA,tint=(.55,.24,.18))
    lathe(lx,y+G+1.0,lz,[(1.0,0),(.8,.3),(.8,.6),(0,.6)],14,lay=MAS); M('lens',lx,y+G+2.6,lz); M('gal',lx,y+G,lz)
    house(-11.2,-108.5,5,5,3.2,.9,17,dom=True,lampf=[0],lit=(1,1,1,1)); post(6,-101,9); M('home',-8.2,17,-105)
# ================= العتمة (شوك) =================
MARK['thorns']['t0']=[-20,2.3,70.2,4.0,0]
def thorn(name,x,y,z,w,yaw,H=4.2):
    q=np.random.default_rng(abs(hash(name))%99+int(abs(x))); f=tf(x,z,yaw)
    with on(cls='thorn:'+name,lay=BAR,tint=(.16,.12,.22)):
        for i in range(int(w*5.5)):
            p=np.array([q.uniform(-w/2,w/2),q.uniform(-.3,.6),q.uniform(-.7,.7)]); d=np.array([q.normal(0,.6),1.4,q.normal(0,.4)]); n=9; r0=q.uniform(.10,.2); pts=[p.copy()]
            for k in range(n): d+=q.normal(0,.55,3)+[(-p[0])*.08,-.1*(p[1]>H*.6),-p[2]*.3]; d/=np.linalg.norm(d); p=p+d*H/7; p[0]=np.clip(p[0],-w/2,w/2); p[1]=max(p[1],-.2); pts.append(p.copy())
            pts=np.array(pts); P=[];Nn=[];U=[];T=[]
            for k,pp in enumerate(pts):
                t=pts[min(k+1,n)]-pts[max(k-1,0)]; t/=np.linalg.norm(t); u=np.cross(t,[0,0,1.]); u/=np.linalg.norm(u)+1e-9; v=np.cross(t,u); r=r0*(1-k/(n+.5))
                for j in range(5): a=j/5*6.283; o=u*math.cos(a)+v*math.sin(a); P.append(f(*(pp*[1,1,1]+o*r+[0,0,0])[[0,1,2]]*np.array([1,1,1]))); Nn.append((o[0],o[1],o[2])); U.append((j/5,k*.4))
            P=np.array(P); P[:,1]+=y
            for k in range(n):
                for j in range(5): a=k*5+j;b=k*5+(j+1)%5; T+=[(a,b,b+5),(a,b+5,a+5)]
            emit(P,Nn,U,T)
            for k in range(2,n):       # أشواك
                a=q.uniform(0,6.28); o=np.array([math.cos(a),math.sin(a)*.7,math.sin(a*2)*.6]); b=pts[k]; e=b+o*.38; s_=np.array([0,.05,0]); A_=[f(*v) for v in(b-s_,b+s_,e)]; A_=[(v[0],v[1]+y,v[2]) for v in A_]; emit(A_,np.tile(o,(3,1)),[(0,0),(.1,0),(0,.1)],[(0,1,2)])
    COL.append([x,y+H/2,z,w/2,H/2+1,.7,yaw,0,'thorn:'+name])
for k,(x,y,z,w,yaw) in MARK['thorns'].items(): thorn(k,x,y,z,w,yaw)
for t in MARK['thorns'].values(): pass
# ================= نبات =================
BL=[c for c in COL if len(c)==9 and c[7]==0]
def free(x,z,r):
    if H1(x,z)<1.2: return False
    i,j=int((x-X0)/CS),int((z-X0)/CS)
    if mask[max(0,j-1):j+2,max(0,i-1):i+2].max()>.25: return False
    if np.hypot(x,z-30)<18 or (np.hypot(x+66,z+78)<13) or (np.hypot(x,z+113)<9): return False
    for c in BL:
        a,b=rot(x-c[0],z-c[2],-c[6]); 
        if abs(a)<c[3]+r and abs(b)<c[5]+r: return False
    return True
gy,gx=np.gradient(h,CS); slope=np.hypot(gx,gy)
def sl(x,z): return slope[int((z-X0)/CS),int((x-X0)/CS)]
def reg_of(x,z): 
    P=[(0,92),(0,30),(-92,6),(48,-56),(-64,-74),(102,6),(0,-108)]; S=[1,.9,1.25,1,1.1,1,1]; return int(np.argmin([math.hypot(x-a,z-b)/s for (a,b),s in zip(P,S)]))
q=np.random.default_rng(77); placed=[]
def scatter(n,kind,cond,rmin,s0,s1):
    c=0
    for _ in range(n*30):
        if c>=n: break
        x,z=q.uniform(-140,140,2)
        if not cond(x,z) or not free(x,z,1.2) or sl(x,z)>.55: continue
        if any((x-a)**2+(z-b)**2<rmin**2 for a,b in placed): continue
        placed.append((x,z)); s=q.uniform(s0,s1); TREES.append([kind,round(x,2),round(H1(x,z)-.08,2),round(z,2),round(s,2),round(q.uniform(0,6.28),2)]); colcyl(x,z,.34*s if kind==0 else .25*s,H1(x,z)-1,H1(x,z)+2.6*s); c+=1
    print('trees',kind,c)
for x,z in((-3.5,50),(-12.5,57),(4,-12),(-13,-8),(-15,-20),(-11.5,-40),(1,-44),(-9.5,-62),(4.5,-70),(19,-20),(9,-24),(-24,24),(-24,32),(30,33),(42,45),(-12,52)):
    if free(x,z,.5): placed.append((x,z)); s=q.uniform(.9,1.35); TREES.append([1,x,round(H1(x,z)-.1,2),z,round(s,2),round(q.uniform(0,6),2)]); colcyl(x,z,.25*s,H1(x,z)-1,H1(x,z)+3)
scatter(62,0,lambda x,z:math.hypot(x+98,z-2)<52,4.6,.85,1.25); scatter(70,0,lambda x,z:math.hypot(x,z)<112 and H1(x,z)<13,6.5,.8,1.2); scatter(34,1,lambda x,z:math.hypot(x,z)<120 and H1(x,z)<16,6,.8,1.4)
c=0
for _ in range(900):
    x,z=q.uniform(-130,130,2)
    if c<26 and not(abs(x)<36 and z>64) and free(x,z,1.5) and sl(x,z)<.5 and all((x-a)**2+(z-b)**2>9 for a,b in placed): 
        with on(reg=reg_of(x,z)): cactus(x,z,c+300)
        placed.append((x,z)); c+=1
c=0
for _ in range(4000):
    x,z=q.uniform(-150,150,2); hh=H1(x,z); shoreb=-1.5<hh<1.6
    if c<95 and (shoreb or sl(x,z)>.8) and not(abs(x)<38 and z>66) and mask[int((z-X0)/CS),int((x-X0)/CS)]<.1 and all((x-a)**2+(z-b)**2>14 for a,b in placed):
        if not free(x,z,1) and hh>1.3: continue
        with on(reg=reg_of(x,z)): rock(x,hh+.1,z,q.uniform(.8,2.6),500+c,q.uniform(.5,.95),tint=(1.0,.97,.92))
        placed.append((x,z)); c+=1
fw=[[(-30,8),(-42,6),(-48,-6)],[(24,4),(40,2),(52,8)],[(-30,48),(-44,52),(-52,62)],[(46,54),(58,60),(70,58)],[(-34,-14),(-46,-22)],[(24,20),(38,22)],[(64,14),(72,4)]]
for P in fw:
    with on(reg=HUB): fieldwall(P)
# قطع أثرية متفرقة
with on(reg=HUB,lay=MAS):
    for i,(x,z,Hh) in enumerate(((44,12,2.6),(47,15,1.2),(41,16,3.4),(48,10.5,.6),(-40,-2,2.2),(-37,-5,3.2),(-42.5,-6.5,.8))): y=H1(x,z); lathe(x,y-.4,z,[(.62,0),(.62,.5),(.44,.6),(.40,Hh),(.40,Hh+.02),(0,Hh)],14); colcyl(x,z,.5,y-1,y+Hh)
# ================= شجر (نماذج منفصلة) =================
def mark(): return len(Vp)
def olive(seed,lod):
    q=np.random.default_rng(seed)
    with on(cls='tree:olive%d_%d'%(seed,lod),lay=BAR,tint=(1.0,.95,.88),reg=0):
        def limb(p,d,r,L,dep):
            n=4 if lod==0 else 2; sg=7 if lod==0 else 4; P=[];Nn=[];U=[];p=p.copy();pp=[p.copy()]
            for k in range(n): d=d+q.normal(0,.22,3); d/=np.linalg.norm(d); p=p+d*L/n; pp.append(p.copy())
            for k,o in enumerate(pp):
                rr=r*(1-.42*k/n)*(1.35 if dep==0 and k==0 else 1)
                for j in range(sg): a=j/sg*6.283; g=1+.22*math.sin(a*3+k); P.append(o+[math.cos(a)*rr*g,0,math.sin(a)*rr*g]);Nn.append((math.cos(a),.1,math.sin(a)));U.append((j/sg*2,k*L/n))
            T=[]
            for k in range(n):
                for j in range(sg): a=k*sg+j;b=k*sg+(j+1)%sg;T+=[(a,a+sg,b+sg),(a,b+sg,b)]
            emit(P,Nn,U,T)
            if dep<2:
                m=3 if dep==0 else 2; a0=q.uniform(0,6.28)
                for i in range(m): a=a0+i/m*6.283+q.uniform(-.4,.4); limb(p,np.array([math.cos(a)*.95,.75 if dep==0 else .55,math.sin(a)*.95]),r*.55,L*.78,dep+1)
            else: tips.append(p)
        tips=[]; limb(np.zeros(3),np.array([q.normal(0,.2),1,q.normal(0,.2)]),.30,1.15,0)
        c=np.mean(tips,0)
        for i,t in enumerate(tips): cards(t[0],t[1]+.25,t[2],.95,.62,.95,(9 if lod==0 else 3),(1.35 if lod==0 else 2.3),LEA,seed*100+i,(1.15,1.18,1.1),1.0,.5)
        cards(c[0],c[1]+.8,c[2],1.3,.6,1.3,(12 if lod==0 else 4),(1.5 if lod==0 else 2.6),LEA,seed*100+77,(1.25,1.28,1.2),1.0,.6)
def cypress(lod):
    with on(cls='tree:cyp0_%d'%lod,lay=BAR,reg=0): 
        lathe(0,0,0,[(.2,0),(.14,1.0),(.05,5)],6)
        q=np.random.default_rng(9); n=46 if lod==0 else 12
        for i in range(n): t=i/n; yy=.7+t*7.2; r=.85*math.sin(min(1,(t*1.02+.08))**.75*math.pi)**.8+.08; a=i*2.4; s_=1.5 if lod==0 else 2.4; cards(math.cos(a)*r*.5,yy,math.sin(a)*r*.5,.3*r,.3,.3*r,1,s_*(.55+r*.55),CYP,i+900,(1.0,1.1,1.0),.5,.2)
for s in(1,2):
    for l in(0,1): olive(s,l)
cypress(0); cypress(1)
# ================= تجميع =================
P=np.concatenate(Vp);Nn=np.concatenate(Vn);U=np.concatenate(Vu);La=np.concatenate(Vl);C=np.concatenate(Vc);Rg=np.concatenate(Vr);E=np.concatenate(Ve);T=np.concatenate(Tr)
Nn/=np.maximum(np.linalg.norm(Nn,axis=1,keepdims=True),1e-9)
tc=np.concatenate([np.full(n,i) for i,(c,n,_) in enumerate(Gr)]); cls=[g[0] for g in Gr]; vc=np.concatenate([np.full(len(p),i) for i,p in enumerate(Vp)])
print('verts',len(P),'tris',len(T),round(time.time()-T0,1),'s')
solidE=np.array([c=='solid' for c in cls]); isleaf=np.isin(La,(LEA,BOU,CYP)); occT=T[solidE[tc]&~isleaf[T[:,0]]]
# الأرض كمثلثات
i=(np.arange(N-1)[:,None]*N+np.arange(N-1)).ravel(); TV=np.stack([GX.ravel(),h.ravel(),GZ.ravel()],1); TT=np.concatenate([np.stack([i,i+N,i+1],1),np.stack([i+1,i+N,i+N+1],1)])
OV=[P,TV]; OT=[occT,TT+len(P)]; b=len(P)+len(TV)
ic=trimesh.creation.icosphere(1)
for k,x,y,z,s,a in TREES:
    for e in ([(0,2.55*s,0,1.75*s,.85*s)] if k==0 else [(0,2.6*s,0,.55*s,2.4*s),(0,5.4*s,0,.42*s,2.3*s)]): OV.append(ic.vertices*[e[3],e[4],e[3]]+[x+e[0],y+e[1],z+e[2]]); OT.append(ic.faces+b); b+=len(ic.vertices)
    OV.append(np.array([[x-.2,y,z],[x+.2,y,z],[x,y+2*s,z]])); OT.append(np.array([[0,1,2]])+b); b+=3
OV,OT=np.concatenate(OV),np.concatenate(OT); RI=RayMeshIntersector(trimesh.Trimesh(OV,OT,process=False))
SUN=np.array([.72,.50,.48]); SUN/=np.linalg.norm(SUN)
def hits(o,d,mx):
    r=RI._scene.run(o.astype('f4'),d.astype('f4'),query='OCCLUDED',tnear=np.zeros(len(o),'f4'),tfar=np.full(len(o),mx,'f4') if np.isscalar(mx) else mx.astype('f4')) if False else None
    dist=RI._scene.run(o.astype('f4'),d.astype('f4'),query='DISTANCE'); return dist<mx
def light(P,Nn,ns=36,ms=6,leaf=None):
    q=np.random.default_rng(1); n=len(P); o=P+Nn*.06; ao=np.zeros(n)
    k=np.arange(ns); u=(k+.5)/ns; ph=k*2.399963; D=np.stack([np.sqrt(u)*np.cos(ph),np.sqrt(1-u),np.sqrt(u)*np.sin(ph)],1)
    up=np.where(np.abs(Nn[:,1:2])<.95,[[0,1.,0]],[[1.,0,0]]); t=np.cross(up,Nn); t/=np.linalg.norm(t,axis=1,keepdims=True); bt=np.cross(Nn,t)
    for d in D: w=t*d[0]+Nn*d[1]+bt*d[2]; ao+=~hits(o,w,9.0)
    ao/=ns; sun=np.zeros(n); nl=np.clip(Nn@SUN,0,1)
    for i in range(ms): sun+=~hits(o,np.tile(SUN,(n,1))+q.normal(0,.022,(n,3)),1e5)
    sun=sun/ms*nl; warm=np.zeros(n)
    for x,y,z,r,k,_ in LAMPS:
        v=np.array([x,y,z])-P; d=np.linalg.norm(v,axis=1); m=np.nonzero(d<r)[0]
        if not len(m): continue
        dd=v[m]/np.maximum(d[m],.05)[:,None]; c=np.clip((Nn[m]*dd).sum(1)*.85+.15,0,1); vis=np.zeros(len(m))
        for j in range(4): tgt=v[m]+q.normal(0,.12,(len(m),3)); L=np.linalg.norm(tgt,axis=1); H_=hits(P[m]+Nn[m]*.06,tgt/L[:,None],np.maximum(L-.5,.01)); vis+=~H_
        warm[m]+=k*c*vis/4*(1-d[m]/r)**2*1.0/(1+.10*d[m]**2)*2.2
    return ao,sun,warm
t=time.time(); ao,sun,warm=light(P,Nn); print('light verts',round(time.time()-t,1))
tr=np.array([c.startswith('tree') for c in cls])[vc]; ao[tr]=np.where(isleaf[tr],1,.75); sun[tr]=np.clip(Nn[tr]@SUN,0,1)*.9+.1; warm[tr]=0
gh=np.array([c.split(':')[0] in('past','secret') for c in cls])[vc]; ao[gh]=np.maximum(ao[gh],.45)
lf=isleaf&~tr; sun[lf]=np.maximum(sun[lf],.25); ao[lf]=np.maximum(ao[lf],.55)
# خريطة إضاءة الأرض
LM=1024; ex=-X0+CS/2*0; c=(np.arange(LM)+.5)/LM*(2*ex)-ex; LX,LZ=np.meshgrid(c,c); ny=1/np.sqrt(1+slope**2); nx_=map_coordinates(-gx*ny,[(LZ-X0)/CS,(LX-X0)/CS],order=1); nz_=map_coordinates(-gy*ny,[(LZ-X0)/CS,(LX-X0)/CS],order=1); nyy=np.sqrt(np.clip(1-nx_**2-nz_**2,.01,1))
PP=np.stack([LX.ravel(),hy(LX.ravel(),LZ.ravel()),LZ.ravel()],1); NN=np.stack([nx_.ravel(),nyy.ravel(),nz_.ravel()],1); wet=PP[:,1]>-2.5; a=np.ones(LM*LM);s=np.ones(LM*LM);w=np.zeros(LM*LM); t=time.time(); PP2=PP.copy(); PP2[:,1]+=.05; a[wet],s[wet],w[wet]=light(PP2[wet],NN[wet],24,4); print('light ground',round(time.time()-t,1))
g=lambda v,k: gaussian_filter(v.reshape(LM,LM),k)
mk=map_coordinates(gaussian_filter(mask,.5),[(LZ-X0)/CS,(LX-X0)/CS],order=1)
LMAP=np.dstack([g(a,1.1),g(s,.7),np.sqrt(np.clip(g(w,.9)/1.6,0,1)),np.clip(mk,0,1)]); 
Image.fromarray((LMAP[...,:3]*255).clip(0,255).astype('u1')).save('../assets/light.webp',quality=90,method=4)
# ================= كتابة =================
wq=np.sqrt(np.clip(warm/1.6,0,1)); dt=np.dtype([('p','<i2',3),('pad','<i2'),('n','i1',3),('l','u1'),('u','<i2',2),('c','u1',4),('m','u1',4)]); 
groups=[]; bufV=[];bufI=[]; vo=io=0; order={}
for gi,(c,n,ce) in enumerate(Gr):
    k=c if c!='solid' else 'solid:%d_%d'%(int((ce[0]+200)//50),int((ce[2]+200)//50)); order.setdefault(k,[]).append(gi)
t0s=np.concatenate([[0],np.cumsum([g[1] for g in Gr])]); v0s=np.concatenate([[0],np.cumsum([len(v) for v in Vp])])
for k,gs in order.items():
    vi=np.concatenate([np.arange(v0s[g],v0s[g+1]) for g in gs]); mp=np.zeros(len(P),'i4'); mp[vi]=np.arange(len(vi)); ti=mp[np.concatenate([T[t0s[g]:t0s[g+1]] for g in gs])]
    if len(vi)>65500: print('BIG',k,len(vi))
    a=np.zeros(len(vi),dt); a['p']=np.round(P[vi]*128); a['n']=np.round(Nn[vi]*127); a['l']=La[vi]; uu=U[vi].copy(); a['u']=np.clip(np.round(uu*1024),-32767,32767); a['c'][:,:3]=np.clip(C[vi]*100,0,255); a['c'][:,3]=ao[vi]*255; a['m'][:,0]=np.clip(sun[vi],0,1)*255; a['m'][:,1]=wq[vi]*255; a['m'][:,2]=Rg[vi]; a['m'][:,3]=np.where(E[vi,0]>0,128+E[vi,0]*127,E[vi,1]*100)
    pv=P[vi]; mn,mxx=pv.min(0),pv.max(0); groups.append(dict(k=k,v=[vo,len(vi)],i=[io,ti.size],b=[round(float(x),2) for x in(*mn,*mxx)])); bufV.append(a.tobytes());bufI.append(ti.astype('<u2').tobytes()); vo+=len(vi);io+=ti.size
hq=np.round(h*256).astype('<i2').tobytes(); mm=(np.clip(mask,0,1)*255).astype('u1'); terr=(TERR*tz*255).astype('u1')
import zlib
blob=b''.join(bufV)+hq+mm.tobytes()+terr.tobytes()+b''.join(bufI); open('../assets/world.bin','wb').write(blob)
def rd(o): return round(o,3) if isinstance(o,float) else {k:rd(v) for k,v in o.items()} if isinstance(o,dict) else [rd(v) for v in o] if isinstance(o,(list,tuple)) else o
MARK['dyn']=DYN
json.dump(rd(dict(N=N,CS=CS,X0=X0,nv=vo,ni=io,groups=groups,col=COL,mark=json.loads(json.dumps(MARK,default=float)),trees=TREES,lamps=[[*map(float,l)] for l in LAMPS],sun=SUN.tolist())),open('../assets/world.json','w'),separators=(',',':'))
print('verts',vo,'tris',io//3,'groups',len(groups),'cols',len(COL),'bin',len(blob)//1024,'KB z',len(zlib.compress(blob,6))//1024,'KB lamps',len(LAMPS),round(time.time()-T0,1),'s')
