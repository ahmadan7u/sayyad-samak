// شعر لولو من قدام وورا، بالعدة وبلا عدة، وهي بتركض
document.querySelector('#menu').style.display='none'; adv(1); const S=__t.S,me=__t.me; const cv=document.createElement('canvas'); cv.width=1200; cv.height=760; cv.style.cssText='position:fixed;left:0;top:0;width:1200px;height:760px;z-index:99999'; const cx=cv.getContext('2d'); document.body.append(cv); const g=document.querySelector('#c'); const sun=__view.sunYaw??Math.atan2(-.62,.58);
const X=me.x+6,Z=me.z+3; me.x=X;me.z=Z;me.y=__W.ground(X,Z,99);me.rx=undefined; me.yaw=sun+.5; __t.look.yaw=me.yaw; me.tag='l'; let i=0;
const RR=__view.r.render.bind(__view.r); let on=0; __view.r.render=(...q)=>{ if(on) RR(...q); };
// منبطحة وواطية وبالهوا
cx.fillStyle='#456'; cx.fillRect(0,0,1200,760); i=0; me.vx=me.vz=0; me.sprint=0;
for(const [gear,st,an,d,hh] of [[0,1,Math.PI/2+.2,2.2,.8],[0,2,Math.PI/2+.4,2.3,.4],[1,2,Math.PI-.7,2.5,.9],[1,1,Math.PI-.7,2.3,1.1],[0,0,Math.PI/2+.4,2.1,1.45],[0,0,Math.PI,2.1,1.45]]){ me.rig=null; me.stance=st; me.vest=gear?{l:2,d:200}:null; me.pack=gear?1:0; me.helm=null; me.rx=X;me.ry_=me.y;me.rz=Z; const run=i>3; if(run){ me.vx=Math.sin(me.yaw)*6.3; me.vz=Math.cos(me.yaw)*6.3; me.sprint=1; } else me.vx=me.vz=me.sprint=0;
on=0; for(let k=0;k<30;k++) __view.frame(S,me,.04,{yaw:me.yaw,pitch:0,cam:{p:[X,me.y+1.5,Z+2],l:[X,me.y+1.4,Z],sh:0},fov:20}); const y=me.yaw+an, s=Math.sin(y),c=Math.cos(y); on=1; __view.frame(S,me,.001,{yaw:me.yaw,pitch:0,cam:{p:[X+s*d,me.y+hh,Z+c*d],l:[X,me.y+(st===2?.25:st===1?.85:1.25),Z],sh:0},fov:34}); const h=g.height; const w=h*400/380; cx.drawImage(g,(g.width-w)/2,0,w,h,(i%3)*400,(i/3|0)*380,400,380); i++; }
await snap('hp'+(new URLSearchParams(location.search).get('q')));
