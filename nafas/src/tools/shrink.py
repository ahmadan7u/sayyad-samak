# الجلد تحت الأواعي بيفوت لجوا شوي عشان ما يبين من طرف القماش
import json,sys,numpy as np
A='/home/user/nafas/assets/ch/'; J=json.load(open(A+'people.json'))['p']
for t,P in J.items():
    b=bytearray(open(A+t+'.bin','rb').read()); done=set(); n0=0
    for lod,(vo,nv,io,ni,mo) in P['mesh'].items():
        if vo in done: continue
        done.add(vo); a=np.frombuffer(b,dtype=[('p','<i2',3),('part','u1'),('pad','u1'),('n','i1',3),('n4','i1'),('uv','<u2',2),('j','u1',4),('w','u1',4)],count=nv,offset=vo).copy()
        if a['pad'].any(): print(t,lod,'done before'); continue
        W=np.zeros(nv); T=np.zeros(nv)
        for k in range(4): W+=np.where(np.isin(a['j'][:,k],[0,1,2,5,6]),a['w'][:,k],0)/255.; T+=np.where(np.isin(a['j'][:,k],[9,10]),a['w'][:,k],0)/255.
        s=np.where(a['part']==0,np.clip(W*1.6-.3,0,1)*.030+T*.016,0); ft=P['heads'][3][1]; y=a['p'][:,1]/16000; s*=np.clip((y-ft-.02)/.05,0,1)
        a['p']=np.round(a['p']-a['n']/127.*s[:,None]*16000); a['pad']=1; b[vo:vo+nv*24]=a.tobytes(); n0+=(s>.001).sum()
    open(A+t+'.bin','wb').write(b); print(t,n0)
