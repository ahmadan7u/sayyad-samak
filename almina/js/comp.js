/* pictures are squeezed on the graphics chip when the game opens: a quarter to an eighth of the memory, so the phone moves far less data for every frame */
import * as THREE from 'three';
const VS=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
/* four numbers of one byte each packed the way the memory reads them */
const BLOCK=`
const int EB[32]=int[32](-3,-6,-9,-15,-2,-5,-8,-13,-3,-7,-9,-11,-2,-6,-8,-10,-2,-4,-8,-10,-3,-4,-7,-10,-1,-2,-3,-10,-4,-6,-8,-9);
const int ET[8]=int[8](0,2,5,8,10,12,13,14);
/* one channel, 0..255, eight bytes */
uvec2 eac(int v[16]){int lo=255,hi=0;for(int i=0;i<16;i++){lo=min(lo,v[i]);hi=max(hi,v[i]);}
 if(hi-lo<2){int b=(lo+hi+1)/2;return uvec2(uint(b)|(uint(16|13)<<8)|(0x92u<<16)|(0x49u<<24),0x24u|(0x92u<<8)|(0x49u<<16)|(0x24u<<24));}
 int be=0x7fffffff,bt=0,bm=1,bb=0;
 for(int t=0;t<8;t++){int m3=-EB[t*4+3];float w=float(2*m3-1);int m=clamp(int(float(hi-lo)/w+.5),1,15);int b=clamp((lo+hi+1)/2+(m+1)/2,0,255);int e=0;
  for(int i=0;i<16;i++){int d=v[i]-b,q=1000;for(int k=0;k<4;k++){int n=EB[t*4+k]*m;q=min(q,min(abs(d-n),abs(d-(-n-m))));}e+=q*q;}
  if(e<be){be=e;bt=t;bm=m;bb=b;}}
 uint A=0u,B=0u;/* 24 bits each */for(int x=0;x<16;x++){int i=(x>>2)+((x&3)<<2);int d=v[i]-bb,q=1000,s=0;for(int k=0;k<4;k++){int n=EB[bt*4+k]*bm;int a=abs(d-n),c=abs(d-(-n-bm));if(a<q){q=a;s=k;}if(c<q){q=c;s=k+4;}}if(x<8)A|=uint(s)<<uint(21-3*x);else B|=uint(s)<<uint(21-3*(x-8));}
 return uvec2(uint(bb)|(uint(bm<<4|ET[bt])<<8)|((A>>16)<<16)|(((A>>8)&255u)<<24),(A&255u)|((B>>16)<<8)|(((B>>8)&255u)<<16)|((B&255u)<<24));}
const int MA[8]=int[8](2,5,9,13,18,24,33,47),MB[8]=int[8](8,17,29,42,60,80,106,183);
uint sw(uint x){return (x>>24)|((x>>8)&0xff00u)|((x<<8)&0xff0000u)|(x<<24);}
/* the coarse colour of a small patch: all three are rounded together, so a grey stays grey (its brightness is put right by the table) */
ivec3 near(vec3 a,float n){vec3 best=a;float be=1e9;float st=255./n;for(int k=-4;k<=4;k++){vec3 q=clamp(floor((a+float(k)*st*.125)/st+.5),0.,n);vec3 e=q*st-a;float m=dot(e,vec3(.3125,.5,.1875));vec3 c=e-m;float w=dot(c*c,vec3(2.,2.,1.3))+m*m*.12;if(w<be){be=w;best=q;}}return ivec3(best);}
/* colour, eight bytes */
uvec2 etc(ivec3 c[16]){int be=0x7fffffff;uvec2 best=uvec2(0u);
 for(int f=0;f<2;f++){vec3 a0=vec3(0.),a1=vec3(0.);for(int i=0;i<16;i++){int s=f==0?(i&3)>>1:i>>3;if(s==0)a0+=vec3(c[i]);else a1+=vec3(c[i]);}a0/=8.;a1/=8.;
  ivec3 q0=near(a0,31.),q1=near(a1,31.),d=q1-q0;uint H;ivec3 b0,b1;
  if(all(greaterThanEqual(d,ivec3(-4)))&&all(lessThanEqual(d,ivec3(3)))){H=uint(q0.r)<<27|uint(d.r&7)<<24|uint(q0.g)<<19|uint(d.g&7)<<16|uint(q0.b)<<11|uint(d.b&7)<<8|2u;b0=(q0<<3)|(q0>>2);b1=(q1<<3)|(q1>>2);}
  else{q0=near(a0,15.);q1=near(a1,15.);H=uint(q0.r)<<28|uint(q1.r)<<24|uint(q0.g)<<20|uint(q1.g)<<16|uint(q0.b)<<12|uint(q1.b)<<8;b0=q0*17;b1=q1*17;}
  int L[16];for(int i=0;i<16;i++){int s=f==0?(i&3)>>1:i>>3;ivec3 e=c[i]-(s==0?b0:b1);L[i]=(e.r*5+e.g*8+e.b*3)/16;}
  int T0=0,T1=0,E0=0x7fffffff,E1=0x7fffffff;for(int t=0;t<8;t++){int e0=0,e1=0;for(int i=0;i<16;i++){int l=abs(L[i]),e=min(abs(l-MA[t]),abs(l-MB[t]));e*=e;if((f==0?(i&3)>>1:i>>3)==0)e0+=e;else e1+=e;}if(e0<E0){E0=e0;T0=t;}if(e1<E1){E1=e1;T1=t;}}
  /* what is really lost, colour by colour */int E=0;uint M=0u;for(int i=0;i<16;i++){int s=f==0?(i&3)>>1:i>>3,t=s==0?T0:T1,l=abs(L[i]);bool big=abs(l-MB[t])<abs(l-MA[t]);int m=(big?MB[t]:MA[t])*(L[i]<0?-1:1);ivec3 r=clamp((s==0?b0:b1)+m,0,255)-c[i];E+=r.r*r.r+2*r.g*r.g+r.b*r.b;uint k=uint((i&3)*4+(i>>2));if(big)M|=1u<<k;if(L[i]<0)M|=1u<<(k+16u);}
  if(E<be){be=E;H|=uint(T0)<<5|uint(T1)<<2|uint(f);best=uvec2(sw(H),sw(M));}}
 return best;}`;
const FS=(k)=>`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;uniform sampler2D t;uniform int l;out highp uvec4 o;${BLOCK}
void main(){ivec2 b=ivec2(gl_FragCoord.xy)*4,z=textureSize(t,l)-1;int a[16];${k=='n'?'int g[16];':'ivec3 c[16];'}
 for(int i=0;i<16;i++){vec4 v=texelFetch(t,min(b+ivec2(i&3,i>>2),z),l)*255.+.5;${k=='n'?'a[i]=int(v.r);g[i]=int(v.g);':'a[i]=int(v.a);c[i]=ivec3(v.rgb);'}}
 o=uvec4(eac(a),${k=='n'?'eac(g)':'etc(c)'});}`;
/* two pictures become one: colour and height. or a height becomes the lean of the surface */
const FSJ=`#version 300 es
precision highp float;uniform sampler2D t,h;uniform vec2 r;uniform int m;uniform float k;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/r;if(m==0){o=vec4(texture(t,u).rgb,texture(h,u).r);return;}if(m==2){o=texture(t,u);return;}if(m==3){vec3 r=texture(h,u).rgb;float f=clamp(r.g,.02,.98);o=vec4(texture(t,u).rgb,r.b>.5?.51+f*.49:f*.49);return;}
 vec2 e=1./r;float a=texture(h,u-vec2(e.x,0.)).r,b=texture(h,u+vec2(e.x,0.)).r,c=texture(h,u-vec2(0.,e.y)).r,d=texture(h,u+vec2(0.,e.y)).r;vec3 n=normalize(vec3((a-b)*k,(c-d)*k,1.));o=vec4(n.xy*.5+.5,0.,1.);}`;
export class Squeeze{
  constructor(R){const g=this.g=R.getContext();this.R=R;this.ok=!!g.getExtension('WEBGL_compressed_texture_etc')&&!new URLSearchParams(location.search).has('raw');this.P={};const mk=(n,fs)=>{const p=g.createProgram();for(const [t,s] of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)}g.linkProgram(p);this.P[n]=p;return p};mk('j',FSJ);if(this.ok){mk('c',FS('c'));mk('n',FS('n'))}this.va=g.createVertexArray();this.fb=g.createFramebuffer();
    if(this.ok)for(const n of['c','n'])if(!g.getProgramParameter(this.P[n],g.LINK_STATUS)){console.log('squeeze',g.getProgramInfoLog(this.P[n]));this.ok=false}}
  begin(){const g=this.g;g.bindVertexArray(this.va);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.SCISSOR_TEST);g.disable(g.STENCIL_TEST);g.colorMask(true,true,true,true);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.pixelStorei(g.UNPACK_ALIGNMENT,4);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);g.bindBuffer(g.PIXEL_UNPACK_BUFFER,null)}
  end(){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,null);this.R.resetState()}
  up(b,mip){const g=this.g,t=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,b);if(mip)g.generateMipmap(g.TEXTURE_2D);for(const [k,v] of[[g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT]])g.texParameteri(g.TEXTURE_2D,k,v);return t}
  /** draws into a fresh square of the wanted size, with all its smaller copies */
  join(a,h,w,hh,m,k=2){const g=this.g,t=g.createTexture(),lv=Math.floor(Math.log2(Math.max(w,hh)))+1;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,lv,g.RGBA8,w,hh);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.viewport(0,0,w,hh);const p=this.P.j;g.useProgram(p);const L=n=>g.getUniformLocation(p,n);g.uniform1i(L('t'),0);g.uniform1i(L('h'),1);g.uniform2f(L('r'),w,hh);g.uniform1i(L('m'),m);g.uniform1f(L('k'),k);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,h||a);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,a||h);g.drawArrays(g.TRIANGLES,0,3);g.bindTexture(g.TEXTURE_2D,t);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_NEAREST);return t}
  /** all sizes of one picture as blocks. n: a surface lean, c: colour with one more channel */
  pack(t,w,h,kind){const g=this.g,p=this.P[kind],out=[];const lv=Math.floor(Math.log2(Math.max(w,h)))+1;const o=g.createTexture();const bw=Math.max(1,Math.ceil(w/4)),bh=Math.max(1,Math.ceil(h/4));g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,o);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32UI,bw,bh);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,o,0);g.useProgram(p);g.uniform1i(g.getUniformLocation(p,'t'),0);const ll=g.getUniformLocation(p,'l');g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST_MIPMAP_NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);
    for(let l=0;l<lv;l++){const W=Math.max(1,w>>l),H=Math.max(1,h>>l),x=Math.max(1,Math.ceil(W/4)),y=Math.max(1,Math.ceil(H/4));g.viewport(0,0,x,y);g.uniform1i(ll,l);g.drawArrays(g.TRIANGLES,0,3);const d=new Uint32Array(x*y*4);g.readPixels(0,0,x,y,g.RGBA_INTEGER,g.UNSIGNED_INT,d);out.push({data:new Uint8Array(d.buffer),width:W,height:H})}
    g.deleteTexture(o);return out}
  /** colour plus height of every surface, and their leans, as two stacks */
  stacks(L,S,an){const n=L.length,g=this.g,A=[],B=[];this.begin();L.forEach(([d,h],i)=>{const td=d&&this.up(d,d.width>S*1.4),th=h&&this.up(h,h.width>S*1.4);let a,b;if(!d){a=this.flat([255,255,255,128]);b=this.flat([128,128,255,255])}else{a=this.join(td,th,S,S,0);b=this.join(null,th,S,S,1,2.2*S/512)}
      const sz=d?S:4;if(this.ok){A.push(d?this.pack(a,sz,sz,'c'):null);B.push(d?this.pack(b,sz,sz,'n'):null)}else{A.push(d?this.read(a,S):null);B.push(d?this.read(b,S):null)}for(const t of[td,th,a,b])t&&g.deleteTexture(t);d&&d.close&&d.close();h&&h.close&&h.close()});this.end();
    const opt=(t,srgb)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=an;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;if(t.mipmaps)for(const m of t.mipmaps)m.data=null;if(t.image&&t.image.data)t.image.data=null};return t};
    if(!this.ok){const mk=(X,fill,s)=>{const D=new Uint8Array(S*S*4*n);X.forEach((x,i)=>{if(x)D.set(x,i*S*S*4);else for(let k=0;k<S*S;k++)D.set(fill,(i*S*S+k)*4)});const t=new THREE.DataArrayTexture(D,S,S,n);t.generateMipmaps=true;return opt(t,s)};return[mk(A,[255,255,255,128],1),mk(B,[128,128,255,255],0)]}
    const lv=A.find(x=>x).length;const mk=(X,f,blk,s)=>{const M=[];for(let l=0;l<lv;l++){const w=Math.max(1,S>>l),x=Math.max(1,Math.ceil(w/4)),b=x*x*16,D=new Uint8Array(b*n);X.forEach((q,i)=>{if(q)D.set(q[l].data,i*b);else for(let k=0;k<x*x;k++)D.set(blk,i*b+k*16)});M.push({data:D,width:w,height:w})}const t=new THREE.CompressedArrayTexture(M,S,S,n,f);t.generateMipmaps=false;return opt(t,s)};
    /* a plain block: white with middle height, and a level lean */const e8=v=>[v,0x1d,0x92,0x49,0x24,0x92,0x49,0x24];return[mk(A,THREE.RGBA_ETC2_EAC_Format,[...e8(128),0xf8,0xf8,0xf8,0x02,0,0,0xff,0xff],1),mk(B,THREE.RG11_EAC_Format,[...e8(128),...e8(128)],0)]}
  flat(c){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(c));return t}
  read(t,S){const g=this.g;g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);const d=new Uint8Array(S*S*4);g.readPixels(0,0,S,S,g.RGBA,g.UNSIGNED_BYTE,d);return d}
  /** one picture for a figure or for the light. size: largest side */
  tex(b,{srgb=false,lean=false,size=4096,an=4,wrap=THREE.ClampToEdgeWrapping,raw=false,extra=null}={}){let w=b.width,h=b.height;const k=Math.min(1,size/Math.max(w,h));w=Math.max(4,Math.round(w*k/4)*4);h=Math.max(4,Math.round(h*k/4)*4);let t;
    if(this.ok&&!raw){const g=this.g;this.begin();const s=this.up(b,k<.7);const x=extra&&this.up(extra,extra.width>w*1.4);const j=this.join(s,x,w,h,x?3:2);if(x){g.deleteTexture(x);extra.close&&extra.close()}const M=this.pack(j,w,h,lean?'n':'c');g.deleteTexture(s);g.deleteTexture(j);this.end();b.close&&b.close();t=new THREE.CompressedTexture(M,w,h,lean?THREE.RG11_EAC_Format:THREE.RGBA_ETC2_EAC_Format);t.minFilter=THREE.LinearMipmapLinearFilter;t.onUpdate=()=>{t.onUpdate=null;for(const m of t.mipmaps)m.data=null}}
    else if(extra){const g=this.g;this.begin();const s=this.up(b,k<.7),x=this.up(extra,true),j=this.join(s,x,w,h,3);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,j,0);const D=new Uint8Array(w*h*4);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,D);for(const q of[s,x,j])g.deleteTexture(q);this.end();t=new THREE.DataTexture(D,w,h);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.onUpdate=()=>{t.onUpdate=null;t.image.data=null}}
    else{t=new THREE.Texture(b);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.onUpdate=()=>{t.onUpdate=null;b.close&&b.close()}}
    t.flipY=false;t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=wrap;t.anisotropy=an;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.needsUpdate=true;return t}
}
