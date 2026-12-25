// فحص الحارس: 600 تسديدة من أماكن مختلفة لكل مستوى. node gk.mjs diff [human]
const {Sim,DT,FL}=await import('/tmp/sim.mjs');const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const df=+process.argv[2],R={};let wrong=0,dives=0,still=0,goals=0,shots=0,late=0;
for(let i=0;i<600;i++){const r=mul(i+5),s=new Sim({half:9999,teams:[{diff:df},{diff:df}],humans:[{id:'h',team:0,cap:9}],rng:r});const dist=[8,13,18,24][i%4],z=(r()-.5)*dist*1.3;const gz=0;s.train({9:[FL-dist,z,1.57],11:[51,0,-1.57]},FL-dist+.6,z,9);const g=s.P[11];for(let k=0;k<50;k++)s.step();const pos=[g.x,g.z];
s.humanKick(s.H[0],s.P[9],'S',.25+r()*.5);let act='',y=0,w=0,hit='wide',n=0,dz0=null;while(n++<200){s.step();if(s.shot&&dz0===null){dz0=s.shot.z;w=s.shot.on}if(!act&&g.act){act=g.act;y=g.dz||0;}if(s.tr.goal){hit='goal';break}if(s.hands&&s.own===11||s.evs.some(e=>e[1]==='save'||e[1]==='catch')){hit='save';break}if(s.tr.out)break}
if(!w&&hit==='wide')hit='off';const K=dist+'m';(R[K]??={goal:0,save:0,wide:0,off:0})[hit]++;shots++;if(hit==='goal'){goals++;if(!act)still++;if(act.startsWith('dive')&&Math.sign(y)!==Math.sign(dz0-pos[1]))wrong++}if(act)dives++}
console.log('diff',df,R,{goals,'goals with keeper frozen':still,'dived wrong way':wrong});
