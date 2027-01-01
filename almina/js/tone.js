/* light to screen in one look-up: the film curve, the colour of the evening and the screen's own curve are worked out once when the game opens */
import * as THREE from 'three';
export const EXPO={value:1},OUTU={value:1},LUTU={value:null};
const N=40,K=1.2;
/** the film curve (AgX) with the grade of the game */
export function film(r,g,b){const m=(M,a,b,c)=>[M[0]*a+M[3]*b+M[6]*c,M[1]*a+M[4]*b+M[7]*c,M[2]*a+M[5]*b+M[8]*c];let c=m([.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956],r,g,b);c=m([.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859],...c);
  c=c.map(v=>{v=Math.min(1,Math.max(0,(Math.log2(Math.max(v,1e-10))+12.47393)/16.499999));const x2=v*v,x4=x2*x2;return Math.pow(Math.max(0,15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232),1.30)});
  const l=c[0]*.2126+c[1]*.7152+c[2]*.0722;c=c.map(v=>l+(v-l)*1.28);c=m([1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405],...c).map(v=>Math.pow(Math.max(0,v),2.2));
  c=m([1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187],...c).map(v=>{v=Math.min(1,Math.max(0,v));return v<.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055});
  /* low sun: deeper darks a little cool, lights warm */const Y=c=>c[0]*.2126+c[1]*.7152+c[2]*.0722;c=c.map(v=>v<.42?.42*Math.pow(Math.max(0,v)/.42,1.25):1-.58*Math.pow(Math.max(0,1-v)/.58,1.15));let y=Y(c);const sh=Math.pow(Math.min(1,Math.max(0,1-y/.38)),1.3),hi=Math.min(1,Math.max(0,(y-.38)/.5));c=[c[0]*(1-.07*sh)*(1+.06*hi),c[1],c[2]*(1+.10*sh)*(1-.08*hi)];y=Y(c);return c.map(v=>Math.min(1,Math.max(0,y+(v-y)*1.08)))}
/** bright, contrast: what the player sets, 1 = as made */
export function buildLut(bright=1,contrast=1){const D=new Uint16Array(N*N*N*4),h=THREE.DataUtils.toHalfFloat,one=h(1),ax=Array.from({length:N},(_,i)=>{const t=i/(N-1);return K*t*t/Math.max(1e-4,1-t*t)*bright});ax[N-1]=1e4;let q=0;for(let b=0;b<N;b++)for(let g=0;g<N;g++)for(let r=0;r<N;r++){const c=film(ax[r],ax[g],ax[b]);for(let j=0;j<3;j++){let v=c[j];if(contrast!==1)v=Math.min(1,Math.max(0,.42+(v-.42)*contrast));D[q++]=h(v)}D[q++]=one}
  const t=new THREE.Data3DTexture(D,N,N,N);t.type=THREE.HalfFloatType;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.unpackAlignment=4;t.needsUpdate=true;if(LUTU.value)LUTU.value.dispose();LUTU.value=t}
const LOOK=`vec3 look(vec3 c){c=max(c,vec3(0.));c=sqrt(c/(c+${K.toFixed(2)}));return texture(tLUT,c*${((N-1)/N).toFixed(6)}+${(.5/N).toFixed(6)}).rgb;}`;
/** the materials of three.js take the same look-up; what comes out is ready for the screen */
export const patch=()=>{THREE.ShaderChunk.tonemapping_pars_fragment=`
#ifndef saturate
#define saturate(a) clamp(a,0.,1.)
#endif
uniform float toneMappingExposure;uniform highp sampler3D tLUT;${LOOK}
vec3 CustomToneMapping(vec3 c){return look(c*toneMappingExposure);}`;THREE.ShaderChunk.colorspace_fragment='#ifndef TONE_MAPPING\ngl_FragColor=linearToOutputTexel(gl_FragColor);\n#endif';THREE.Material.prototype.onBeforeCompile=function(s){s.uniforms.tLUT=LUTU};buildLut()};
/** our own shaders: call OUT(linear light) */
export const TONE=`
uniform highp sampler3D tLUT;uniform float uExpo,uOutM;${LOOK}
vec3 OUT(vec3 c){return uOutM<.5?c:look(c*uExpo);}
`;
export const TU={uExpo:EXPO,uOutM:OUTU,tLUT:LUTU};
