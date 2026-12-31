# الأسنان لجوا (اللعبة ما بتفتح التم) عشان ما تبين من الشفايف بالمجسمات الخفيفة. شغّله بعد people.py و shrink.py
import json,numpy as np
A='/home/user/nafas/assets/ch/'; J=json.load(open(A+'people.json'))['p']; T=[('p','<i2',3),('part','u1'),('pad','u1'),('n','i1',3),('n4','i1'),('uv','<u2',2),('j','u1',4),('w','u1',4)]
for t,P in J.items():
    b=bytearray(open(A+t+'.bin','rb').read()); done=set(); n=0
    for lod,(vo,nv,io,ni,mo) in P['mesh'].items():
        if vo in done: continue
        done.add(vo); a=np.frombuffer(b,dtype=T,count=nv,offset=vo).copy(); q=(a['part']==7)&(a['pad']!=2); a['p'][q,2]-=int(.022*16000); a['p'][q,1]+=int(.004*16000); a['pad'][q]=2; b[vo:vo+nv*24]=a.tobytes(); n+=q.sum()
    open(A+t+'.bin','wb').write(b); print(t,n)
