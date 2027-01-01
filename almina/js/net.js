/* every file comes through here, so that the bar on the first screen shows what has really arrived */
export const net={got:0,all:0,on:null};
async function raw(u){const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);if(!r.body||!r.body.getReader){const b=await r.arrayBuffer();net.got+=b.byteLength;net.on&&net.on(net.got);return[new Uint8Array(b)]}const rd=r.body.getReader(),L=[];for(;;){const {done,value}=await rd.read();if(done)break;L.push(value);net.got+=value.length;net.on&&net.on(net.got)}return L}
async function get(u){for(let k=0;;k++){const was=net.got;try{return await raw(u)}catch(e){net.got=was;if(k>3)throw e;await new Promise(r=>setTimeout(r,600*(k+1)))}}}
/* on the phone all of it lies in a few parts that come side by side; a part that has come once stays on the phone */
let all=null;const PK=()=>window.PACK;
async function part(p){let c=null;try{c=await caches.open('harbor');const r=await c.match(p.n);if(r){const b=new Uint8Array(await r.arrayBuffer());if(b.length===p.s){net.got+=b.length;net.on&&net.on(net.got);return b}}}catch(e){}
  const b=new Uint8Array(await new Blob(await get(p.n)).arrayBuffer());if(b.length!==p.s)throw new Error('part '+p.n);if(c)try{await c.put(p.n,new Response(b.slice().buffer))}catch(e){}return b}
async function pack(){const P=PK(),a=new Uint8Array(P.parts.reduce((x,p)=>x+p.s,0));let o=0;const L=P.parts.map(p=>{const q={p,o};o+=p.s;return q});await Promise.all([0,1,2].map(async()=>{let q;while(q=L.shift())a.set(await part(q.p),q.o)}));try{const c=await caches.open('harbor');for(const k of await c.keys())if(!P.parts.some(p=>k.url.endsWith(p.n)))c.delete(k)}catch(e){}return a}
export const blob=async u=>{const P=PK(),k=P&&P.map[u.replace(/^\.\//,'')];if(k){const a=await(all||(all=pack()));return new Blob([a.subarray(k[0],k[0]+k[1])])}return new Blob(await get(u))};
/** all is in place: give the parcel back */
export const done=()=>{all=null};
export const json=async u=>JSON.parse(await(await blob(u)).text());
/** z: how it is packed */
export const buffer=async(u,z)=>{const b=await blob(u);return z?new Response(b.stream().pipeThrough(new DecompressionStream(z))).arrayBuffer():b.arrayBuffer()};
/** ts: small phones take the pictures of the figures smaller */
export const cfg={hero:2048,folk:1024,sq:null};
export const bitmap=async(u,flip)=>createImageBitmap(await blob(u),{colorSpaceConversion:'none',premultiplyAlpha:'none',...(flip?{imageOrientation:'flipY'}:{})});
/** numbers written as steps from one to the next, low and high bytes apart */
export function unstep(U,o,n,T,s){const b=T.BYTES_PER_ELEMENT,N=n/s,out=new T(n);if(b==1){for(let c=0;c<s;c++){let v=0,k=o+c*N;for(let i=c;i<n;i+=s){const z=U[k++];v=(v+((z>>1)^-(z&1)))&255;out[i]=v}}}
  else if(b==2){for(let c=0;c<s;c++){let v=0,k=o+c*2*N;for(let i=c;i<n;i+=s,k++){const z=U[k]|U[k+N]<<8;v=(v+((z>>1)^-(z&1)))&65535;out[i]=v}}}
  else{/* corners of triangles: how far below the newest one */let hw=0;for(let i=0;i<n;i++){const z=U[o+i]|U[o+n+i]<<8|U[o+2*n+i]<<16;const v=hw-z;out[i]=v;if(!z)hw++}}return out}
