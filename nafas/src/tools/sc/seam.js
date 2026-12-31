// درزات الحيطان من قريب
const q=__t.view.q, R=__view.r, rend=R.render, W=__W; __t.start(0,4,0); const S=__t.S,me=__t.me,L=__t.look; S.plane.on=0; S.o.free=1; for(const a of S.A) if(a.bot){a.dummy=1;a.mode='ground';a.x=500;a.z=500;a.y=-5;a.alive=0;} me.mode='ground'; me.alive=true;
const go=(t,dt=1/30)=>{R.render=()=>{};const n=Math.round(t/dt);for(let i=0;i<n;i++)__t.tick(dt);R.render=rend;__t.tick(.0166);};
const h=W.homes.find(h=>/house|apt/.test(h.t)&&h.b&&h.w>7), c=h.b.c, s=h.b.s; const P=(lx,ly,lz)=>[h.x+lx*c+lz*s, h.b.y+ly, h.z-lx*s+lz*c];
me.x=h.x+s*(h.d/2+4); me.z=h.z+c*(h.d/2+4); me.y=W.ground(me.x,me.z,99); go(.3); document.getElementById('hud').style.display='none';
log('home',h.t,h.w,h.d,h.b.y, 'faces', W.blocks.length);
const cam=(p,l,f)=>{__t.cam={p,l,sh:0};};
const cs=[[0,2.2,4.0],[2.6,2.0,2.5],[-2.6,1.2,1.6],[1.2,.8,1.2]]; let i=0;
for(const [x,y,d] of cs){ const p=P(x,y,h.d/2+d), l=P(x,y,h.d/2); __view.cam.position.set(...p); const o=__view.camera; __view.camera=function(S,m,dt,oo){ return o.call(this,S,m,dt,{...oo,cam:{p,l,sh:0},fov:55}); }; __t.tick(.0166); __t.tick(.0166); await snap('s'+(i++)+'_'+q); __view.camera=o; }
