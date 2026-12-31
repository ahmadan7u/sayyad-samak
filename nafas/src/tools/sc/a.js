adv(.5); await snap('a0'); __t.start(0,5,1); adv(3); await snap('a1'); fast(10); __t.act; __t.S.jump(__t.me); adv(2); await snap('a2');
const S=__t.S,me=__t.me; S.t+=0; let i=0; me.in.jump=0; while(me.mode!=='ground'&&i++<4000){me.in.z=0;S.step(1/60);if(!me.alive)break;} log(me.mode,me.hp,me.x,me.y,me.z,S.t); adv(1); await snap('a3');
