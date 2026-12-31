// الغلاف: أقرب ومن تحت، ومظلات بالسما ودخان أحمر ورا
__t.start(0,4,0); const S=__t.S,me=__t.me; S.o.free=1; document.querySelector('#hud').style.display='none'; for(const a of S.A) if(a.bot){a.dummy=1;a.mode='ground';a.x=300;a.z=300;a.y=-3;}
const L=__W.homes.filter(h=>/house|apt/.test(h.t)&&h.b&&h.b.wp); const B=S.A.filter(a=>a.bot), m2=B[0]; const sun=Math.atan2(-.62,.58); m2.tag='l'; m2.team=0; m2.rig=null; const F=(a,x,z)=>{a.mode='ground';a.x=x;a.z=z;a.y=__W.ground(x,z,99);a.rx=undefined;a.vx=a.vz=a.vy=0;};
const C=L.map(h=>{const o=h.b.wp(0,0,h.d/2+9),y=Math.atan2(o[0]-h.x,o[2]-h.z);return {h,o,y,s:Math.cos(y-sun)}}).filter(c=>c.s>.75&&__W.slope(c.o[0],c.o[2])<.2&&!__W.slide({x:c.o[0],z:c.o[2]},1.6,__W.ground(c.o[0],c.o[2],99)+.4,__W.ground(c.o[0],c.o[2],99)+1.8));
const c=C[3], {o,y}=c, cx=Math.cos(y), sx=Math.sin(y); let k=0; for(const [d,h,ly,f,side] of [[2.5,.95,1.42,46,.0],[2.1,1.15,1.46,50,.35],[2.9,.75,1.5,44,-.2]]){ F(me,o[0]+cx*.46,o[2]-sx*.46); F(m2,o[0]-cx*.46,o[2]+sx*.46); me.guns=[{k:'ar',n:30,sc:'rds'},{k:'sniper',n:5},null]; me.cur=0; me.vest={l:2,d:200}; me.pack=2; m2.guns=[{k:'smg',n:30},{k:'ak',n:30},null]; m2.cur=0; m2.vest={l:1,d:90}; m2.pack=1; __t.look.yaw=y-.36; __t.look.pitch=0;
 // مظلات بالسما: يمين وشمال
 const PP=[[-9,15,34],[13,22,46],[-20,27,60],[24,14,40],[3,30,70],[-30,17,52]]; PP.forEach(([u,v,w],i)=>{const a=B[i+1]; a.mode='chute'; a.cht=-9; a.x=o[0]+cx*u-sx*w; a.z=o[2]-sx*u-cx*w; a.y=me.y+v; a.vx=a.vz=0; a.vy=-6; a.yaw=y+i; a.rx=undefined; a.dummy=1; a._y=a.y;});
 S.plane.on=1; S.plane.x=o[0]-sx*150+cx*46; S.plane.z=o[2]-cx*150-sx*46; S.plane.y=me.y+72; S.plane.v=0;
 for(let i=0;i<26;i++){ m2.yaw=y+.34; PP.forEach((p,i)=>{const a=B[i+1]; a.y=a._y; a.mode='chute';}); __t.tick(.05);} 
 const e=[o[0]+sx*d+cx*side,me.y+h,o[2]+cx*d-sx*side]; for(let j=0;j<3;j++)__view.frame(S,me,.016,{yaw:__t.look.yaw,pitch:0,cam:{p:e,l:[o[0],me.y+ly,o[2]],sh:0},fov:f}); await snap('cw'+k++); }
