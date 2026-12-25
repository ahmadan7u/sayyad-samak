# لبس جديد لحمود ولولو (قمباز بحزام / ثوب مطرّز) + حركة مشي. بيبني على ملفات بلندر الجاهزة
import bpy, sys, math, numpy as np, os, json
sys.path.insert(0,'/home/user/hon/tools')
from mathutils import Matrix, Quaternion, Vector
from PIL import Image
from scipy.ndimage import gaussian_filter
from bvh import Bvh
WHO=sys.argv[-1]; H=WHO=='hamoud'; SRC='/mnt/project-files/couple-site/blender/v5/'
bpy.ops.wm.open_mainfile(filepath=SRC+WHO+'.blend')
ro=bpy.data.objects[WHO]; ob=bpy.data.objects[WHO+'_mesh']; ar=ro.data; me=ob.data
KEEP=[b.name for b in ar.bones if not b.name.startswith('hold')]; names=KEEP
inv=lambda v:np.array([v[0],v[2],-v[1]])
Hd={n:inv(ar.bones[n].head_local) for n in KEEP}; Tl={n:inv(ar.bones[n].tail_local) for n in KEEP}
par=[KEEP.index(ar.bones[n].parent.name) if ar.bones[n].parent else -1 for n in KEEP]
b3=lambda p: np.stack([p[:,0],-p[:,2],p[:,1]],1); heads=np.array([Hd[n] for n in KEEP]); bh=b3(heads); INFO={}
txt=open(SRC+'people.py').read(); a=txt.index('MAP = dict('); b=txt.index('INFO = {}'); code=txt[a:b]
code='\n'.join(l for l in code.split('\n') if not l.startswith('Hd = ')).replace("p = names[par[i]]\n        Pw[n] = Pw[p]","p = names[par[i]] if par[i]>=0 else None\n        Pw[n] = Pw[p]")
exec(code)
# دورة المشي: أقرب وضعية بتعيد حالها
B=Bvh('/tmp/src/cmu/data/035/35_01.bvh'); R,P=B.fk(np.arange(1,B.n)); loc=(P-P[:,:1]).reshape(len(P),-1); best=min(((np.linalg.norm(loc[i]-loc[i+k]),i,k) for i in range(20,len(loc)-160,3) for k in range(int(.85/B.dt),int(1.35/B.dt)) if i+k<len(loc)),key=lambda t:t[0]); t0=(best[1]+1)*B.dt; t1=t0+best[2]*B.dt; print('walk',t0,t1,best[0])
clip('walk','35_01',t0,t1,face='travel',loop=True,blend=4,ground='const')
# ----- دهان اللبس -----
im0=bpy.data.images[0]; W_,H_=im0.size; px=np.array(im0.pixels[:],'f4').reshape(H_,W_,4)[::-1].copy()   # صف 0 فوق
me.calc_loop_triangles(); T=np.zeros(len(me.loop_triangles)*3,'i4'); me.loop_triangles.foreach_get('loops',T); T=T.reshape(-1,3); vi=np.zeros(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',vi)
uv=np.zeros(len(me.loops)*2,'f4'); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2); co=np.zeros(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); no=np.zeros(len(me.vertices)*3,'f4'); me.vertices.foreach_get('normal',no); no=no.reshape(-1,3)
at=np.concatenate([np.stack([co[:,0],co[:,2],-co[:,1]],1),np.stack([no[:,0],no[:,2],-no[:,1]],1)],1)
M=np.full((H_,W_,6),np.nan,'f4')
for t in T:
    q=np.stack([uv[t,0]*W_,(1-uv[t,1])*H_],1)
    if not ((q[:,0].min()>1023 and q[:,1].max()<1025) or (q[:,0].max()<513 and q[:,1].min()>1023)): continue
    x0,y0=np.floor(q.min(0)).astype(int)-2; x1,y1=np.ceil(q.max(0)).astype(int)+2; X,Y=np.meshgrid(np.arange(max(0,x0),min(W_,x1)),np.arange(max(0,y0),min(H_,y1))); d=(q[1,0]-q[0,0])*(q[2,1]-q[0,1])-(q[2,0]-q[0,0])*(q[1,1]-q[0,1])
    if abs(d)<1e-6 or not X.size: continue
    px_,py_=X+.5-q[0,0],Y+.5-q[0,1]; bb=(px_*(q[2,1]-q[0,1])-py_*(q[2,0]-q[0,0]))/d; cc=(py_*(q[1,0]-q[0,0])-px_*(q[1,1]-q[0,1]))/d; m=(bb>-.12)&(cc>-.12)&(bb+cc<1.12)
    A=at[vi[t]]; M[Y[m],X[m]]=(1-bb-cc)[m][:,None]*A[0]+bb[m][:,None]*A[1]+cc[m][:,None]*A[2]
tz=np.asarray(Image.open('/home/user/hon/assets/tex.webp').convert('RGB')).astype('f4')[11*512:12*512]/255
rng=np.random.default_rng(3); wv=gaussian_filter(rng.random((H_,W_)),(1.6,.5))+gaussian_filter(rng.random((H_,W_)),(.5,1.6)); wv=(wv-wv.mean())/wv.std()*.035
def tat(u,v): return tz[(v*512).astype(int)%512,(u*512).astype(int)%512]
def region(ys,xs):
    s=(slice(*ys),slice(*xs)); return s,M[s],wv[s]
s,m,w=region((0,1024),(1024,2048)); ok=~np.isnan(m[...,0]); x,y,z,nx,ny,nz=[np.nan_to_num(m[...,i]) for i in range(6)]
top,bot=y[ok].max(),y[ok].min(); arm=np.abs(x); amax=arm[ok].max(); body=arm<(.21 if H else .185)
old=px[s][...,:3]; lum=old.mean(2)
base=np.array([.135,.17,.30] if H else [.86,.80,.70]); c=base*(1+w*(3 if H else 1.6))[...,None]
fold=np.clip(np.sin(x*70+np.sin(y*22)*1.3)*.5+.5,0,1)*np.clip((bot+.3-y)/.3,0,1); c=c*(1-.16*fold)[...,None]
ang=np.arctan2(x,z)*.17
if H:
    sash=body&(y<bot+.15)&(y>bot+.045); c=np.where(sash[...,None],np.array([.80,.47,.13])*(1+w*4+.18*np.sin((y*260)+np.sin(x*20)))[...,None],c)
    pl=body&(nz>.1)&(arm<.022)&(y>bot+.15); c=np.where(pl[...,None],np.array([.78,.62,.36])*(1+w*3)[...,None],c)
    bt=body&(nz>.1)&(((y-bot)%.055)<.012)&(arm<.007)&(y>bot+.15); c=np.where(bt[...,None],np.array([.25,.16,.08]),c)
    cuff=arm>amax-.03; c=np.where(cuff[...,None],np.array([.80,.47,.13])*(1+w*3)[...,None],c)
else:
    pw=.085; pan=body&(nz>.05)&(arm<pw)&(y>top-.36)&(y<top-.03); c=np.where(pan[...,None],tat(x/(pw*2)*.75+.5,(top-y)/.36*.92),c)
    edge=body&(nz>.05)&(np.abs(arm-pw)<.006)&(y>top-.36)&(y<top-.03); c=np.where(edge[...,None],np.array([.62,.10,.16]),c)
    hem=body&(y<bot+.10); c=np.where(hem[...,None],tat(ang/.13*.25+.5,.02+(bot+.10-y)/.10*.40),c)
    cuff=arm>amax-.04; c=np.where(cuff[...,None],tat(np.arctan2(y-1.2,z)*.35,.52+(amax-arm)/.04*.2),c)
px[s[0],s[1],:3]=np.where(ok[...,None],np.clip(c,0,1),base)
s,m,w=region((1024,1536),(0,512)); c=np.array([.20,.16,.13] if H else [.36,.07,.12])*(1+w*3)[...,None]; px[s[0],s[1],:3]=c
s=(slice(1024,1280),slice(1024,1280)); g=px[s][...,:3].mean(2,keepdims=True); px[s[0],s[1],:3]=np.clip(g*1.1,0,1)*np.array([.42,.26,.15])
OUT='/home/user/hon/assets/'; at_=Image.fromarray((np.clip(px,0,1)*255).astype('u1'),'RGBA').resize((1024,768),Image.LANCZOS); at_.save(f'/tmp/{WHO}_a.png')
ni=bpy.data.images.load(f'/tmp/{WHO}_a.png'); ni.pack()
for mt in me.materials:
    for n in mt.node_tree.nodes:
        if n.type=='TEX_IMAGE': n.image=ni
WANT=('idle','run','walk','jump','duck','sad','fall','win')
for t in list(ro.animation_data.nla_tracks):
    if t.name not in WANT: ro.animation_data.nla_tracks.remove(t)
bpy.context.view_layer.objects.active=ob; md=ob.modifiers.new('d','DECIMATE'); md.ratio=.72; ob.select_set(True)
bpy.ops.object.modifier_move_to_index(modifier='d',index=0); bpy.ops.object.modifier_apply(modifier='d'); print('tris',len(me.polygons))
bpy.ops.export_scene.gltf(filepath=OUT+WHO+'.glb',export_format='GLB',export_animations=True,export_animation_mode='NLA_TRACKS',export_yup=True,export_image_format='WEBP',export_image_quality=84,export_optimize_animation_size=True)
print(WHO,os.path.getsize(OUT+WHO+'.glb')//1024,'KB')
