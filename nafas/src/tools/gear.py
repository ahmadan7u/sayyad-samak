# الدرع والخوذة والشنطة: مبنيين على قياس الجسم نفسه وبينحنوا مع العمود الفقري
import json, sys
from people import *
from mesh import *
def build_gear(k):
    j=JOB['h' if k=='m' else 'l']; pos,heads,tails=shape(*j['shp']); pos=remodel(pos,FACEM[k]); L=bi['layout']; tri=pos_tri=view(bb,L['indices']).reshape(-1,3); src=view(bb,L['source'])
    sh=J(f"items/{j['shoe']}.json"); 
    ps=json.load(open('/home/user/nafas/build/%s.json'%('h' if k=='m' else 'l'))); H0=np.array(ps['heads']); H=lambda n:H0[K2.index(n)]
    fl=heads[names.index('pelvis')][1]-H('pelvis')[1]; P=pos-[0,fl,0]
    D=np.zeros((N,len(K2)))
    for q in range(4): np.add.at(D,(np.arange(N),to2[bj[:,q]]),bw[:,q])
    used=np.zeros(N,bool); used[src]=True; ty=P[:,1]; tor=used&(D[:,[K2.index(b) for b in('pelvis','spine_01','spine_02','spine_03','clavicle_l','clavicle_r')]].sum(1)>.72); torP=P[tor]
    hd=used&(D[:,K2.index('head')]>.5); headP=P[hd]; bt=cKDTree(P[used]); uD=D[used]
    def wts(co,only=None):
        d,ix=bt.query(co,k=6); w=1/(d+.01)**2; w/=w.sum(1,keepdims=True); W=(uD[ix]*w[...,None]).sum(1); 
        ok=[K2.index(b) for b in(only or('spine_01','spine_02','spine_03','pelvis'))]; Z=np.zeros_like(W); Z[:,ok]=W[:,ok]; s=Z.sum(1); Z[s<1e-4,K2.index((only or('spine_03',))[-1 if only else 0])]=1; return Z/Z.sum(1,keepdims=True)
    items={}
    # نصف قطر الجذع بكل زاوية وارتفاع
    y0=H('spine_01')[1]-.03; y1=H('upperarm_l')[1]-.115; y2=H('neck_01')[1]-.055; cz=H('spine_02')[2]
    hdirs=None
    def rad(y,a,pad):
        s=torP[np.abs(torP[:,1]-y)<.022]; d=np.array([math.sin(a),math.cos(a)]); q=s[:,[0,2]]-[0,cz]; return (q@d).max()+pad
    na=36; ys=np.linspace(y0,y1,8); A=np.arange(na)/na*2*math.pi; pad=.030
    m=M(); C0=[.50,0,0]; C1=[.42,0,0]; C2=[.22,0,0]; C3=[.62,0,0]    # رقم اللون بالبالِتة
    G=np.array([[rad(y,a,pad) for a in A] for y in ys]); 
    if k=='f': G=np.maximum(G,np.roll(G,1,1)*.985); G=np.maximum(G,np.roll(G,-1,1)*.985)
    for _ in range(2): G=(np.roll(G,1,1)+G*2+np.roll(G,-1,1))/4
    # من نصف القطر الداعم إلى نقاط: تقاطع مماسات متتالية
    def ring(g,y,dr=0):
        d=np.gradient(np.concatenate([g[-2:],g,g[:2]]),2*math.pi/na)[2:-2]; r=g+dr; return np.stack([r*np.sin(A)+d*np.cos(A)*.9,np.full(na,y),cz+r*np.cos(A)-d*np.sin(A)*.9],1)
    rows=[ring(G[0]-.022,ys[0]+.004)]+[ring(G[0]-.006,ys[0]-.004)]+[ring(g,y) for g,y in zip(G,ys)]+[ring(G[-1]-.008,y1+.008),ring(G[-1]-.026,y1+.004)]
    m.add(np.concatenate(rows),grid(na,len(rows),True)[:,::-1],C0)
    # صفيحة قدّام وورا
    for sg in(1,-1):
        nx,ny=9,7; W=.135 if k=='m' else .118; V=[]; yy=np.linspace(ys[2],y2,ny)
        def zs(x,y,p):
            s=torP[(np.abs(torP[:,1]-y)<.03)&(np.abs(torP[:,0]-x)<.035)]; return (s[:,2].max() if sg>0 else s[:,2].min())+sg*p
        Z=np.array([[zs(x,min(y,y2-.01),.044) for x in np.linspace(-W,W,nx)] for y in yy]); 
        for _ in range(3): Zp=np.pad(Z,1,'edge'); Z=np.maximum(Z,(Zp[1:-1,:-2]+Zp[1:-1,2:]+Zp[:-2,1:-1]+Zp[2:,1:-1])/4) if sg>0 else np.minimum(Z,(Zp[1:-1,:-2]+Zp[1:-1,2:]+Zp[:-2,1:-1]+Zp[2:,1:-1])/4)
        for ly in(0,1,2):
            for jn,y in enumerate(yy):
                w=W*(1 if jn<ny-3 else [0.94,.84,.70][jn-ny+3]); w=w-(.006 if ly==0 else 0)
                for i in range(nx): u=i/(nx-1)*2-1; e=max(abs(u),abs(jn/(ny-1)*2-1)); V.append([u*w,y+(0 if ly else (.006 if jn==0 else -.006 if jn==ny-1 else 0)),Z[jn,i]+(sg*(.004 if ly==0 else 0) if ly<2 else -sg*.034)])
        V=np.array(V); t=grid(nx,ny); n1=nx*ny; b=[i for i in range(nx)]+[nx*(q+1)-1 for q in range(1,ny)]+[n1-1-i for i in range(1,nx)]+[nx*(ny-1-q) for q in range(1,ny-1)]; TT=[t]
        for a_,b_ in((0,1),(1,2)):
            for i in range(len(b)): p,q=b[i],b[(i+1)%len(b)]; TT.append([[p+a_*n1,p+b_*n1,q+b_*n1],[p+a_*n1,q+b_*n1,q+a_*n1]])
        TT=np.concatenate([np.array(x) for x in TT]); TT=TT if sg>0 else TT[:,::-1]; m.add(V,TT,C0)
        # جيوب
        zf=lambda x,y,p:zs(x,y,p)
        if sg>0:
            for i,x in enumerate((-.078,0,.078) if k=='m' else(-.068,0,.068)): y=ys[2]+.052; z=max(zf(x-.02,y,.055),zf(x+.02,y,.055),zf(x,y+.05,.055)); rbox(m,(x,y,z+.012),(.068,.135,.036),C1,.010); rbox(m,(x,y+.058,z+.018),(.072,.036,.036),C3,.008); rbox(m,(x,y+.02,z+.031),(.022,.05,.006),C2,.002)
            y=yy[-3]; z=zf(.05,y,.05); rbox(m,(.055,y,z+.010),(.085,.055,.026),C1,.007); z=zf(-.075,y,.05); rbox(m,(-.075,y+.008,z+.016),(.042,.085,.034),C2,.006); lathe(m,(-.090,y+.05,z+.016),[(0,.006),(.05,.005),(.05,.003),(.11,.003)],C2,1,6)
        else:
            for q in range(4): y=ys[2]+.03+q*.055; z=zf(0,y,.047); rbox(m,(0,y,z),(W*1.6,.020,.008),C2,.003)
    # أحزمة الكتاف
    for s in(1,-1):
        x0=.092 if k=='m' else .080; pts=[]; f=torP[np.abs(torP[:,0]-s*x0)<.03]
        for a in np.linspace(-.25,math.pi+.25,13):
            d=np.array([math.sin(a),math.cos(a)]); o=np.array([y2-.07,cz]); q=f[f[:,1]>y2-.16]; rr=((q[:,[1,2]]-o)@d).max()+.022; pts.append([rr*d[0]+o[0],rr*d[1]+o[1]])
        pts=np.array(pts); V=[]; 
        for i,p in enumerate(pts):
            a=np.linspace(-.25,math.pi+.25,13)[i]; d=np.array([math.sin(a),math.cos(a)])
            for u,o in((-1,0),(-.8,.011),(.8,.011),(1,0)): V.append([s*x0+u*.029,p[0]+d[0]*o,p[1]+d[1]*o])
        t=grid(4,13); v=np.array(V); f_=np.cross(v[t[0,1]]-v[t[0,0]],v[t[0,2]]-v[t[0,0]]); m.add(V,t if f_[2]>0 else t[:,::-1],C1)
    v,t,c=m.arr(); items['vest']=(v,t,c,wts(v))
    # خوذة
    m=M(); ear=H('head')[1]+.055; top=headP[:,1].max(); hz=(headP[headP[:,1]>ear][:,2].max()+headP[headP[:,1]>ear][:,2].min())/2; o=np.array([0,ear+.012,hz]); q=headP-o; nt,npk=11,28
    brow=top-.057 if k=='m' else top-.055
    def low(a): # نهاية الخوذة حسب الزاوية: قدام عند الحاجب، عالجنب تحت الدان، ورا تحت
        f=math.cos(a); return brow-.004 if f>.62 else (ear-.035 if f<.30 and f>-.5 else ear-.045) if f<.30 else (brow-.004)*(f-.30)/.32+(ear-.035)*(1-(f-.30)/.32)
    dr=lambda d,p:(q@d).max()+p; V=[]; rows=[]
    def pt(a,th,p): 
        d=np.array([math.sin(th)*math.sin(a),math.cos(th),math.sin(th)*math.cos(a)]); r=dr(d,p); e=.02; dt=np.array([math.cos(th)*math.sin(a),-math.sin(th),math.cos(th)*math.cos(a)]); r2=((q@(d+dt*e)).max()+p-((q@(d-dt*e)).max()+p))/(2*e); return o+d*r+dt*r2*.85
    PT=np.zeros((nt,npk,3))
    for i in range(npk):
        a=i/npk*2*math.pi; lo=low(a); ths=np.linspace(0,2.2,45); Y=np.array([pt(a,t_,.024)[1] for t_ in ths]); tm=ths[np.argmax(Y<lo)] if (Y<lo).any() else 2.0
        for z in range(nt): PT[z,i]=pt(a,tm*z/(nt-1),.024)
    for _ in range(2): PT=(np.roll(PT,1,1)+2*PT+np.roll(PT,-1,1))/4; PT[1:-1]=(PT[:-2]+2*PT[1:-1]+PT[2:])/4
    PT[0]=PT[0].mean(0); inn=PT[-1]+(o-PT[-1])*[.12,0,.12]+[0,.006,0]; rim=PT[-1]*1; rim[:,1]-=.007; R=np.concatenate([PT.reshape(-1,3),rim,inn+[0,-.004,0],inn+[0,.03,0]]); m.add(R,grid(npk,nt+3,True)[:,::-1],C0)
    fz=PT[nt-3,0]; rbox(m,fz+[0,.012,.010],(.050,.044,.020),C2,.005); 
    for s in(1,-1): p=PT[nt-3,npk//4 if s>0 else npk*3//4]; rbox(m,p+[s*.004,-.004,.0],(.014,.022,.13),C2,.004)
    # حزام الدقن
    ch=headP[(np.abs(headP[:,0])<.012)&(headP[:,2]>hz)]; chin=np.array([0,ch[:,1][ch[:,2]>ch[:,2].max()-.09].min(),0]); cy=headP[headP[:,2]>hz+.03][:,1].min(); cz2=headP[(headP[:,1]<cy+.02)&(headP[:,2]>hz)][:,2].mean()
    for s in(1,-1):
        for z0 in(.035,-.04):
            a=np.array([s*(np.abs(headP[(np.abs(headP[:,1]-ear)<.02)][:,0]).max()-.002),ear-.02,hz+z0*.6]); b=np.array([s*.030,cy-.004,cz2+.004]); mid=(a+b)/2+[s*.014,0,.004]; pts=[a*(1-u)**2+2*mid*u*(1-u)+b*u*u for u in np.linspace(0,1,6)]; tube(m,pts,.0045,C2,5)
    tube(m,[[-.032,cy-.004,cz2+.004],[0,cy-.008,cz2+.010],[.032,cy-.004,cz2+.004]],.007,C2,6)
    v,t,c=m.arr(); W=np.zeros((len(v),len(K2))); W[:,K2.index('head')]=1; items['helm']=(v,t,c,W)
    # شنط
    for nm,(w,h,d) in dict(pack1=(.27,.36,.13),pack2=(.33,.47,.19)).items():
        m=M(); yb=y2-.02; bz=torP[(np.abs(torP[:,0])<.1)&(np.abs(torP[:,1]-(y2-.12))<.08)][:,2].min()-.050; yc=yb-h/2+.03
        rbox(m,(0,yc,bz-d/2),(w,h,d),C0,.040); rbox(m,(0,yc-h*.16,bz-d-.012),(w*.74,h*.44,.055),C1,.018); rbox(m,(0,yc+h*.40,bz-d*.52),(w*1.02,h*.17,d*1.06),C3,.026)
        for s in(1,-1):
            rbox(m,(s*(w/2+.018),yc-h*.17,bz-d*.5),(.050,h*.42,d*.68),C1,.016); rbox(m,(s*w*.24,yc+h*.12,bz-d-.004),(.022,h*.62,.012),C2,.003)
            x0=.105 if k=='m' else .092; f=torP[np.abs(torP[:,0]-s*x0)<.03]; pts=[]
            for a in np.linspace(-.9,math.pi+.35,15): d_=np.array([math.sin(a),math.cos(a)]); o2=np.array([y2-.10,cz]); rr=((f[f[:,1]>y0]-[0,0,0])[:,[1,2]]-o2)@d_; rr=min(rr.max(),.24)+.045; pts.append([s*(x0+.012),rr*d_[0]+o2[0],rr*d_[1]+o2[1]])
            V=[]; 
            for i,p in enumerate(pts):
                a=np.linspace(-.9,math.pi+.35,15)[i]
                for u,o_ in((-1,0),(-.75,.008),(.75,.008),(1,0)): V.append([p[0]+u*.0215,p[1]+math.sin(a)*o_,p[2]+math.cos(a)*o_])
            t=grid(4,15); v=np.array(V); f_=np.cross(v[t[0,1]]-v[t[0,0]],v[t[0,2]]-v[t[0,0]]); m.add(V,t if f_[2]>0 else t[:,::-1],C2)
        if nm=='pack2': lathe(m,(-w*.52,yc-h*.56,bz-d*.5),[(0,.02),(.012,.058),(w*1.04-.012,.058),(w*1.04,.02)],C3,0,12)
        v,t,c=m.arr(); W=np.zeros((len(v),len(K2))); fr=v[:,2]>bz+.02; W[:,K2.index('spine_03')]=.8; W[:,K2.index('spine_02')]=.2; items[nm]=(v,t,c,W)
    blob=b''; meta={}
    tree=cKDTree(P[used])
    for nm,(v,t,c,W) in items.items():
        t,Nn=weld_normals(v,t,50); vi=t.ravel(); nn=Nn.reshape(-1,3); co=v[vi]; cc=c[vi]; WW=W[vi]
        ao=np.clip(.55+.45*np.clip(tree.query(co+nn*.02)[0]/.045,0,1),0,1)
        key=np.concatenate([np.round(co*1e5),np.round(nn*50),np.round(cc[:,:1]*100)],1).astype(int); un,fi_,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); co,nn,cc,WW,ao=co[fi_],nn[fi_],cc[fi_],WW[fi_],ao[fi_]
        o_=np.argsort(-WW,1)[:,:4]; ww=np.take_along_axis(WW,o_,1); ww/=ww.sum(1,keepdims=True); ww=np.round(ww*255).astype(int); ww[:,0]+=255-ww.sum(1)
        rec=np.zeros(len(co),dtype=[('p','<i2',3),('part','u1'),('pad','u1'),('n','i1',3),('n4','i1'),('uv','<u2',2),('j','u1',4),('w','u1',4)]); rec['p']=np.round(co*16000).clip(-32767,32767); rec['part']=8; rec['n']=np.round(nn*127); rec['uv']=np.round(np.stack([cc[:,0],ao],1)*65535); rec['j']=o_; rec['w']=ww.clip(0,255)
        I=inv.ravel().astype('<u2'); meta[nm]=[len(blob),len(co),len(blob)+len(co)*24,len(I),0]; blob+=rec.tobytes()+I.tobytes(); blob+=b'\0'*(-len(blob)%4); print(k,nm,len(co),len(I)//3)
    open(OUT+'g_'+k+'.bin','wb').write(blob); return meta
if __name__=='__main__':
    g={k:build_gear(k) for k in 'mf'}
    P_={t:json.load(open(f'/home/user/nafas/build/{t}.json')) for t in JOB}; json.dump(dict(p=P_,g=g),open(OUT+'people.json','w'),separators=(',',':'))
