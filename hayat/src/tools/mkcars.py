import sys; from cars import *; import json
OUT='/home/user/hayat/assets/'; meta={}; blob=b''
def emit(n,m,scale=1024):
    global blob
    a=m.arr(); v=np.round(a['v']*scale).clip(-32767,32767).astype('i2'); nn=np.round(a['n']*127).astype('i1'); c=np.round(np.clip(a['c'],0,1)*255).astype('u1'); r=np.zeros(len(v),dtype=[('p','<i2',3),('m','u1'),('x','u1'),('n','i1',3),('y','i1'),('c','u1',3),('l','u1')]); r['p']=v; r['m']=a['m']; r['n']=nn; r['c']=c; r['l']=a['l']
    u,ix=np.unique(r,return_inverse=True); idx=ix.ravel().astype('<u2'); assert len(u)<65536; meta[n]=dict(o=len(blob),nv=len(u),io=len(blob)+u.nbytes,ni=len(idx)); blob+=u.tobytes()+idx.tobytes(); blob+=b'\0'*(-len(blob)%4); print(n,len(u),len(idx)//3)
info={}
def low(n,m,g=.13):   # نسخة بعيدة: لمّ النقاط القريبة
    a=m.arr(); v=a['v'].copy(); q=np.round(v/g).astype(int); u,inv=np.unique(q,axis=0,return_inverse=True); inv=inv.ravel(); cn=np.bincount(inv); ce=np.stack([np.bincount(inv,v[:,k])/cn for k in range(3)],1); t=inv.reshape(-1,3); ok=(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2]); k=np.repeat(ok,3); ar=np.linalg.norm(np.cross(v[1::3]-v[::3],v[2::3]-v[::3]),axis=1)
    o=M(); o.v=[ce[inv][k]]; 
    for f in ('n','c','m','l','uv'): getattr(o,f).append(a[f][k])
    emit(n,o)
for k,p in TOPS.items(): m,g,i=car(**p); emit(k,m); emit(k+'_g',g); low(k+'_l',m); info[k]=i
for i in range(3): emit(f'wheel{i}',wheel(style=i))
emit('lightbar',lightbar()); emit('taxisign',taxisign()); m,g,p,i=plane(); emit('plane',m); emit('plane_g',g); emit('prop',p); info['plane']=i; m,g,i=boat(); emit('boat',m); emit('boat_g',g); info['boat']=i
from props import P
for n in 'bottle cup sandwich kunafa phone ringbox bouquet pizza cap cone suitcase cabin canopy ring wheel lift liftg sigbox bench cooler icecream'.split(): emit('p_'+n, P[n]())
open(OUT+'cars.bin','wb').write(blob); json.dump(dict(mesh=meta,info=info),open(OUT+'cars.json','w'),separators=(',',':')); print(len(blob)//1024,'KB')
