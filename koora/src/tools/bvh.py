import numpy as np
class Bvh:
    def __init__(s,path):
        L=open(path,errors='ignore').read().split('\n');s.names=[];s.par=[];s.off=[];s.ch=[];st=[];i=0;end=False;s.ends={}
        while True:
            w=L[i].split();i+=1
            if not w: continue
            if w[0] in('ROOT','JOINT'): s.names.append(w[1]);s.par.append(st[-1] if st else -1);st.append(len(s.names)-1);end=False
            elif w[0]=='End': end=True;st.append(-2)
            elif w[0]=='OFFSET':
                v=[float(x) for x in w[1:4]]
                if end: s.ends[st[-2]]=v
                else: s.off.append(v)
            elif w[0]=='CHANNELS': s.ch.append(w[2:])
            elif w[0]=='}': st.pop();end=False
            elif w[0]=='MOTION': break
        n=int(L[i].split()[1]);s.dt=float(L[i+1].split()[2])
        s.data=np.array([[float(x) for x in l.split()] for l in L[i+2:i+2+n] if l.strip()]);s.off=np.array(s.off);s.n=len(s.data);s.idx={k:i for i,k in enumerate(s.names)}
    def fk(s,frames=None):
        D=s.data if frames is None else s.data[frames];F=len(D);J=len(s.names)
        R=np.zeros((F,J,3,3));P=np.zeros((F,J,3));c=0
        for j in range(J):
            m=np.tile(np.eye(3),(F,1,1));t=np.tile(s.off[j],(F,1))
            for ch in s.ch[j]:
                v=D[:,c];c+=1
                if ch.endswith('position'): t[:,'XYZ'.index(ch[0])]=v if s.par[j]<0 else s.off[j]['XYZ'.index(ch[0])]
                else:
                    a=np.radians(v);C,S=np.cos(a),np.sin(a);r=np.tile(np.eye(3),(F,1,1));k='XYZ'.index(ch[0]);u,w=(k+1)%3,(k+2)%3
                    r[:,u,u]=C;r[:,u,w]=-S;r[:,w,u]=S;r[:,w,w]=C;m=m@r
            p=s.par[j]
            if p<0: R[:,j]=m;P[:,j]=t
            else: R[:,j]=R[:,p]@m;P[:,j]=P[:,p]+np.einsum('fij,fj->fi',R[:,p],t)
        return R,P
