// الرسم: ضو الشمس وظلها على كل المدينة، السما، المي، وكل الخامات
import * as THREE from 'three';
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), cl = (v, a, b) => v < a ? a : v > b ? b : v, mixn = (a, b, t) => a + (b - a) * t, WS = 1024;
const NS = (() => { const d = new Uint8Array(65536); let s = 1; for (let i = 0; i < 65536; i++) { s = (s * 16807) % 2147483647; d[i] = s / 2147483647 * 256; } const t = new THREE.DataTexture(d, 256, 256, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
export const U = { uNs: { value: NS }, uQ: { value: 1 }, uRes: { value: new THREE.Vector2(1, 1) }, uRf: { value: null }, uRk: { value: 0 }, uPool: { value: new THREE.Vector4() }, uBed: { value: new THREE.Vector4() },
  uTime: { value: 0 }, uCam: { value: V() }, uSunD: { value: V(.5, .6, .4).normalize() }, uSun: { value: V(3, 2.8, 2.4) }, uSky: { value: V(.5, .6, .8) }, uGnd: { value: V(.3, .27, .22) }, uZen: { value: V(.1, .25, .6) }, uHor: { value: V(.6, .7, .8) }, uGlow: { value: V(.5, .4, .2) },
  uFogD: { value: .0011 }, uNight: { value: 0 }, uExp: { value: .62 }, uSH: { value: null }, uHM: { value: null }, uGL: { value: null }, uTex: { value: null }, uDS: { value: null }, uDM: { value: new THREE.Matrix4() }, uDK: { value: 0 }, uWet: { value: 0 }, uUnder: { value: 0 }, uStar: { value: 0 }, uMoon: { value: 0 }, uSun2: { value: V(0, 1, 0) },
  uHL: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, -999, 0, 0)) }, uHD: { value: [0, 1, 2, 3].map(() => V(0, 0, 1)) },
};
// التأثيرات مطفية من أول؟ بنشيلها من الشيدر كلياً (أسرع بكثير عالتلفونات الضعيفة)
export const Q0 = (() => { try { return localStorage.getItem('hayat_q') === '0'; } catch (e) { return false; } })();
export const CM = `precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
${Q0 ? 'const float uQ=0.; uniform float uWet,uRk;' : 'uniform float uQ,uWet,uRk;'} uniform vec2 uRes; uniform vec4 uPool; uniform sampler2D uRf; uniform float uTime,uFogD,uNight,uExp,uDK,uUnder,uStar,uMoon; uniform vec4 uBed; uniform vec3 uCam,uSunD,uSun,uSky,uGnd,uZen,uHor,uGlow,uSun2; uniform sampler2D uSH,uHM,uGL,uNs; uniform sampler2DShadow uDS; uniform mat4 uDM; uniform vec4 uHL[4]; uniform vec3 uHD[4];
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);} float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return textureLod(uNs,(i+f+.5)/256.,0.).r;}
vec3 skyb(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.));float s=max(dot(normalize(vec3(d.x,d.y*.7,d.z)),normalize(vec3(uSun2.x,max(uSun2.y,.02)*.7,uSun2.z))),0.);return c+uGlow*(pow(s,5.)*.5+pow(s,60.)*.7)*(1.-y*.8);}
vec3 fog(vec3 c,vec3 P){vec3 v=P-uCam;float d=length(v);float f=1.-exp(-pow(d*uFogD,1.4));c=mix(c,skyb(vec3(v.x,max(v.y,0.)*.3,v.z)/max(d,.01)),f);if(uUnder>.5){float u=1.-exp(-d*.075);c=mix(c*vec3(.45,.85,.95),vec3(.015,.16,.22)*(.25+uSky.b),u);}return c;}
vec3 tone(vec3 c){return c;}
float dynS(vec3 P,vec3 N){if(uDK<.5)return 1.;vec3 q=(uDM*vec4(P+N*.035,1.)).xyz;if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;vec3 z=q-vec3(0.,0.,.0018);float s=texture(uDS,z);if(uQ>.5){float o=.0011;s=(s+texture(uDS,z+vec3(o,o*.4,0.))+texture(uDS,z+vec3(-o*.4,o,0.))+texture(uDS,z+vec3(-o,-o*.4,0.))+texture(uDS,z+vec3(o*.4,-o,0.)))*.2;}vec2 e=abs(q.xy-.5)*2.;return mix(s,1.,smoothstep(.8,1.,max(e.x,e.y)));}
float sunV(vec3 P,vec3 N){vec2 uv=(P.xz+N.xz*.75+512.)/1024.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return 1.;float h=texture(uSH,uv).r;return smoothstep(-.35,.55,P.y-h);}
vec3 head(vec3 P,vec3 N){vec3 o=vec3(0.);for(int i=0;i<4;i++){vec4 L=uHL[i];if(L.w<=0.)continue;vec3 v=P-L.xyz;float d=length(v);if(d>34.)continue;v/=max(d,.01);float c=dot(v,uHD[i]);float a=smoothstep(.72,.95,c)*(1.-d/34.);o+=vec3(1.,.93,.78)*L.w*a*a*(.25+.75*max(dot(N,-v),0.))*5./(1.+d*.18);}return o;}
vec3 light(vec3 N,vec3 P,float ao,float sv,float ln,float la){vec3 l=mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*(max(dot(N,uSunD),0.)*sv);l+=vec3(1.55,.92,.42)*ln*uNight+vec3(1.25,1.0,.72)*la;if(uNight>.05)l+=head(P,N);return l;}
vec3 env(vec3 r,vec3 P){vec3 s=skyb(vec3(r.x,max(r.y,0.),r.z));float t=smoothstep(-.10,.06,r.y);vec3 g=mix(uGnd,uSky,.35)*.38;float b=smoothstep(.0,.03,r.y)*(1.-smoothstep(.05,.24,r.y+.09*h21(floor(vec2(atan(r.x,r.z)*9.,1.)))));vec3 c=mix(g,s,t);return mix(c,mix(uGnd,uSky,.5)*.55,b*.55);}
`;
export const FM = CM.replace('vec3 tone(vec3 c){return c;}', `vec3 tone(vec3 c){c*=uExp*1.08;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.13);c=mix(c,c*c*(3.-2.*c),.15);c*=mix(vec3(.96,.995,1.06),vec3(1.035,1.,.95),smoothstep(.12,.72,l));vec2 q=gl_FragCoord.xy/uRes-.5;return clamp(c*(1.-dot(q,q)*.42),0.,1.);}`);
const RFL = `vec3 cityR(vec3 P,vec3 r){vec3 s=skyb(vec3(r.x,abs(r.y),r.z));float t=1.1;for(int i=0;i<14;i++){vec3 q=P+r*t;vec2 u=(q.xz+512.)/1024.;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.||q.y>90.)break;float h=textureLod(uHM,u,0.).g;if(q.y<h-.3){float w=smoothstep(.45,.85,vn2(vec2(q.x+q.z,q.y*1.4)*.42));vec3 b=mix(uGnd,uSky,.5)*(.34+.22*h21(floor(q.xz/14.)))*vec3(1.05,.96,.84);b+=vec3(1.5,.9,.42)*w*uNight*.4;return mix(b,s,max(1.-exp(-t*uFogD*3.),1.-smoothstep(0.,t*.16+.3,h-.3-q.y)));}t*=1.37;}return s;}
vec4 mirR(vec2 off){if(uRk<.5)return vec4(0.);return texture(uRf,gl_FragCoord.xy/uRes+off);}
float caus(vec3 P){vec2 a=P.xz*.9+vec2(uTime*.32,-uTime*.21),b=P.zx*1.25+vec2(-uTime*.27,uTime*.24);float k=1.-abs(vn2(a)-vn2(b));k*=k;k*=k;k*=k;return k*k;}
`;
const UNP = `int ww=int(pos4.w); if(ww<0) ww+=65536; int lay=ww&255; int f=ww>>8; vec3 p=pos4.xyz/256.;`;
const WV = `attribute vec4 pos4; attribute vec4 col; attribute vec4 na; attribute vec2 auv; uniform vec3 uOrg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
void main(){ ${UNP}
#ifdef USE_INSTANCING
 vec4 q=instanceMatrix*vec4(p,1.); p=q.xyz; vN=normalize(mat3(instanceMatrix)*na.xyz);
#else
 p+=uOrg; vN=na.xyz/127.;
#endif
 vP=p; vU=auv/256.; vC=col.rgb/255.;
#ifndef TERRAIN
 vC*=vC;
#endif
 float lm=col.a/255.*1.6; vL=vec3((na.w+128.)/255.,(f&4)>0?0.:lm,(f&4)>0?lm:0.); vT=float(lay); vF=float(f); 
#ifdef USE_INSTANCING
 vec4 g=textureLod(uGL,(vec2(instanceMatrix[3][0],instanceMatrix[3][2])+512.)/1024.,0.); if((f&16)==0){vL.x*=mix(1.,g.r,.6);vL.y=max(vL.y,g.g*1.3);vL.z=max(vL.z,g.b*1.3);}
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
// أعلام: 1 إضاءة الأرض من الخريطة، 2 داخل بيت، 4 لمبة دايمة، 8 يافطة/إضاءة ذاتية بالليل، 16 يافطة من صورة اليافطات، 32 لمعان
const WF = RFL + `uniform sampler2DArray uTex; uniform sampler2D uSg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
float lm(vec3 c){return dot(c,vec3(.35,.5,.15));}
void main(){ int f=int(vF+.5); int t=int(vT+.5); vec3 dpx=dFdx(vP),dpy=dFdy(vP); vec2 bu=vU; float bl=vT,hh=0.; vec3 N=normalize(vN),Vv=uCam-vP; float dist=length(Vv); Vv/=dist; vec3 a; float gl=0.;
#ifdef TERRAIN
 vec2 tu=vP.xz*.25; vec3 w=vC; float gw=max(0.,1.-w.r-w.g-w.b); a=vec3(0.); vec3 q; if(gw>.02){q=texture(uTex,vec3(tu,7.)).rgb;a+=q*q*gw*vec3(.86,.80,.80);} if(w.r>.02){q=texture(uTex,vec3(tu,8.)).rgb;a+=q*q*w.r;} if(w.g>.02){vec2 ru=abs(N.y)>.6?tu*.6:abs(N.x)>abs(N.z)?vP.zy*.15:vP.xy*.15;q=texture(uTex,vec3(ru,9.)).rgb;a+=q*q*w.g;} if(w.b>.02){q=texture(uTex,vec3(tu,10.)).rgb;a+=q*q*w.b;} a/=max(gw+w.r+w.g+w.b,.01);
 { float m=vn2(vP.xz*.045)*.6+vn2(vP.xz*.21)*.4; a*=.72+.56*m; a=mix(a,a*vec3(1.12,1.0,.72),gw*vn2(vP.xz*.012)); } bu=tu; bl=7.; hh=w.r>.5?1.:w.g>.5?2.:w.b>.5?3.:0.; bl+=hh; if(bl>8.5&&bl<9.5) bu=abs(N.y)>.6?tu*.6:abs(N.x)>abs(N.z)?vP.zy*.15:vP.xy*.15; float wetS=smoothstep(.55,.05,vP.y-sin(uTime*.5)*.1)*w.r; a*=1.-.45*wetS; f|=1;
#else
 vec4 tx=texture(uTex,vec3(vU,vT));
 if((f&16)>0){ vec4 s=texture(uSg,vU); a=s.rgb*s.rgb; } else { vec3 t2=tx.rgb*tx.rgb; if(t==4) t2=mix(t2,vec3(.72,.70,.66),(f&2)>0?.86:.45); if(t==14&&(f&2)==0) t2*=.74; if(t==7) t2*=vec3(.86,.80,.80); a=t2*vC; gl=clamp((1.-tx.a)*2.,0.,1.); }
 if(t==7||t==8||t==10||t==9){ float m=vn2(vP.xz*.045)*.6+vn2(vP.xz*.21)*.4; a*=.72+.56*m; }
#endif
 // خامة بارزة ولمعة لكل مادة
 vec2 dux=dFdx(bu),duy=dFdy(bu); int bt=int(bl+.5); vec3 NG=N; float gls=0.,kb=bt==5||bt==16||bt==21||bt==11||bt==9?1.:bt==3||bt==8||bt==12||bt==10?.8:bt==0||bt==1||bt==7||bt==26||bt==25?.6:bt==4||bt==6||bt==15||bt==17||bt==13||bt==20||bt==19?.42:0.;
 float bf=smoothstep(34.,12.,dist)*kb*(1.-gl); if(uQ>.5&&bf>.01&&(f&16)==0){ float ld=max(0.,log2(max(length(dux),length(duy))*512.)-.3),e=max(1./512.,exp2(ld)/700.); float h0=lm(textureLod(uTex,vec3(bu,bl),ld).rgb),hx=lm(textureLod(uTex,vec3(bu+vec2(e,0.),bl),ld).rgb)-h0,hy=lm(textureLod(uTex,vec3(bu+vec2(0.,e),bl),ld).rgb)-h0; vec3 p2=cross(dpy,NG),p1=cross(NG,dpx),T=p2*dux.x+p1*duy.x,B=p2*dux.y+p1*duy.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); N=normalize(NG-(T*hx+B*hy)*iv*bf*3.4*min(1.,.004/e+.35)); gls=h0; }
 float pd=0.; if(uQ>.5&&uWet>.02&&(f&2)==0&&NG.y>.95&&dist<90.&&(bt<=1||bt==3||bt==21||bt==2)){ float m=vn2(vP.xz*.21+3.)*.6+vn2(vP.xz*.83)*.4; pd=smoothstep(.725-.12*uWet,.775-.12*uWet,m+(bt==3||bt==21?-.05-.10*gls:0.)); float dm=smoothstep(.42-.1*uWet,.8,m)*uWet; a*=1.-.38*dm-.30*pd; gls=max(gls,dm); N=normalize(mix(N,NG,pd)); }
 vec3 L=vL; if((f&1)>0){ vec4 g=texture(uGL,(vP.xz+512.)/1024.); L=vec3(g.r*vL.x,g.g*1.6,g.b*1.6); }
 float sv=(f&2)>0?0.:1.; if(sv>0.&&dot(N,uSunD)>0.) sv=min(sunV(vP,N),dynS(vP,N)); vec3 l=light(N,vP,L.x,sv,L.y,L.z); if((f&2)>0){ l=l*1.12+vec3(.13,.12,.10)*L.x; l*=mix(1.,.6,1.-dynS(vP,N)); } vec3 c=a*l;
 if(t==22||t==23) c+=a*a*uSun*max(dot(-N,uSunD),0.)*.75*sunV(vP,vec3(0.)); if((f&32)>0){ vec3 r=reflect(-Vv,N); float fr=.04+.5*pow(1.-max(dot(N,Vv),0.),4.); c+=(((f&2)>0)?vec3(.55,.48,.38)*(L.z+.1):skyb(vec3(r.x,abs(r.y),r.z))*L.x)*fr*.7; }
 { vec3 Hh=normalize(Vv+uSunD); float nh=max(dot(N,Hh),0.),g=t==14||t==13||t==20?.75:clamp(gls*.9,.12,.8),pw=mix(10.,130.,g*g),fv=pow(1.-max(dot(Vv,Hh),0.),5.); c+=uSun*sv*step(0.,dot(NG,uSunD))*pow(nh,pw)*(pw+8.)*.040*(.04+.96*fv)*(.35+g)*min(1.,dot(N,uSunD)*4.+.2); }
 #ifdef TERRAIN
 if(vP.y<-.12&&uQ>.5)
 #else
 if(uQ>.5&&vP.y<3.9&&vP.x>uPool.x-.3&&vP.x<uPool.z+.3&&vP.z>uPool.y-.3&&vP.z<uPool.w+.3)
 #endif
 { float dp=max(0.,(vP.y<1.?0.:4.)-vP.y); c+=a*uSun*caus(vP)*1.5*smoothstep(0.,.5,dp)*exp(-dp*.22)*max(NG.y,.15); }
 vec4 mr=vec4(0.); float mk=0.; if(pd>.01){ vec3 r=reflect(-Vv,NG); r.xz+=(vec2(vn2(vP.xz*7.+uTime*.6),vn2(vP.zx*7.-uTime*.5))-.5)*.02; float fr=.05+.95*pow(1.-max(dot(NG,Vv),0.),4.); mk=pd*clamp(fr*1.5+.10,0.,.92); c=mix(c,cityR(vP,r)+uSun*sv*pow(max(dot(r,uSunD),0.),500.)*5.,mk); mr=mirR((vec2(vn2(vP.xz*9.),vn2(vP.zx*9.))-.5)*.006); }
 if(gl>.02){ // زجاج: انعكاس السما وغرفة مضوية ورا الشباك
  vec3 r=reflect(-Vv,N); float fr=.06+.94*pow(1.-max(dot(N,Vv),0.),4.); vec2 cell=floor(vU); float id=h21(cell+floor((vP.y-4.7)/3.2)*7.+floor((abs(N.x)>.5?vP.x+N.x*.23:vP.z+N.z*.23)*.5)); 
  float on=step(t==19?.0:.46,id)*uNight*step(id,t==19?2.:.93); vec3 wc=mix(vec3(1.5,.92,.45),vec3(1.1,1.15,1.2),step(.86,id)); vec2 q=fract(vU);
  vec3 T=normalize(vec3(-N.z,0.,N.x)); vec3 v=-Vv; vec2 par=q+vec2(dot(v,T),v.y)*(.28/max(.25,-dot(v,N))); float room=(.35+.65*smoothstep(1.1,.0,abs(par.x-.5)*1.6))*(.4+.6*smoothstep(.0,.9,1.-par.y)); 
  vec3 inn=a*(uSky*.16+.02)+wc*on*room*(t==19?1.25:.75)*1.; vec3 ref=env(r,vP)*(.55+.45*L.x)+uSun*.9*pow(max(dot(r,uSunD),0.),220.)*sv; 
#ifndef TERRAIN
 c=mix(c,inn*(1.-fr)+ref*fr*1.15+ref*.10,gl);
#endif
 }
 if((f&8)>0) c+=a*(.25+1.35*uNight)*(vL.z+vL.y+.6);
 vec3 oc=tone(fog(c,vP)); oc=mix(oc,mr.rgb,mr.a*min(1.,mk*1.15)); gl_FragColor=vec4(oc,1.); }`;
export let signTex = { value: null };
export const worldMat = (org, terr) => new THREE.ShaderMaterial({ defines: terr ? { TERRAIN: 1 } : {}, uniforms: { ...U, uOrg: { value: org || V() }, uSg: signTex }, vertexShader: CM + WV, fragmentShader: FM + WF });
// شجر ونباتات
const FV = `attribute vec4 pos4; attribute vec4 na; attribute vec2 auv; attribute vec4 col; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ ${UNP} mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); float w=float(f)/127.; vec3 o=vec3(m[3]); q.xyz+=w*vec3(sin(uTime*1.3+o.x+p.y*.6)*.16+sin(uTime*2.9+p.x*2.+o.z)*.05,sin(uTime*2.1+p.x+p.z)*.05,cos(uTime*1.1+o.z+p.y*.5)*.12); vP=q.xyz; vN=normalize(mat3(m)*na.xyz); vU=auv/16384.; vC=vec4(col.rgb/255.*(.82+.36*h21(o.xz)),(na.w+128.)/255.); vG=vec2(1.,1.6)*texture(uGL,(o.xz+512.)/1024.).rg; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const FF = `uniform sampler2D uLf; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ vec4 t=texture(uLf,vU); vec3 Vv=uCam-vP; float d=length(Vv); Vv/=d; if(t.a<mix(.45,.22,clamp(d/90.,0.,1.))) discard; if(d<2.6&&h21(floor(gl_FragCoord.xy))>smoothstep(.7,2.6,d)) discard; vec3 N=normalize(vN); vec3 a=t.rgb*t.rgb*vC.rgb; float sv=smoothstep(-2.6,1.2,vP.y-texture(uSH,(vP.xz+512.)/1024.).r); sv=max(sv,.35*vC.a); float nl=max(dot(N,uSunD)*.75+.25,0.); float tr=pow(max(dot(-Vv,uSunD),0.),3.)*.8; vec3 l=mix(uGnd,uSky,N.y*.5+.5)*vC.a*1.05+uSun*sv*(nl*(.45+.55*vC.a)+tr*vec3(.9,1.,.4)*vC.a)+vec3(1.55,.92,.42)*vG.y*uNight*(1.2-vC.a*.6)*smoothstep(9.,2.,vP.y-4.); gl_FragColor=vec4(tone(fog(a*l,vP)),1.); }`;
export const leafMat = tex => new THREE.ShaderMaterial({ uniforms: { ...U, uLf: { value: tex } }, vertexShader: CM + FV, fragmentShader: FM + FF, side: THREE.DoubleSide });
// موديلات متحركة: دهان وزجاج وكروم. لون الدهان والأضواء لكل نسخة
const MV = `attribute float mt; attribute vec3 nn; attribute vec4 cc; attribute vec3 iC; attribute vec4 iF; attribute vec3 iL; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
void main(){ vec3 p=position/1024.; vO=p; mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); vP=q.xyz; vN=normalize(mat3(m)*nn); vC=cc.rgb/255.; vC*=vC; vI=iC*iC; vX=iF; vPr=iL; vM=int(mt+.5); vLy=cc.a; gl_Position=projectionMatrix*viewMatrix*q; }`;
const MF = `uniform sampler2DArray uTex; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
void main(){ vec3 N=normalize(vN),Vv=normalize(uCam-vP); 
#ifdef GLASS
 if(dot(N,Vv)<0.) N=-N; vec3 r=reflect(-Vv,N); float fr=.05+.9*pow(1.-max(dot(N,Vv),0.),4.); float sv=min(sunV(vP+vec3(0.,.6,0.),vec3(0.)),1.); vec3 c=env(r,vP)*(.35+.65*vPr.x)*fr+uSun*sv*pow(max(dot(r,uSunD),0.),260.)*3.; float al=clamp(.30+fr*.75,0.,.95); c+=vec3(.012,.018,.02)*uSky; gl_FragColor=vec4(tone(fog(c/al,vP)),al);
#else
 vec3 a=vC; float sv=1.; if(dot(N,uSunD)>0.) sv=min(sunV(vP,N*.4),dynS(vP,N)); if(vLy<26.5) {vec4 t=texture(uTex,vec3(vO.xz*.8,vLy)); a*=t.rgb*t.rgb*1.6;} vec3 r=reflect(-Vv,N); float nv=max(dot(N,Vv),0.),f5=pow(1.-nv,5.); vec3 c; vec3 e=vec3(0.);
 if(vM==1) a*=vI; vec3 l=light(N,vP,vPr.x,sv,vPr.y,vPr.z);
 if(vM==1||vM==10){ float fr=.045+.75*f5; float fl=vM==1?.08*h21(floor(vO.xy*900.)+floor(vO.z*900.)):0.; c=a*l*(1.-fr)*(1.+fl)+env(r,vP)*(.3+.7*vPr.x)*fr*1.15+uSun*sv*(pow(max(dot(r,uSunD),0.),350.)*5.+pow(max(dot(r,uSunD),0.),18.)*.10*(a+.1)); c+=(vec3(1.5,.9,.45)*vPr.y*uNight+vec3(1.1,.95,.7)*vPr.z)*(fr*1.2+.1*pow(max(r.y,0.),12.)); }
 else if(vM==3){ c=a*(env(r,vP)*(.3+.7*vPr.x)*(.62+.38*f5)+l*.18)+uSun*sv*pow(max(dot(r,uSunD),0.),90.)*1.2+vec3(1.2,.8,.45)*(vPr.y*uNight+vPr.z)*.25; }
 else if(vM==5){ c=vec3(.75,.8,.85)*(l*.3+env(r,vP)*.6*vPr.x); e=vec3(1.5,1.35,1.05)*vX.x*3.; }
 else if(vM==6){ c=vec3(.42,.012,.012)*(l*.7+.05)+env(r,vP)*.10*vPr.x; e=vec3(1.7,.05,.03)*(vX.x*.45+vX.y*1.9); }
 else if(vM==8){ c=a*l*.5; e=a*(.5+.9*uNight)*max(vX.x,.25)*1.4; }
 else if(vM==9){ float s=vX.z>.5?step(.5,fract(uTime*2.6+(vC.r>vC.b?0.:.5))):0.; c=a*(l*.5); e=a*s*9.; }
 else { float sp=vM==7?.05:.03; c=a*l+uSun*sv*sp*pow(max(dot(r,uSunD),0.),14.)+env(r,vP)*f5*.12*vPr.x; }
 c+=e; if(vX.w>0.) c=mix(c,vec3(1.6,1.2,.5)*(.5+.3*sin(uTime*5.)),vX.w*pow(1.-nv,2.)); gl_FragColor=vec4(tone(fog(c,vP)),1.);
#endif
}`;
export const modelMat = () => new THREE.ShaderMaterial({ uniforms: { ...U }, vertexShader: CM + MV, fragmentShader: FM + MF, side: THREE.DoubleSide });
export const glassMat = () => new THREE.ShaderMaterial({ uniforms: { ...U }, vertexShader: CM + MV, fragmentShader: FM + MF, defines: { GLASS: 1 }, transparent: true, depthWrite: false, side: THREE.DoubleSide });
// نسخة بعيدة من أي شبكة: بنجمع النقط القريبة ع بعض وبنشيل المثلثات اللي راحت. key بيميّز المادة والاتجاه
export function cluster(ix, nv, at, key, cell) { const n = 1 << Math.ceil(Math.log2(nv * 2 + 2)), H = new Int32Array(n).fill(-1), K = new Int32Array(nv * 4), re = new Int32Array(nv).fill(-1), o = []; const rep = v => { if (re[v] >= 0) return re[v]; const a = Math.round(at(v, 0) / cell), b = Math.round(at(v, 1) / cell), c = Math.round(at(v, 2) / cell), d = key(v); let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791) ^ Math.imul(d, 2654435761 | 0)) & (n - 1); for (;;) { const e = H[h]; if (e < 0) { H[h] = v; K[v * 4] = a; K[v * 4 + 1] = b; K[v * 4 + 2] = c; K[v * 4 + 3] = d; return re[v] = v; } if (K[e * 4] === a && K[e * 4 + 1] === b && K[e * 4 + 2] === c && K[e * 4 + 3] === d) return re[v] = e; h = (h + 1) & (n - 1); } }; for (let i = 0; i < ix.length; i += 3) { const a = rep(ix[i]), b = rep(ix[i + 1]), c = rep(ix[i + 2]); if (a !== b && b !== c && a !== c) o.push(a, b, c); } return new Uint16Array(o); }
export const depthModel = () => new THREE.ShaderMaterial({ vertexShader: `void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position/1024.,1.);}`, fragmentShader: `void main(){gl_FragColor=vec4(1.);}`, side: THREE.DoubleSide });
// ---------- الوقت: h من 0 إلى 24
const K = [ // h, sun, sky, gnd, zen, hor, glow, exp, night
  [0, [.10, .15, .28], [.045, .062, .115], [.026, .03, .045], [.010, .016, .042], [.030, .045, .085], [.0, .0, .0], 1.5, 1], [4.7, [.10, .15, .28], [.045, .062, .115], [.026, .03, .045], [.012, .02, .055], [.05, .06, .11], [.02, .01, .01], 1.5, 1],
  [5.8, [.6, .28, .12], [.20, .20, .27], [.10, .085, .085], [.08, .14, .32], [.70, .42, .30], [1.1, .48, .16], 1.0, .75], [6.9, [3.1, 1.62, .66], [.38, .41, .53], [.25, .19, .13], [.13, .26, .52], [.94, .68, .46], [1.35, .68, .25], .72, .0], [8.3, [3.6, 2.45, 1.4], [.46, .53, .70], [.32, .27, .20], [.10, .25, .56], [.82, .72, .60], [.95, .55, .25], .62, 0],
  [10, [3.5, 2.9, 2.1], [.55, .66, .86], [.36, .33, .27], [.09, .25, .62], [.60, .72, .84], [.45, .33, .19], .59, 0], [12.5, [3.6, 3.3, 2.8], [.64, .78, 1.0], [.42, .39, .33], [.08, .24, .64], [.52, .70, .90], [.2, .2, .18], .56, 0], [15.4, [3.5, 2.65, 1.65], [.52, .60, .78], [.36, .31, .23], [.09, .25, .60], [.74, .72, .70], [.7, .45, .22], .60, 0],
  [17.4, [3.3, 1.75, .70], [.38, .39, .50], [.26, .19, .13], [.13, .23, .46], [1.0, .68, .43], [1.5, .74, .25], .70, .0], [18.7, [1.1, .48, .18], [.28, .26, .36], [.15, .11, .11], [.09, .13, .34], [.84, .44, .32], [1.5, .55, .20], .92, .7], [19.5, [.12, .12, .2], [.11, .13, .22], [.055, .05, .07], [.03, .05, .15], [.22, .17, .24], [.35, .14, .12], 1.25, 1], [20.6, [.10, .15, .28], [.045, .062, .115], [.026, .03, .045], [.010, .016, .042], [.030, .045, .085], [0, 0, 0], 1.5, 1], [24, [.10, .15, .28], [.045, .062, .115], [.026, .03, .045], [.010, .016, .042], [.030, .045, .085], [0, 0, 0], 1.5, 1]];
export function setTime(h) {
  h = ((h % 24) + 24) % 24; let i = 0; while (K[i + 1][0] < h) i++; const a = K[i], b = K[i + 1], t = (h - a[0]) / (b[0] - a[0]); const S = (u, j) => U[u].value.set(...a[j].map((v, q) => mixn(v, b[j][q], t))); S('uSun', 1); S('uSky', 2); S('uGnd', 3); S('uZen', 4); S('uHor', 5); S('uGlow', 6); U.uExp.value = mixn(a[7], b[7], t); U.uNight.value = mixn(a[8], b[8], t); { const d = 1 - U.uNight.value; U.uExp.value *= 1 - .09 * d; U.uSun.value.multiplyScalar(1 - .06 * d); U.uSky.value.multiplyScalar(1 + (.62 + .1 * cl((h - 7.5) / 2.5, 0, 1) * cl((16.5 - h) / 2, 0, 1)) * d); U.uGnd.value.multiplyScalar(1 + .6 * d); }
  const day = h > 5.55 && h < 19.05; const f = (h - 5.5) / 13.6, el = Math.sin(f * Math.PI) * 1.12, az = -1.75 + f * 3.0 + 1.62; // شروق من الشرق وغروب ورا البحر من الغرب
  const sx = Math.cos(f * Math.PI), sun = V(sx, Math.sin(f * Math.PI) * 1.15, .42).normalize(); U.uSun2.value.copy(sun); if (day) { U.uSunD.value.copy(sun); if (sun.y < .06) U.uSunD.value.set(sun.x, .06, sun.z).normalize(); } else U.uSunD.value.set(-.42, .74, .52).normalize(); U.uStar.value = cl((h > 12 ? h - 18.9 : 5.6 - h) / 1.1, 0, 1); const e = day ? cl((sun.y - .0) / .09, 0, 1) : cl(U.uStar.value, 0, 1); U.uSun.value.multiplyScalar(e); U.uWet.value = Math.max(1 - cl((h - 7.4) / 3.2, 0, 1), cl((h - 17) / 1.6, 0, 1)); U.uFogK = 1 + 1.15 * Math.max(cl(1 - Math.abs(h - 7) / 2.4, 0, 1), cl(1 - Math.abs(h - 17.7) / 2.2, 0, 1));
}
// ---------- ظل المدينة: خريطة ارتفاع الظل، بتنحسب شرائح شرائح
export class SunShadow {
  constructor(r, tex, fl) { this.r = r; const o = { type: fl ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false }; this.rt = [0, 1].map(() => new THREE.WebGLRenderTarget(WS, WS, o)); this.i = 0; this.row = -1; this.dir = V(0, 0, 0); this.N = 32;
    this.m = new THREE.ShaderMaterial({ uniforms: { uHM: { value: tex }, d: { value: V() } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision highp float;varying vec2 u;uniform sampler2D uHM;uniform vec3 d;void main(){float c=length(d.xz);vec2 s=d.xz/c;float k=d.y/c;float h=-50.;float t=1.6;for(int i=0;i<56;i++){float H=texture2D(uHM,u+s*t/1024.).g;h=max(h,H-t*k);t+=1.0+t*.055;}gl_FragColor=vec4(h,0.,0.,1.);}', depthTest: false, depthWrite: false });
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m); this.q.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.q); this.c = new THREE.Camera(); }
  strip(n) { const r = this.r, t = this.rt[1 - this.i], h = WS / this.N; const p = r.getRenderTarget(); r.setRenderTarget(t); t.scissorTest = true; for (let k = 0; k < n && this.row < this.N; k++, this.row++) { t.scissor.set(0, this.row * h, WS, h); r.setRenderTarget(t); r.render(this.s, this.c); } r.setRenderTarget(p); if (this.row >= this.N) { this.i = 1 - this.i; U.uSH.value = this.rt[this.i].texture; this.row = -1; } }
  full() { this.dir.copy(U.uSunD.value); this.m.uniforms.d.value.copy(this.dir); this.row = 0; this.strip(99); }
  update() { if (this.row < 0) { if (this.dir.angleTo(U.uSunD.value) < .006) return; if (this.dir.angleTo(U.uSunD.value) > .15) return this.full(); this.dir.copy(U.uSunD.value); this.m.uniforms.d.value.copy(this.dir); this.row = 0; } this.strip(1); }
}
// ظل الشخصيات والسيارات القريبة
export class DynShadow {
  constructor(r, size, span) { this.r = r; this.span = span; const d = new THREE.DepthTexture(size, size, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; this.rt = new THREE.WebGLRenderTarget(size, size, { depthTexture: d, depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.size = size; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-span, span, span, -span, 1, 120); U.uDS.value = d; }
  render(f) { const c = this.cam, L = U.uSunD.value; c.position.copy(f).addScaledVector(L, 60); c.up.set(0, 1, 0); c.lookAt(f); c.updateMatrixWorld(); const tx = 2 * this.span / this.size; const q = V().copy(f).applyMatrix4(c.matrixWorldInverse); const dx = q.x - Math.round(q.x / tx) * tx; c.updateProjectionMatrix(); U.uDM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse); const p = this.r.getRenderTarget(); this.r.setRenderTarget(this.rt); this.r.clear(true, true, false); this.r.render(this.scene, c); this.r.setRenderTarget(p); U.uDK.value = 1; }
}
// ---------- السما والغيوم
export function makeSky(scene) {
  const g = new THREE.SphereGeometry(1, 32, 20), m = new THREE.ShaderMaterial({ uniforms: { ...U }, side: THREE.BackSide, depthWrite: false, depthTest: true, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: FM + `varying vec3 d; float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=vn2(p)*w;p=p*2.07+vec2(3.1,1.7);w*=.5;}return a;}
  void main(){ vec3 v=normalize(d); if(uUnder>.5){gl_FragColor=vec4(tone(vec3(.015,.16,.22)*(.25+uSky.b)*(1.+max(v.y,0.)*2.)),1.);return;} vec3 c=skyb(v); float s=max(dot(v,uSun2),0.); float up=smoothstep(-.02,.02,uSun2.y+.02); c+=uSun*(smoothstep(.99965,.99985,s)*14.+pow(s,900.)*1.4)*up*(1.-uStar);
   if(uStar>.01&&v.y>0.){ vec3 q=v*170.; vec3 i=floor(q); float h=h21(i.xy+i.z*17.3); vec3 f=fract(q)-.5; c+=vec3(.8,.9,1.)*step(.9955,h)*smoothstep(.34,.0,length(f))*uStar*(.5+.5*sin(uTime*2.+h*900.))*smoothstep(0.,.25,v.y)*.9; float mo=dot(v,normalize(vec3(-.42,.74,.52))); c+=vec3(.75,.78,.72)*smoothstep(.99935,.9995,mo)*uStar*(.75+.25*vn2(v.xy*140.))+vec3(.05,.07,.11)*pow(max(mo,0.),60.)*uStar; }
   if(v.y>.015){ vec2 p=v.xz/(v.y+.09)*1.05+uTime*.0035; float n=fb(p); float k=smoothstep(.50,.80,n)*smoothstep(.015,.2,v.y); float n2=fb(p+uSun2.xz*.14); vec3 cc=mix(uSky*1.25+uHor*.35,uSun*.42+uSky*.9+uGlow*.5,clamp(.5+(n-n2)*3.5,0.,1.)); c=mix(c,cc,k*.86); }
   gl_FragColor=vec4(tone(c),1.); }` }); const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 4; scene.add(o); return o;
}
// ---------- البحر
export const waveH = (x, z, t) => Math.sin(x * .11 + t * .9) * .16 + Math.sin(z * .17 - t * 1.15 + x * .05) * .12 + Math.sin((x + z) * .31 + t * 1.7) * .05;
export function makeSea(scene) {
  const R = [0, 2, 4, 6, 9, 12, 16, 21, 27, 35, 45, 58, 75, 100, 135, 180, 250, 360, 520, 800, 1300, 2200, 4200], S = 72, p = [], ix = []; for (const r of R) for (let i = 0; i < S; i++) { const a = i / S * 6.28319; p.push(Math.cos(a) * r, 0, Math.sin(a) * r); } for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < S; i++) { const a = j * S + i, b = j * S + (i + 1) % S; ix.push(a, b, a + S, b, b + S, a + S); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uO: { value: V() } }, transparent: true, side: THREE.DoubleSide, vertexShader: CM + `uniform vec3 uO; varying vec3 vP; float gh(vec2 p){vec2 u=(p+512.)/1024.;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return -14.;return textureLod(uHM,u,0.).r;} void main(){ vec3 p=position+vec3(uO.x,0.,uO.z); float d=length(position.xz); float k=smoothstep(.0,2.2,-gh(p.xz))*smoothstep(520.,120.,d); 
#ifdef POOL
 p=position; p.y+=(sin(p.x*1.7+uTime*1.6)+sin(p.z*2.1-uTime*1.9))*.008;
#else
 p.y=(sin(p.x*.11+uTime*.9)*.16+sin(p.z*.17-uTime*1.15+p.x*.05)*.12+sin((p.x+p.z)*.31+uTime*1.7)*.05)*k;
#endif
 vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: FM + RFL + `varying vec3 vP; vec3 wn(vec2 p){ float t=uTime; vec2 a=p*.55+vec2(t*.55,t*.32),b=p*1.35-vec2(t*.62,-t*.5),c=p*.13+vec2(-t*.12,t*.16); float e=.12; 
   #define HH(q) (vn2(q)) 
   vec2 g=vec2(HH(a+vec2(e,0.))-HH(a-vec2(e,0.)),HH(a+vec2(0.,e))-HH(a-vec2(0.,e)))*.55+vec2(HH(b+vec2(e,0.))-HH(b-vec2(e,0.)),HH(b+vec2(0.,e))-HH(b-vec2(0.,e)))*.38+vec2(HH(c+vec2(e,0.))-HH(c-vec2(e,0.)),HH(c+vec2(0.,e))-HH(c-vec2(0.,e)))*.8; return vec3(-g.x,1.,-g.y);} 
   void main(){ vec3 Vv=uCam-vP; float dist=length(Vv); Vv/=dist; vec3 N=wn(vP.xz); N.xz*=mix(1.,.28,smoothstep(20.,400.,dist))*.95; N=normalize(N); vec2 u=(vP.xz+512.)/1024.; float gd=-14.; if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.) gd=texture(uHM,u).r; float dep=max(vP.y-gd,0.); if(uUnder>.5){ float f=pow(1.-abs(dot(N,Vv)),2.); gl_FragColor=vec4(tone(mix(skyb(vec3(0.,1.,0.))*.9,vec3(.02,.18,.24),clamp(f*1.6,0.,1.))),.85); return; }
   float fr=.02+.98*pow(1.-max(dot(N,Vv),0.),5.); vec3 r=reflect(-Vv,N); r.y=abs(r.y); vec3 sk=uQ>.5&&dist<420.&&fr>.05?cityR(vP,normalize(vec3(r.x,max(r.y,.02),r.z))):skyb(r); float sh=u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.?smoothstep(-.35,.8,vP.y-texture(uSH,u).r):1.; vec3 dl=uSky*.8+uSun*.22*max(uSunD.y,0.)*sh; 
#ifdef POOL
 dep=1.5; fr*=.75;
#endif
 vec3 deep=vec3(.006,.075,.115),sha=vec3(.045,.34,.36); vec3 w=mix(sha,deep,1.-exp(-dep*.22))*dl*1.35; float al=clamp(1.-exp(-dep*.75),0.,1.); 
   float sp=pow(max(dot(r,uSunD),0.),240.); vec3 c=w*(1.-fr)+sk*fr+uSun*sp*2.6*sh+uGlow*pow(max(dot(r,normalize(vec3(uSun2.x,.05,uSun2.z))),0.),24.)*.5;
   float n=vn2(vP.xz*1.7+uTime*.25)*.6+vn2(vP.xz*4.3-uTime*.3)*.4; float line=sin(dep*5.2-uTime*1.15+n*3.2)*.5+.5; float fo=smoothstep(1.25,.0,dep)*smoothstep(.45,.85,line*.7+n*.55)+smoothstep(.16,.02,dep); fo=clamp(fo,0.,1.)*smoothstep(.0,.05,dep); 
#ifdef POOL
 fo=0.; al=.5+fr*.5; w=vec3(.10,.55,.62)*dl; c=w*(1.-fr)+sk*fr+uSun*sp*2.6*sh; vec2 cq=vP.xz*1.3+vec2(uTime*.3,-uTime*.2); c+=uSun*.10*pow(1.-abs(vn2(cq)-vn2(cq.yx*1.3+3.)),14.);
#endif
 if(gd>-13.) c=mix(c,(uSky+uSun*.42*sh+vec3(1.,.7,.4)*.12*uNight)*.8,fo*.85); 
#ifndef POOL
 al=clamp(max(al*.93+fr*.5,fo*.9),0.,1.);
#endif
 vec4 gl=texture(uGL,u); if(uNight>.05&&dist<600.) c+=vec3(1.3,.75,.35)*uNight*pow(max(r.y,0.),.5)*.0; gl_FragColor=vec4(tone(fog(c,vP)),al); }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 6; scene.add(o); const pm = m.clone(); for (const k in U) pm.uniforms[k] = U[k]; pm.defines = { POOL: 1 }; o.userData.pool = (geo, x, y, z) => { geo.rotateX(-Math.PI / 2); geo.translate(x, y, z); const q = new THREE.Mesh(geo, pm); q.renderOrder = 6; scene.add(q); return q; }; return o;
}
export async function texArray(url, n, linear) { const b = await (await fetch(url)).blob(), im = await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), s = im.width, c = document.createElement('canvas'); c.width = s; c.height = s; const x = c.getContext('2d', { willReadFrequently: true }), d = new Uint8Array(s * s * 4 * n); for (let i = 0; i < n; i++) { x.clearRect(0, 0, s, s); x.drawImage(im, 0, i * s, s, s, 0, 0, s, s); d.set(x.getImageData(0, 0, s, s).data, i * s * s * 4); } im.close && im.close(); const t = new THREE.DataArrayTexture(d, s, s, n); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; t.onUpdate = () => { t.image.data = null; }; return t; }
export const img = (u, rep) => new Promise((ok, no) => new THREE.TextureLoader().load(u, t => { t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; ok(t); }, undefined, () => no(new Error(u))));
