# خامات المدينة: 28 طبقة 512، كلها مرسومة بالكود. شفافية الواجهات = زجاج
import numpy as np, sys
src=open('/home/user/ref/ana-hon/tools/tex.py').read(); a=src.index('L=[]'); exec(src[:a]); L=[]; NAMES=[]
def add(n,rgb,a=None):
    a=np.ones((S,S)) if a is None else a; NAMES.append(n); L.append(np.dstack([np.clip(rgb,0,1),np.clip(a,0,1)]))
i0=src.index('def masonry('); i1=src.index('h,j,idm,n1,n2,H=masonry'); exec(src[i0:i1])
i0=src.index('def voro('); i1=src.index('e,idm=voro(81'); exec(src[i0:i1])
i0=src.index('def blades('); i1=src.index('g=blades('); exec(src[i0:i1])
i0=src.index('def leaves('); i1=src.index('add(*leaves(620'); exec(src[i0:i1])
y,x=np.mgrid[:S,:S]; Y,X=(y+.5)/S,(x+.5)/S
sm=lambda a,b,t: np.clip((t-a)/(b-a),0,1)**2*(3-2*np.clip((t-a)/(b-a),0,1))
box=lambda x0,x1,y0,y1,s=.004: sm(x0-s,x0+s,X)*(1-sm(x1-s,x1+s,X))*sm(y0-s,y0+s,Y)*(1-sm(y1-s,y1+s,Y))   # y من فوق
# 0 زفت
n1,n2=noise(5,6,.6,1),noise(64,3,.7,2); g=rng.random((S,S)); asp=lerp(col(74,75,78),col(96,96,97),n1); asp=lerp(asp,col(136,134,130),np.clip(G(g,.8)*6-3.4,0,1)*.5); cr=np.clip(1-np.abs(noise(5,6,.55,3)-.5)*90,0,1)*np.clip(n1*3-1.7,0,1); asp=lerp(asp,col(44,44,46),cr*.7); asp=asp*relief(n2*2+G(g,1)*3,.10)[...,None]; add('asphalt',asp)
# 1 شارع كامل بالعرض (u=عرض 12م، v=12م)
r=asp.copy()*1.0; wear=np.exp(-((X-.21)/.05)**2)+np.exp(-((X-.36)/.05)**2)+np.exp(-((X-.64)/.05)**2)+np.exp(-((X-.79)/.05)**2); r*=(1-.10*wear)[...,None]
wh=noise(24,4,.6,4); wh=.72+.28*sm(.25,.5,wh); ln=box(.493,.507,.0,.42)+box(.045,.055,-.1,1.1)+box(.945,.955,-.1,1.1); r=lerp(r,col(226,224,214),np.clip(ln,0,1)*wh*.9); gut=1-sm(.0,.028,np.minimum(X,1-X)); r=lerp(r,col(120,116,108),gut); add('road',r)
# 2 ممر مشاة (u عرض، v 3م)
r=asp.copy(); st=(np.abs(((X*12)%1.0)-.5)<.27)*box(-.1,1.1,.04,.96); r=lerp(r,col(228,226,218),G(st.astype(float),.8)*wh); add('cross',r)
# 3 بلاط رصيف
def tiles(nx,ny,c1,c2,jt,seed,off=.5,gap=2.2,rh=4,pol=0):
    r=np.random.default_rng(seed); w,h=S/nx,S/ny; row=(y//h).astype(int); xx=(x+(row%2)*off*w)%S; cx=(xx//w).astype(int); dx=np.minimum(xx%w,w-xx%w); dy=np.minimum(y%h,h-y%h); d=np.minimum(dx,dy); idm=r.random((ny,nx))[row,cx]; j=1-sm(gap*.4,gap*1.4,d); n=noise(12,5,.6,seed+1); n2=noise(64,3,.6,seed+2); b=lerp(col(*c1),col(*c2),idm); b*=(.88+.24*n)[...,None]; b=lerp(b,col(*jt),j*.85); return b*relief(np.clip(d/5,0,1)*rh+n2*(1.5-pol),.10)[...,None]
add('pave',tiles(8,8,(188,176,156),(166,154,136),(104,96,84),31))
# 4 قصارة
n1,n2,n3=noise(3,7,.55,21),noise(12,5,.6,22),noise(64,3,.6,23); b=lerp(col(236,232,222),col(214,206,190),np.clip(n1*1.7-.5,0,1)); stn=np.clip(G(rng.random((S,S)),(40,2.2))*8-3.9,0,1); b=lerp(b,col(182,170,148),stn*.35); plas=b*relief(n2*3+n3*2.5,.08)[...,None]; add('plaster',plas)
# 5 حجر قدسي
h_,j,idm,n1,n2,H=masonry(8,1.6,11,2.2); b=lerp(col(226,212,184),col(200,180,146),idm); b=lerp(b,col(236,220,190),np.clip(n1*1.6-.8,0,1)*.6); b*=(.92+.16*idm)[...,None]; b=lerp(b,col(150,134,108),j*.8); stone=b*relief(H,.07)[...,None]; add('stone',stone)
# 6 باطون
n1,n2=noise(4,7,.55,61),noise(48,3,.6,62); b=lerp(col(186,184,178),col(154,152,147),n1); b=lerp(b,col(120,117,112),stn*.4); con=b*relief(n1*4+n2*3,.08)[...,None]; add('concrete',con)
# 7 عشب، 8 رمل، 9 صخر، 10 تراب
gr=blades(11000,16,61,[(86,122,48),(112,142,62),(70,102,42),(134,150,78),(98,126,52)],(56,72,30)); n1=noise(4,5,.6,62); add('grass',gr*(.8+.4*n1)[...,None])
n1,n2=noise(3,6,.55,81),noise(64,3,.7,82); rip=np.sin((Y*22+noise(5,4,.5,83)*3.2)*2*np.pi)*.5+.5; b=lerp(col(232,208,164),col(214,186,140),n1); b=lerp(b,col(244,226,190),n2*.4); add('sand',b*relief(rip*3+n2*3,.09)[...,None])
n1,n2=noise(3,8,.6,31),noise(9,6,.62,32); st=np.abs(noise(4,6,.55,33)-.5)*2; ck=np.clip(1-st*16,0,1); b=lerp(col(172,158,136),col(126,114,98),n1); b=lerp(b,col(200,184,154),np.clip(n2*2-1,0,1)*.7); b=lerp(b,col(84,74,62),ck*.5); add('rock',b*relief(n1*22+n2*14-ck*4,.07)[...,None])
e,idm=voro(400,51); n1,n2=noise(4,7,.6,52),noise(24,4,.6,53); peb=(idm>.72)*np.clip((e-2.5)/4,0,1); b=lerp(col(172,140,100),col(138,108,76),n1); b=lerp(b,col(196,176,148),peb*.7); b=lerp(b,gr,np.clip(n2*3-1.8,0,1)[...]*.6); add('dirt',b*relief(n1*8+n2*6+peb*5,.08)[...,None])
# 11 قرميد
nx,ny=12,8; w,h=S/nx,S/ny; row=(y//h); u=(x%w)/w-.5; v=(y%h)/h; hump=np.cos(u*np.pi); idm=np.random.default_rng(5).random((ny,nx))[row.astype(int),(x//w).astype(int)]; b=lerp(col(196,96,58),col(160,68,42),idm); b*=(.42+.66*hump*(.55+.45*sm(0,.25,v)))[...,None]; add('roof',b*(.9+.2*noise(16,4,.6,7))[...,None])
# 12 خشب ألواح، 13 باركيه
def wood(pl,c1,c2,seed,cut=0,gapd=.9):
    r=np.random.default_rng(seed); w=S/pl; pi=(x//w).astype(int); yy=(y+r.integers(0,S,pl)[pi])%S if cut else y; px=np.minimum(x%w,w-x%w); py=np.minimum(yy%(S/cut),S/cut-yy%(S/cut)) if cut else 99; gr=G(r.random((S,S)),(26,.9)); gr=(gr-gr.min())/(gr.max()-gr.min()); t=r.random((pl,cut or 1))[pi,((yy//(S/cut)).astype(int) if cut else 0)]; b=lerp(col(*c1),col(*c2),gr); b*=(.82+.32*t)[...,None]; jn=np.clip(1-(np.minimum(px,py)-.6)/1.6,0,1); b=lerp(b,col(34,24,16),jn*gapd); return b*relief(gr*8+np.clip(np.minimum(px,py)/3,0,1)*2,.07)[...,None]
add('wood',wood(6,(150,112,74),(108,78,50),71)); add('parquet',wood(8,(186,138,88),(150,104,62),72,3,.6))
# 14 رخام لامع
v1=np.clip(1-np.abs(noise(3,7,.6,91)-.5)*26,0,1); v2=np.clip(1-np.abs(noise(5,6,.6,92)-.5)*40,0,1); b=lerp(col(238,234,226),col(222,214,202),noise(4,5,.5,93)); b=lerp(b,col(168,156,140),v1*.4+v2*.2); j=1-sm(.4,1.6,np.minimum(np.minimum(x%256,255-x%256),np.minimum(y%256,255-y%256))); add('marble',lerp(b,col(176,166,150),j*.7))
# ---- واجهات: خانة وحدة = 3.4م عرض × 3.2م ارتفاع
def curtain(seed): r=noise(4,3,.5,seed); return r
def frame_win(bg,arch,fr,shut,seed,x0=.30,x1=.70,y0=.20,y1=.74,sill=True,stonefr=False):
    b=bg.copy(); a=np.ones((S,S)); r=(x1-x0)/2; cx=(x0+x1)/2
    inw=lambda gx: (np.abs(X-cx)<r+gx)&(Y<y1+gx)&(((Y>y0+r*.9)|(((X-cx)/(r+gx))**2+((Y-y0-r*.9)/(r*.9+gx))**2<1)) if arch else (Y>y0-gx))
    if stonefr: m=G(inw(.045).astype(float),1); b=lerp(b,bg*1.12+.03,m); e=inw(.047)&~inw(.040); b=lerp(b,b*.6,G(e.astype(float),.7)); 
    m=G(inw(.012).astype(float),.8); b=lerp(b,col(*fr),m); g=inw(-.004)
    glass=lerp(col(52,66,78),col(96,116,130),1-Y); cu=box(x0,cx-.09,y0,y1)+box(cx+.09,x1,y0,y1); fold=.75+.25*np.sin(X*S*.35); glass=lerp(glass,col(226,216,198)*fold[...,None],np.clip(cu,0,1)*.55)
    mull=box(cx-.008,cx+.008,y0,y1)+box(x0,x1,(y0+y1)/2-.07,(y0+y1)/2-.055); g_=G(g.astype(float),.6)*(1-np.clip(mull,0,1)); b=lerp(b,glass,g_); a=1-g_*(1-.35*np.clip(cu,0,1))
    sh=np.roll(np.roll(inw(.0).astype(float),10,0),5,1); inner=g&(~(np.roll(np.roll(inw(-.012),9,0),6,1))); b=lerp(b,b*.35,G(inner.astype(float),1.5)*.8)   # ظل عمق الشباك
    if shut:
        for s in(-1,1):
            sx0,sx1=(x0-.155,x0-.016) if s<0 else (x1+.016,x1+.155); m=box(sx0,sx1,y0+(r*.35 if arch else 0),y1); sl=.72+.28*(np.sin(Y*S*.42)*.5+.5); ed=1-box(sx0+.014,sx1-.014,y0+.03,y1-.02); c=col(*shut)*(np.where(ed>.5,1.05,sl))[...,None]; dsh=np.roll(np.roll(m,9,0),6,1)*(1-m); b=lerp(b,b*.6,dsh*.6); b=lerp(b,c,m); a=np.maximum(a,m)
    if sill: m=box(x0-.05,x1+.05,y1+.012,y1+.045); d=box(x0-.04,x1+.06,y1+.045,y1+.085); b=lerp(b,b*.6,d*.7); b=lerp(b,col(240,232,214),m); a=np.maximum(a,m)
    return b,a
pl2=plas*.99; add('fwin',*frame_win(pl2,False,(236,232,224),(74,116,120),101))
add('fstone',*frame_win(stone,True,(110,78,52),None,102,.30,.70,.16,.76,stonefr=True))
# 17 باب بلكونة
b,a=frame_win(pl2,False,(238,236,230),None,103,.18,.82,.16,.985,sill=False); add('fbalc',b,a)
# 18 زجاج أبراج
m=np.minimum(np.minimum((X*2)%1,1-(X*2)%1)/2,1); fr=1-np.clip((m-.006)/.006,0,1); fl=box(-.1,1.1,.86,1.1); b=lerp(col(58,86,104),col(118,150,166),1-Y); b=lerp(b,col(74,84,92),fl); b=lerp(b,col(196,200,204),np.clip(fr+box(-.1,1.1,.845,.862)+box(-.1,1.1,.985,1.1),0,1)); add('fglass',b,np.clip(fr+fl*.75,0,1)*.98)
# 19 واجهة محل
b=lerp(col(70,58,48),col(92,76,62),noise(6,4,.5,7)); g=box(.05,.62,.24,.80)+box(.70,.94,.24,.985); gl=lerp(col(62,74,80),col(150,160,160),1-Y); sh=np.zeros((S,S)); goods=col(150,120,90)*np.ones((S,S,3)); r=np.random.default_rng(9)
for k in range(46):
    gx,gy=r.uniform(.06,.58),r.choice([.46,.62,.78]); w=r.uniform(.015,.04); h=r.uniform(.03,.10); m=box(gx,gx+w,gy-h,gy); goods=lerp(goods,col(*r.integers(70,240,3)),m); sh=np.maximum(sh,m)
for gy in(.46,.62,.78): m=box(.05,.62,gy,gy+.012); goods=lerp(goods,col(220,210,190),m); sh=np.maximum(sh,m)
gl=lerp(gl,goods,sh*.8); b=lerp(b,gl,np.clip(g,0,1)); hd=box(.71,.72,.55,.68)+0; add('fshop',lerp(b,col(230,200,120),hd),1-np.clip(g,0,1)*(1-.5*sh)*.9)
# 20 صاج/ستارة محل
b=col(176,178,180)*np.ones((S,S,3)); add('metal',b*(.72+.28*(np.sin(Y*2*np.pi*24)*.5+.5))[...,None]*(.9+.2*noise(8,5,.6,13))[...,None])
# 21 بلاط السوق (كوبلستون مروحة)
e,idm=voro(196,141); e=warp(e,142,4); n1=noise(16,5,.6,143); hh=np.clip((e-1.6)/6,0,1); b=lerp(col(176,162,138),col(136,124,106),idm); b*=(.86+.28*n1)[...,None]; b=lerp(b,col(78,68,56),1-np.clip((e-.8)/2.6,0,1)); add('cobble',b*relief(hh*5+n1*2,.09)[...,None])
# 22 قماش مقلّم، 23 تطريز سجادة
b=np.where(((X*8)%1<.5)[...,None],col(246,240,226),col(255,255,255)*.42); add('stripe',b*(.93+.14*noise(64,3,.6,15))[...,None])
i0=src.index('U=64; g=np.zeros'); i1=src.index('; add(b)',i0); exec(src[i0:i1]); add('tatreez',b)
# 24 رفوف بقالة
b=col(236,234,228)*np.ones((S,S,3)); r=np.random.default_rng(12)
for k in range(4):
    y1=(k+1)*.25-.018; b=lerp(b,col(120,112,104),box(-.1,1.1,k*.25,k*.25+.23)); xx=0
    while xx<1:
        w=r.uniform(.035,.075); h=r.uniform(.12,.2); n=r.integers(2,5); c=col(*[(214,52,46),(240,180,40),(40,120,190),(70,160,80),(240,240,236),(150,60,140),(240,130,50),(60,60,70)][r.integers(8)]); c2=col(*r.integers(60,250,3))
        for q in range(n): m=box(xx+.003,xx+w-.003,y1-h,y1,.002); sh_=.7+.6*np.exp(-(((X-xx)/w-.35)/.3)**2); b=lerp(b,c*sh_[...,None],m); b=lerp(b,c2,box(xx+.006,xx+w-.006,y1-h*.7,y1-h*.35,.002)); xx+=w
    b=lerp(b,col(250,248,240),box(-.1,1.1,y1,y1+.022))
add('shelf',b)
# 25 فواكه
im=Image.new('RGB',(S,S),(90,60,30)); d=ImageDraw.Draw(im); r=np.random.default_rng(17)
for k in range(2600):
    cx,cy=r.uniform(-10,S+10,2); q=int(cx//(S/4))%4; c=np.array([(214,60,40),(244,150,36),(120,176,56),(236,206,70)][q])*r.uniform(.75,1.12); R_=15
    for ox in(0,): d.ellipse([cx-R_,cy-R_,cx+R_,cy+R_],fill=tuple(np.clip(c*.55,0,255).astype(int))); d.ellipse([cx-R_+1,cy-R_,cx+R_-3,cy+R_-5],fill=tuple(np.clip(c,0,255).astype(int))); d.ellipse([cx-7,cy-10,cx-1,cy-4],fill=tuple(np.clip(c*1.25+30,0,255).astype(int)))
add('fruit',np.asarray(im.filter(ImageFilter.GaussianBlur(.7))).astype(float)/255)
# 26 لحا نخيل، 27 أبيض
f=G(rng.random((S,S)),(3,14)); f=(f-f.min())/(f.max()-f.min()); rg=np.sin((Y*14+.15*np.sin(X*12.56))*2*np.pi)*.5+.5; b=lerp(col(104,84,62),col(168,144,112),rg*.7+f*.3); add('bark',b*relief(rg*8+f*8,.08)[...,None])
add('white',np.ones((S,S,3))*(.94+.06*noise(32,4,.6,19))[...,None])
im=np.concatenate(L,0); im[...,3]=.5+.5*im[...,3]; Image.fromarray((im*255).astype('u1'),'RGBA').save('../assets/tex.webp',quality=82,method=4,alpha_quality=80,exact=True)
# ورق شجر: صورة منفصلة 4 خانات (نخيل، شجر عريض، مجنونة، سرو)
F=[]
def palm():
    K=2; im=Image.new('RGBA',(S*K,S*K),(0,0,0,0)); d=ImageDraw.Draw(im); r=np.random.default_rng(3); n=S*K
    for i in range(150):
        t=i/150; px=n*.5; py=n*(.985-t*.95); ln=n*.46*np.sin(np.pi*min(1,t*.86+.14))**.7; 
        for s in(-1,1):
            an=.35+t*.75; ex=px+s*np.cos(an)*ln; ey=py-np.sin(an)*ln*.75+r.uniform(-6,6); c=np.array([(98,128,52),(120,148,66),(78,108,44)][r.integers(3)])*r.uniform(.8,1.1); d.polygon([(px,py-7),(px,py+7),((px+ex)/2,(py+ey)/2+7),(ex,ey)],fill=(*c.astype(int),255))
    d.line([(n*.5,n),(n*.5,n*.04)],fill=(150,140,80,255),width=12); a=np.asarray(im.resize((S,S),Image.LANCZOS)).astype(float)/255; m=a[...,3:]; c=a[...,:3]; bl=np.dstack([G(c[...,k]*m[...,0],6) for k in range(3)])/np.maximum(G(m[...,0],6),.02)[...,None]; return np.where(m>.3,c,np.clip(bl,0,1)),a[...,3]
for c,a in (palm(),leaves(760,81,[(84,116,52),(110,140,66),(66,94,42),(136,160,84)],40,20),leaves(420,91,[(206,48,110),(232,78,140),(186,34,92),(240,120,160),(84,110,54)],34,24),leaves(1000,101,[(44,72,38),(58,90,46),(36,58,32),(72,102,54)],38,8,bias=1)): F.append(np.dstack([np.clip(c,0,1),a]))
Image.fromarray((np.concatenate(F,0)*255).astype('u1'),'RGBA').save('../assets/leaf.webp',quality=84,alpha_quality=85,exact=True)
o=Image.new('RGB',(8*200,4*200),(120,0,120))
for i,l in enumerate(L+F): t=Image.fromarray((l*255).astype('u1'),'RGBA').resize((200,200)); o.paste(t.convert('RGB') if i<28 else t,(i%8*200,i//8*200),None if i<28 else t)
o.save('../shots/tex.jpg',quality=88); print(dict(zip(NAMES,range(99)))); open('texnames.py','w').write('T='+repr(dict(zip(NAMES,range(99)))))
