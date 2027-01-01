/* the figures: one lean program for skin, cloth, leather and brass. every bone of everybody travels to the chip in one small picture */
import * as THREE from 'three';
import {HEAD,FOG,SHADE} from './shade.js';
import {TONE,TU} from './tone.js';
export const ROWS=56,BONES=32,BW=BONES*3;
const BD=new Float32Array(BW*ROWS*4),BT=new THREE.DataTexture(BD,BW,ROWS,THREE.RGBAFormat,THREE.FloatType);BT.minFilter=BT.magFilter=THREE.NearestFilter;BT.generateMipmaps=false;BT.needsUpdate=true;
const free=Array.from({length:ROWS},(_,i)=>ROWS-1-i);
export const row=()=>free.length?free.pop():0,giveBack=r=>{free.push(r)};
/** the pose of one figure into its line */
export function writePose(r,rig){const n=rig.N,H=rig.head;let o=r*BW*4;for(let i=0;i<n;i++){const q=rig.w[i],p=rig.p[i],h=H[i],x=q.x,y=q.y,z=q.z,w=q.w,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;const a=1-(yy+zz),b=xy-wz,c=xz+wy,d=xy+wz,e=1-(xx+zz),f=yz-wx,g=xz-wy,k=yz+wx,l=1-(xx+yy);
  BD[o++]=a;BD[o++]=b;BD[o++]=c;BD[o++]=p.x-(a*h.x+b*h.y+c*h.z);BD[o++]=d;BD[o++]=e;BD[o++]=f;BD[o++]=p.y-(d*h.x+e*h.y+f*h.z);BD[o++]=g;BD[o++]=k;BD[o++]=l;BD[o++]=p.z-(g*h.x+k*h.y+l*h.z)}BT.needsUpdate=true}
/** shared by all: the shade map, the lamps nearby, how strong the light of the place is */
export const BU={tBones:{value:BT},tSh:{value:null},uShM:{value:new THREE.Matrix4()},uSh:{value:0},uSunDir:{value:new THREE.Vector3(0,1,0)},uFog:{value:null},uFogN:{value:null},uFogF:{value:null},uLamp:{value:[new THREE.Vector4(),new THREE.Vector4()]},uEnv:{value:1.25},uSunI:{value:1},...TU};
export const PLACES=[0,1].map(()=>({tE:{value:null},uH:{value:Array.from({length:9},()=>new THREE.Vector3())}}));
const SK=`
#ifdef SKIN
in vec4 skinIndex,skinWeight;uniform highp sampler2D tBones;uniform float uRow;
mat3x4 bone(float i){int x=int(i+.5)*3,y=int(uRow);return mat3x4(texelFetch(tBones,ivec2(x,y),0),texelFetch(tBones,ivec2(x+1,y),0),texelFetch(tBones,ivec2(x+2,y),0));}
#endif`,BEND=`
#ifdef FIST
 float fk=fs<.5?0.:fs<1.5?uFist.x:uFist.y;n+=fn*fk;p+=fa*fk+fb*fk*fk;
#endif
#ifdef SKIN
 mat3x4 B=bone(skinIndex.x)*skinWeight.x;if(skinWeight.y>0.)B+=bone(skinIndex.y)*skinWeight.y;if(skinWeight.z>0.)B+=bone(skinIndex.z)*skinWeight.z;if(skinWeight.w>0.)B+=bone(skinIndex.w)*skinWeight.w;
 p=vec4(p,1.)*B;n=vec4(n,0.)*B;
#endif`;
const VSB=`${HEAD}
in vec3 position;in vec3 normal;
#ifdef FIST
in vec3 fa,fb,fn;in float fs;uniform vec2 uFist;
#endif`;
const VSF=`${VSB}
in vec2 uv;in vec4 x4;in vec3 color;${SK}${FOG}
uniform mat4 modelMatrix,viewMatrix,projectionMatrix,uShM;uniform vec3 cameraPosition;out vec3 vP;out M vec3 vN;out vec2 vU;out M vec4 vX,vF;out vec3 vS;
#ifdef COL
out M vec3 vC;
#endif
void main(){vec3 p=position,n=normal;${BEND}
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*n);vU=uv;vX=x4;
#ifdef COL
 vC=color;
#endif
 vS=(uShM*vec4(w.xyz+vN*.024,1.)).xyz;vF=mist(w.xyz,cameraPosition);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FSF=`${HEAD}
in vec3 vP;in M vec3 vN;in vec2 vU;in M vec4 vX,vF;in vec3 vS;
#ifdef COL
in M vec3 vC;
#endif
uniform sampler2D map,leanMap;uniform samplerCube tE;uniform vec3 uH[9];uniform vec4 uSunK,uLamp[2],uD1,uD2;uniform vec3 cameraPosition,uSunDir;uniform float uFill,uEnv,uSh,uSunI;uniform sampler2DShadow tSh;out vec4 o;
${TONE}${SHADE}
M vec3 lean(M vec3 n,vec2 u,M vec2 t){vec3 a=dFdx(vP),b=dFdy(vP);vec2 c=dFdx(u),d=dFdy(u);vec3 p=cross(b,n),q=cross(n,a);vec3 T=p*c.x+q*d.x,B=p*c.y+q*d.y;float i=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));t=t*2.-1.;return normalize(n*sqrt(max(0.,1.-dot(t,t)))+T*(i*t.x)+B*(i*t.y));}
void main(){M vec3 A=vec3(1.),G=normalize(vN),N;M float rough=.83,metal=0.;
#ifdef MAP
 M vec4 t=texture(map,vU);A=t.rgb;
 #ifdef CUT
 if(t.a<.45)discard;
 #else
 metal=step(.5,t.a);rough=clamp((t.a-metal*.5)*2.,.04,1.);
 #endif
#endif
#ifdef COL
 A*=vC;
#endif
#ifdef PLAIN
 rough=vX.z;metal=vX.w;
#endif
#ifdef GLASS
 rough=.05;
#endif
#ifdef DYE
 {M float d=vX.y*255.;M vec4 c=d<.5?vec4(0.):d<1.5?uD1:uD2;A=mix(A,c.rgb*(.25*dot(A,vec3(.3,.6,.1))/.10+.25),c.a);}
#endif
 N=G;
#ifdef LEAN
 N=lean(G,vU,texture(leanMap,vU).rg);
#endif
 vec3 V=normalize(cameraPosition-vP);M float x=clamp(vX.x,0.,1.),ao=mix(.10,1.,x*(.7+.3*x));
 M float hy=vP.y-uSunK.w,sv=mix(uSunK.x,mix(uSunK.y,uSunK.z,clamp((hy-.95)*1.25,0.,1.)),clamp(hy*1.0526,0.,1.));M float s=uSh>.5?shadow():1.;
 M float nl=max(dot(N,uSunDir),0.);M vec3 L=vec3(11.,8.47,5.83)*(uSunI*sv*s*mix(.55,1.,clamp(vX.x*1.6,0.,1.))*nl);
 vec3 n=N;M vec3 I=max(uH[0]+uH[1]*n.y+uH[2]*n.z+uH[3]*n.x+uH[4]*(n.x*n.y)+uH[5]*(n.y*n.z)+uH[6]*(3.*n.z*n.z-1.)+uH[7]*(n.x*n.z)+uH[8]*(n.x*n.x-n.y*n.y),vec3(.01))*uEnv;
 M vec3 J=vec3(0.);for(int i=0;i<2;i++){vec3 l=uLamp[i].xyz-vP;float d2=max(dot(l,l),.01),q=max(0.,1.-d2*d2/2401.);J+=vec3(1.,.5,.18)*(uLamp[i].w*q*q/d2*max(0.,dot(N,l)*inversesqrt(d2)*.85+.15));}
 M vec3 c=A*(1.-metal)*((L+J)*.3183+I*ao*uFill);
 M vec3 F0=mix(vec3(.04),A,metal);
#ifdef GLASS
 F0=vec3(.09);
#endif
 M float nv=clamp(dot(N,V),.02,1.);M vec4 r0=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);M float a4=min(r0.x*r0.x,exp2(-9.28*nv))*r0.x+r0.y;M vec2 ab=vec2(-1.04,1.04)*a4+r0.zw;
#ifdef LITE
 c+=I*.8*(F0*ab.x+ab.y)*ao;
#else
 {vec3 R=reflect(-V,N);R.x=-R.x;M vec3 e=textureLod(tE,R,rough*6.5).rgb;e=min(e,vec3(20.))*uEnv;c+=e*(F0*ab.x+ab.y)*mix(ao*ao,ao,.5);
  vec3 H=normalize(uSunDir+V);float nh=max(dot(N,H),0.),a=max(rough*rough,.02),a2=a*a,d=nh*nh*(a2-1.)+1.,lh=max(dot(uSunDir,H),.1);c+=L*F0*min(20.,a2/(3.1416*d*d)*.25/(lh*lh*(rough+.5)));}
#endif
 M float m=max(c.r,max(c.g,c.b));if(!(m<900.))c=vec3(5.,3.8,2.3);else c*=min(1.,5./max(m,1e-4));o=vec4(OUT(c*vF.a+vF.rgb),1.);}`;
const VSD=`${VSB}${SK}
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;void main(){vec3 p=position,n=normal;${BEND}
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);}`;
const FSD=`precision mediump float;out vec4 o;void main(){o=vec4(1.);}`;
export const FQ={shq:2,lean:1};const ALL=new Set();
const white=new THREE.Vector4(1,1,1,0);
/** o: map, lean, cut, col, plain, glass, dye, fist, skin, lite; U: uniforms of this one figure */
export function bodyMat(o,U){const d={SHQ:o.lite?0:FQ.shq};for(const [k,n] of[['map','MAP'],['cut','CUT'],['col','COL'],['plain','PLAIN'],['glass','GLASS'],['dye','DYE'],['fist','FIST'],['skin','SKIN'],['lite','LITE']])if(o[k])d[n]=1;if(o.lean&&!o.lite&&FQ.lean)d.LEAN=1;
  const m=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:VSF,fragmentShader:FSF,defines:d,side:o.both?THREE.DoubleSide:THREE.FrontSide,uniforms:{...BU,map:{value:o.map||null},leanMap:{value:o.lean||null},uSunK:{value:white},uFill:{value:1},uD1:{value:white},uD2:{value:white},uFist:{value:new THREE.Vector2()},uRow:{value:0},...U}});m.o_=o;ALL.add(m);m.addEventListener('dispose',()=>ALL.delete(m));return m}
export function depthMat(o,U){const d={};if(o.fist)d.FIST=1;if(o.skin)d.SKIN=1;return new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:VSD,fragmentShader:FSD,defines:d,uniforms:{tBones:BU.tBones,uRow:{value:0},uFist:{value:new THREE.Vector2()},...U}})}
/** the player changed the picture */
export function bodyLooks(q){Object.assign(FQ,q);for(const m of ALL){const o=m.o_;m.defines.SHQ=o.lite?0:FQ.shq;if(o.lean&&!o.lite&&FQ.lean)m.defines.LEAN=1;else delete m.defines.LEAN;m.needsUpdate=true}}
/** soft light of a place in nine numbers, read from what its middle sees */
export function softLight(R,cube,H){const S=16,rt=new THREE.WebGLRenderTarget(S*6,S,{type:THREE.FloatType,depthBuffer:false}),ok=R.extensions.has('EXT_color_buffer_float');if(!ok)rt.texture.type=THREE.HalfFloatType;const m=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,depthTest:false,depthWrite:false,uniforms:{t:{value:cube}},vertexShader:'in vec3 position;void main(){gl_Position=vec4(position.xy*2.,0.,1.);}',fragmentShader:`precision highp float;uniform samplerCube t;out vec4 o;void main(){vec2 p=gl_FragCoord.xy/${S}.;int f=int(p.x);p.x=fract(p.x);p=p*2.-1.;vec3 d=f==0?vec3(1.,p.y,-p.x):f==1?vec3(-1.,p.y,p.x):f==2?vec3(p.x,1.,-p.y):f==3?vec3(p.x,-1.,p.y):f==4?vec3(p.x,p.y,1.):vec3(-p.x,p.y,-1.);d.x=-d.x;o=vec4(min(textureLod(t,d,3.5).rgb,vec3(60.)),1.);}`});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);q.frustumCulled=false;const s=new THREE.Scene();s.add(q);R.setRenderTarget(rt);R.render(s,new THREE.Camera());const n=S*6*S*4,B=ok?new Float32Array(n):new Uint16Array(n);R.readRenderTargetPixels(rt,0,0,S*6,S,B);R.setRenderTarget(null);rt.dispose();m.dispose();
  const C=Array.from({length:9},()=>[0,0,0]);let W=0;const hf=THREE.DataUtils.fromHalfFloat;for(let y=0;y<S;y++)for(let X=0;X<S*6;X++){const f=Math.floor(X/S),u=((X%S)+.5)/S*2-1,v=(y+.5)/S*2-1;let d=f==0?[1,v,-u]:f==1?[-1,v,u]:f==2?[u,1,-v]:f==3?[u,-1,v]:f==4?[u,v,1]:[-u,v,-1];const l2=1+u*u+v*v,l=Math.sqrt(l2),w=1/(l2*l);d=d.map(k=>k/l);W+=w;const [a,b,c]=d,Y=[.282095,.488603*b,.488603*c,.488603*a,1.092548*a*b,1.092548*b*c,.315392*(3*c*c-1),1.092548*a*c,.546274*(a*a-b*b)];const i=(y*S*6+X)*4;for(let k=0;k<9;k++)for(let j=0;j<3;j++)C[k][j]+=(ok?B[i+j]:hf(B[i+j]))*Y[k]*w}
  /* turned into what a matt surface gives back, ready to add up */const K=[.282095,.488603*2/3,.488603*2/3,.488603*2/3,1.092548/4,1.092548/4,.315392/4,1.092548/4,.546274/4],F=4*Math.PI/W;C.forEach((c,k)=>H[k].set(c[0]*K[k]*F,c[1]*K[k]*F,c[2]*K[k]*F))}
/** many little shapes become one. parts: [geometry, colour or null, rough, metal, matrix] */
export function weld(L){const P=[],N=[],C=[],X=[];for(const [g0,col,r=.9,mt=0,mx] of L){const g=(g0.index?g0.toNonIndexed():g0.clone());if(mx)g.applyMatrix4(mx);const p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));if(c)C.push(c.getX(i),c.getY(i),c.getZ(i));else C.push(...col);X.push(255,0,r*255,mt*255)}}
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));q.setAttribute('color',new THREE.Float32BufferAttribute(C,3));q.setAttribute('x4',new THREE.BufferAttribute(new Uint8Array(X),4,true));q.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return q}
