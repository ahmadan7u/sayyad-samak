// بحر، سباحة، ميت، قوس، جوا بيت مع أغراض
__t.start(0,5,1); const S=__t.S,me=__t.me; S.plane.on=0; for(const a of S.A) if(a.bot){a.dummy=1;a.mode='ground';a.x=300;a.z=300;a.y=-3;}
const put=(x,z,y=99)=>{me.mode='ground';me.x=x;me.z=z;me.y=__W.ground(x,z,y);me.rx=undefined;me.vx=me.vz=me.vy=0;}; me.guns=[{k:'ar',n:30},null,null]; me.cur=0; me.inv={frag:2}; 
let r=0; for(r=300;r<590;r+=1) if(__W.terr(0,r)<1.6)break; put(0,r-1); __t.look.yaw=.4; __t.look.pitch=-.3; adv(1);  for(;r<590;r++) if(__W.terr(0,r)<-2.2)break; put(0,r); me.y=-1; __t.joy=[0,1]; adv(1.5); log('hip',me.rig.j(0),'head',me.rig.j(5),me.y,me.ry_); __t.look.yaw+=3; __t.look.pitch=0; adv(1);  __t.joy=[0,0]; put(-60,-20); __t.nade=1; __t.look.pitch=.2; adv(.6);
