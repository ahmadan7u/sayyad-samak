// نجاح تمريرات فريق الكمبيوتر حسب نوعها: node pt.mjs diff (كمبيوتر ضد كمبيوتر)
const {Sim}=await import('/tmp/sim.mjs');const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const df=+process.argv[2],R={},spell=[];let min=0,g=0,sh=0,turn=0,tn=0,fw=0;
for(let m=0;m<5;m++){const s=new Sim({half:120,teams:[{diff:df},{diff:df}],humans:[],rng:mul(m*31+7)});for(const n of ['through','loft','pass','cross','ground']){const o=s[n].bind(s);s[n]=(...a)=>{const k=s.cur;s.cur=k||n;const p=a[0];if(!k){s.nxt=n;const q=n==='pass'?a[1]:null;s.mg=q?s.safe(p.team,p.x,p.z,q.x+q.vx*.5,q.z+q.vz*.5):null}o(...a);s.cur=k}}
s.start();let act=null,ht=-1,h0=0,np=0,G=0;const hd={};while(s.ph!=='full'&&G++<90000){const k0=s.lastK;s.step();if(s.ph==='half')s.second();if(s.ph==='replay')s.skip();
if(s.lastK!==k0&&s.lastK&&['pass','loft','cross'].includes(s.lastK.type)&&s.nxt){act={n:s.nxt,team:s.lastK.team,by:s.lastK.by,mg:s.mg};s.nxt=null}
if(act&&(s.own>=0&&s.own!==act.by||s.ph==='dead')){const k=act.n+(act.mg!==null?(act.mg<.05?'<.05':act.mg<.3?'<.3':'+'):'');const r=R[k]=R[k]||[0,0];r[0]++;if(s.own>=0&&(s.own>10?1:0)===act.team)r[1]++;act=null}
if(s.ph==='play'){min+=1/3600;const t=s.own>=0?(s.own>10?1:0):ht;if(t!==ht){if(ht>=0)spell.push(s.t-h0);ht=t;h0=s.t}}else ht=-1;
if(G%6===0&&s.ph==='play')for(const p of s.P)if(p.k&&p.i!==s.own){const v=Math.hypot(p.vx,p.vz);if(v>1.5){const a=Math.atan2(p.vx,p.vz);if(hd[p.i]!==undefined&&Math.abs(Math.atan2(Math.sin(a-hd[p.i]),Math.cos(a-hd[p.i])))>1)turn++;hd[p.i]=a;tn+=.1/60}else delete hd[p.i]}
}g+=s.score[0]+s.score[1];sh+=s.stats[0].shots+s.stats[1].shots}
console.log('diff',df,Object.entries(R).map(([k,v])=>k+' '+v[1]+'/'+v[0]).join('  '),'| spell',(spell.reduce((a,b)=>a+b,0)/spell.length).toFixed(1),'goals',g/5,'shots',sh/5,'sharp turns/min/player',(turn/tn).toFixed(1));
