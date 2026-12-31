// صعوبة: "إنسان عادي" مبرمج (ردة فعل .55 ث، تصويب متوسط ثابت بكل المستويات) ضد 50 كمبيوتر. node bal.mjs lv from to   (LOG=1 تفاصيل، RE/ER = ردة الفعل والتصويب)
import {World} from '../src/world.js'; import {Sim} from '../src/sim.js'; import {think} from '../src/bots.js'; const lv=+process.argv[2], a0=+process.argv[3], a1=+process.argv[4]; const W=new World(1); const out=[]; const E=process.env;
for(let seed=a0;seed<a1;seed++){ const S=new Sim(W,seed,{lv}); S.fill(51); const me=S.A[7]; me.bot=0; me.human=1; me.sk=+(E.HS??.6); me.K={re:+(E.RE??.55),er:+(E.ER??2.6),tr:4.2,bu:.9}; let lt=0, got=0;
 for(let i=0;i<60*600&&!S.over&&me.alive;i++){ if(me.mode==='plane'){ if(S.t>me.jt) S.jump(me); } else think(S,me,1/60); S.step(1/60); if(!got&&me.guns.some(g=>g)) got=S.t; if(E.LOG&&S.t-lt>10){ lt=S.t; console.log(S.t|0,me.mode,'hp',me.hp|0,'pos',me.x|0,me.z|0,'guns',me.guns.map(g=>g?g.k+g.n:'-').join(','),'shots',me.shots,'kills',me.kills,'alive',S.alive(),me.ai&&me.ai.kind,'see',me.ai&&me.ai.see); } S.evs.length=0; }
 out.push([me.alive?1:me.rank,me.kills,(me.alive?S.t:me.dieT)|0,me.lastK||'',me.shots,me.dmg|0,got|0]); }
console.log(JSON.stringify(out));
