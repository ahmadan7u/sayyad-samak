// فحص قلب اللعبة بدون رسم
import {buildSync} from '/tmp/three/node_modules/esbuild/lib/main.js'; buildSync({entryPoints:['/home/user/koora/src/sim.js'],outfile:'/tmp/sim.mjs',format:'esm',bundle:true});
const {Sim,DT,FL}=await import('/tmp/sim.mjs?'+Date.now()); const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const N=+process.argv[2]||10,da=+(process.argv[3]??2),db=+(process.argv[4]??2);let T={g:0};const A=[0,1].map(()=>({}));let ph={},evc={},t0=Date.now(),steps=0,bad=0;
for(let m=0;m<N;m++){const s=new Sim({half:120,teams:[{diff:da},{diff:db}],humans:[],rng:mul(m+1)});s.start();let le=0,guard=0,lastph='',pht=0;
 while(s.ph!=='full'&&guard++<60*900){s.step();steps++;if(s.ph==='half'&&s.pt>.2)s.second();if(s.ph==='goal'&&s.pt>4||s.ph==='replay')s.skip();ph[s.ph]=(ph[s.ph]||0)+DT;for(const e of s.evs)if(e[0]>le){le=e[0];evc[e[1]]=(evc[e[1]]||0)+1}
  if(!Number.isFinite(s.b.x+s.b.y+s.b.z+s.P.reduce((a,p)=>a+p.x+p.z+p.h,0))){console.log('NaN',m,s.ph,s.kind,s.t);bad++;break}}
 if(s.ph!=='full'){console.log('STUCK',m,s.ph,s.kind,s.clock,s.b);bad++}
 console.log(m,s.score.join('-'),s.goals.map(g=>g[2]+(g[3]?'og':'')).join(','));for(const t of [0,1])for(const k in s.stats[t])A[t][k]=(A[t][k]||0)+s.stats[t][k]/N;T.g+=(s.score[0]+s.score[1])/N}
console.log('goals/match',T.g.toFixed(2),'ms/step',((Date.now()-t0)/steps).toFixed(4),'bad',bad);for(const a of A)console.log(Object.fromEntries(Object.entries(a).map(([k,v])=>[k,+v.toFixed(1)])));console.log(evc);console.log(Object.fromEntries(Object.entries(ph).map(([k,v])=>[k,(v/N).toFixed(0)])));
