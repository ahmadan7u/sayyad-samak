/* how every surface of the harbor is lit and coloured. one small program for each kind, so the phone only works out what it needs */
import {TONE} from './tone.js';
export const PX=19.1,STREET_END=-39.9;
export const HEAD=`precision highp float;precision highp int;precision mediump sampler2D;precision mediump samplerCube;precision mediump sampler2DArray;precision highp sampler3D;precision highp sampler2DShadow;
#define M mediump
`;
export const FOG=`
#ifndef M
#define M mediump
#endif
uniform vec4 uFog;uniform M vec3 uFogN,uFogF;uniform vec3 uSunDir;
vec4 mist(vec3 wp,vec3 cam){vec3 v=wp-cam;float d=length(v);v/=d;float m=smoothstep(.2,1.,dot(normalize(v.xz+1e-5),normalize(uSunDir.xz)));float D=uFog.x*exp(-clamp(wp.y,0.,200.)/uFog.y);float f=min(.96,1.-exp(-max(0.,d-uFog.z)*D));return vec4(mix(uFogN,uFogF,m)*f,1.-f);}
vec3 haze(vec3 c,vec3 wp,vec3 cam){vec4 f=mist(wp,cam);return c*f.a+f.rgb;}`;
/* corners */
export const VS=`${HEAD}
in vec3 position;in vec3 normal;in vec2 uv;in vec2 lu;in vec4 mat;in vec4 col;in vec4 wd;in vec4 li;uniform float uUs;
#ifdef MANY
in vec3 io;
#endif
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 uShM;uniform vec3 cameraPosition;${FOG}
out vec3 vP;out M vec3 vN;out vec2 vU,vL;out M vec4 vC,vW;out M vec3 vI;out vec3 vS;out M vec2 vRM;out M vec4 vF;flat out ivec2 vK;
void main(){vec4 p=modelMatrix*vec4(position,1.);
#ifdef MANY
 p.xyz+=io;
#endif
 vP=p.xyz;vN=normalize(mat3(modelMatrix)*normal);vU=uv*uUs;vL=lu;vC=col;vW=wd*4.;vec3 l_=max(li.rgb,vec3(.066,.062,.058));vI=l_*l_;vRM=mat.zw/255.;vK=ivec2(mat.xy+.5);vS=(uShM*vec4(p.xyz+vN*.02,1.)).xyz;vF=mist(p.xyz,cameraPosition);gl_Position=projectionMatrix*viewMatrix*p;}`;
export const SHADE=`/* the shade of the hero and of who stands near him */
M float shadow(){
#if SHQ==0
 return 1.;
#else
 vec3 c=vS;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;c.z-=.0012;
 #if SHQ==1
 return texture(tSh,c);
 #else
 vec2 t=1.1/vec2(textureSize(tSh,0));M float s=texture(tSh,c+vec3(-t.x,-t.y*.4,0.));s+=texture(tSh,c+vec3(t.x*.4,-t.y,0.));s+=texture(tSh,c+vec3(t.x,t.y*.4,0.));s+=texture(tSh,c+vec3(-t.x*.4,t.y,0.));return s*.25;
 #endif
#endif
}
`;
const LIB=`${HEAD}
in vec3 vP;in M vec3 vN;in vec2 vU,vL;in M vec4 vC,vW;in M vec3 vI;in vec3 vS;in M vec2 vRM;in M vec4 vF;flat in ivec2 vK;
uniform sampler2DArray tA,tB;uniform sampler2D tL,tN,tG,tRef;uniform sampler2DShadow tSh;uniform samplerCube tE0,tE1;uniform vec3 cameraPosition,uPr0,uPr1,uSunDir;uniform float uG,uRng,uWet,uSh,uRefOn,uMips;uniform vec4 uBlob[12],uRefRes;
out vec4 o;
${TONE}
#define ss(a,b,x) smoothstep(a,b,x)
M float lum(M vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
M vec3 hs(M vec3 c,M float s){return mix(vec3(lum(c)),c,s);}
/* a lean read from the stack, turned into the room by the way the picture lies on the surface */
M vec3 lean(M vec3 n,vec2 u,M vec2 t,M float k){vec3 a=dFdx(vP),b=dFdy(vP);vec2 c=dFdx(u),d=dFdy(u);vec3 p=cross(b,n),q=cross(n,a);vec3 T=p*c.x+q*d.x,B=p*c.y+q*d.y;float i=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));t=(t*2.-1.)*k;return normalize(n*sqrt(max(0.,1.-dot(t,t)))+T*(i*t.x)+B*(i*t.y));}
M vec3 bump(M vec3 n,float h,float d){vec3 sx=dFdx(vP),sy=dFdy(vP),r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);vec3 g=sign(det)*(clamp(dFdx(h),-.6,.6)*d*r1+clamp(dFdy(h),-.6,.6)*d*r2);return normalize(abs(det)*n-g);}
${SHADE}
M vec3 baked(){M vec3 E;if(vL.x<.99999){E=texture(tL,vL).rgb;E=E*E*uRng;/* light that finds its way under the arches */M float k=lum(E)*6.667;E+=vec3(1.12,.96,.76)*(.15/(1.+k*(1.+k*.5)));}else E=vI*uRng;return E;}
/* close to the hero his body keeps light away */
M float close(M vec3 G){vec3 dh=uBlob[4].xyz-vP;M float ao=1.;
#ifdef AO
 if(dot(dh,dh)<7.)for(int i=0;i<12;i++){vec4 b=uBlob[i];if(b.w<=0.)continue;vec3 d=b.xyz-vP;float r=dot(d,d);if(r>2.2)continue;float k=b.w*b.w*1.35/r;k=k/(1.+k*k*.35);ao*=1.-.86*min(k,1.)*clamp(dot(G,d)*inversesqrt(r+1e-4)*.92+.10,0.,1.);}
#endif
 return ao;}
/* what the surface mirrors: the street or the square as they really look */
M vec3 room(vec3 R,M float rough){bool st=uG>.5&&vP.z>${STREET_END.toFixed(1)}&&vP.z<8.;vec3 q=vP;if(st)q.x-=floor(vP.x/${PX.toFixed(1)}+.5)*${PX.toFixed(1)};vec3 pr=st?uPr0:uPr1,bl=st?vec3(-2.6,-.1,-39.9):vec3(-34.,-.1,-110.),bh=st?vec3(2.6,60.,7.):vec3(34.,90.,-39.),iv=1./(R+vec3(1e-5)),tm=max((bl-q)*iv,(bh-q)*iv);float td=min(min(tm.x,tm.y),tm.z);vec3 C=R;if(uG>.5&&td>0.&&td<80.)C=q+R*td-pr;C.x=-C.x;/* where the surface turns fast between two dots, a softer picture: no sparks */vec3 ra=dFdx(R),rb=dFdy(R);M float l=max(rough*uMips,.5*log2(max(dot(ra,ra),dot(rb,rb))+1e-9)+uMips-.65);return st?textureLod(tE0,C,l).rgb:textureLod(tE1,C,l).rgb;}
void done(M vec3 c){c=max(c,vec3(0.));M float hi=max(c.r,max(c.g,c.b));if(!(hi<1e4))c=vec3(.15);else c*=min(1.,14./max(hi,1e-3));o=vec4(OUT(c*vF.a+vF.rgb),1.);}
`;
/* the sun that is in the baked light, and what a moving body and the lean of the surface do to it */
const SUNNY=`M float l=lum(E),sun=ss(.55,2.2,l),sg=dot(G,uSunDir);M float s=uSh>.5?shadow():1.;E*=mix(1.,mix(.72,.30,sun),(1.-s)*ss(-.05,.25,sg));`;
const LEANT=`{M float b_=dot(N,uSunDir)-sg;E*=clamp(1.+b_*mix(.5,1.15,sun),.25,1.9);}`;
/* old plaster with the bricks under it */
export const WALL=(far)=>`${LIB}
void main(){M vec3 G=normalize(vN),N=G;vec2 m=vU;M float cn=min(vW.x,vW.y),hz=vW.z,tp=vW.w;M vec4 a=texture(tN,m*.115);
 ${far?'M float n2=texture(tN,m*.31+.37).g;':'M vec4 b=texture(tN,m*.31+.37);M float n2=b.g;'}
 M float ed=.23*ss(.75,0.,cn)+.14*ss(1.5,.2,hz);float pe=.5+(a.r-.5)*.80+(n2-.5)*.30+ed;
 M float mk=ss(.735,.755,pe),rim=ss(.70,.735,pe);bool br=mk>.5;vec2 u=br?m/2.1:m/3.6;M vec4 t=texture(tA,vec3(u,br?1.:0.));
 M vec3 A;if(br)A=hs(t.rgb,.8)*.8;else{M vec3 pc=hs(t.rgb,vC.a*1.275)*vC.rgb*2.;M float dirt=texture(tN,m*vec2(.33,.115)+.11).b;M float dw=ss(.47,.72,dirt)*(.62*ss(3.2,.1,tp)+.20);dw=max(dw,.52*ss(1.1,0.,hz));pc=mix(pc,vec3(.105,.088,.066),dw);A=mix(pc,vec3(.42,.38,.31),rim*.45);}
 M vec3 E=baked();${SUNNY}
 ${far?'':`#ifdef RELIEF
 N=lean(G,u,texture(tB,vec3(u,br?1.:0.)).rg,br?.85:.7);N=normalize(N+bump(G,1.-ss(.715,.765,pe),.030)-G);
 #endif
 ${LEANT}`}
 E*=close(G);done(A*E*1.02);}`;
/* wood, stone, iron, painted things */
export const SURF=(far)=>`${LIB}
void main(){int L=vK.x;M vec3 G=normalize(vN),N=G;M float rough=vRM.x,metal=vRM.y;M vec3 A=vC.rgb*2.;
 if(L<11){M vec4 t=texture(tA,vec3(vU,float(L)));A*=hs(t.rgb,vC.a*1.275);M float nn=texture(tN,vU*.21+.2).r;A=mix(A,vec3(.05,.042,.034),ss(.45,.75,nn)*.33);rough=clamp(rough+(.5-t.a)*.12,.04,1.);
 ${far?'':`#ifdef RELIEF
 N=lean(G,vU,texture(tB,vec3(vU,float(L))).rg,L==9?.8:1.);
 #endif
 `}}
 M vec3 E=baked();${SUNNY}${far?'':LEANT}
 M float ao=close(G);E*=ao;M vec3 c=A*(1.-metal)*E;
 if(rough<.62||metal>.29){vec3 V=normalize(cameraPosition-vP);M vec3 F0=mix(vec3(.04),A,metal);M float nv=clamp(dot(N,V),.02,1.);M vec4 r0=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);M float a4=min(r0.x*r0.x,exp2(-9.28*nv))*r0.x+r0.y;M vec2 ab=vec2(-1.04,1.04)*a4+r0.zw;M float so=clamp(l*.55+.22,0.,1.)*mix(1.,ao,.6);c+=room(reflect(-V,N),rough)*(F0*ab.x+ab.y)*so;}
 else c+=E*.02;done(c);}`;
/* paving, wet in places */
export const GROUND=(far)=>`${LIB}
void main(){M vec3 G=normalize(vN),N=G;vec2 m=vP.xz;M vec4 t=texture(tA,vec3(vU,float(vK.x)));M vec3 A=hs(t.rgb,vC.a*1.275)*vC.rgb*2.;
 M vec4 w1=texture(tN,m*.031);M float wide=texture(tN,m*.0093+.4).g;A*=.80+.42*wide;/* no two places of the square are the same */
 M float wet=ss(.40,.52,w1.r+(.5-t.a)*.10)*uWet;A=mix(A,vec3(.022,.021,.020),wet*.60);M float rough=mix(.78,.05,wet);
 M vec3 E=baked();if(uG>.5&&vP.z<-39.9&&vP.z>-73.4&&abs(vP.x)<34.){E=texture(tG,vec2((vP.x+34.)/68.,(-vP.z-39.9)/33.5)).rgb;E=E*E*uRng;}
 if(uG>.5&&vP.y<.06&&vP.y>-.5&&abs(vP.x)>34.05&&vP.z<-27.&&!(vP.x<-34.&&vP.z<-51.8&&vP.z>-61.4))E=vec3(1.15,.97,.80);
 ${SUNNY}
 ${far?'':`#ifdef RELIEF
 N=lean(G,vU,texture(tB,vec3(vU,float(vK.x))).rg,mix(1.,.10,wet));
 #endif
 ${LEANT}`}
 M float ao=close(G);E*=ao;M vec3 c=A*E;vec3 V=normalize(cameraPosition-vP);M float so=clamp(l*.55+.22,0.,1.)*mix(1.,ao,.6);
 if(wet>.02){M float nv=clamp(dot(N,V),.02,1.);M vec4 r0=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);M float a4=min(r0.x*r0.x,exp2(-9.28*nv))*r0.x+r0.y;M vec2 ab=vec2(-1.04,1.04)*a4+r0.zw;M vec3 e=min(room(reflect(-V,N),rough),vec3(1.9,1.5,1.15));
 #ifdef MIRROR
 if(uRefOn>.5&&rough<.5){vec2 su=gl_FragCoord.xy*uRefRes.xy+N.xz*vec2(.05,.10);M vec4 rf=texture(tRef,su);e=mix(e,rf.rgb,rf.a*ss(.45,.10,rough));}
 #endif
 c+=e*(.04*ab.x+ab.y)*so*wet;}
 {/* the sun on damp stone, wide and quiet */vec3 H=normalize(uSunDir+V);M float nh=max(dot(N,H),0.),p=mix(26.,110.,wet);c+=vec3(1.,.77,.53)*(sun*s*exp2(p*1.4427*(nh-1.))*mix(.05,.95,wet)*max(sg,0.));}
 done(c);}`;
/* fruit, cloth, lamps, panes */
export const REST=`${LIB}
void main(){int K=vK.y;M vec3 G=normalize(vN);M vec3 A=vC.rgb*2.;
 if(K==3){M float e=vC.a*81.6;if(e<6.&&A.r>A.b*1.5){/* a room behind curtains, not a lamp */vec2 w=vec2((vP.x+vP.z)*.9,vP.y);M vec4 n=texture(tN,vec2(w.x*.9,w.y*.05)),n2=texture(tN,w*.17+.3);M float f=ss(.25,.75,n.r)*.55+ss(.3,.7,n2.g)*.65;A=mix(vec3(.62,.20,.05),vec3(1.,.55,.22),f);e=.55+1.25*f*f;}done(A*e);return;}
 M vec3 E=baked();if(K==5&&!gl_FrontFacing)G=-G;M vec3 N=G;M float rough=vRM.x;
 if(K==5){M vec4 n=texture(tN,vU*.32),n2=texture(tN,vU*1.7+.3);A*=mix(.55,1.,ss(.36,.66,n.r));A=mix(A,A*1.2+.02,ss(.5,.8,n2.g)*.22);A=mix(A,vec3(.09,.07,.05),ss(.62,.82,n.r+vU.y*.12)*.55);}
 else if(K==7){A=vW.rgb*vW.rgb*.0625;M vec4 n=texture(tN,vU*.7+vW.xy*.13);A*=.86+.30*n.g;rough=clamp(rough+(n.r-.5)*.25,.2,1.);M float up=N.y*.5+.5;A*=mix(.42,1.16,up*up*(3.-2.*up));}
 ${SUNNY}M float ao=close(G);E*=ao;M vec3 c=A*E;
 if(rough<.62||K==6){vec3 V=normalize(cameraPosition-vP);M vec3 F0=vec3(K==6?.13:.04);M float nv=clamp(dot(N,V),.02,1.);M vec4 r0=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);M float a4=min(r0.x*r0.x,exp2(-9.28*nv))*r0.x+r0.y;M vec2 ab=vec2(-1.04,1.04)*a4+r0.zw;M float so=K==6?1.:clamp(l*.55+.22,0.,1.)*mix(1.,ao,.6);c+=room(reflect(-V,N),rough)*(F0*ab.x+ab.y)*so;}
 done(c);}`;
