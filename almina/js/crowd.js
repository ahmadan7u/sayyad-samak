/* life in the harbor: sellers, buyers, friends who talk, people with loads, old men at their tea. They notice him, step aside, and run when it gets dangerous */
import * as THREE from 'three';
import {person,applyPose} from './anim.js';
import {make} from './poses.js';
import {PLACES} from './body.js';
import {load} from './loads.js';
export {load};
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=THREE.Quaternion,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const UP=V(0,1,0),RX=V(1,0,0),q0=new Q(),q1=new Q(),q2=new Q(),t0=V(),t1=V(),t2=V(),EU=new THREE.Euler();
const SIT={y:.42,hip:[-.05,0,0],sp:.05,neck:[.06,0,0],head:[.04,0,0],LA:[[.16,-.93,.30],[-.12,-.34,.93],[0,0,0],0],RA:[[.16,-.93,.30],[-.12,-.34,.93],[0,0,0],0],LL:[[.22,-.16,.97],[.04,-.99,-.08],0],RL:[[.20,-.16,.97],[.02,-.97,.16],0]};
const C=(r,g,b,a=.85)=>[r,g,b,a];
/* [kind, act, x, z, yaw, more]. x to the east, z minus is toward the sea */
export const CAST=[
 // sellers behind their benches
 ['vendor','sell',-15.1,-40.62,Math.PI,{}],['gent','sell',-11.35,-40.62,Math.PI,{id:'gen',dye:[C(0.187,0.240,0.310),C(0.292,0.065,0.047,0)]}],['seller','sell',-7.85,-40.62,Math.PI,{id:'um'}],['vendor','sell',-4.5,-40.62,Math.PI,{dye:[C(0.292,0.187,0.135),C(0.100,0.117,0.170)]}],
 ['fisher','sell',-13.25,-46.55,0,{}],['lady','sell',-9.65,-46.55,0,{dye:[C(0.292,0.100,0.100),C(0.537,0.462,0.350)]}],['porter','sell',-6.05,-46.55,0,{dye:[C(0.240,0.187,0.135),C(0.187,0.187,0.187,0)]}],['seller','sell',14.15,-40.62,Math.PI,{dye:[C(0.135,0.205,0.222),C(0.512,0.425,0.287)]}],
 ['vendor','stand',1.62,-9.72,-1.9,{dye:[C(0.262,0.249,0.225),C(0.152,0.100,0.073)],id:'abu'}],['elder','sell',-1.62,-24.45,1.35,{far:1}],
 // buyers in the lane
 ['lady','buy',-14.4,-42.72,.1,{}],['elder','buy',-7.2,-42.75,-.12,{dye:[C(0.387,0.374,0.350,.6),C(0.187,0.187,0.187,0)]}],['granny','buy',-4.9,-42.72,.15,{id:'ros'}],['gent','buy',-12.6,-44.45,Math.PI-.2,{}],['seller','buy',-9.1,-44.42,Math.PI+.1,{dye:[C(0.100,0.170,0.135),C(0.387,0.337,0.262)]}],
 // friends
 ['fisher','talk',-17.6,-44.2,1.2,{dye:[C(0.117,0.152,0.222),C(0.327,0.100,0.065)]}],['vendor','talk',-16.7,-43.8,-1.95,{dye:[C(0.312,0.275,0.212),C(0.222,0.187,0.152)]}],['granny','talk',-1.7,-47.6,.6,{dye:[C(0.065,0.065,0.082,.4),C(0.575,0.524,0.462)]}],['lady','talk',-1.05,-46.9,-2.4,{dye:[C(0.170,0.117,0.240),C(0.187,0.240,0.292)]}],['gent','talk',3.6,-47.2,2.2,{dye:[C(0.327,0.275,0.205),C(0.292,0.065,0.047,0)]}],['fisher','talk',4.35,-47.85,-.95,{}],
 // tea in front of the houses
 ['elder','sit',7.4+.68*Math.cos(.4),-(42.6+.68*Math.sin(.4)),[7.4,-42.6],{}],['gent','sit',7.4+.68*Math.cos(2.5),-(42.6+.68*Math.sin(2.5)),[7.4,-42.6],{dye:[C(0.170,0.152,0.143),C(0.292,0.065,0.047,0)]}],['fisher','sit',10+.68*Math.cos(.9),-(43.1+.68*Math.sin(.9)),[10,-43.1],{dye:[C(0.187,0.240,0.205),C(0.100,0.100,0.100)]}],
 // at home up the stairs
 ['elder','sit',-6.52,-8.2,Math.PI/2+.12,{id:'rab',y:3.25,room:6,dye:[C(0.327,0.300,0.262),C(0.187,0.187,0.187,0)]}],
 // the upper square
 ['vendor','sell',-18.18,27.2,Math.PI/2,{y:3,dye:[C(0.205,0.170,0.240),C(0.312,0.275,0.212)]}],['lady','sell',-18.18,31.2,Math.PI/2,{y:3,dye:[C(0.327,0.205,0.117),C(0.187,0.170,0.143)]}],['porter','sell',18.18,46.5,-Math.PI/2,{y:3,dye:[C(0.222,0.240,0.187),C(0.187,0.187,0.187,0)]}],
 ['gent','buy',-15.75,27.5,-Math.PI/2-.1,{y:3,dye:[C(0.187,0.222,0.275),C(0.292,0.065,0.047,0)]}],['granny','buy',-15.75,30.9,-Math.PI/2+.12,{y:3,dye:[C(0.100,0.143,0.170,.4),C(0.537,0.487,0.425)]}],
 ['lady','talk',4.6,28.6,-2.0,{y:3,id:'nil',dye:[C(0.117,0.187,0.292),C(0.512,0.450,0.362)]}],['elder','talk',5.5,28.0,-1.0,{y:3,dye:[C(0.240,0.205,0.170,.6),C(0.187,0.187,0.187,0)]}],
 ['fisher','talk',10.6,55.6,.4,{y:3,dye:[C(0.275,0.240,0.187),C(0.187,0.100,0.082)]}],['seller','talk',11.2,56.5,-2.5,{y:3,dye:[C(0.292,0.135,0.117),C(0.512,0.425,0.327)]}],
 ['vendor','walk',0,30,0,{y:3,path:[[-10,27.6],[7.6,27.2],[12.2,33],[11.8,45],[8.6,55.4],[-8.6,55.6],[-12.4,45],[-12,33]],dye:[C(0.143,0.170,0.205),C(0.275,0.222,0.170)]}],
 ['lady','walk',0,40,0,{y:3,path:[[13.4,52],[9.6,57.3],[-9.6,57.3],[-13.2,50],[-14,38],[-9.2,36.6],[9.2,36.6],[13.8,40]],dye:[C(0.275,0.170,0.205),C(0.425,0.374,0.312)]}],
 ['fisher','walk',0,17,0,{path:[[-18,17],[-2,17.6],[12.4,17.4],[20.5,17],[12.4,16.8],[-2,16.4]],load:'net',dye:[C(0.187,0.170,0.152),C(0.374,0.170,0.100)]}],
 // people of the story who come later
 ['fisher','stand',-27.3,-154.0,.3,{y:.92,id:'tom',dye:[C(0.292,0.222,0.100),C(0.187,0.222,0.262)]}],['porter','stand',3.0,-44.2,2.4,{id:'mar'}],['porter','stand',4.4,-45.4,-1.2,{id:'w1',dye:[C(0.205,0.187,0.152),C(0.187,0.187,0.187,0)]}],['vendor','stand',2.2,-46.0,.8,{id:'w2',dye:[C(0.240,0.205,0.187),C(0.152,0.143,0.135)]}],
 // on their way
 ['seller','walk',0,-41,0,{path:[[.1,-3],[.2,-14],[.1,-23],[.5,-30],[.3,-41],[-2.2,-43.6],[-17.4,-43.5],[-18.4,-47],[-18.4,-50.4],[-10,-50.4],[-1.6,-50.4],[.7,-46.5],[.3,-41]],load:'head',dye:[C(0.362,0.135,0.082),C(0.562,0.487,0.362)]}],
 ['porter','walk',0,-52,0,{path:[[4.8,-45.6],[7.4,-49.5],[9,-56],[1,-60],[-5,-55],[1.6,-50.6],[1.2,-46.6]],load:'sack'}],
 ['vendor','walk',0,-20,0,{path:[[-.4,-39],[-.5,-29],[.1,-20],[.4,-8],[.2,2.2],[.7,-8],[.4,-20],[.3,-30]],dye:[C(0.170,0.205,0.275),C(0.257,0.187,0.117)]}],
 ['granny','walk',0,-50,0,{path:[[-1.4,-51.2],[-13,-51.6],[-18.8,-51.2],[-20,-48.6],[-20.5,-42.4],[-18.8,-42.2],[-18.5,-50],[-4,-50.9]],slow:1}],
 ['fisher','walk',0,-68,0,{path:[[-3,-69.2],[8,-69.2],[17,-69.2],[17,-86],[17,-69.4],[10,-69.4],[4,-64.5]],load:'net',dye:[C(0.222,0.170,0.117),C(0.450,0.152,0.065)]}],
 ['gent','walk',0,-44,0,{path:[[2.6,-43.8],[5.6,-45.6],[12,-47.2],[21,-47],[24,-56],[14,-57.5],[7.6,-49.6],[2.2,-45]],dye:[C(0.240,0.222,0.205),C(0.292,0.065,0.047,0)]}],
 ['porter','walk',0,-60,0,{path:[[-24,-49],[-20.2,-51.5],[-20,-58],[-14,-59.4],[-4,-61.5],[-11,-56],[-19,-50.8]],load:'crate',dye:[C(0.170,0.187,0.222),C(0.187,0.187,0.187,0)]}],
];
// ---------------------------------------------------------------- one person
export async function crowdOf(base,cj,cb,scene,cast=CAST){const P=[];for(const [kind,act,x,z,yaw,o={}] of cast){try{const p=await person(base+'npc/'+kind+'/',cj,cb,{p:[x,o.y||0,z],yaw:0,dye:o.dye,civ_:1,...o,act:null});p.civ=true;p.act=act;p.name=kind;p.home=V(x,o.y||0,z);p.id=o.id;p.room=o.room||0;p.yaw=Array.isArray(yaw)?Math.atan2(yaw[0]-x,yaw[1]-z):yaw;p.yaw0=p.yaw;p.t=Math.random()*20;p.h={L:{p:V(.2,1,.3),w:0},R:{p:V(-.2,1,.3),w:0}};p.lk={y:0,p:0};p.ln=0;p.tw=0;p.dn=0;p.v=0;p.gz=0;p.B=p.rig.pose();
      if(o.path){p.path=o.path.map(q=>V(q[0],o.y||0,q[1]));p.wi=Math.floor(Math.random()*p.path.length);p.pos.copy(p.path[p.wi]);p.wi=(p.wi+1)%p.path.length}if(act=='sit'||act=='rest')p.sit=make(p.rig,SIT);const ld=o.load||(act=='stand'?null:kind=='elder'&&act!='sit'&&act!='rest'&&act!='sell'?'cane':null);if(ld){p.ld=load(ld,{uSunK:p.U,tE:PLACES[1].tE,uH:PLACES[1].uH});p.ldk=ld;scene.add(p.ld)}scene.add(p.fig);P.push(p)}catch(e){console.log('no',kind,e.message)}}return P}
const hand=(p,s,x,y,z,w=1,k=5,dt)=>{const h=p.h[s];h.p.x=damp(h.p.x,x,k,dt);h.p.y=damp(h.p.y,y,k,dt);h.p.z=damp(h.p.z,z,k,dt);h.w=damp(h.w,w,k,dt)};
export function liveCiv(p,dt,X){const r=p.rig,P=p.P,I=r.I,o=p.o,hero=X.hero;p.t+=dt;const t=p.t;const dx=hero.pos.x-p.pos.x,dz=hero.pos.z-p.pos.z,hd=Math.hypot(dx,dz),big=p.rig.head[I.Head].y/1.618;
  let ly=0,lp=.02,ln=0,tw=0,dn=0,hl=0,want=p.yaw0,spd=0;const H=(s,x,y,z,w=1,k=5)=>hand(p,s,x*big,y*big,z*big,w,k,dt);
  const see=a=>cl(wrap(Math.atan2(a.x-p.pos.x,a.z-p.pos.z)-p.yaw),-1.15,1.15);
  p.scare=Math.max(0,(p.scare||0)-dt);p.wow=Math.max(0,(p.wow||0)-dt);
  if(p.act=='sell'){const c=(t*.9+p.home.x)%22;if(c<8){/* sorts his goods */const a=Math.sin(t*.8),b=Math.cos(t*.63);H('R',-.16+.10*a,1.12,.50+.03*b);H('L',.18+.09*b,1.12,.47-.03*a);ln=.17;lp=.38;ly=.18*a}else if(c<13){/* calls people over */H('R',-.10,1.50,.20,1,6);H('L',.29,1.03,.04,.9,4);ly=.55*Math.sin(t*.9);lp=-.10;hl=1;p.call=1}else if(c<18){H('R',-.12+.05*Math.sin(t*2.1),1.20+.05*Math.sin(t*2.7),.50);H('L',.28,1.08,.40);ln=.08;ly=.2*Math.sin(t*.7);lp=.06}else{H('R',-.30,1.06,.40);H('L',.30,1.06,.40);ln=.12;ly=.35*Math.sin(t*.5);lp=.05}}
  else if(p.act=='buy'){const c=(t+p.home.z)%14;if(c<6){H('R',-.10+.05*Math.sin(t),1.02,.44);H('L',.20,.98,.16,.75);ln=.16;lp=.42;ly=.25*Math.sin(t*.6)}else if(c<10){H('R',-.20+.05*Math.sin(t*2.6),1.12+.08*Math.sin(t*3.3),.34);H('L',.20,.98,.16,.75);lp=.0;ly=.1}else{H('R',-.2,.95,.1,0,3);H('L',.2,.95,.1,0,3);lp=.2;ly=.5*Math.sin(t*.5)}}
  else if(p.act=='talk'){const mate=p.mate;if(mate){const w_=Math.atan2(mate.pos.x-p.pos.x,mate.pos.z-p.pos.z);want=w_}const sp=Math.sin(t*.42+(p.first?0:Math.PI))>0;if(sp){H('R',-.20+.08*Math.sin(t*2.3),1.14+.10*Math.sin(t*3.1),.33+.05*Math.sin(t*1.7));H('L',.22,1.02+.05*Math.sin(t*2.1),.26,.8);lp=.03+.05*Math.sin(t*2.9);ly=.08*Math.sin(t*1.3)}else if(/lady|seller|granny/.test(p.name)){H('R',-.030,1.10,.225,1,3);H('L',.050,1.085,.215,1,3);lp=.05+.06*Math.max(0,Math.sin(t*3.4))*Math.max(0,Math.sin(t*.9))}else{H('R',-.03,1.05,.235,.95,3);H('L',.05,1.02,.23,.95,3);lp=.05+.06*Math.max(0,Math.sin(t*3.4))*Math.max(0,Math.sin(t*.9))}}
  else if(p.act=='sit'){const c=(t*.7+p.home.x*3)%12;if(c<3){H('R',-.05,1.43-.42,.16,1,4);lp=-.05}else H('R',-.16,.74,.42,1,4);H('L',.18+.04*Math.sin(t*1.7),.72+.03*Math.sin(t*2.3),.40,1,4);ly=.35*Math.sin(t*.33);dn=1}
  else if(p.act=='stand'){H('R',-.28,1.02,.03,.85);H('L',.29,1.02,.03,.85);ly=.4*Math.sin(t*.4)}
  else if(p.act=='walk'){const g=p.path[p.wi];let gx=g.x-p.pos.x,gz=g.z-p.pos.z;const gd=Math.hypot(gx,gz);if(gd<.6)p.wi=(p.wi+1)%p.path.length;spd=o.slow?.75:p.ldk=='sack'||p.ldk=='crate'?.92:1.12;
    // room for him and for the others
    if(hd<1.5&&(dx*gx+dz*gz)>0){const s=(gx*dz-gz*dx)>0?1:-1;const l=gd||1;const ox=gx/l,oz=gz/l;gx=ox*.5+s*oz;gz=oz*.5-s*ox;if(hd<.8)spd*=.25}
    for(const q of X.people)if(q!==p&&!q.far){const ax=q.pos.x-p.pos.x,az=q.pos.z-p.pos.z,d=Math.hypot(ax,az);if(d<1.05&&(ax*gx+az*gz)>0){const l=Math.hypot(gx,gz)||1,ox=gx/l,oz=gz/l;gx=ox*.6-oz*.9;gz=oz*.6+ox*.9;if(d<.62)spd*=.35;break}}
    want=Math.atan2(gx,gz);if(p.ldk=='head'){H('R',-.17,1.83-.02,.03,1,6);H('L',.2,.95,.1,0)}else if(p.ldk=='sack'){H('R',-.265,1.52,.245,1,6);H('L',.2,.95,.1,0)}else if(p.ldk=='crate'){H('R',-.23,1.05,.36);H('L',.23,1.05,.36);ln=-.07}else if(p.ldk=='net'){H('R',-.165,1.30,.300,1,6);H('L',.2,.95,.1,0)}else{H('R',-.2,.95,.1,0);H('L',.2,.95,.1,0)}ly=.22*Math.sin(t*.45)}
  if(p.act=='rest'){H('R',-.17,.60,.34,1,4);H('L',.17,.60,.34,1,4);ly=.25*Math.sin(t*.3);dn=1}
  // he speaks to the hero: turns to him, hands tell the story
  if(p.talk){want=p.sit?p.yaw:Math.atan2(dx,dz);ly=see(hero.pos);if(p.talk==2){const a=Math.sin(t*2.6),b=Math.sin(t*3.7+1);H('R',-.21+.07*a,(p.sit?.80:1.18)+.09*b,.34+.05*a,1,7);if(!p.sit)H('L',.22+.03*b,1.04+.06*a,.27,.9,6);lp=.05*Math.sin(t*4.3)}else lp=.04+.05*Math.max(0,Math.sin(t*2.2))}
  // danger: hands up, back away or run home
  if(p.scare>0&&!p.sit&&!p.talk){const e=p.from,ax=p.pos.x-e.x,az=p.pos.z-e.z,l=Math.hypot(ax,az)||1;if(p.act=='walk'&&l<13){want=Math.atan2(ax,az);spd=2.7;p.run=1;H('R',-.26,1.30,.28);H('L',.26,1.30,.28);ln=.10}else{want=Math.atan2(-ax,-az);const k=.03*Math.sin(t*11);H('R',-.17,1.44+k,.30,1,9);H('L',.17,1.42-k,.30,1,9);ln=-.12;dn=Math.max(dn,p.act=='sit'?1:.0);lp=.05;ly=see(e)}}else{p.run=0;
    if(p.wow>0){/* he came down out of the sky */ly=see(hero.pos);lp=-cl((hero.pos.y-p.pos.y)*.12,-.1,.6);if(p.act!='sit'&&p.name!='granny'&&hd<7&&p.wow<2.4&&!p.ldk){H('R',-.34+.08*Math.sin(t*9),1.72,.12,1,8)}}else if(hd<3.2&&Math.abs(hero.pos.y-p.pos.y)<2&&p.act!='walk'){const k=ss(3.2,2.2,hd);ly=ly*(1-k)+see(hero.pos)*k;lp*=1-k}}
  // knocked into: a step to catch himself
  if(p.hurt){const h=p.hurt;h.t+=dt;const a=Math.sin(Math.min(1,h.t/.14)*1.57)*Math.max(0,1-Math.max(0,h.t-.14)/.6);const f=h.d.x*Math.sin(p.yaw)+h.d.z*Math.cos(p.yaw);ln+=f*.34*a;p.pos.addScaledVector(h.d,(h.t<.25?1.3*(1-h.t/.25):0)*dt);ly=see(hero.pos);if(h.t>.8)p.hurt=null}else if(p.act!='walk'){/* back to his place */p.pos.x=damp(p.pos.x,p.home.x,1.2,dt);p.pos.z=damp(p.pos.z,p.home.z,1.2,dt)}
  {const d=wrap(want-p.yaw),m=(p.run?5:p.act=='walk'?2.4:1.6)*dt;p.yaw=wrap(p.yaw+cl(d*(p.act=='walk'?1:.9),-m,m));if(p.act=='walk'&&Math.abs(d)>1.1)spd*=.25}
  p.v=damp(p.v,spd,4,dt);if(p.v>.02&&p.act=='walk'){p.pos.x+=Math.sin(p.yaw)*p.v*dt;p.pos.z+=Math.cos(p.yaw)*p.v*dt}
  const w=Math.min(1,p.v/.7),run=ss(1.5,2.5,p.v),c=r.J.clips;
  // body
  if(p.sit){r.copy(P,p.sit);const e=Math.sin(t*1.3)*.012;P.q[I.Spine].multiply(q0.setFromAxisAngle(RX,e))}
  else{r.sample('idle',t*.9,P);for(let i=0;i<r.n;i++){const b=r.J.bones[i];if(/Arm|Hand|Should/.test(b))P.q[i].identity();else if(/Leg|Foot|Toe|Hips/.test(b))P.q[i].slerp(q0.identity(),.82);else P.q[i].slerp(q0.identity(),.35)}P.r.set(0,0,0);
    if(w>.01){const B=p.B;const L=(1-run)*c.walk.speed*c.walk.dur+run*c.run.speed*c.run.dur;p.ph+=dt*p.v/(L*big);r.phased('walk',p.ph,B);if(run>0){const D=p.D||(p.D=r.pose());r.phased('run',p.ph,D);r.mix(B,D,run)}const skirt=/lady|seller|granny|elder/.test(p.name)?.72:1;for(let i=0;i<r.n;i++){const b=r.J.bones[i];const k=/Leg|Foot|Toe/.test(b)?w*skirt:/Hips/.test(b)?w:/Spine|Neck|Head/.test(b)?w*.5:/Arm|Hand|Should/.test(b)?w*.8:0;if(k)P.q[i].slerp(B.q[i],k)}P.r.copy(B.r).multiplyScalar(w)}
    else{/* weight on one leg, changing now and then */const s=Math.sin(t*.21+p.home.x)>0?1:-1;p.sw=damp(p.sw||0,s,1.2,dt);P.q[I.Hips].multiply(q0.setFromAxisAngle(t0.set(0,0,1),p.sw*.045));P.q[I.LeftUpLeg].multiply(q0.setFromAxisAngle(t0.set(0,0,1),-p.sw*.045));P.q[I.RightUpLeg].multiply(q0);P.q[I.Spine].multiply(q0.setFromAxisAngle(t0.set(0,0,1),-p.sw*.05));const kn=p.sw>0?'Right':'Left';{const nr=.055;for(const [s2,g] of[['Left',1],['Right',-1]]){P.q[I[s2+'UpLeg']].multiply(q0.setFromAxisAngle(t0.set(0,0,1),-nr*g));P.q[I[s2+'Foot']].multiply(q0.setFromAxisAngle(t0,nr*g))}}const a=.16*Math.abs(p.sw);P.q[I[kn+'UpLeg']].multiply(q0.setFromAxisAngle(RX,-a*.5));P.q[I[kn+'Leg']].multiply(q0.setFromAxisAngle(RX,a));P.q[I[kn+'Foot']].multiply(q0.setFromAxisAngle(RX,-a*.5));for(const [s2,g] of[['Left',1],['Right',-1]]){P.q[I[s2+'Arm']].multiply(q0.setFromEuler(EU.set(-.02,0,-.06*g)));P.q[I[s2+'ForeArm']].multiply(q0.setFromEuler(EU.set(-.20,0,0)))}}}
  p.ln=damp(p.ln,ln,3.5,dt);p.lk.y=damp(p.lk.y,ly,3.2,dt);p.lk.p=damp(p.lk.p,lp,3.2,dt);
  if(!p.sit||p.ln){q0.setFromAxisAngle(RX,p.ln*.55);P.q[I.Spine].multiply(q0);P.q[I.Spine1].multiply(q0)}P.q[I.Spine2].multiply(q0.setFromAxisAngle(UP,p.lk.y*.18));P.q[I.Neck].multiply(q0.setFromEuler(EU.set(p.lk.p*.4,p.lk.y*.36,0,'YXZ')));P.q[I.Head].multiply(q0.setFromEuler(EU.set(p.lk.p*.6,p.lk.y*.5,0,'YXZ')));
  r.fk(P);if(p.sit){const f=Math.min(r.p[I.LeftFoot].y-r.head[I.LeftFoot].y,r.p[I.RightFoot].y-r.head[I.RightFoot].y);P.r.y-=f;r.fk(P)}else{let lo=9;for(const s of['Left','Right'])lo=Math.min(lo,r.p[I[s+'Foot']].y-r.head[I[s+'Foot']].y,r.p[I[s+'ToeBase']].y-r.head[I[s+'ToeBase']].y);P.r.y-=lo;r.fk(P)}
  for(const [s,g] of[['Right',-1],['Left',1]]){const h=p.h[s[0]];if(h.w>.02){t0.copy(h.p);if(p.ln>.01&&!p.sit)t0.y-=.0;r.reach(P,I[s+'Arm'],I[s+'ForeArm'],I[s+'Hand'],t0,h.w,false,t1.set(g*.55,-1,-.35));P.q[I[s+'Hand']].slerp(q0.identity(),h.w*.6);r.fk(P)}}
  r.help();p.fig.position.copy(p.pos);p.fig.quaternion.setFromAxisAngle(UP,p.yaw);applyPose(p.fig,r);
  if(p.ld){const u=p.ld.userData;p.fig.updateMatrixWorld(true);if(u.ground){/* a stick in the right hand */t0.set(-.27*big,0,.24);p.ld.position.copy(t0).applyMatrix4(p.fig.matrixWorld);p.ld.quaternion.copy(p.fig.quaternion);if(p.act!='walk')H('R',-.27,.90,.26,1,6)}else{const j=I[u.at];t0.set(...u.p).multiplyScalar(big).applyQuaternion(r.w[j]).add(r.p[j]);p.ld.position.copy(t0).applyMatrix4(p.fig.matrixWorld);p.ld.quaternion.copy(p.fig.quaternion);if(u.at!='Head')p.ld.quaternion.multiply(r.w[j]);if(u.r)p.ld.quaternion.multiply(q0.setFromEuler(EU.set(...u.r,'XYZ')))}}}
export function pairs(P){const T=P.filter(p=>p.act=='talk');for(let i=0;i+1<T.length;i+=2){T[i].mate=T[i+1];T[i+1].mate=T[i];T[i].first=1}}
