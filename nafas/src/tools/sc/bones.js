// هيكل العظام فوق اللاعب بست حركات، بنفس طريقة strip.js
const CW=400,CHH=380; const cv=document.createElement('canvas'); cv.width=1200; cv.height=760; cv.style.cssText='position:fixed;left:0;top:0;width:1200px;height:760px;z-index:99999'; const cx=cv.getContext('2d'); document.body.append(cv);
const RR=__view.r.render.bind(__view.r); let on=0; __view.r.render=(...q)=>{ if(on) RR(...q); };
__t.start(0,4,1); const S=__t.S,me=__t.me; S.plane.on=0; S.o.free=1; for(const a of S.A) if(a.bot){a.dummy=1;a.mode='ground';a.x=500;a.z=500;a.y=-5;a.alive=0;}
let X=-10,Z=25,Y=1.55;
const put=()=>{me.mode='ground';me.x=X;me.z=Z;me.y=__W.ground(X,Z,99);me.rx=undefined;me.vx=me.vz=me.vy=0;me.air=0;me.in.jump=0;me.act=null;}; me.guns=[{k:'ar',n:30,sc:'rds'},null,null];me.cur=0;me.vest=null;me.pack=0;me.helm=null;
const PA=[-1,0,1,2,3,0,5,6,7,0,9,10,11,11,12,14,15,13,17,18,11,20]; for(let f=0;f<10;f++) for(let j=0;j<3;j++) PA.push(j?22+f*3+j-1:(f<5?16:19));
const shot=(i,an,d,hh,ly,fov,big)=>{ const s=Math.sin(Y+an),c=Math.cos(Y+an), T=big||[me.rx,me.ry_+ly,me.rz], p=[T[0]+s*d,(big?T[1]:me.ry_)+hh,T[2]+c*d]; on=1; __view.frame(S,me,0,{yaw:__t.look.yaw,pitch:__t.look.pitch||0,cam:{p,l:T,sh:0},fov}); on=0; const g=document.querySelector('#c'),h=g.height,w=h*CW/CHH,x0=i%3*CW,y0=(i/3|0)*CHH; cx.drawImage(g,(g.width-w)/2,0,w,h,x0,y0,CW,CHH); cx.fillStyle='rgba(8,14,20,.34)'; cx.fillRect(x0,y0,CW,CHH); const C=__view.cam; C.updateMatrixWorld(); const pj=q=>{const v=C.position.clone().set(q[0],q[1],q[2]).project(C); return [x0+CW/2+v.x*g.width/2*CHH/h, y0+CHH/2-v.y*CHH/2];}; const J=PA.map((_,k)=>pj(me.rig.j(k)));
 cx.save(); cx.beginPath(); cx.rect(x0,y0,CW,CHH); cx.clip(); cx.lineCap='round'; for(let k=1;k<PA.length;k++){ const a=J[k],b=J[PA[k]]; cx.strokeStyle=k>21?'#ffd27a':'#7fe3ff'; cx.lineWidth=k>21?(big?4:1.4):(big?5:3); cx.beginPath(); cx.moveTo(...a); cx.lineTo(...b); cx.stroke(); } const hd=pj(me.rig.at(21,[0,.17,.02])); cx.strokeStyle='#7fe3ff'; cx.lineWidth=big?5:3; cx.beginPath(); cx.moveTo(...J[21]); cx.lineTo(...hd); cx.stroke(); for(let k=0;k<PA.length;k++){ cx.fillStyle='#fff'; cx.beginPath(); cx.arc(...J[k],k>21?(big?5:1.6):(big?6:4),0,7); cx.fill(); } cx.restore(); };
const go=(joy,run,st,aim,pit=0)=>{ __t.joy=[0,0];__t.run=0;__t.ads=0;me.aimT=0;put();S.setStance(me,st);__t.look.yaw=Y;__t.look.pitch=pit;adv(1.2,.05);__t.joy=joy;__t.run=run;if(aim){me.aimT=1e9;__t.ads=aim>1?1:0;} };
go([0,1],1,0,0); adv(1.42,.0333); shot(0,-Math.PI/2,4.2,1.0,.95,30);
go([0,1],0,0,1); adv(1.31,.0333); shot(1,-Math.PI/2+.5,4.2,1.1,.92,30);
go([0,0],0,1,2,.12); adv(1.2,.0333); shot(2,-Math.PI/2+.35,3.6,.9,.62,28);
go([0,1],0,0,0); me.guns[0].n=4; me.inv={a556:90}; adv(.6,.0333); S.reload(me); adv(1.05,.0333); shot(3,-Math.PI/2+.75,3.4,1.25,1.12,28);
go([0,0],0,2,1); adv(1.6,.0333); shot(4,-Math.PI/2+.4,3.6,.95,.28,26);
go([0,0],0,0,2); adv(1.2,.0333); { const a=me.rig.j(16),b=me.rig.j(19); shot(5,-Math.PI/2-.2,1.05,.1,0,30,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]); }
await snap('bones');
