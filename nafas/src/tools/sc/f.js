// انفجار، قوس القنبلة، نط عن حيط، سباحة، صندوق ميت، موت، إمداد
__t.start(0,5,1); const S=__t.S,me=__t.me; S.plane.on=0; for(const a of S.A) if(a.bot){a.dummy=1;a.mode='ground';a.x=300;a.z=300;a.y=-3;}
const put=(x,z)=>{me.mode='ground';me.x=x;me.z=z;me.y=__W.ground(x,z,99);me.rx=undefined;me.vx=me.vz=me.vy=0;}; let X=0,Z=0; for(let k=0;k<4000;k++){X=(k*37%500)-250;Z=(k*91%500)-250; if(__W.terr(X,Z)>4&&!__W.slide({x:X,z:Z},6,__W.terr(X,Z)+.3,__W.terr(X,Z)+2))break;} put(X,Z);
me.guns=[{k:'ar',n:30},null,null]; me.cur=0; me.inv={frag:2,smoke:1}; me.vest={l:2,d:200}; __t.look.yaw=1; __t.look.pitch=.1; adv(.6); __t.nade=1; adv(.5); await snap('f1'); __t.nade=0; S.throwN(me,'frag'); adv(.5); await snap('f2');
const Y=1,b=[X+Math.sin(Y)*12,0,Z+Math.cos(Y)*12]; b[1]=__W.ground(b[0],b[2],99)+.1; S.boom({x:b[0],y:b[1],z:b[2],a:me}); adv(.066); await snap('f3'); adv(.4); await snap('f4');
// حيط
let w=null; for(const h of __W.homes){} me.hp=100; const t0=S.A.find(a=>a.bot); t0.x=me.x+Math.sin(Y)*5;t0.z=me.z+Math.cos(Y)*5;t0.y=__W.ground(t0.x,t0.z,99);t0.rx=undefined;t0.guns=[{k:'dmr',n:10,sc:'scope4'},{k:'smg',n:20},null];t0.cur=0;t0.pack=2;t0.helm={l:3,d:200};t0.vest={l:3,d:200};t0.inv={a762:60,medkit:1,frag:2}; adv(.3); __t.look.pitch=-.1; adv(.1); await snap('f5'); S.damage(t0,300,me,'ar',0,[Math.sin(Y),0,Math.cos(Y)],5); adv(.35); await snap('f6'); adv(1.6); await snap('f7');
// سباحة
let r=0; for(r=300;r<590;r+=3) if(__W.terr(0,r)<-2.2)break; put(0,r); me.y=-1; __t.look.yaw=.4; __t.joy=[0,1]; adv(1.5); await snap('f8'); log('swim',me.swim,me.y); __t.joy=[0,0]; put(X,Z); adv(.5); S.airdrop(); const d=(S.drop||S.air||[])[0]||S.drop; log(JSON.stringify(d).slice(0,200));
S.damage(me,300,t0,'dmr',0,[Math.sin(2),0,Math.cos(2)],5); adv(.3); await snap('f9'); adv(1.6); await snap('f10');
