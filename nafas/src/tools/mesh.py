# أشكال أساسية لبناء السلاح والدرع: كل شكل = (نقاط، مثلثات، ألوان)
import numpy as np, math
class M:
    def __init__(s): s.v=[]; s.t=[]; s.c=[]; s.n=0
    def add(s,v,t,c):
        v=np.asarray(v,'f8'); t=np.asarray(t,int); s.v.append(v); s.t.append(t+s.n); c=np.asarray(c,'f8'); s.c.append(np.tile(c,(len(v),1)) if c.ndim==1 else c); s.n+=len(v); return s
    def arr(s): return np.concatenate(s.v),np.concatenate(s.t),np.concatenate(s.c)
def grid(nu,nv,wrap=False):
    t=[]
    for j in range(nv-1):
        for i in range(nu if wrap else nu-1):
            a=j*nu+i; b=j*nu+(i+1)%nu; t+=[[a,b,b+nu],[a,b+nu,a+nu]]
    return np.array(t)
def rbox(m,c,size,col,r=.004,R=None,seg=1):
    # صندوق بحواف مدوّرة
    h=np.array(size)/2; r=min(r,h.min()*.98); V=[];T=[];n=0; q=[-1,-(1-1e-6),(1-1e-6),1] if seg==1 else None
    for ax in range(3):
        for sg in(-1,1):
            u,w=(ax+1)%3,(ax+2)%3; us=[-h[u],-h[u]+r,h[u]-r,h[u]]; ws=[-h[w],-h[w]+r,h[w]-r,h[w]]
            P=np.zeros((16,3))
            for j in range(4):
                for i in range(4): P[j*4+i,ax]=sg*h[ax]; P[j*4+i,u]=us[i]; P[j*4+i,w]=ws[j]
            k=np.clip(P,-(h-r),h-r); d=P-k; l=np.linalg.norm(d,axis=1,keepdims=True); P=k+d/np.maximum(l,1e-9)*r
            t=grid(4,4); 
            if sg<0: t=t[:,::-1]
            V.append(P); T.append(t+n); n+=16
    V=np.concatenate(V)
    if R is not None: V=V@np.asarray(R).T
    m.add(V+np.array(c),np.concatenate(T),col)
def lathe(m,c,prof,col,ax=2,seg=16,cap=True,sq=None):
    # prof: [(موضع على المحور، نصف قطر)]
    V=[];
    for z,r in prof:
        for i in range(seg):
            a=i/seg*2*math.pi; x,y=math.cos(a)*r,math.sin(a)*r
            if sq: x*=sq[0]; y*=sq[1]
            p=[0,0,0]; p[ax]=z; p[(ax+1)%3]=x; p[(ax+2)%3]=y; V.append(p)
    t=grid(seg,len(prof),True); V=np.array(V)
    # حواف حادة: نكرر الحلقات
    VV=[];TT=[];n=0
    for j in range(len(prof)-1):
        a=V[j*seg:(j+1)*seg]; b=V[(j+1)*seg:(j+2)*seg]; VV+=[a,b]; TT.append(grid(seg,2,True)+n); n+=2*seg
    if cap:
        for j,fl in((0,1),(len(prof)-1,0)):
            if prof[j][1]<1e-5: continue
            a=V[j*seg:(j+1)*seg]; VV+=[a,a.mean(0,keepdims=True)]; q=np.array([[i,(i+1)%seg,seg] for i in range(seg)]); TT.append((q[:,::-1] if fl else q)+n); n+=seg+1
    T=np.concatenate(TT); m.add(np.concatenate(VV)+np.array(c),T,col)
def tri2(P):
    # تثليث مضلع بسيط (قص أذن)
    P=[tuple(p) for p in P]; I=list(range(len(P))); area=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P)))
    if area<0: I=I[::-1]
    cr=lambda a,b,c:(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]); T=[]; g=0
    while len(I)>3 and g<9999:
        g+=1
        for k in range(len(I)):
            a,b,c=I[k-1],I[k],I[(k+1)%len(I)]
            if cr(a,b,c)<=1e-12: continue
            if any(cr(a,b,q)>=-1e-12 and cr(b,c,q)>=-1e-12 and cr(c,a,q)>=-1e-12 for q in I if q not in(a,b,c)): continue
            T.append((a,b,c)); I.pop(k); break
        else: break
    if len(I)==3: T.append(tuple(I))
    return T,area>0
def extr(m,P,x0,x1,col,b=.002,flip=False):
    # مضلع جانبي (z,y) مبثوق على x من x0 إلى x1 مع شطفة b
    P=np.array(P,'f8'); T,ccw=tri2(P); 
    if not ccw: P=P[::-1]; T,_=tri2(P)
    n=len(P); e=np.roll(P,-1,0)-P; nr=np.stack([e[:,1],-e[:,0]],1); nr/=np.maximum(np.linalg.norm(nr,axis=1,keepdims=True),1e-9); vn=nr+np.roll(nr,1,0); vn/=np.maximum((vn*nr).sum(1,keepdims=True),.35); In=P-vn*b
    mk=lambda Q,x:np.stack([np.full(n,x),Q[:,1],Q[:,0]],1); V=[];TT=[];k=0
    def face(Q,x,rev):
        nonlocal k; V.append(mk(Q,x)); t=np.array(T); TT.append((t[:,::-1] if rev else t)+k); k+=n
    def ring(A,xa,B,xb):
        nonlocal k
        for i in range(n):
            j=(i+1)%n; q=np.array([[xa,A[i,1],A[i,0]],[xa,A[j,1],A[j,0]],[xb,B[j,1],B[j,0]],[xb,B[i,1],B[i,0]]]); V.append(q); TT.append(np.array([[0,1,2],[0,2,3]])+k); k+=4
    lo,hi=min(x0,x1),max(x0,x1); face(In,lo,True); face(In,hi,False); ring(In,lo,P,lo+b); ring(P,lo+b,P,hi-b); ring(P,hi-b,In,hi)
    V=np.concatenate(V); TT=np.concatenate(TT); c=V.mean(0); v=V[TT]; f=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]);
    # اتجاه الوجوه: لبرا
    vol=(np.einsum('ij,ij->i',v[:,0]-c,f)).sum()
    if vol<0: TT=TT[:,::-1]
    m.add(V,TT,col)
def tube(m,pts,r,col,seg=8):
    pts=np.array(pts,'f8'); V=[]
    for i,p in enumerate(pts):
        d=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]; d/=np.linalg.norm(d); a=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]); a/=np.linalg.norm(a); b=np.cross(d,a)
        for k in range(seg): t=k/seg*2*math.pi; V.append(p+(a*math.cos(t)+b*math.sin(t))*r)
    m.add(V,grid(seg,len(pts),True),col)
def weld_normals(v,t,ang=42):
    # نواعم ضمن زاوية، وحواف حادة فوقها. بيرجع رؤوس مفصولة
    f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); a=np.linalg.norm(f,axis=1); keep=a>1e-12; t=t[keep]; f=f[keep]; fn=f/a[keep][:,None]
    key=np.unique(np.round(v,6),axis=0,return_inverse=True)[1].ravel(); at={}
    for i,q in enumerate(t):
        for k in q: at.setdefault(key[k],[]).append(i)
    c=math.cos(math.radians(ang)); N=np.zeros((len(t),3,3))
    for i,q in enumerate(t):
        for j,k in enumerate(q):
            L=at[key[k]]; g=[z for z in L if fn[z]@fn[i]>c]; s=f[g].sum(0); N[i,j]=s/np.linalg.norm(s)
    return t,N
