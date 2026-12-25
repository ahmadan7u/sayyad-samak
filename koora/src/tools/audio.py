# أصوات الجمهور: مئات "أصوات بشرية" مركّبة فوق بعض + همهمة، بدون تسجيلات
import numpy as np, lameenc
from scipy.signal import lfilter, fftconvolve
from scipy.ndimage import gaussian_filter1d as g1
SR=24000;rng=np.random.default_rng(4);O='/home/user/koora/assets/'
def res(x,f,bw):
    r=np.exp(-np.pi*bw/SR);return lfilter([1-r],[1,-2*r*np.cos(2*np.pi*f/SR),r*r],x)
def voice(n,f0,vow,vib=.02,br=.25):
    t=np.arange(n)/SR;f=f0*(1+vib*np.sin(2*np.pi*rng.uniform(4,6.5)*t+rng.random()*6)+.01*g1(rng.standard_normal(n),2000)*40) if np.isscalar(f0) else f0
    ph=np.cumsum(f)/SR;s=2*(ph%1)-1;s=np.diff(s,prepend=0)*.0+s;s=s*(1-br)+rng.standard_normal(n)*br*.6
    F={'a':(760,1250,2600),'o':(480,860,2500),'e':(520,1800,2550),'u':(350,700,2400)}[vow];k=rng.uniform(.92,1.16);y=sum(res(s,q*k,b)*g for q,b,g in zip(F,(90,120,200),(1,.6,.28)));return y/np.abs(y).max()
def pan(y,L,R,p,i=0,n=None):
    n=len(L);j=(np.arange(len(y))+i)%n;np.add.at(L,j,y*np.cos(p*np.pi/2));np.add.at(R,j,y*np.sin(p*np.pi/2))
def rev(L,R,T=1.6,wet=.5,loop=False):
    m=int(SR*T);o=[]
    for x in(L,R):
        ir=rng.standard_normal(m)*np.exp(-np.arange(m)/SR*4.2/T);ir=lfilter([.35],[1,-.65],ir);ir/=np.sqrt((ir**2).sum())
        if loop: w=np.fft.irfft(np.fft.rfft(x)*np.fft.rfft(ir,len(x)),len(x))
        else: w=fftconvolve(x,ir)[:len(x)]
        o.append(x*(1-wet)+w*wet)
    return o
def save(name,L,R,kb=48,peak=.85):
    x=np.stack([L,R],1);x=x/np.abs(x).max()*peak;x=np.tanh(x*1.25)/np.tanh(1.25);e=lameenc.Encoder();e.set_bit_rate(kb);e.set_in_sample_rate(SR);e.set_channels(2);e.set_quality(2);e.silence();b=e.encode((x*32000).astype('<i2').tobytes())+e.flush();open(O+name+'.mp3','wb').write(b);print(name,len(b)//1024,'KB')
def env(n,a,d):
    t=np.arange(n)/SR;return np.minimum(1,t/a)*np.minimum(1,(n/SR-t)/d)
# همهمة مستمرة (بتلف على حالها)
n=SR*9;L=np.zeros(n);R=np.zeros(n)
for i in range(420):
    m=int(SR*rng.uniform(.35,1.6));y=voice(m,rng.choice([rng.uniform(105,190),rng.uniform(190,330)]),rng.choice(list('aoeu')),.03,.35)*env(m,.12,.2)*rng.uniform(.2,1)**2;pan(y,L,R,rng.random(),rng.integers(n))
ns=np.fft.irfft(np.fft.rfft(rng.standard_normal(n))*np.interp(np.fft.rfftfreq(n,1/SR),[0,120,350,900,2500,7000,12000],[0,.2,1,.8,.25,.05,0]),n);ns=ns/ns.std()*L.std()*1.3;L+=ns;R+=np.roll(ns,3700);L,R=rev(L,R,2.2,.6,True);save('crowd',L,R,48,.6)
# هدف
n=int(SR*6.5);L=np.zeros(n);R=np.zeros(n)
for i in range(520):
    s=int(SR*abs(rng.normal(0,.22)));m=int(SR*rng.uniform(1.6,5.4));m=min(m,n-s);t=np.arange(m)/SR;f=rng.choice([rng.uniform(170,290),rng.uniform(290,480)]);fc=f*(1+.22*np.minimum(1,t/.35)-.25*np.maximum(0,t/(m/SR)-.6))*(1+.02*np.sin(2*np.pi*5*t+i));y=voice(m,fc,rng.choice(['a','a','e','o']),0,.2)*env(m,.07,min(1.4,m/SR*.5))*rng.uniform(.3,1);pan(y,L[s:],R[s:],rng.random())
ns=rng.standard_normal(n);ns=lfilter([.3],[1,-.7],ns);ns=ns/ns.std()*L.std()*.8*env(n,.2,4);L+=ns;R+=np.roll(ns,2100);L,R=rev(L,R,2.4,.5);save('goal',L*env(n,.02,2),R*env(n,.02,2),56)
# أوووه
n=int(SR*2.6);L=np.zeros(n);R=np.zeros(n)
for i in range(330):
    s=int(SR*abs(rng.normal(0,.09)));m=min(int(SR*rng.uniform(.8,1.7)),n-s);t=np.arange(m)/SR;f=rng.choice([rng.uniform(140,220),rng.uniform(220,360)]);y=voice(m,f*(1.18-.36*np.minimum(1,t/(m/SR))),rng.choice(['o','o','u']),0,.22)*env(m,.06,.6)*rng.uniform(.3,1);pan(y,L[s:],R[s:],rng.random())
L,R=rev(L,R,1.8,.5);save('ooh',L*env(n,.02,.8),R*env(n,.02,.8),48)
# هتاف بالإيقاع: أوو أو أو + تصفيق
n=int(SR*8);L=np.zeros(n);R=np.zeros(n);B=.5;mel=[(0,1,196),(1,1,196),(2,1,220),(3,1,196),(4,1.5,247),(5.5,.5,220),(6,2,196),(8,1,196),(9,1,196),(10,1,220),(11,1,247),(12,1.5,220),(13.5,.5,196),(14,2,165)]
for b,d,f in mel:
    for i in range(75):
        s=int(SR*(b*B+rng.normal(.03,.025)));s=max(0,s);m=int(SR*d*B*rng.uniform(.8,1.0));y=voice(m,f*rng.choice([.5,1,1])*rng.normal(1,.012),rng.choice(['o','o','a']),.012,.2)*env(m,.05,.09)*rng.uniform(.3,1);pan(y,L,R,rng.random(),s)
for b in range(16):
    for i in range(60 if b%2 else 26):
        m=int(SR*.05);y=res(rng.standard_normal(m),rng.uniform(900,1900),500)*np.exp(-np.arange(m)/SR*90);pan(y/np.abs(y).max()*rng.uniform(.2,.8)*1.1,L,R,rng.random(),int(SR*(b*B+abs(rng.normal(0,.018)))))
L,R=rev(L,R,2.0,.45,True);save('chant',L,R,48,.7)
# ضربة كورة، شبك، صفارة
def one(name,x,kb=40,p=.9): save(name,x,x,kb,p)
m=int(SR*.22);t=np.arange(m)/SR;one('kick',np.sin(2*np.pi*(70*t+38*(1-np.exp(-t*45))/1.0))*np.exp(-t*26)+lfilter([.4],[1,-.6],rng.standard_normal(m))*np.exp(-t*120)*.9)
m=int(SR*.55);t=np.arange(m)/SR;one('net',lfilter([1,-1],[1],rng.standard_normal(m))*np.exp(-t*9)*(1-np.exp(-t*60)))
m=int(SR*.8);t=np.arange(m)/SR;one('post',sum(np.sin(2*np.pi*f*t)*np.exp(-t*d)*a for f,d,a in((520,7,1),(1240,9,.7),(2130,13,.5),(3370,20,.3))))
for nm,T in(('w1',.42),('w2',.95)):
    m=int(SR*T);t=np.arange(m)/SR;tr=.5+.5*np.sign(np.sin(2*np.pi*31*t));tr=g1(tr,25);e=np.minimum(1,t/.015)*np.minimum(1,(T-t)/.04);one(nm,(np.sin(2*np.pi*(2750*t)+1.2*tr)+.6*np.sin(2*np.pi*2310*t)+.12*rng.standard_normal(m))*(.35+.65*tr)*e,56,.5)
