# الجلد المغطى كله بالأواعي بينشال: كان يبين مثلث جلد من ورا البنطلون بالركض. شغّله آخر إشي (بعد people و shrink و teeth و gear)
import json,sys,math,numpy as np
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
A=(sys.argv[1] if len(sys.argv)>1 else '/home/user/nafas/assets/ch/'); F=json.load(open(A+'people.json')); T=[('p','<i2',3),('part','u1'),('pad','u1'),('n','i1',3),('n4','i1'),('uv','<u2',2),('j','u1',4),('w','u1',4)]
H8=[Vector((math.sin(x*math.pi/4),0,math.cos(x*math.pi/4))) for x in range(8)]
for t,P in F['p'].items():
    if len(sys.argv)>2 and t not in sys.argv[2:]: continue
    b=bytearray(open(A+t+'.bin','rb').read()); done={}
    for lod,M in P['mesh'].items():
        vo,nv,io,ni,mo=M
        if io in done: M[3]=done[io]; continue
        a=np.frombuffer(bytes(b),T,nv,vo); I=np.frombuffer(bytes(b),'<u2',ni,io).reshape(-1,3).astype(int); p=a['p']/16000.; part=a['part'][I[:,0]]; cl=np.isin(part,(1,2,3)); Q=I[cl]; bv=BVHTree.FromPolygons([Vector(x) for x in p],Q.tolist()); kill=np.zeros(len(I),bool)
        for i in np.nonzero(part==0)[0]:
            v=p[I[i]]; c=v.mean(0); nn=np.cross(v[1]-v[0],v[2]-v[0]); l=np.linalg.norm(nn)
            if l<1e-12: kill[i]=True; continue
            j=a['j'][I[i]]; w=a['w'][I[i]].astype(int); on=np.where(np.isin(j,(0,1,2,5,6,9,10,11)),w,0).sum(1).min(); hy=P['heads']
            if on<170 or v[:,1].max()>hy[20][1]-.05 or v[:,1].min()<hy[3][1]+.05: continue
            nn/=l; m=a['n'][I[i]].astype(float).sum(0); nn=nn if nn@m>=0 else -nn; pts=[c]+[v[j]*.9+c*.1 for j in range(3)]+[(v[j]+v[(j+1)%3])*.45+c*.1 for j in range(3)]
            kill[i]=all(bv.ray_cast(Vector(q-nn*.05),Vector(nn),.13)[0] is not None or all(bv.ray_cast(Vector(q),d,.5)[0] is not None for d in H8) for q in pts)
        J=I[~kill].astype('<u2'); r=J.tobytes(); b[io:io+len(r)]=r; M[3]=done[io]=J.size; c_=p[I[kill]].mean(1) if kill.any() else np.zeros((1,3)); print(t,lod,'skin',int((part==0).sum()),'hidden',int(kill.sum()),'y',np.round([c_[:,1].min(),c_[:,1].max()],2))
    open(A+t+'.bin','wb').write(b)
json.dump(F,open(A+'people.json','w'),separators=(',',':'))
