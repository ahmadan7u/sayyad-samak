import sys,numpy as np;sys.path.insert(0,'/home/user/hayat/tools')
from bvh import Bvh
from PIL import Image,ImageDraw
def rows(fs,n=16,out='/tmp/st.jpg',t0=0,t1=None,w=118,h=130):
    im=Image.new('RGB',(n*w,len(fs)*h),'white');d=ImageDraw.Draw(im)
    for r,f in enumerate(fs):
        pair=f.split('+')
        for pi,g in enumerate(pair):
            g,*rg=g.split(':');b=Bvh(f'/tmp/src/cmu/data/{int(g.split("_")[0]):03d}/{g}.bvh');T=b.n*b.dt
            a,e=(float(rg[0]),float(rg[1])) if rg else (0.05,T)
            fr=np.clip((np.linspace(a,e,n,endpoint=False)/b.dt).astype(int),1,b.n-1);R,P=b.fk(fr)
            if pi==0: c=P[:,0].copy();s0=(h-25)/33.
            for k in range(n):
                p=P[k]-c[k];x=(p[:,0]*.8+p[:,2]*.6);y=P[k][:,1]
                X=k*w+w/2+x*s0;Y=r*h+h-4-y*s0
                for j,q in enumerate(b.par):
                    if q>=0:
                        nm=b.names[j];col=((220,60,40) if 'Left' in nm else (40,80,220) if 'Right' in nm else (0,0,0)) if pi==0 else (200,0,160) if 'Left' in nm else (0,150,60)
                        d.line([X[q],Y[q],X[j],Y[j]],fill=col,width=2)
                if pi==0:d.text((k*w+2,r*h+2),f'{fr[k]*b.dt:.2f}',fill='gray')
        d.text((2,r*h+14),f+f' {T:.1f}s',fill='red')
    im.save(out,quality=85)
if __name__=='__main__': rows(sys.argv[2:],out=sys.argv[1])
