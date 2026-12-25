// الرسم: مادة وحدة لكل العالم، وقنديلين بيغيّروا اللي بيبيّن
import * as THREE from 'three';
export const V3 = THREE.Vector3;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const R0 = 7.5;                       // مدى سحر القنديل
export const U = {
  uTime: { value: 0 }, uCam: { value: v3(0, 0, 0) },
  uLH: { value: new THREE.Vector4(0, -99, 0, 0) }, uLL: { value: new THREE.Vector4(0, -99, 0, 0) },   // مكان + شدة
  uRH: { value: 0 }, uRL: { value: 0 },
  uSunD: { value: v3(.72, .5, .48).normalize() }, uSun: { value: v3(0, 0, 0) }, uSky: { value: v3(0, 0, 0) }, uGnd: { value: v3(0, 0, 0) },
  uZen: { value: v3(0, 0, 0) }, uHor: { value: v3(0, 0, 0) }, uGlow: { value: v3(0, 0, 0) }, uFogD: { value: .008 }, uDay: { value: 0 }, uExp: { value: 1 },
  uWarm: { value: new Float32Array(7) }, uBurn: { value: 0 }, uTex: { value: null }, uLM: { value: null }, uHM: { value: null }, uX0: { value: -179.25 }, uGust: { value: 0 },
  uNr: { value: null }, uSM: { value: null }, uSMm: { value: new THREE.Matrix4() }, uShK: { value: 0 }, uCA: { value: [0, 1].map(() => new THREE.Vector4(0, -99, 0, 0)) }, uCB: { value: [0, 1].map(() => new THREE.Vector4(0, -98, 0, 0)) },
  uRef: { value: null }, uRefM: { value: new THREE.Matrix4() }, uRefK: { value: 0 }, uMir: { value: 0 },
};
const COMMON = `precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform sampler2DShadow uSM; uniform mat4 uSMm; uniform float uShK,uMir; uniform vec4 uCA[2],uCB[2];
uniform float uTime,uRH,uRL,uFogD,uDay,uExp,uGust; uniform vec3 uCam,uSunD,uSun,uSky,uGnd,uZen,uHor,uGlow; uniform vec4 uLH,uLL; uniform float uWarm[7];
`;
export const NOISE = `float hash(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
export const LIGHT = `
const vec3 CH=vec3(1.0,.56,.20), CL=vec3(.30,.78,1.0);
float hash(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 lan(vec4 L,vec3 c,vec3 N,vec3 P){ vec3 v=L.xyz-P; float d=length(v); float a=clamp(1.-d/15.,0.,1.); return c*(L.w*a*a*(clamp(dot(N,v)/max(d,.01),0.,1.)*.88+.12)*1.75/(.80+.105*d*d)); }
vec3 lit(vec3 N,vec3 P,float ao,float sun,float warm){ return mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*sun+vec3(1.25,.62,.22)*warm+(lan(uLH,CH,N,P)+lan(uLL,CL,N,P))*(.35+.65*ao); }
// ظل ناعم من القمر/الشمس (خريطة ظل حوالين اللاعب)
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float shad(vec3 P,vec3 N){ if(uShK<.01||uMir>.5) return 1.; vec3 q=(uSMm*vec4(P+N*.05,1.)).xyz; vec2 e=abs(q.xy-.5)*2.; float f=smoothstep(1.,.8,max(e.x,e.y)); if(f<=0.||q.z>=1.) return 1.;
 float a=ign(gl_FragCoord.xy)*6.283,s=0.; vec2 r=vec2(cos(a),sin(a))*.0016; q.z-=.0012; s+=texture(uSM,vec3(q.xy+r,q.z)); s+=texture(uSM,vec3(q.xy-r,q.z)); r=vec2(-r.y,r.x)*.55; s+=texture(uSM,vec3(q.xy+r,q.z)); s+=texture(uSM,vec3(q.xy-r,q.z)); return mix(1.,s*.25,f*uShK); }
// ظل القنديل: كل شخص كبسولة بتحجب الضو، وكل ما بعد الظل بينعم
float cap(vec3 P,vec3 L,vec3 A,vec3 B){ vec3 d1=L-P,d2=B-A,r=P-A; float a=dot(d1,d1),e=dot(d2,d2),f=dot(d2,r),c=dot(d1,r),b=dot(d1,d2),s=clamp((b*f-c*e)/max(a*e-b*b,1e-4),0.,1.),t=clamp((b*s+f)/e,0.,1.); s=clamp((b*t-c)/a,0.,1.); float w=.05+.09*s*sqrt(a); return smoothstep(-w,w,distance(r+d1*s,d2*t)-.15); }
vec2 lsh(vec3 P){
#ifdef LO
 return vec2(1.);
#else
 vec2 k=vec2(1.); if(uMir>.5) return k; vec3 v=uLH.xyz-P,w=uLL.xyz-P; if(dot(v,v)<130.) k.x=cap(P,uLH.xyz,uCA[0].xyz,uCB[0].xyz)*cap(P,uLH.xyz,uCA[1].xyz,uCB[1].xyz); if(dot(w,w)<130.) k.y=cap(P,uLL.xyz,uCA[0].xyz,uCB[0].xyz)*cap(P,uLL.xyz,uCA[1].xyz,uCB[1].xyz); return k*.82+.18;
#endif
}
// لمعة حسب خشونة السطح
float spc(vec3 N,vec3 V,vec3 L,float ro){ vec3 H=normalize(V+L); float a=ro*ro,n=min(2./(a*a+1e-4),900.); float f=.04+.96*pow(1.-max(dot(V,H),0.),5.); return pow(max(dot(N,H),0.),n)*(n+8.)*.04*f*step(0.,dot(N,L)); }
vec3 lans(vec4 L,vec3 c,vec3 N,vec3 V,vec3 P,float ro){ vec3 v=L.xyz-P; float d=length(v),a=clamp(1.-d/15.,0.,1.); return c*(L.w*a*a*3./(.75+.13*d*d)*min(spc(N,V,v/max(d,.01),ro),3.)); }
vec3 surf(vec3 alb,vec3 Ng,vec3 N,vec3 P,float ao,float sun,float warm,float ro){ vec3 V=normalize(uCam-P); vec2 k=lsh(P); float sh=shad(P,Ng),nl=clamp(dot(N,uSunD)+.04,0.,1.)/max(dot(Ng,uSunD)+.04,.22); sun*=min(nl,2.2)*sh; vec3 l=lan(uLH,CH,N,P)*k.x+lan(uLL,CL,N,P)*k.y; l/=1.+.34*max(l.r,max(l.g,l.b));
 vec3 c=alb*(mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*sun+vec3(1.25,.62,.22)*warm*(.55+.45*clamp(dot(N,Ng)*2.-.9,0.,1.2))+l*(.35+.65*ao));
 vec3 S=uSun*min(spc(N,V,uSunD,ro),4.)*sun+(lans(uLH,CH,N,V,P,ro)*k.x+lans(uLL,CL,N,V,P,ro)*k.y); float fr=pow(1.-max(dot(N,V),0.),5.)*(1.-ro)*(1.-ro); return c+(S+fr*mix(uHor,uSky,.5)*1.4)*ao; }
// ضو القنديل وهو بيضوّي الغبار بالهوا
float insc(vec4 L,vec3 rd,float d){ vec3 q=uCam-L.xyz; float b=dot(rd,q),s=inversesqrt(max(dot(q,q)-b*b,0.)+.05); return L.w*s*(atan((d+b)*s)-atan(b*s)); }
float caus(vec2 p){ float v=abs(vn(vec3(p*1.25,uTime*.55))-.5)+abs(vn(vec3(p*1.9+7.,-uTime*.6))-.5); return pow(1.-min(v*2.1,1.),4.); }
vec3 skyc(vec3 d){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2)); float s=max(dot(normalize(vec3(d.x,d.y*.6,d.z)),normalize(vec3(uSunD.x,.06,uSunD.z))),0.); return c+uGlow*(pow(s,6.)*.45+pow(s,40.)*.6)*(1.-y); }
vec3 fog(vec3 c,vec3 P){ vec3 v=P-uCam; float d=length(v); vec3 rd=v/max(d,.01); float y0=max(uCam.y,0.),y1=max(P.y,0.),dy=y1-y0; float h=abs(dy)<.5?exp(-.5*(y0+y1)*.055):(exp(-y0*.055)-exp(-y1*.055))/(.055*dy); // كثافة الضباب متكاملة على طول النظر
 float f=1.-exp(-pow(d*uFogD,1.3)*(.22+1.05*h)); c=mix(c,skyc(vec3(rd.x,max(rd.y,0.)*.4,rd.z)),f);
#ifndef LO
 if(uMir<.5) c+=(CH*insc(uLH,rd,d)+CL*insc(uLL,rd,d))*.011*(1.-uDay*.8);
#endif
 return c; }
vec3 tone(vec3 c){ c*=uExp; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); return mix(c,c*c*(3.-2.*c),.28); }`;
const WV = `attribute vec2 auv; attribute vec4 col; attribute vec4 mis; attribute float lay;
varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec3 vM; varying float vE; flat varying float vL;
void main(){ vec3 p=position/128.; vec3 n=normal; float w=mis.w<127.5?mis.w/100.:0.;
#ifdef MODEL
 p=(modelMatrix*vec4(p,1.)).xyz; n=mat3(modelMatrix)*n;
#endif
#ifdef USE_INSTANCING
 mat4 m=instanceMatrix; p=(m*vec4(p,1.)).xyz; n=mat3(m)*n;
#endif
 p+=w*(.05+.10*uGust)*vec3(sin(uTime*1.7+p.x*.9+p.z*.5),sin(uTime*2.3+p.x*1.7)*.5,cos(uTime*1.4+p.z*1.1));
 vP=p; vN=n; vU=auv/1024.; vC=vec4(col.rgb/100.,col.a/255.); int r=int(mis.z+.5); float W=mis.y/255.; vM=vec3(mis.x/255.,W*W*1.6*uWarm[r],uWarm[r]); vE=mis.w>127.5?(mis.w-128.)/127.:0.; vL=lay;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const RO = `float rough(float l,float h){ float r=l<.5?.80:l<1.5?.86:l<2.5?.74:l<3.5?.50:l<4.5?.95:l<5.5?.92:l<6.5?.60:l<7.5?.92:l<10.5?.62:l<11.5?.95:.26; return clamp(r+(.5-h)*.22,.16,1.); }`;
const WF = RO + `uniform sampler2DArray uTex,uNr; uniform float uBurn; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec3 vM; varying float vE; flat varying float vL;
void main(){
#if CLS>0
 float n=vn(vP*2.3)*.65+vn(vP*6.1)*.35; vec3 edge=vec3(0.); float hint=0.;
 #if CLS==1
  float k=uRH-distance(vP,uLH.xyz)-n*1.5; edge=vec3(1.6,.75,.2)*smoothstep(1.1,0.,k);
 #elif CLS==2
  float k=uRL-distance(vP,uLL.xyz)-n*1.5; edge=vec3(.3,1.1,1.6)*smoothstep(1.3,0.,k);
 #else
  float k=n-uBurn*1.1; edge=vec3(.4,1.3,1.8)*smoothstep(.12,0.,k)*step(.01,uBurn);
 #endif
 if(k<0.){
 #if CLS<3
  vec3 c=floor(vP*7.); float h=hash(c+floor(uTime*.7+hash(c.zxy)*9.)); vec3 q=fract(vP*7.)-.5; float dd=distance(vP,uCam); if(h<.965||dot(q,q)>.05||dd>46.) discard;
  gl_FragColor=vec4(CLS==1?vec3(1.,.68,.3):vec3(.5,.85,1.),1.); return;
 #else
  discard;
 #endif
 }
#endif
 vec4 t=texture(uTex,vec3(vU,vL)); 
#ifdef LEAF
#ifdef A2C
 float cov=clamp((t.a-.42)/max(fwidth(t.a),.001)+.5,0.,1.); if(cov<.05) discard;
#else
 if(t.a<.42) discard;
#endif
 float nr_=distance(vP,uCam); if(nr_<4.2&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(1.4,4.2,nr_)) discard;
#endif
 vec3 alb=t.rgb*t.rgb*vC.rgb; vec3 N=normalize(vN);
#if CLS!=0
 if(!gl_FrontFacing) N=-N;
#endif
 float sun=vM.x;
#ifdef LEAF
 // الورق بينوّر من ورا
 vec3 V=normalize(uCam-vP); alb*=1.35; float sh=shad(vP,N); float tr=pow(max(0.,dot(V,-uSunD)),3.); vec3 c=alb*(mix(uGnd,uSky,N.y*.35+.65)*vC.a+uSun*(sun*sh*.9+tr*.9*vM.x*sh)*vec3(1.05,1.1,.7)+vec3(1.25,.62,.22)*vM.y+lan(uLH,CH,N,vP)*.65+lan(uLL,CL,N,vP)*.65+(lan(uLH,CH,-N,vP)+lan(uLL,CL,-N,vP))*vec3(.35,.45,.12));
#else
 vec3 nt=texture(uNr,vec3(vU,vL)).rgb; vec3 Nd=N;
 if(uMir<.5){ vec3 d1=dFdx(vP),d2=dFdy(vP); vec2 u1=dFdx(vU),u2=dFdy(vU); vec3 p2=cross(d2,N),p1=cross(N,d1),T=p2*u1.x+p1*u2.x,B=p2*u1.y+p1*u2.y; float im=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); vec2 n2=(nt.xy*2.-1.)*1.25; Nd=normalize(N+(T*n2.x+B*n2.y)*im); }
 float ro=rough(vL,nt.z),up=clamp(N.y,0.,1.),stn=step(vL,3.5);
 // عتق: بقع كبيرة، سيلان مي عالحيطان، وطحلب بالزوايا الرطبة
 float mc=texture(uNr,vec3(vP.xz*.031+vP.y*.017,2.)).z; alb*=mix(1.,.70+.58*mc,stn);
#ifndef LO
 float sk=texture(uNr,vec3((vP.x+vP.z)*.21,vP.y*.022,1.)).z; alb*=mix(vec3(1.),mix(vec3(.62,.57,.50),vec3(1.05),smoothstep(.25,.6,sk)),stn*(1.-up)*.75);
#endif
 float ms=stn*smoothstep(.62,.18,vC.a+mc*.30-.12+nt.z*.12); alb=mix(alb,alb*vec3(.55,.62,.36),ms*.8);
 float ao=pow(vC.a,1.25)*(.62+.38*smoothstep(.0,.55,nt.z));
 if(vP.y<1.1&&vL<3.5){ float wt=smoothstep(1.1,.35,vP.y+mc*.3); alb*=1.-.45*wt; ro=mix(ro,.22,wt); }
 vec3 c=surf(alb,N,Nd,vP,ao,sun,vM.y,ro);
 if(vL<3.5&&vP.y<2.6&&vP.y>-.5&&abs(N.y)<.6&&uMir<.5) c+=.42*alb*caus(vec2(vP.x+vP.z,vP.y*2.2+vP.x*.2)*1.7)*(uSun*.9+uSky*.5+lan(uLH,CH,N,vP)*.5+lan(uLL,CL,N,vP)*.5)*smoothstep(2.6,.3,vP.y);
#endif
 if(vE>0.){ float on=clamp(vM.z,0.,1.)*(1.-uDay*.75); c=mix(alb*.10+alb*(uSky*.6+uSun*vM.x*.5),vC.rgb*vec3(1.5,1.05,.6)*(.75+.35*vn(vec3(vU*3.,uTime*.4))),vE*max(on,step(.99,vE)*(1.-uDay*.8))); }
#if CLS>0
 c+=edge;
 #if CLS==1
 c=mix(c,c*vec3(1.25,1.0,.72)+vec3(.05,.025,.0),.7);
 #elif CLS==2
 c=c*vec3(.7,1.1,1.3)+vec3(.02,.10,.15)*(1.+sin(uTime*2.+vP.x*2.+vP.y*3.)*.4);
 #endif
#endif
 
#ifdef A2C
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }
#else
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }
#endif
`;
export const MATS = [];
export function worldMat(cls = 0, leaf = false, extra = {}, model = false) {
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, ...extra }, vertexShader: COMMON + WV, fragmentShader: COMMON + LIGHT + WF, defines: { CLS: cls, ...(leaf ? { LEAF: 1 } : {}), ...(model ? { MODEL: 1 } : {}) }, side: leaf || cls ? THREE.DoubleSide : THREE.FrontSide }); m.leaf = leaf; MATS.push(m); return m;
}
const TF = `uniform sampler2DArray uTex,uNr; uniform sampler2D uLM,uHM; varying vec3 vP,vN;
void main(){ vec3 N=normalize(vN); vec2 q=(vP.xz-UX0)/EXT; vec4 lm=texture2D(uLM,q); vec4 hm=texture2D(uHM,q);
 float s=1.-N.y; float hu=vn(vec3(vP.xz*.11,1.)); float hu2=vn(vec3(vP.xz*.9,4.))*.75+texture(uNr,vec3(vP.xz*.083,2.)).z*.25;
 vec3 gr=texture(uTex,vec3(vP.xz*.32,5.)).rgb, di=texture(uTex,vec3(vP.xz*.27,4.)).rgb; gr*=gr; di*=di;
 gr*=mix(vec3(1.22,1.02,.70),vec3(.86,.96,.78),hu); vec3 ng=texture(uNr,vec3(vP.xz*.32,5.)).rgb,nd=texture(uNr,vec3(vP.xz*.27,4.)).rgb,np=texture(uNr,vec3(vP.xz*.36,3.)).rgb;
 float dry=smoothstep(.40,.72,hu*.6+hu2*.42+(nd.z-ng.z)*.16); vec3 a=mix(gr*1.1,di,dry*.8); vec3 nn=mix(ng,nd,dry*.8); float ro=.94;
 vec3 pa=texture(uTex,vec3(vP.xz*.36,3.)).rgb; pa*=pa; float pm=smoothstep(.32,.62,hm.r+(hu2-.5)*.35),pk=pm*smoothstep(.30,.50,hu2*.40+hm.r*.38+(np.z-.6)*.28); a=mix(a,di*1.05,pm*.9); nn=mix(nn,nd,pm); a=mix(a,pa,pk); nn=mix(nn,np,pk); ro=mix(ro,.52+(.5-np.z)*.2,pk);
 vec3 sa=vec3(.52,.43,.30)*(.8+.35*hu2); float be=smoothstep(.55,1.5,vP.y+hu2*.6); a=mix(sa,a,be); nn=mix(vec3(.5,.5,.6),nn,be);
 vec3 Ng=normalize(cross(dFdx(vP),dFdy(vP))); float st=smoothstep(.16,.34,max(s,.8*(1.-abs(Ng.y)))+(hu2-.5)*.08); vec2 w=abs(Ng.x)>abs(Ng.z)?vP.zy:vP.xy; vec3 rk=texture(uTex,vec3(w*.3,2.)).rgb; vec3 ms=texture(uTex,vec3(w*.42,0.)).rgb; float tk=smoothstep(.3,.7,hm.g); rk=mix(rk,ms,tk); a=mix(a,rk*rk*1.05,st); vec3 n0=mix(texture(uNr,vec3(w*.3,2.)).rgb,texture(uNr,vec3(w*.42,0.)).rgb,tk); ro=mix(ro,.78,st);
 vec3 Nd=N; vec2 g1=(nn.xy*2.-1.)*(1.-st),g2=(n0.xy*2.-1.)*st*1.3; if(uMir<.5) Nd=normalize(N+vec3(g1.x,0.,g1.y)+(abs(Ng.x)>abs(Ng.z)?vec3(0.,g2.y,g2.x):vec3(g2.x,g2.y,0.))); float hh=mix(nn.z,n0.z,st);
 a*=.72+.56*texture(uNr,vec3(vP.xz*.019,1.)).z; float wt=smoothstep(1.25,.35,vP.y+hu2*.35); a*=1.-.42*wt; ro=mix(ro,.24,wt);
 if(vP.y<.35) a*=mix(.45,1.,smoothstep(-.4,.35,vP.y));
 float W=lm.b*lm.b*1.6*uWarm[int(hm.b*10.+.5)];
 vec3 c=surf(a,N,Nd,vP,pow(lm.r,1.2)*(.6+.4*smoothstep(0.,.5,hh)),lm.g,W,ro); gl_FragColor=vec4(tone(fog(c,vP)),1.); }`;
const WAT = `uniform sampler2D uHM,uRef; uniform sampler2DArray uTex; uniform mat4 uRefM; uniform float uRefK; varying vec3 vP;
float wn(vec2 p){ return vn(vec3(p,uTime*.22)); }
void main(){ vec2 p=vP.xz; vec2 e=vec2(.14,0.); vec2 a=p*.55+uTime*vec2(.22,.10), b=p*1.7-uTime*vec2(.16,.30); float d=distance(vP,uCam); float at=1./(1.+d*.02);
 float h0=wn(a)*.8+wn(b)*.28, hx=wn(a+e.xy)*.8+wn(b+e.xy*2.)*.28, hz=wn(a+e.yx)*.8+wn(b+e.yx*2.)*.28; vec3 N=normalize(vec3((h0-hx)*1.5*at,1.,(h0-hz)*1.5*at));
 vec3 V=normalize(uCam-vP); float fr=.03+.97*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); R.y=abs(R.y);
 vec2 q=(p-UX0)/EXT; float dep=8.; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) dep=6.-texture2D(uHM,q).a*8.; 
 vec3 deep=mix(vec3(.004,.016,.035),vec3(.01,.10,.14),uDay), sh=mix(vec3(.02,.07,.09),vec3(.10,.38,.36),uDay); vec3 c=mix(sh,deep,smoothstep(.0,3.2,dep))*(uSky*2.5+uSun*.4);
 if(dep>0.&&dep<3.4){ vec2 bp=p-V.xz/max(V.y,.25)*dep*.55+N.xz*.35*dep; vec3 bt=texture(uTex,vec3(bp*.27,4.)).rgb; bt*=bt; float cs=caus(bp*.75); vec3 bl=mix(uGnd,uSky,.8)*1.2+uSun*(.45+2.4*cs)+(lan(uLH,CH,vec3(0.,1.,0.),vP)+lan(uLL,CL,vec3(0.,1.,0.),vP))*(.35+1.3*cs); c=mix(c,bt*bl*exp(-dep*vec3(1.25,.55,.42)),smoothstep(3.4,.6,dep)*.92); } // القاع وشبكة الضو فوقه
 c+=lan(uLH,CH,N,vP)*.05+lan(uLL,CL,N,vP)*.05;
 c=mix(c,skyc(R),fr*.9); vec3 S=normalize(vec3(uSunD.x,mix(.42,.16,uDay),uSunD.z)); float g=pow(max(dot(reflect(-V,N),S),0.),240.)*3.+pow(max(dot(reflect(-V,N),S),0.),28.)*.12; c+=uSun*g*mix(2.0,.9,uDay);
 for(int i=0;i<2;i++){ vec4 L=i==0?uLH:uLL; vec3 Ld=normalize(L.xyz-vP); c+=(i==0?CH:CL)*L.w*pow(max(dot(R,Ld),0.),60.)*1.2*clamp(1.-distance(L.xyz,vP)/26.,0.,1.); }
 float f=smoothstep(.75,.0,dep+(h0-.5)*.9+sin(uTime*.8+dep*5.)*.12); c=mix(c,(uSky*1.6+uSun*.5+vec3(.02))*.9,f*.6*step(-.6,dep));
 vec3 o=tone(fog(c,vP)); if(uRefK>.01&&d<140.){ vec4 rp=uRefM*vec4(vP,1.); vec2 ru=rp.xy/rp.w+N.xz*vec2(.10,.16)*(.35+.65*clamp(1.-d*.02,0.,1.)); vec4 rf=texture2D(uRef,clamp(ru,.002,.998)); float ff=.05+.95*pow(1.-max(dot(normalize(vec3(N.x*.5,1.,N.z*.5)),V),0.),3.2); o=mix(o,rf.rgb,ff*.86*uRefK*(1.-f*.7)*smoothstep(140.,60.,d)); o+=tone(uSun*g*mix(.8,.22,uDay))*.6; }
 gl_FragColor=vec4(o,1.); }`;
const SKF = `varying vec3 vP; void main(){ vec3 d=normalize(vP); vec3 c=skyc(d); 
 float n=1.-smoothstep(.15,.75,uDay); if(d.y>-.02&&n>0.){ vec3 q=d*120.; vec3 i=floor(q); float h=hash(i); vec3 f=fract(q)-.5; float s=step(.991,h)*smoothstep(.2+.2*fract(h*91.),.0,length(f))*(.55+.45*sin(uTime*(1.+h*3.)+h*600.)); c+=vec3(.8,.88,1.)*s*n*1.2*smoothstep(0.,.25,d.y);
  float b=abs(dot(d,normalize(vec3(.5,.35,-.75)))); float mf=vn(d*9.)*.5+vn(d*23.+3.)*.3+vn(d*61.)*.2; float mw=smoothstep(.30,.0,b)*smoothstep(.30,.85,mf); c+=vec3(.13,.15,.26)*mw*n*smoothstep(.02,.45,d.y); }
 vec3 M=normalize(vec3(uSunD.x,.42,uSunD.z)); float m=dot(d,M); float dn=1.-smoothstep(.5,.8,uDay); vec3 t=d-M; float cr=smoothstep(.99905,.99925,m)*(1.-smoothstep(.99905,.99925,dot(d,normalize(M+vec3(-.018,.014,.012))))*.93); c+=vec3(.95,.93,.82)*1.6*cr*dn+vec3(.25,.33,.55)*pow(max(m,0.),90.)*.35*dn;
 vec3 S=normalize(vec3(uSunD.x,mix(-.09,.13,uDay),uSunD.z)); float su=dot(d,S); c+=vec3(1.6,1.0,.55)*3.*smoothstep(.9990,.9994,su)*smoothstep(.6,.9,uDay)+vec3(1.,.55,.25)*pow(max(su,0.),60.)*.5*smoothstep(.45,1.,uDay);
 float cl=vn(vec3(d.xz/(d.y+.16)*1.7+uTime*.01,2.))*.6+vn(vec3(d.xz/(d.y+.16)*4.2-uTime*.012,7.))*.4; cl=smoothstep(.52,.86,cl)*smoothstep(.02,.22,d.y); vec3 cc=mix(uHor*1.2+uSun*.10,uHor*1.1+uGlow*.9+uSun*.18,max(dot(d,S),0.)); c=mix(c,cc,cl*.55);
 if(uMir<.5) c+=(CH*insc(uLH,d,60.)+CL*insc(uLL,d,60.))*.011*(1.-uDay*.8);
 gl_FragColor=vec4(tone(c),1.); }`;
export async function loadWorld(base, onp) {
  const get = async (f, k) => { const r = await fetch(base + f + (window.__v ? '?v=' + window.__v : '')); if (!r.ok) throw new Error(f + ' ' + r.status); return r[k](); };
  const img = async f => { const b = await get(f, 'blob'); if (window.createImageBitmap) try { return await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (e) {} return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(b); }); };
  let n = 0; const tick = p => p.then(v => (onp && onp(++n / 4), v));
  const [J, buf, tx, lm, nm] = await Promise.all([tick(get('world.json', 'json')), tick(get('world.bin', 'arrayBuffer')), tick(img('tex.webp')), tick(img('light.webp')), img('nrm.webp')]);
  // خامات
  const cv = document.createElement('canvas'); cv.width = 512;  const cx = cv.getContext('2d', { willReadFrequently: true }); const px = new Uint8Array(512 * 512 * 4 * 13);
  cv.height = 512; for (let i = 0; i < 13; i++) { cx.clearRect(0, 0, 512, 512); cx.drawImage(tx, 0, i * 512, 512, 512, 0, 0, 512, 512); px.set(cx.getImageData(0, 0, 512, 512).data, i * 512 * 512 * 4); }
  const T = new THREE.DataArrayTexture(px, 512, 512, 13); T.wrapS = T.wrapT = THREE.RepeatWrapping; T.minFilter = THREE.LinearMipmapLinearFilter; T.magFilter = THREE.LinearFilter; T.generateMipmaps = true; T.anisotropy = 2; T.needsUpdate = true; U.uTex.value = T;
  const nx = new Uint8Array(512 * 512 * 4 * 13); { const c2 = document.createElement('canvas'); c2.width = 1536; c2.height = 512; const x2 = c2.getContext('2d', { willReadFrequently: true }); for (let i = 0; i < 13; i++) { x2.drawImage(nm, 0, i * 512, 1536, 512, 0, 0, 1536, 512); const d = x2.getImageData(0, 0, 1536, 512).data; let o = i * 1048576; for (let y = 0; y < 512; y++) for (let x = 0, a = y * 6144; x < 512; x++, o += 4) { nx[o] = d[a + x * 4]; nx[o + 1] = d[a + (x + 512) * 4]; nx[o + 2] = d[a + (x + 1024) * 4]; nx[o + 3] = 255; } } }
  const NT = new THREE.DataArrayTexture(nx, 512, 512, 13); NT.wrapS = NT.wrapT = THREE.RepeatWrapping; NT.minFilter = THREE.LinearMipmapLinearFilter; NT.magFilter = THREE.LinearFilter; NT.generateMipmaps = true; NT.anisotropy = 2; NT.needsUpdate = true; U.uNr.value = NT;
  const LT = new THREE.Texture(lm); LT.flipY = false; LT.minFilter = LT.magFilter = THREE.LinearFilter; LT.generateMipmaps = false; LT.needsUpdate = true; U.uLM.value = LT;
  return { J, buf };
}
const REG = [[0, 92, 1], [0, 30, .9], [-92, 6, 1.25], [48, -56, 1], [-64, -74, 1.1], [102, 6, 1], [0, -108, 1]];
export const regionAt = (x, z) => { let b = 0, m = 1e9; REG.forEach((r, i) => { const d = Math.hypot(x - r[0], z - r[1]) / r[2]; if (d < m) { m = d; b = i; } }); return b; };
export function buildWorld(scene, J, buf) {
  const { N, CS, X0, nv, ni } = J, EXT = (CS * (N - 1)).toFixed(3), def = `#define UX0 vec2(${X0.toFixed(3)})\n#define EXT ${EXT}\n`;
  const i16 = new Int16Array(buf, 0, nv * 12), u8 = new Uint8Array(buf, 0, nv * 24), i8 = new Int8Array(buf, 0, nv * 24); let o = nv * 24;
  const H = new Float32Array(N * N), hq = new Int16Array(buf.slice(o, o + N * N * 2)); for (let i = 0; i < N * N; i++) H[i] = hq[i] / 256; o += N * N * 2;
  const msk = new Uint8Array(buf, o, N * N); o += N * N; const ter = new Uint8Array(buf, o, N * N); o += N * N; const IX = new Uint16Array(buf.slice(o, o + ni * 2));
  const W = { J, H, N, CS, X0, msk, groups: {}, ghosts: [], trees: {} };
  // خريطة الارتفاع
  const hm = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i; hm[k * 4] = msk[k]; hm[k * 4 + 1] = ter[k]; hm[k * 4 + 2] = Math.round(regionAt(X0 + i * CS, X0 + j * CS) * 25.5); hm[k * 4 + 3] = Math.max(0, Math.min(255, (H[k] + 6) / 8 * 255)); }
  const HT = new THREE.DataTexture(hm, N, N); HT.minFilter = HT.magFilter = THREE.LinearFilter; HT.needsUpdate = true; U.uHM.value = HT;
  // منطقة واحدة لكل نقطة أرض: بدون تدريج بين الأرقام
  const geo = (v0, n, i0, m) => {
    const p = new Int16Array(n * 3), nn = new Int8Array(n * 3), u = new Int16Array(n * 2), l = new Uint8Array(n), c = new Uint8Array(n * 4), q = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) { const a = (v0 + i) * 12, b = (v0 + i) * 24; p[i * 3] = i16[a]; p[i * 3 + 1] = i16[a + 1]; p[i * 3 + 2] = i16[a + 2]; nn[i * 3] = i8[b + 8]; nn[i * 3 + 1] = i8[b + 9]; nn[i * 3 + 2] = i8[b + 10]; l[i] = u8[b + 11]; u[i * 2] = i16[a + 6]; u[i * 2 + 1] = i16[a + 7]; for (let k = 0; k < 4; k++) { c[i * 4 + k] = u8[b + 16 + k]; q[i * 4 + k] = u8[b + 20 + k]; } }
    const g = new THREE.BufferGeometry(), A = (n, a, s, z) => g.setAttribute(n, new THREE.BufferAttribute(a, s, z)); A('position', p, 3); A('normal', nn, 3, true); A('auv', u, 2); A('lay', l, 1); A('col', c, 4); A('mis', q, 4); g.setIndex(new THREE.BufferAttribute(IX.slice(i0, i0 + m), 1)); return g;
  };
  const mS = worldMat(0), mLf = worldMat(0, true), mP = worldMat(1), mX = worldMat(2);
  for (const g of J.groups) {
    const [t, name] = g.k.split(':'), G = geo(g.v[0], g.v[1], g.i[0], g.i[1]), b = g.b; const s = new THREE.Sphere(v3((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2), Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]) / 2 + .3); G.boundingSphere = s; G.boundingBox = null;
    if (t === 'tree') {      // جذع + ورق بمادتين
      W.trees[name] = G; splitLeaf(G); continue;
    }
    if (t === 'solid') { splitLeaf(G); const m = new THREE.Mesh(G, [mS, mLf]); m.matrixAutoUpdate = false; scene.add(m); (W.solids ||= []).push(m); continue; }
    const mat = t === 'past' ? mP : t === 'secret' ? mX : worldMat(3, false, { uBurn: { value: 0 } }); const m = new THREE.Mesh(G, mat); m.matrixAutoUpdate = false; scene.add(m); W.groups[g.k] = m; W.ghosts.push({ m, t, name, c: s.center, r: s.radius });
  }
  function splitLeaf(G) { const ix = G.index.array, l = G.attributes.lay.array, a = [], b = []; for (let i = 0; i < ix.length; i += 3) { const L = l[ix[i]]; (L >= 8 && L <= 10 ? b : a).push(ix[i], ix[i + 1], ix[i + 2]); } G.setIndex(new THREE.BufferAttribute(new Uint16Array(a.concat(b)), 1)); G.clearGroups(); if (a.length) G.addGroup(0, a.length, 0); if (b.length) G.addGroup(a.length, b.length, 1); }
  // الأرض: مربعات 24×24
  const mT = new THREE.ShaderMaterial({ uniforms: U, vertexShader: COMMON + `varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, fragmentShader: COMMON + def + LIGHT + TF }); MATS.push(mT); const B = 24, h = (i, j) => H[Math.max(0, Math.min(N - 1, j)) * N + Math.max(0, Math.min(N - 1, i))];
  for (let bj = 0; bj < N - 1; bj += B) for (let bi = 0; bi < N - 1; bi += B) {
    const w = Math.min(B, N - 1 - bi), d = Math.min(B, N - 1 - bj), P = [], Q = [], I = []; let mx = -99, mn = 99;
    for (let j = 0; j <= d; j++) for (let i = 0; i <= w; i++) { const a = bi + i, b = bj + j, y = h(a, b); mx = Math.max(mx, y); mn = Math.min(mn, y); P.push(X0 + a * CS, y, X0 + b * CS); const nx = h(a - 1, b) - h(a + 1, b), nz = h(a, b - 1) - h(a, b + 1), l = Math.hypot(nx, 2 * CS, nz); Q.push(nx / l, 2 * CS / l, nz / l); }
    if (mx < -2.2) continue; for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) { const k = j * (w + 1) + i; if (Math.max(P[k * 3 + 1], P[k * 3 + 4], P[(k + w + 1) * 3 + 1], P[(k + w + 2) * 3 + 1]) < -2.4) continue; I.push(k, k + w + 1, k + 1, k + 1, k + w + 1, k + w + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I); g.computeBoundingSphere(); const m = new THREE.Mesh(g, mT); m.matrixAutoUpdate = false; scene.add(m);
  }
  const wg = new THREE.PlaneGeometry(1400, 1400, 1, 1).rotateX(-Math.PI / 2), wm = new THREE.Mesh(wg, new THREE.ShaderMaterial({ uniforms: U, vertexShader: COMMON + `varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`, fragmentShader: COMMON + def + LIGHT + WAT })); wm.renderOrder = 5; scene.add(wm); W.water = wm;
  const sk = new THREE.Mesh(new THREE.SphereGeometry(500, 24, 16), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: COMMON + `varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+uCam,1.); gl_Position=p.xyww; }`, fragmentShader: COMMON + LIGHT + SKF, depthFunc: THREE.LessEqualDepth })); sk.frustumCulled = false; sk.renderOrder = 9; scene.add(sk);
  // أشجار
  const KN = J.trees.map((t, i) => ({ k: t[0] === 1 ? 'cyp0' : i % 2 ? 'olive1' : 'olive2', m: new THREE.Matrix4().compose(v3(t[1], t[2], t[3]), new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), t[5]), v3(t[4], t[4], t[4])), p: v3(t[1], t[2] + 2.4 * t[4], t[3]), r: (t[0] === 1 ? 4.6 : 3.2) * t[4] }));
  const IM = {}; for (const k of ['olive1', 'olive2', 'cyp0']) for (const l of [0, 1]) { const m = new THREE.InstancedMesh(W.trees[k + '_' + l], [mS, mLf], KN.length); m.frustumCulled = false; m.count = 0; scene.add(m); IM[k + '_' + l] = m; } W.IM = IM;
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sp = new THREE.Sphere(); let tt = 0;
  W.lod = 34; W.updateTrees = (cam, dt, force) => { tt -= dt; if (tt > 0 && !force) return; tt = .12; pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pm); for (const k in IM) IM[k].count = 0; for (const t of KN) { const d = t.p.distanceTo(cam.position); if (d > W.far) continue; sp.center.copy(t.p); sp.radius = t.r + 4 + d * .06; if (!fr.intersectsSphere(sp)) continue; const m = IM[t.k + (d < W.lod ? '_0' : '_1')]; m.setMatrixAt(m.count++, t.m); } for (const k in IM) { IM[k].instanceMatrix.needsUpdate = true; IM[k].visible = IM[k].count > 0; } };
  W.far = 170;
  W.groundY = (x, z) => { const fx = Math.max(0, Math.min(N - 1.001, (x - X0) / CS)), fz = Math.max(0, Math.min(N - 1.001, (z - X0) / CS)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * N + i, a = H[k], b = H[k + 1], c = H[k + N], d = H[k + N + 1]; return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v); };
  return W;
}
// عشب حوالين الكاميرا
export function makeGrass(scene, W, n) {
  const g = new THREE.BufferGeometry(), P = [], C = [], q = Math.random; for (let b = 0; b < 5; b++) { const a = b / 5 * 6.28 + q(), r = .04 + q() * .12, x = Math.cos(a) * r, z = Math.sin(a) * r, h = .22 + q() * .26, w = .022, lx = (q() - .5) * .22, lz = (q() - .5) * .22; P.push(x - w, 0, z, x + w, 0, z, x + lx, h, z + lz); C.push(0, 0, 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('tip', new THREE.Float32BufferAttribute(C, 1));
  const ip = new THREE.InstancedBufferGeometry(); ip.index = null; ip.attributes = g.attributes; const off = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), nr = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); ip.setAttribute('off', off); ip.setAttribute('ex', nr); ip.instanceCount = 0;
  const m = new THREE.Mesh(ip, new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, defines: { }, vertexShader: COMMON + `#define UX0 vec2(${W.X0.toFixed(3)})\n#define EXT ${(W.CS * (W.N - 1)).toFixed(3)}\nuniform sampler2D uLM; attribute float tip; attribute vec4 off,ex; varying vec3 vP; varying float vT; varying vec4 vX; varying vec3 vl;
  void main(){ vec3 p=position; float d=distance(off.xz,uCam.xz); float s=off.w*smoothstep(26.,17.,d); float c=cos(ex.x),n=sin(ex.x); p.xz=mat2(c,n,-n,c)*p.xz; p*=s; p.y*=ex.y; p.xz+=tip*(.06+.16*uGust)*vec2(sin(uTime*2.+off.x*.7+off.z),cos(uTime*1.6+off.z*.8)); vP=p+off.xyz; vT=tip; vX=ex; vl=texture2D(uLM,(off.xz-UX0)/EXT).rgb; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: COMMON + LIGHT + `varying vec3 vP; varying float vT; varying vec4 vX; varying vec3 vl; void main(){ vec3 a=mix(vec3(.045,.06,.018),mix(vec3(.20,.24,.08),vec3(.34,.28,.12),vX.z),vT); if(vX.w>.5&&vT>.62) a=vX.w>1.5?vec3(.75,.62,.72):vec3(.78,.05,.04); vec2 k=lsh(vP); float sh=shad(vP,vec3(0.,1.,0.)),tr=pow(max(0.,dot(normalize(uCam-vP),-uSunD)),2.); vec3 c=a*(mix(uGnd,uSky,.5+.5*vT)*mix(.4,1.,vT)*vl.r+uSun*vl.g*sh*(.8+1.6*tr*vT)+(lan(uLH,CH,vec3(0.,1.,0.),vP)*k.x+lan(uLL,CL,vec3(0.,1.,0.),vP)*k.y)*mix(.35,1.,vT)); gl_FragColor=vec4(tone(fog(c,vP)),1.); }` }));
  m.frustumCulled = false; scene.add(m); let lx = 1e9, lz = 1e9; const S = .72, rad = Math.ceil(26 / S), h = (a, b, k) => { const s = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
  return { m, up(cam, dir, blocked) { if (Math.hypot(cam.x - lx, cam.z - lz) < 2.2) return; lx = cam.x; lz = cam.z; let c = 0; const ci = Math.round(lx / S), cj = Math.round(lz / S);
    const T = []; for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) if (i * i + j * j < rad * rad) T.push([i, j]); T.sort((a, b) => a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2);
    for (const [i, j] of T) { if (c >= n) break; const a = ci + i, b = cj + j, x = (a + h(a, b, 1)) * S, z = (b + h(a, b, 2)) * S, y = W.groundY(x, z); if (y < 1.7 || Math.hypot(x, z - 30) < 15.8) continue; const gi = Math.round((x - W.X0) / W.CS), gj = Math.round((z - W.X0) / W.CS), k = gj * W.N + gi; if (W.msk[k] > 60) continue; const sl = Math.hypot(W.groundY(x + .5, z) - y, W.groundY(x, z + .5) - y); if (sl > .38 || blocked(x, y, z)) continue; const pt = Math.sin(x * .21) * Math.cos(z * .17) + Math.sin(x * .05 + z * .07); if (pt < -.75) continue; const f = h(a, b, 5), fl = f > .955 ? (Math.sin(x * .09 + z * .13) > .2 ? 2 : 1) : 0; off.setXYZW(c, x, y - .02, z, (.8 + h(a, b, 3) * .9) * (fl ? 1.15 : 1)); nr.setXYZW(c, h(a, b, 4) * 6.28, 1, h(a, b, 6), fl); c++; }
    ip.instanceCount = c; off.needsUpdate = nr.needsUpdate = true; } };
}
// ألوان الوقت: ليل ← فجر ← شروق
const K = [
  { t: 0, zen: [.010, .020, .062], hor: [.035, .070, .155], glow: [.02, .03, .06], sun: [.36, .49, .80], sky: [.070, .108, .215], gnd: [.034, .042, .070], fog: .0075, ex: 1.5 },
  { t: .35, zen: [.020, .040, .125], hor: [.10, .115, .235], glow: [.10, .06, .12], sun: [.36, .45, .72], sky: [.095, .128, .255], gnd: [.055, .060, .10], fog: .0072, ex: 1.42 },
  { t: .65, zen: [.050, .085, .22], hor: [.36, .22, .30], glow: [.55, .20, .16], sun: [.55, .42, .50], sky: [.165, .175, .30], gnd: [.10, .085, .11], fog: .0066, ex: 1.25 },
  { t: 1, zen: [.13, .27, .56], hor: [.74, .43, .27], glow: [.80, .36, .12], sun: [3.3, 1.95, .95], sky: [.32, .39, .58], gnd: [.23, .18, .14], fog: .0026, ex: .70 }];
export function setDay(d) { U.uDay.value = d; let i = 0; while (i < K.length - 2 && d > K[i + 1].t) i++; const a = K[i], b = K[i + 1], t = Math.max(0, Math.min(1, (d - a.t) / (b.t - a.t))), m = (k, u) => u.value.set(...a[k].map((x, j) => x + (b[k][j] - x) * t)); m('zen', U.uZen); m('hor', U.uHor); m('glow', U.uGlow); m('sun', U.uSun); m('sky', U.uSky); m('gnd', U.uGnd); U.uFogD.value = a.fog + (b.fog - a.fog) * t; U.uExp.value = a.ex + (b.ex - a.ex) * t; }
export const CM = COMMON;
