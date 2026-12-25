# صور الألعاب الصغيرة: مشاهد Blender مرسومة بـ Cycles. python tiles.py <مجلد الإخراج> [أسماء...]  (بحاجة bpy، و/tmp/lal.ttf من خط Lalezar)
import bpy,sys,math,random
from mathutils import Vector
OUT=sys.argv[1]; WANT=sys.argv[2:]; S=bpy.context.scene
BL,PK,YE,CR,DK,GR='#2f8cf5','#ff4f92','#ffbb2e','#fff1ea','#3b0a1e','#35c48b'
def lin(h): return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/3295 for i in(1,3,5)]+[1]
def mat(c,r=.35,metal=0,em=0,coat=.3,sub=0,tr=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=lin(c);I['Roughness'].default_value=r;I['Metallic'].default_value=metal;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.15
    if em: I['Emission Color'].default_value=lin(c);I['Emission Strength'].default_value=em
    if tr: I['Transmission Weight'].default_value=tr;I['IOR'].default_value=1.45
    return m
def wood(c1='#8a4b22',c2='#5a2c12'):
    m=mat(c1,.4);n=m.node_tree;t=n.nodes.new('ShaderNodeTexNoise');mp=n.nodes.new('ShaderNodeMapping');tc=n.nodes.new('ShaderNodeTexCoord');r=n.nodes.new('ShaderNodeValToRGB')
    mp.inputs['Scale'].default_value=(1.2,14,14);t.inputs['Scale'].default_value=1.6;t.inputs['Detail'].default_value=6;r.color_ramp.elements[0].color=lin(c2);r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].color=lin(c1);r.color_ramp.elements[1].position=.7
    n.links.new(tc.outputs['Object'],mp.inputs[0]);n.links.new(mp.outputs[0],t.inputs['Vector']);n.links.new(t.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color']);return m
def fin(o,m,rot=(0,0,0),bev=0,smooth=True):
    o.rotation_euler=[math.radians(a) for a in rot]; o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;b.limit_method='ANGLE'
    if smooth and o.type=='MESH':
        for p in o.data.polygons:p.use_smooth=True
        if bev: o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def box(p,s,m,rot=(0,0,0),bev=.06): bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,m,rot,bev)
def cyl(p,r,h,m,rot=(0,0,0),bev=.04,r2=None): bpy.ops.mesh.primitive_cone_add(vertices=72,radius1=r,radius2=r if r2 is None else r2,depth=h,location=p);return fin(bpy.context.object,m,rot,bev)
def sph(p,r,m,sc=(1,1,1),rot=(0,0,0)): bpy.ops.mesh.primitive_uv_sphere_add(segments=56,ring_count=28,radius=r,location=p);o=bpy.context.object;o.scale=sc;return fin(o,m,rot)
def tor(p,R,r,m,rot=(0,0,0),sc=(1,1,1)): bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=80,minor_segments=24,location=p);o=bpy.context.object;o.scale=sc;return fin(o,m,rot)
def tube(pts,r,m,p=(0,0,0),rot=(0,0,0),closed=False):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.use_fill_caps=True;s=c.splines.new('POLY');s.points.add(len(pts)-1);s.use_cyclic_u=closed
    for q,a in zip(s.points,pts):q.co=(*a,1)
    o=bpy.data.objects.new('c',c);S.collection.objects.link(o);o.location=p;return fin(o,m,rot)
def flat(pts,d,m,p=(0,0,0),rot=(0,0,0),bev=.05):
    c=bpy.data.curves.new('f','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=d/2;c.bevel_depth=bev;c.bevel_resolution=5;s=c.splines.new('POLY');s.points.add(len(pts)-1);s.use_cyclic_u=True
    for q,a in zip(s.points,pts):q.co=(a[0],a[1],0,1)
    o=bpy.data.objects.new('f',c);S.collection.objects.link(o);o.location=p;return fin(o,m,rot)
def hpts(r,n=90): return [(r*math.sin(t)**3,r*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/16) for t in [i*2*math.pi/n for i in range(n)]]
def heart(p,r,m,d=.3,rot=(90,0,0),bev=.14): # قلب منفوخ: حلقات من الحد لجوا
    o=hpts(r,120);cy=.1*r;T=d/2+bev;v=[];f=[];K=[1,.985,.95,.9,.82,.7,.55,.38,.2];n=len(o)
    for s in(1,-1):
        for k in K:v+=[(x*k,cy+(y-cy)*k,s*T*(1-k**3)**(1/2.2)) for x,y in o]
        v.append((0,cy,s*T))
    L=len(K)*n+1
    for s in(0,1):
        b=s*L
        for i in range(len(K)-1):
            for j in range(n):q=(b+i*n+j,b+i*n+(j+1)%n,b+(i+1)*n+(j+1)%n,b+(i+1)*n+j);f.append(q if s else q[::-1])
        for j in range(n):q=(b+(len(K)-1)*n+j,b+(len(K)-1)*n+(j+1)%n,b+L-1);f.append(q if s else q[::-1])
    me=bpy.data.meshes.new('H');me.from_pydata(v,[],f);me.validate();q=bpy.data.objects.new('H',me);S.collection.objects.link(q);q.location=p;return fin(q,m,rot)
FT={}
def text(t,p,s,m,rot=(90,0,0),d=.08,f='/tmp/lal.ttf'):
    if f not in FT:FT[f]=bpy.data.fonts.load(f)
    c=bpy.data.curves.new('t','FONT');c.body=t;c.font=FT[f];c.size=s;c.extrude=d/2;c.bevel_depth=.012;c.align_x='CENTER';c.align_y='CENTER';o=bpy.data.objects.new('t',c);S.collection.objects.link(o);o.location=p;return fin(o,m,rot)
def pawn(x,y,m,h=1,rot=(0,0,0)):
    prof=[(0,0),(.52,0),(.55,.08),(.5,.18),(.36,.3),(.24,.55),(.2,.95),(.2,1.1),(.34,1.16),(.34,1.24),(.2,1.3),(0,1.3)];me=bpy.data.meshes.new('p');me.from_pydata([(a*h,0,b*h) for a,b in prof],[(i,i+1) for i in range(len(prof)-1)],[]);o=bpy.data.objects.new('p',me);S.collection.objects.link(o);o.location=(x,y,0);sc=o.modifiers.new('s','SCREW');sc.steps=64;sc.render_steps=64;sc.use_smooth_shade=True;sc.use_merge_vertices=True;sc.use_normal_calculate=True;sb=o.modifiers.new('u','SUBSURF');sb.render_levels=2;fin(o,m,smooth=False);sph((x,y,1.62*h),.4*h,m);return o
def cam(p,t,l): c=S.camera;c.location=p;c.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();c.data.lens=l
def new(bg):
    for o in list(bpy.data.objects):bpy.data.objects.remove(o)
    c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));S.collection.objects.link(c);S.camera=c
    # أرضية وخلفية قطعة وحدة
    pr=[(-14,0),(4,0)]+[(4+3*math.sin(a),3-3*math.cos(a)) for a in [i*math.pi/2/14 for i in range(1,15)]]+[(7,20)]
    v=[(x,y,z) for y,z in pr for x in(-22,22)];me=bpy.data.meshes.new('bg');me.from_pydata(v,[],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pr)-1)]);o=bpy.data.objects.new('bg',me);S.collection.objects.link(o);fin(o,mat(bg,.75,coat=0))
    for p,e,s,c in[((-4.5,-4,6.5),620,3.5,'#fff0dc'),((6,-2.5,3.5),190,4,'#ffd0e4'),((2,3.5,6),260,3,'#cfe2ff')]:
        l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=s;l.color=lin(c)[:3];q=bpy.data.objects.new('l',l);S.collection.objects.link(q);q.location=p;q.rotation_euler=(Vector((0,0,.8))-Vector(p)).to_track_quat('-Z','Y').to_euler()
    cam((0,-9.5,4.6),(0,0,.95),62)
def most():
    new('#7a1a44');box((-1.5,0,.3),(1.9,1.7,.6),mat(CR),bev=.1);box((1.5,0,.55),(1.9,1.7,1.1),mat(CR),bev=.1)
    a=[pawn(-1.5,0,mat(BL,.22)),pawn(1.5,0,mat(PK,.22))]
    for o in bpy.data.objects:
        if o.type=='MESH' and o.name[0] in'pS' : o.location.z+= .6 if o.location.x<0 else 1.1
    text('؟',(0,.4,1.75),2.5,mat(YE),d=.25)
    g=mat('#ffc23d',.2,1);cyl((1.5,0,3.18),.3,.2,g,bev=.02)
    for i in range(7):
        t=i*2*math.pi/7;cyl((1.5+.29*math.cos(t),.29*math.sin(t),3.36),.09,.24,g,r2=0,bev=0);sph((1.5+.29*math.cos(t),.29*math.sin(t),3.5),.05,mat(CR,.1))
    cam((0,-13.6,3.7),(0,0,2.0),58)
def draw():
    new(BL);box((0,0,.08),(4.4,3.2,.12),mat(CR,.6),rot=(0,0,8),bev=.03)
    m=mat(PK,.3);tube([(x,y,0) for x,y in hpts(1.05)][8:88],.075,m,(-.35,.1,.2),(0,0,8))
    d=Vector((.62,-.3,.72)).normalized();q=d.to_track_quat('Z','Y').to_euler();r=[math.degrees(a) for a in q];tip=Vector((.42,.98,.18)) ;tip=Vector((-.2,.55,.2))
    def at(k):return tuple(tip+d*k)
    cyl(at(.09),.02,.18,mat(DK),r,0,.07);cyl(at(.42),.07,.5,mat('#e9b57c',.6),r,0,.24);cyl(at(2),.24,2.7,mat(YE,.3),r,.02);cyl(at(3.45),.25,.25,mat('#d9d9e2',.2,1),r,.01);cyl(at(3.75),.24,.4,mat(PK,.6),r,.1)
    cam((0,-8.2,6.2),(.35,.1,.75),58)
def rps():
    new(YE);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=.85,location=(-1.85,0,.68));o=bpy.context.object;o.scale=(1.05,.9,.82);fin(o,mat('#8d8a94',.85,coat=0));t=bpy.data.textures.new('v','VORONOI');t.noise_scale=.8;dm=o.modifiers.new('d','DISPLACE');dm.texture=t;dm.strength=.42;t2=bpy.data.textures.new('c','CLOUDS');t2.noise_scale=.18;d2=o.modifiers.new('e','DISPLACE');d2.texture=t2;d2.strength=.06
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=60,y_subdivisions=60,size=1,location=(.05,.35,1.05));o=bpy.context.object
    for v in o.data.vertices:
        x,y=v.co.x,v.co.y;v.co=(x*1.45,-.28*math.sin(y*4)-.35*max(0,x+y-.55)**1.0,y*1.95+.05*math.sin(x*5))
    fin(o,mat(CR,.7,coat=0),(-6,0,-8));o.modifiers.new('s','SOLIDIFY').thickness=.02
    st=mat('#dfe3ee',.16,1);h=mat(PK,.25)
    for s in(1,-1):
        a=s*17;flat([(-.13,-.1),(.13,-.1),(.13,.7),(-.02 if s>0 else .02,1.75),(-.13,.7)],.05,st,(1.9,.06*s,1.15),(82,0,0),.01).rotation_euler=(math.radians(84),math.radians(a),0)
        k=math.radians(a);tor((1.9-math.sin(k)*.72*1-0,.04*s,1.15-math.cos(k)*.68),.36,.1,h,(84,a,0),(.85,1.1,1))
    cyl((1.9,-.12,1.15),.09,.12,mat('#ffd27a',.2,1),(90,0,0),.02);cam((0,-9.5,4.0),(-.05,0,1.2),61)
def bs():
    new('#7fcdf2');w=mat('#1c74c4',.08,tr=.25);bpy.ops.mesh.primitive_grid_add(x_subdivisions=160,y_subdivisions=160,size=1,location=(0,0,.35));o=bpy.context.object
    for v in o.data.vertices:
        x,y=v.co.x*5.4,v.co.y*4.2;v.co=(x,y,.1*math.sin(x*2.3+y)+.07*math.sin(y*3.4-x*1.1)+.03*math.sin(x*7+y*5))
    fin(o,w);sl=o.modifiers.new('s','SOLIDIFY');sl.thickness=.7;sl.offset=-1
    hu=[(-1.7,.55),(1.95,.62),(1.5,-.15),(-1.4,-.15)];ob=flat(hu,.8,mat(DK,.3),(0,0,.62),(90,0,0),.1);flat([(-1.52,.02),(1.62,.05),(1.5,-.15),(-1.4,-.15)],.86,mat(PK,.3),(0,0,.62),(90,0,0),.09)
    box((-.35,0,1.5),(1.7,.7,.5),mat(CR));box((-.55,0,1.92),(1,.55,.42),mat(CR));cyl((-.75,0,2.45),.2,.75,mat(PK),bev=.03);cyl((-.75,0,2.76),.215,.16,mat(DK),bev=.02);cyl((.2,0,2.4),.035,1.1,mat(CR));cyl((1.05,0,1.42),.24,.24,mat('#9aa6ba',.3,.6));cyl((1.55,0,1.58),.07,.95,mat('#9aa6ba',.3,.6),(0,76,0))
    for i in range(4):cyl((-1+.43*i,-.36,1.52),.1,.04,mat(BL,.1),(90,0,0),.01)
    sp=mat(CR,.4)
    random.seed(4)
    for i in range(12):sph((2.05+random.uniform(-.25,.3),-.9+random.uniform(-.3,.3),.5+random.random()*.75),random.uniform(.05,.15),sp)
    cam((-1.6,-9.5,4.2),(0,0,1.15),60)
def xo():
    new(PK);b=mat(CR,.4);box((0,0,.12),(3.9,3.9,.24),b,bev=.1)
    for i in(-.63,.63):
        box((i,0,.26),(.07,3.5,.05),mat('#e8b9c9'),bev=.02);box((0,i,.262),(3.5,.07,.05),mat('#e8b9c9'),bev=.02)
    X=mat(BL,.22);O=mat(YE,.22)
    def x(c,r,z=.4,rot=0):
        for s in(45,-45):box((c*1.26,r*1.26,z+(.012 if s>0 else 0)),(1.12,.27,.27),X,(0,0,s+rot),.1)
    def oo(c,r):tor((c*1.26,r*1.26,.4),.34,.14,O)
    x(-1,1);oo(0,1);x(0,0);oo(1,0);oo(-1,-1);x(1,-1);oo(1,1)
    cam((-2.6,-8,7),(0,-.05,.15),72)
def mem():
    new('#12806e');bk=mat(DK,.35);fr=mat(CR,.45);h=mat(PK,.25);y=mat(YE,.3)
    def card(p,rot,face):
        o=box(p,(1.35,1.9,.07),fr if face else bk,rot,.06);e=o.rotation_euler.to_matrix();u=e@Vector((0,0,1));q=tuple(Vector(p)+u*.07)
        if face:heart(q,.42,h,.04,rot,.02)
        else:
            for r in(.5,.32,.14):flat([(r*1.0,0),(0,r*1.4),(-r*1.0,0),(0,-r*1.4)],.02,y if r!=.32 else bk,tuple(Vector(p)+u*(.04+(.5-r)*.05)),rot,.004)
    card((-1.62,.95,.06),(0,0,4),0);card((0,1.05,.06),(0,0,-3),0);card((1.62,.95,.06),(0,0,3),0);card((-1.62,-1.15,.06),(0,0,-4),0)
    card((-.1,-1.0,.62),(24,0,6),1);card((1.55,-1.0,.62),(24,0,-7),1)
    cam((0,-7.6,7.2),(0,-.1,.3),66)
def c4():
    new('#ffd9a0');b=mat(BL,.25);W=5;H=4;s=.86;me=box((0,0,2.1),(W*s+.3,.42,H*s+.3),b,bev=0)
    for i in range(W):
        for j in range(H):
            bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.34,depth=1,location=((i-2)*s,0,2.1+(j-1.5)*s),rotation=(math.pi/2,0,0));c=bpy.context.object;c.hide_render=True;c.display_type='WIRE';m=me.modifiers.new('x','BOOLEAN');m.object=c;m.operation='DIFFERENCE';m.solver='EXACT'
    bv=me.modifiers.new('b','BEVEL');bv.width=.03;bv.segments=3;bv.limit_method='ANGLE'
    for p in me.data.polygons:p.use_smooth=False
    P=mat(PK,.25);Y=mat(YE,.25)
    for i,c in enumerate(['PYP','YPYP','PYP','YP','Y']):
        for j,k in enumerate(c):cyl(((i-2)*s,0,2.1+(j-1.5)*s),.37,.16,P if k=='P' else Y,(90,0,0),.04)
    cyl((s,0,4.6),.37,.16,P,(90,0,0),.04)
    for x in(-1,1):box((x*(W*s/2+.22),0,1.95),(.2,.9,3.9),b,bev=.07)
    cam((-3.2,-11.5,4.4),(0,0,2.5),54)
def dots():
    new('#5a3aa8');box((0,0,.1),(4.3,3.4,.2),mat('#efe6ff',.4),bev=.1);s=1.05;B=mat(BL,.22);P=mat(PK,.22);g=mat(DK,.3)
    for i in range(4):
        for j in range(3):cyl(((i-1.5)*s,(j-1)*s,.36),.16,.36,g,bev=.05)
    def e(i,j,v,m):
        x,y=(i-1.5)*s,(j-1)*s;box((x+(0 if v else s/2),y+(s/2 if v else 0),.36),(.15,s-.3,.17) if v else (s-.3,.15,.17),m,bev=.06)
    for a in[(0,0,0,B),(0,0,1,P),(1,0,1,B),(0,1,0,B),(1,0,0,P),(2,0,1,P),(1,1,0,P),(2,1,1,B),(3,1,1,P),(2,2,0,B),(1,2,0,P)]:e(*a)
    for i,m in((0,B),(1,P)):heart(((i-1)*s,-.5*s,.27),.3,m,.08,(0,0,0),.04)
    cam((-1.4,-7.8,6.6),(0,0,.2),64)
def hang():
    new('#e2553f');m=mat(CR,.35);y=mat(YE,.3);d=mat(DK,.3)
    for i,(t,r) in enumerate([('ب',-5),('ح',4),('',0),('ك',5)]):
        x=1.74-i*1.16
        if t:box((x,0,.56),(1.06,.5,1.12),m,(0,0,r),.1);text(t,(x+math.sin(math.radians(r))*.28,-.27,.6),1.25,d,(90,0,r),.05)
        else:box((x,0,.05),(1.0,.5,.1),mat(DK,.5),(0,0,r),.03)
    box((-.62,-1.55,.56),(1.06,.5,1.12),y,(0,0,-14),.1);text('؟',(-.69,-1.82,.62),1.2,d,(90,0,-14),.05)
    cam((0,-10,4.2),(0,-.4,.6),70)
def react():
    new('#1d2a5c');cyl((0,0,.22),1.75,.44,mat('#c9cede',.25,.7),bev=.1);cyl((0,0,.5),1.35,.2,mat('#22252f',.4),bev=.05);g=mat('#17d673',.18,em=.7);cyl((0,0,.78),1.18,.5,g,bev=.2)
    pts=[(.35,1.2),(-.55,-.1),(-.02,-.1),(-.3,-1.2),(.6,.25),(.08,.25)];flat([(a*.95,b*.95) for a,b in pts],.16,mat(YE,.2,em=.25),(0,-.1,2.35),(82,-8,-10),.05)
    cam((0,-10.5,5.0),(0,0,1.62),56)
def td():
    new('#f0793a')
    pr=[(0,0),(.5,0),(.55,.1),(.55,1.5),(.5,1.75),(.22,2.3),(.2,2.85),(.25,2.88),(.25,3.0),(.17,3.0)];me=bpy.data.meshes.new('p');me.from_pydata([(a,0,b) for a,b in pr],[(i,i+1) for i in range(len(pr)-1)],[]);o=bpy.data.objects.new('p',me);S.collection.objects.link(o);sc=o.modifiers.new('s','SCREW');sc.steps=72;sc.render_steps=72;sc.use_smooth_shade=True;sc.use_merge_vertices=True;fin(o,mat('#1f9c63',.05,tr=.85),smooth=False);o.modifiers.new('k','SOLIDIFY').thickness=.05
    o.rotation_euler=(math.radians(90),0,math.radians(112));o.location=(-1.45,-.1,.56)
    tor((0,0,.02),2.05,.05,mat(CR,.4),sc=(1,1,.6))
    heart((-1.75,-1.45,.5),.55,mat(PK,.22),.2,(62,0,-22),.1)
    flat([(math.cos(a)*(.6 if i%2==0 else .3),math.sin(a)*(.6 if i%2==0 else .3)) for i in range(16) for a in[i*math.pi/8]],.12,mat(YE,.25),(1.75,-1.35,.5),(62,0,20),.05)
    text('!',(1.79,-1.47,.56),.62,mat(DK),(62,0,20),.05,'/tmp/lalen.ttf')
    cam((0,-8.2,6.4),(0,-.1,.35),56)
def wyr():
    new('#159aa3');w=mat(CR,.4);br=mat('#ffc23d',.18,1)
    for x,m,r in((-1.25,mat(BL,.3),1),(1.25,mat(PK,.3),-1)):
        box((x,.25,1.75),(2.0,.25,3.5),w,bev=.05);box((x,.12,1.68),(1.56,.2,3.2),mat('#ffe9a8',.5,em=1.6),bev=.01)
        a=r*24;k=math.radians(a);hx=x-r*.76
        o=box((hx+r*math.cos(k)*.76,.0-abs(math.sin(k))*.76,1.68),(1.5,.12,3.14),m,(0,0,-a),.04)
        n=Vector((-math.sin(k)*r*0,-1,0))
        for z,hh in((2.42,1.15),(.95,1.25)):
            q=box((hx+r*math.cos(k)*.76-math.sin(k)*.07,-abs(math.sin(k))*.76-.07,z),(1.0,.05,hh),m,(0,0,-a),.025)
        sph((hx+r*math.cos(k)*1.35-math.sin(k)*.14,-abs(math.sin(k))*1.35-.16,1.6),.1,br)
    box((0,-.9,.03),(1.1,.7,.06),mat(DK,.8,coat=0),bev=.02)
    cam((0,-11,3.3),(0,0,1.7),64)
def know():
    new(GR);heart((0,0,1.55),1.4,mat(PK,.2),.5,(84,0,0),.28);g=mat('#ffc23d',.18,1);d=mat(DK,.4)
    cyl((0,-.52,1.75),.24,.12,d,(90,0,0),.01);flat([(-.12,.1),(.12,.1),(.22,-.55),(-.22,-.55)],.1,d,(0,-.52,1.65),(90,0,0),.01)
    r=(90,-58,-14);c=Vector((1.55,-1.15,.62));tor(tuple(c),.36,.1,g,(80,0,-14))
    ax=Vector((-1,-.12,.18)).normalized();R=[math.degrees(a) for a in ax.to_track_quat('Z','Y').to_euler()];cyl(tuple(c+ax*1.15),.085,1.6,g,R,.02)
    for k in(1.6,1.85):box(tuple(c+ax*k+Vector((0,0,-.2))),(.13,.1,.34),g,bev=.02)
    cam((0,-9.4,3.6),(0,0,1.35),60)
def court():
    new('#5b1231');w=wood();g=mat('#ffc23d',.2,1);cyl((.1,-.2,.17),1.15,.34,w,bev=.1);cyl((.1,-.2,.36),.9,.08,wood('#a2602f','#6b3617'),bev=.03)
    d=Vector((.86,-.1,.42)).normalized();R=[math.degrees(a) for a in d.to_track_quat('Z','Y').to_euler()];h=Vector((-.35,-.2,1.12));cyl(tuple(h+d*1.75),.12,2.7,w,R,.05,.16);u=Vector((-.42,0,.86)).normalized();R2=[math.degrees(a) for a in u.to_track_quat('Z','Y').to_euler()]
    cyl(tuple(h),.52,1.15,w,R2,.06)
    for s in(-1,1):cyl(tuple(h+u*.66*s),.6,.26,w,R2,.09);cyl(tuple(h+u*.46*s),.55,.08,g,R2,.02)
    X=-2.0;cyl((X,1.0,.1),.55,.18,g);cyl((X,1.0,1.55),.06,2.9,g);sph((X,1.0,3.05),.13,g);tube([(X-1,1.0,2.72),(X-.5,1.0,2.86),(X,1,2.88),(X+.5,1.0,2.86),(X+1,1.0,2.72)],.05,g)
    for s,m in((-1,BL),(1,PK)):
        x=X+s
        for a in(0,2.1,4.2):tube([(x,1,2.72),(x+.42*math.cos(a),1+.42*math.sin(a),1.75)],.012,g)
        cyl((x,1,1.72),.46,.09,g,bev=.03);heart((x,1,2.02),.2,mat(m,.2),.06,(90,0,0),.05)
    cam((0,-9.8,4.0),(-.35,0,1.35),52)
def home():
    new('#3a86c8');w=mat(CR,.5)
    def pol(p,r,sky,f):
        o=box(p,(1.9,2.25,.05),w,(0,0,r),.02);R=o.rotation_euler.to_matrix();P=Vector(p)
        L=lambda x,y,z:tuple(P+R@Vector((x,y,z)));box(L(0,.2,.03),(1.6,1.55,.02),mat(sky,.25),(0,0,r),.004);f(L,r)
    def a(L,r):
        for x,y,c in((-.28,.12,BL),(.26,.12,PK)):heart(L(x,y,.07 if c==BL else .12),.42,mat(c,.25),.02,(0,0,r),.03)
    def b(L,r):cyl(L(.3,.5,.05),.24,.03,mat(YE,.4,em=.4),bev=.005);box(L(0,-.28,.05),(1.6,.55,.03),mat('#1d6fb5'),(0,0,r),.004)
    def c(L,r):flat([(-.7,-.35),(-.2,.35),(.1,0),(.35,.25),(.7,-.35)],.02,mat('#1c7a55'),L(0,.0,.05),(0,0,r),.005);cyl(L(-.45,.65,.05),.13,.03,mat(CR),bev=.005)
    pol((-1.35,.55,.06),14,'#f59a62',b);pol((1.4,.6,.12),-12,'#a9dcf5',c);pol((0,-.35,.24),-3,'#5b1231',a)
    t=mat(YE,.6,coat=0);box((0,.85,.32),(.75,.24,.012),t,(0,0,4),0);
    cam((0,-7.2,8.2),(0,.05,.1),66)
def icon():
    new('#4a0d27');heart((-.62,.0,1.75),1.25,mat(BL,.18),.45,(86,0,8),.3);heart((.68,-.75,1.55),1.25,mat(PK,.18),.45,(86,0,-8),.3);cam((0,-12,2.6),(0.03,-.3,1.72),86)
A=dict(most=most,draw=draw,rps=rps,bs=bs,xo=xo,mem=mem,c4=c4,dots=dots,hang=hang,react=react,td=td,wyr=wyr,know=know,court=court,home=home,icon=icon)
S.render.engine='CYCLES';S.cycles.samples=72;S.cycles.use_denoising=True;S.cycles.max_bounces=6;S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=-.1;S.render.image_settings.file_format='PNG'
if S.world is None:S.world=bpy.data.worlds.new('w')
S.world.use_nodes=True;b=S.world.node_tree.nodes.get('Background')
if b:b.inputs[0].default_value=(.75,.68,.8,1);b.inputs[1].default_value=.38
import os
if os.environ.get('Q'):S.cycles.samples=16
for n in WANT or A:
    A[n]();S.render.resolution_x,S.render.resolution_y=(1024,1024) if n=='icon' else (1080,520) if n=='most' else (600,450);S.render.resolution_percentage=50 if os.environ.get('Q') else 100;S.render.filepath=f'{OUT}/{n}.png';bpy.ops.render.render(write_still=True)
