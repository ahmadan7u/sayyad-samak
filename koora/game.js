(()=>{var wd=Object.defineProperty;var Td=(i,t,e)=>t in i?wd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Uh=(i,t,e)=>Td(i,typeof t!="symbol"?t+"":t,e);var Ii=.016666666666666666,dt=52.5,Ne=34,Zn=3.66,ra=2.44,un=.11,hr=["","shot","shotM","pass","passM","drive","driveM","jump","fall","slide","dive","diveM","high","gkcatch","throwin","win","knees","sad","lift","arms","stand"];var Ed={shot:.93,pass:.9,drive:.86,jump:1.1,fall:1.85,slide:1.6,dive:1.9,high:.75,gkcatch:.5,throwin:.85},aa={shot:.32,pass:.3,drive:.28,throwin:.64},Rl=[[-50,-46,0,"G"],[-37,14,-24,"D"],[-41,2,-8,"D"],[-41,2,8,"D"],[-37,14,24,"D"],[-30,17,0,"M"],[-26,30,-13,"M"],[-26,30,13,"M"],[-12,42,-25,"F"],[-6,44,0,"F"],[-12,42,25,"F"]],Cl=[{think:.55,pass:1.9,shot:1.75,tackle:.24,press:1,gk:2,run:.9,bold:.45,react:.34,mark:.3,steal:.5},{think:.38,pass:1.1,shot:1.3,tackle:.36,press:1,gk:1.6,run:.96,bold:.7,react:.26,mark:.42,steal:.62},{think:.32,pass:.9,shot:1.15,tackle:.41,press:2,gk:1.45,run:.98,bold:.78,react:.2,mark:.55,steal:.74},{think:.2,pass:.5,shot:.75,tackle:.6,press:2,gk:1.05,run:1.04,bold:1,react:.16,mark:.68,steal:.82}],tt=Math.hypot,Vt=(i,t,e)=>i<t?t:i>e?e:i,Cn=i=>Math.atan2(Math.sin(i),Math.cos(i));function oa(i,t){let e=tt(i.vx,i.vy,i.vz);if(i.y>un+.02||i.vy>.6){let s=.0095*e;if(i.vx-=i.vx*s*t,i.vz-=i.vz*s*t,i.vy-=(i.vy*s+9.81)*t,i.cur){let r=tt(i.vx,i.vz)||1,a=i.cur*r*t,o=i.vx;i.vx+=-i.vz/r*a,i.vz+=o/r*a}}else{let s=tt(i.vx,i.vz);if(s>0){let r=Math.max(0,s-(1+.22*s)*t)/s;i.vx*=r,i.vz*=r}i.cur=0,i.y=un,i.vy=0}i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let n=0;return i.y<un&&(i.y=un,i.vy<-1.1?(n=-i.vy,i.vy*=-.56,i.vx*=.8,i.vz*=.8,i.cur*=.4):i.vy=0),n}var Fh=i=>i/.22-Math.log(1+.22*i)/.0484;function Oh(i,t){let e=t,n=40,s=i+Fh(t);for(let r=0;r<18;r++){let a=(e+n)/2;Fh(a)<s?e=a:n=a}return e}function fi(i,t,e,n,s,r=0){let a=(t-i.x)/s,o=(e-i.y)/s+4.905*s,l=(n-i.z)/s;for(let c=0;c<5;c++){let f={x:i.x,y:i.y+50,z:i.z,vx:a,vy:o,vz:l,cur:r},h=Math.max(4,Math.round(s/.025)),u=s/h;for(let d=0;d<h;d++)oa(f,u);a+=(t-f.x)/s,o+=(e+50-f.y)/s,l+=(n-f.z)/s}return{vx:a,vy:o,vz:l,cur:r}}var la=class{constructor(t){Uh(this,"chase",[-1,-1]);this.cfg=t,this.r=t.rng||Math.random,this.t=0,this.clock=0,this.halfN=0,this.score=[0,0],this.dir=[1,-1],this.ph="intro",this.pt=0,this.kind="kickoff",this.kt=0,this.taker=-1,this.evs=[],this.evn=0,this.poss=0,this.duo=0,this.duoOn=!1,this.pens=null,this.scorer=-1,this.scorT=0,this.assist=-1,this.extra=0,this.b={x:0,y:un,z:0,vx:0,vy:0,vz:0,cur:0},this.own=-1,this.hands=!1,this.last=0,this.lastK=null,this.shot=null,this.path=[],this.pathT=-1,this.off=null,this.goals=[],this.stats=[0,1].map(()=>({poss:0,shots:0,on:0,pass:0,ok:0,corners:0,fouls:0,saves:0,tackles:0})),this.P=[];for(let e=0;e<22;e++){let n=e<11?0:1,s=e%11,r=Rl[s][3],a=.5+this.r()*.3;this.P.push({i:e,team:n,k:s,role:r,x:0,z:0,vx:0,vz:0,h:0,act:"",at:0,stam:1,busy:0,cool:0,noball:0,tx:0,tz:0,ts:1,th:null,nx:this.r()*.4,pace:a+(r==="F"?.15:r==="D"?.02:.06),sh:a+(r==="F"?.18:0),pa:a+(r==="M"?.16:0),tk:a+(r==="D"?.12:0),jm:.9+this.r()*.2,run:0,kick:null,buf:null,yel:0,tkc:0,foot:this.r()<.2?-1:1})}this.H=t.humans.map(e=>({id:e.id,team:e.team,cap:e.cap===void 0?9:e.cap,c:e.team*11+(e.cap===void 0?9:e.cap),x:0,z:0,s:!1,pr:!1,seen:0,q:[],idle:0,sw:0}));for(let e of this.H){let n=this.P[e.c];n.star=!0,n.pace=.95,n.sh=.97,n.pa=.95,n.tk=.8}this.setup("kickoff",this.first=this.r()<.5?0:1,0,0),this.ph="intro",this.pt=0}ev(t,e){this.evs.push([++this.evn,t,e]),this.evs.length>14&&this.evs.shift()}input(t,e){let n=this.H.find(r=>r.id===t);if(!n)return;n.x=Vt(+e.x||0,-1,1),n.z=Vt(+e.z||0,-1,1);let s=tt(n.x,n.z);if(s>1&&(n.x/=s,n.z/=s),n.s=!!e.s,n.pr=!!e.p,e.e)for(let r of e.e)r[0]>n.seen&&(n.seen=r[0],n.q.push(r))}human(t){for(let e of this.H)if(e.c===t)return e;return null}diff(t){return Cl[this.cfg.teams[t].diff]}aiTeam(t){return!this.H.some(e=>e.team===t)}top(t){let e=this.aiTeam(t.team)?this.diff(t.team).run:1;return(6.55+t.pace*1.2)*e*(.86+.14*t.stam)}setup(t,e,n,s){this.kind=t,this.kt=0,this.ph="set",this.inNet=0,this.pt=0;let r=this.b;Object.assign(r,{x:n,y:un,z:s,vx:0,vy:0,vz:0,cur:0}),this.own=-1,this.hands=!1,this.shot=null,this.off=null,this.poss=e,this.last=e,this.setTeam=e,this.rcv=-1,this.lastK=null;let a=this.dir[e],o=this.P;for(let h of o){h.act="",h.at=0,h.kick=null,h.buf=null,h.busy=0,h.noball=0,h.vx=h.vz=0,h.run=0,h.cool=0;let u=this.anchor(h,n,s,h.team===e);h.x=u[0],h.z=u[1],h.h=Math.atan2(n-h.x,s-h.z)}let l=-1,c=h=>{let u=-1,d=1e9;for(let m of o)if(m.team===e&&h(m)){let _=tt(m.x-n,m.z-s);_<d&&(d=_,u=m.i)}return u},f=this.H.filter(h=>h.team===e);if(t==="kickoff"){for(let u of o){let d=Rl[u.k],m=this.dir[u.team];if(u.x=m*(u.k===0?-48:Math.min(-1.2,d[0]*.62-(u.role==="F"?3:0))),u.z=d[2]*.95,u.team!==e&&tt(u.x,u.z)<10){let _=tt(u.x,u.z)||1;u.x=-Math.sqrt(Math.max(0,100-Math.min(99,u.z*u.z)))*m*-1*-1,Math.abs(u.z)<1&&(u.x=-m*10.2)}u.h=Math.atan2(-u.x,-u.z)}l=e*11+9,o[l].x=-a*.55,o[l].z=.3,o[l].h=Math.atan2(a,0);let h=o[e*11+(f.length>1?8:10)];h.x=-a*3.5,h.z=f.length>1?-6:6}else if(t==="throw"){l=c(u=>u.k!==0),o[l].x=n,o[l].z=Math.sign(s)*(Ne+.35),o[l].h=s>0?Math.PI:0,o[l].act="throwin",o[l].at=0;let h=o.filter(u=>u.team===e&&u.k&&u.i!==l).sort((u,d)=>tt(u.x-n,u.z-s)-tt(d.x-n,d.z-s));[[7,6],[-6,8],[2,13]].forEach((u,d)=>{h[d]&&(h[d].x=Vt(n+a*u[0],-50,50),h[d].z=s-Math.sign(s)*u[1])})}else if(t==="goalkick"){l=e*11,o[l].x=n-a*1.6,o[l].z=s,o[l].h=Math.atan2(a,0);for(let h of o)h.team!==e&&h.x*-a>34&&(h.x=-a*(32-this.r()*5)),h.team===e&&(h.k===2||h.k===3)&&(h.x=-a*42,h.z=h.k===2?-15:15)}else if(t==="corner"){l=c(p=>p.k!==0&&p.role!=="D"&&(f.length<2||!p.star));let h=Math.sign(s);o[l].x=n+a*.5,o[l].z=s+h*.7,o[l].h=Math.atan2(-a*.4,-h);let u=[[8,-3],[10.5,1.5],[6.5,3.5],[12,5],[15,-5],[19,2]],d=0;for(let p of[9,8,10,2,3,6,7]){let v=o[e*11+p];v.i===l||d>=u.length||(v.x=a*(dt-u[d][0]),v.z=u[d][1]*h,v.h=Math.atan2(0,h),d++)}let m=[[5,3.4],[5.5,0],[7,-3],[9.4,1.9],[6,4.4],[11,5],[14,-4],[17,3],[22,0],[32,-6]],_=0;for(let p=1;p<11;p++){let v=o[(1-e)*11+p];v.x=a*(dt-m[_][0]),v.z=m[_][1]*h,v.h=Math.atan2(0,h),_++}let g=o[(1-e)*11];g.x=a*(dt-1),g.z=-h*.4,g.h=Math.atan2(-a,h)}else if(t==="free"){l=c(m=>m.k!==0);let h=a*dt,u=tt(h-n,s),d=Math.atan2(h-n,-s);if(f.length&&u<32){let m=f[Math.floor(this.r()*f.length)];l=e*11+m.cap}if(o[l].x=n-Math.sin(d)*2,o[l].z=s-Math.cos(d)*2+.4,o[l].h=d,u<31){let m=0;for(let _ of[5,6,7,2]){let g=o[(1-e)*11+_],p=(m-1.5)*.62;g.x=n+Math.sin(d)*9.2+Math.cos(d)*p,g.z=s+Math.cos(d)*9.2-Math.sin(d)*p,g.h=d+Math.PI,g.wall=1.6,m++}}for(let m of o)if(m.team!==e&&!m.wall){let _=tt(m.x-n,m.z-s);_<9.2&&(m.x=n+(m.x-n)/(_||1)*9.3,m.z=s+(m.z-s)/(_||1)*9.3)}}else if(t==="penalty"){l=this.pens?this.pens.tk:f.length?e*11+f[Math.floor(this.r()*f.length)].cap:e*11+9;let h=0;for(let u of o)if(u.i!==l){if(u.k===0&&u.team!==e){u.x=a*(dt-.35),u.z=0,u.h=Math.atan2(-a,0);continue}this.pens?(u.x=u.team===e?-4*a:4*a,u.z=-10+u.k*1.5,u.k===0&&(u.x=a*44,u.z=26),u.x=u.k===0?u.x:u.team?3:-3,u.z=-9+u.k*1.4,u.h=Math.atan2(a,0)):(u.x=a*(dt-17.5-h%4*1.7),u.z=-16+h++*1.65,tt(u.x-n,u.z)<9.6&&(u.x=n-a*10),u.h=Math.atan2(a,0))}o[l].x=n-a*3.4,o[l].z=s+1.1,o[l].h=Math.atan2(a,-.3),this.keep=null}for(let h of o)h.x=Vt(h.x,-dt-1,dt+1),h.z=Vt(h.z,-Ne-.8,Ne+.8);if(this.taker=l,f.length){let h=f.find(u=>u.c===l||u.team*11+u.cap===l)||f[Math.floor(this.r()*f.length)];h.c=l;for(let u of f)u!==h&&((u.c===l||o[u.c].k===0)&&(u.c=e*11+u.cap),u.c===l&&(u.c=this.free(u,n,s)))}for(let h of this.H)h.q.length=0,h.team!==e&&(h.c=t==="penalty"?h.team*11:this.free(h,n,s));if(t==="penalty"){let h=!1;for(let u of this.H)u.team!==e&&(h&&(u.c=u.team*11+u.cap),h=!0)}this.setX=n,this.setZ=s}free(t,e,n){let s=t.c,r=1e9;for(let a of this.P){if(a.team!==t.team||a.k===0||a.act==="fall"||this.H.some(l=>l!==t&&l.c===a.i))continue;let o=tt(a.x-e,a.z-n);o<r&&(r=o,s=a.i)}return s}anchor(t,e,n,s){let r=Rl[t.k],a=this.dir[t.team],o=e*a,l=Vt((o+dt)/(2*dt),0,1);if(t.k===0)return this.gkPos(t,e,n);let c=r[0]+(r[1]-r[0])*l+(s?4:-3),f=r[2]*(s?1.05:.74)+n*(s?.16:.34);return!s&&t.role!=="F"&&(c=Math.min(c,o+4)),t.role==="D"&&(c=Math.min(c,s?14:8)),[Vt(c,-47,49)*a,Vt(f,-32,32)]}gkPos(t,e,n){let s=this.dir[t.team],r=-s*dt,a=e-r,o=tt(a,n)||1,l=o>62?10:o>40?5:Vt(.9+o*.085,.9,3.4);return[r+a/o*l,Vt(n/o*l*1,-3,3)]}train(t,e,n,s){this.dir=[1,-1],this.setup("kickoff",0,0,0),this.ph="play",this.kind="open",this.taker=-1,this.tr={on:t,out:!1,goal:!1},this.off=null;for(let r of this.P){let a=t[r.i];r.vx=r.vz=0,a&&(r.x=a[0],r.z=a[1],r.h=a[2]||0,r.act="")}Object.assign(this.b,{x:e,z:n,y:un,vx:0,vy:0,vz:0,cur:0}),this.own=s,this.poss=s>10?1:0,s>=0&&(this.P[s].gain=this.t),this.H[0].c=9,this.park()}park(){for(let t of this.P)this.tr.on[t.i]||(t.x=t.team?60:-60,t.z=0,t.vx=t.vz=0,t.act="fall",t.at=0,t.kick=null)}step(){if(this.tr&&(this.clock=0,this.park(),this.tr.out||this.tr.goal)){this.t+=Ii,this.move(Ii,!0),this.ballTick(Ii,!0);return}let t=Ii;this.t+=t,this.pt+=t,this.duoFx>0&&(this.duoFx-=t);let e=this.ph;if(e==="intro"){this.anims(t);return}if(e==="half"||e==="full"||e==="wait"){this.anims(t);return}if(e==="goal"){this.celebrate(t),this.ballTick(t,!0),this.pt>5.2&&(this.ph="replay",this.pt=0);return}if(e==="replay"){this.pt>9&&this.afterGoal();return}if(e==="dead"){this.move(t,!0),this.ballTick(t,!0),this.pt>this.deadT&&this.nextSet();return}if(e==="set"){this.kt+=t,this.setTick(t),this.kind!=="penalty"?(this.brains(t),this.move(t,!1,!0)):this.penMove(t);return}this.clock+=t;let n=this.stats;if(n[this.own>=0?this.P[this.own].team:this.poss].poss+=t,this.humans(t),this.brains(t),this.move(t),this.kicks(t),this.ballTick(t),this.contacts(t),this.ph==="play"&&this.kind!=="penalty"){let s=this.cfg.half;if(this.clock>=s*(this.halfN+1)){let r=this.dir[this.poss];(this.b.x*r<22&&!this.shot||this.clock>s*(this.halfN+1)+9)&&this.whistleHalf()}}else this.ph==="play"&&this.kind==="penalty"&&this.pens&&this.penWatch(t)}whistleHalf(){this.ev("whistle",2),this.halfN===0?(this.ph="half",this.pt=0):this.finish()}finish(){if(this.cfg.cup&&this.score[0]===this.score[1]&&!this.pens){this.startPens();return}this.ph="full",this.pt=0;let t=this.winner();for(let e of this.P)e.kick=null,e.vx=e.vz=0,e.act=t<0?"":e.team===t?"win":"sad",e.at=this.r();this.ev("full",t)}winner(){let[t,e]=this.score;return this.pens&&(t=this.pens.s[0].filter(n=>n).length,e=this.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1}second(){this.ph==="half"&&(this.halfN=1,this.clock=this.cfg.half,this.dir=[-1,1],this.setup("kickoff",1-this.first,0,0))}start(){this.ph==="intro"&&(this.setup("kickoff",this.first,0,0),this.ev("whistle",0))}skip(){(this.ph==="replay"||this.ph==="goal"&&this.pt>1.5)&&this.afterGoal()}afterGoal(){this.pens||(this.setup("kickoff",1-this.scorT,0,0),this.clock>=this.cfg.half*(this.halfN+1)&&this.whistleHalf())}dead(t,e,n,s,r=1.25){if(this.ph==="play"){if(this.tr){this.tr.out=!0;return}this.ph="dead",this.pt=0,this.deadT=r,this.next=[t,e,n,s],this.shot=null;for(let a of this.P)a.kick=null,a.buf=null;this.own>=0&&t!=="penalty"&&(this.own=-1),this.hands=!1}}nextSet(){let[t,e,n,s]=this.next;if(this.clock>=this.cfg.half*(this.halfN+1)&&t!=="penalty"&&t!=="free"&&t!=="corner"){this.whistleHalf();return}this.setup(t,e,n,s)}celebrate(t){let e=this.P[this.scorer],n=this.scorT;for(let s of this.P){if(s.act==="fall"||s.act.startsWith("dive")||s.act==="slide"||s.act==="high"){this.anim1(s,t),s.vx*=.92,s.vz*=.92,this.integ(s,t);continue}if(s.team===n&&e&&s.k)if(s===e){this.pt<.5&&(s.act="");let r=this.b.x>0?47:-47,a=(s.z>=0?1:-1)*30,o=tt(r-s.x,a-s.z);if(this.pt<2.6&&o>3&&s.act!=="knees")this.steer(s,r,a,6.6,t);else{s.act!=="knees"&&s.act!=="win"&&(s.act=this.celK?"knees":"win",s.at=0,this.celK&&(s.h=Math.atan2(r-s.x,a-s.z)));let l=s.act==="knees"?.955:.85;s.vx*=l,s.vz*=l}}else tt(e.x-s.x,e.z-s.z)>2.6+s.k*.22?this.steer(s,e.x,e.z,6,t):(s.vx*=.85,s.vz*=.85,s.act||(s.act="win",s.at=this.r()),s.h=Math.atan2(e.x-s.x,e.z-s.z));else this.pt>.4&&s.act!=="sad"&&(s.act="sad",s.at=this.r()*2),s.vx*=.9,s.vz*=.9;this.integ(s,t),this.anim1(s,t)}this.apart()}anims(t){for(let e of this.P)e.vx*=.9,e.vz*=.9,this.anim1(e,t)}anim1(t,e){if(!t.act)return;t.at+=e;let n=t.act.replace(/M$/,""),s=Ed[n];if(s&&t.at>=s){if(n==="dive"){let r=(t.act==="diveM"?-1:1)*1.05;t.x+=Math.cos(t.h)*r,t.z-=Math.sin(t.h)*r}t.act="",t.at=0}}steer(t,e,n,s,r){let a=e-t.x,o=n-t.z,l=tt(a,o)||1,c=Math.min(s,l*3);this.accel(t,a/l*c,o/l*c,r)}accel(t,e,n,s){let r=tt(t.vx,t.vz),a=tt(e,n),o=t.ctl,l=(a<.3?o?11:9:(o?11.5:9.5)-r*.4)*s,c=e-t.vx,f=n-t.vz,h=tt(c,f),u=Math.min(l,h*(o?13:7)*s);h>u&&(c*=u/h,f*=u/h),t.vx+=c,t.vz+=f}integ(t,e){t.x+=t.vx*e,t.z+=t.vz*e,t.x=Vt(t.x,-dt-4,dt+4),t.z=Vt(t.z,-Ne-3.6,Ne+3.6)}face(t,e,n,s=11){let r=Cn(e-t.h);t.h=Cn(t.h+Vt(r,-s*n,s*n))}humans(t){let e=this.b,n=this.own>=0?this.P[this.own]:null;for(let s of this.H){s.sw-=t;let r=this.P[s.c],a=n&&n.team===s.team;if(a&&n.i!==s.c&&!this.human(n.i)&&!(n.k===0&&this.hands&&this.H.some(d=>d!==s&&d.team===s.team&&d.c===n.i))){let d=this.H.find(m=>m!==s&&m.team===s.team);(!d||tt(r.x-n.x,r.z-n.z)<=tt(this.P[d.c].x-n.x,this.P[d.c].z-n.z))&&(s.c=n.i,r=n)}if(!a&&r.k===0&&this.own!==r.i&&(s.c=this.free(s,e.x,e.z),r=this.P[s.c]),!a&&s.sw<0&&!this.shot){let d=tt(r.x-e.x,r.z-e.z),m=this.P[this.free(s,e.x,e.z)],_=tt(m.x-e.x,m.z-e.z);m!==r&&this.rcv!==r.i&&d>_+11&&!s.pr&&(s.c=m.i,s.sw=1.2,r=m)}let o=tt(s.x,s.z);s.idle=o<.15?s.idle+t:0;for(let d of s.q)this.command(s,this.P[s.c],d);if(s.q.length=0,r=this.P[s.c],r.busy>0||r.act==="slide"||r.act==="fall")continue;let l=this.top(r),c=this.own===r.i,f=o<.15?0:(s.s?l:4.7)*Math.min(1,o+.1)*(c?s.s?.96:.97:1),h=0,u=0;if(o>.15&&(h=s.x/o,u=s.z/o),this.hands&&c&&(f=0),r.th=null,!c&&this.own<0&&(this.rcv===r.i||this.chase[r.team]===r.i)){let d=this.meet(r);if(d){let m=d[0]-r.x,_=d[1]-r.z,g=tt(m,_),p=g>.1?(m*h+_*u)/g:1,v=this.rcv===r.i&&d[2]<2;if(o<.15||v||p>.15&&g>.5){let T=o<.15||v?1:.65,w=Math.min(l,g<.4?0:Math.max(3.2,g/Math.max(.15,d[2])*1.12));h=h*(1-T)+(g>.1?m/g:0)*T,u=u*(1-T)+(g>.1?_/g:0)*T;let E=tt(h,u)||1;h/=E,u/=E,f=o<.15?w:Math.max(w,f),g<1&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}}}if(!a&&s.pr&&n){let d=-this.dir[r.team]*dt,m=d-n.x,_=-n.z,g=tt(m,_)||1,p=tt(n.x-r.x,n.z-r.z),v=p>3.5?1.5:.6,T=e.x+n.vx*.22+m/g*v,w=e.z+n.vz*.22+_/g*v,E=T-r.x,M=w-r.z,x=tt(E,M)||1,y=o<.15?1:.75;h=h*(1-y)+E/x*y,u=u*(1-y)+M/x*y,f=Math.min(l,Math.max(x*4,p>2.5?l:4)),r.want=1,p<3&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}else if(r.want=0,s.idle>.3&&this.ph==="play"&&!c&&this.rcv!==r.i&&this.chase[r.team]!==r.i&&r.gx!==void 0){let d=r.gx,m=r.gz,_=5.4;if(!a&&n&&n.k&&tt(n.x-r.x,n.z-r.z)<14){let T=-this.dir[r.team]*dt,w=T-n.x,E=-n.z,M=tt(w,E)||1;d=n.x+n.vx*.3+w/M*2.6,m=n.z+n.vz*.3+E/M*2.6,_=Math.min(l,6.6),r.th=Math.atan2(e.x-r.x,e.z-r.z)}let g=d-r.x,p=m-r.z,v=tt(g,p)||1;h=g/v,u=p/v,f=v<.5?0:Math.min(_,.8+v*1.1)}if(c&&!this.hands){if((s.at=(s.at||0)-t)<=0){s.at=.1;let d=this.pick(r,o>.2?Math.atan2(s.x,s.z):r.h,10,!1);s.aim=d?d.i:-1}}else s.aim=this.rcv>=0&&this.P[this.rcv].team===s.team?this.rcv:-1;s.s&&f>6&&(r.stam=Math.max(0,r.stam-t*.035)),r.wx=h*f,r.wz=u*f,r.ctl=1}}command(t,e,n){let[,s,r=0]=n,a=this.b,o=this.own===e.i,l=o||this.own>=0&&this.P[this.own].team===t.team||this.own<0&&(this.rcv>=0?this.P[this.rcv].team===t.team:this.poss===t.team);if(s==="W"){if(this.own===e.i)return;let c=null,f=1e9;for(let h of this.P){if(h.team!==t.team||h.k===0||h.i===t.c||this.human(h.i)||h.act==="fall")continue;let u=-this.dir[h.team]*dt,d=tt(h.x-a.x,h.z-a.z)-(Math.abs(h.x-u)<Math.abs(a.x-u)?3:0)+(h.i===t.prev&&t.sw>0?8:0);d<f&&(f=d,c=h)}c&&(t.prev=t.c,t.c=c.i,t.sw=1.6);return}if(s==="L"){e.busy<=0&&!e.act&&!o&&this.slide(e,t);return}if(s==="K"){if(o&&!this.hands&&e.busy<=0){let c=e.h,f=1;a.vx=Math.sin(c)*12.5,a.vz=Math.cos(c)*12.5,this.own=-1,e.noball=.28,this.rcv=e.i,e.stam=Math.max(0,e.stam-.04),e.boost=.9,this.ev("touch",e.i)}return}if(o){if(e.kick||e.busy>0)return;this.humanKick(t,e,s,r);return}(l||tt(e.x-a.x,e.z-a.z)<7)&&(e.buf={t:s,pw:r,x:t.x,z:t.z,at:this.t,h:t})}humanKick(t,e,n,s){let r=t.x,a=t.z,o=tt(r,a),l=o>.2?Math.atan2(r,a):e.h,c=this.dir[e.team];if(this.hands&&n==="S"){this.loft(e,e.x+Math.sin(l)*1+c*48,Vt(e.z+Math.cos(l)*18,-28,28),-1);return}if(n==="S"){if(tt(c*dt-e.x,e.z)>48){this.loft(e,e.x+Math.sin(l)*(24+s*26),e.z+Math.cos(l)*(24+s*26),-1);return}this.shoot(e,o>.25?Vt(a*1.25,-1,1):null,s,!1);return}let f=e.x*c,h=f>30&&Math.abs(e.z)>14;if(n==="P"&&s>(h?.3:.55)){if(h){this.cross(e,s);return}let d=this.pick(e,l,20+s*28,!0);d?this.loft(e,d.x+d.vx*1,d.z+d.vz*1,d.i):this.loft(e,e.x+Math.sin(l)*(18+s*26),e.z+Math.cos(l)*(18+s*26),-1);return}if(n==="T"){this.through(e,l,s);return}let u=this.pick(e,l,10+s*26,!1);if(u)this.pass(e,u,0);else{let d=10+s*18;this.ground(e,e.x+Math.sin(l)*d,e.z+Math.cos(l)*d,-1,3)}}pick(t,e,n,s){let r=null,a=1e9;for(let o of this.P){if(o.team!==t.team||o===t||o.act==="fall"||o.k===0&&Math.abs(o.x-t.x)>25)continue;let l=o.x+o.vx*.35-t.x,c=o.z+o.vz*.35-t.z,f=tt(l,c);if(f<2.5||f>62)continue;let h=Math.abs(Cn(Math.atan2(l,c)-e));if(h>(f<9?1:.75))continue;let u=9,d=9;for(let _ of this.P)_.team!==t.team&&_.act!=="fall"&&(u=Math.min(u,this.lane(t.x,t.z,o.x+o.vx*.4,o.z+o.vz*.4,_.x,_.z)),d=Math.min(d,tt(_.x-o.x,_.z-o.z)));let m=h*22+Math.abs(f-n)*(s?.8:.3)-(this.human(o.i)?3:0)+(this.isOff(o)?9:0)+(o.k===0?14:0)+(s?0:Math.max(0,1.7-u)*6)+Math.max(0,3-d)*1.5;m<a&&(a=m,r=o)}return r}begin(t,e,n,s){let r=t.foot<0?"M":"";this.hands&&(this.hands=!1),t.act=e+r,t.at=Math.max(0,aa[e]-n),t.kick={t:n,fn:s},t.busy=n+(e==="shot"?.34:.16),t.buf=null}err(t,e){let n=0;for(let a of this.P)if(a.team!==t.team){let o=tt(a.x-t.x,a.z-t.z);o<2.6&&(n+=(2.6-o)/2.6)}let s=this.aiTeam(t.team)?this.diff(t.team).pass:.55;return(this.r()+this.r()+this.r()-1.5)/1.5*e*s*(1.35-t.pa)*(1+Math.min(1.5,n)*.7)}pass(t,e,n=0){this.faceTo(t,e.x,e.z),this.begin(t,"pass",.11,()=>{let s=e.x,r=e.z,a=0;for(let o=0;o<3;o++){let l=tt(s-this.b.x,r-this.b.z);a=l/(Oh(l,5.4)*.74),s=Vt(e.x+e.vx*a*.8,-dt+1,dt-1),r=Vt(e.z+e.vz*a*.8,-Ne+1,Ne-1)}this.rollTo(t,s,r,e.i,5.4)})}ground(t,e,n,s,r){this.faceTo(t,e,n),this.begin(t,"pass",.11,()=>this.rollTo(t,e,n,s,r))}rollTo(t,e,n,s,r){let a=this.b,o=e-a.x,l=n-a.z,c=tt(o,l)||1,f=Oh(c,r),h=Math.atan2(o,l)+this.err(t,.11);this.launch(t,{vx:Math.sin(h)*f,vy:c>16?.9:.2,vz:Math.cos(h)*f,cur:0},"pass",s),this.rx=a.x+Math.sin(h)*c,this.rz=a.z+Math.cos(h)*c}through(t,e,n){let s=null,r=1e9,a=this.dir[t.team];for(let u of this.P){if(u.team!==t.team||u===t||u.k===0||u.act==="fall")continue;let d=8+n*10,m=u.x+a*d,_=u.z,g=m-t.x,p=_-t.z,v=tt(g,p),T=Math.abs(Cn(Math.atan2(g,p)-e));if(T>.8||v>50)continue;let w=T*24+v*.15-u.x*a*.12+(this.isOff(u)?10:0);w<r&&(r=w,s=u)}if(!s){let u=14+n*16;this.ground(t,t.x+Math.sin(e)*u,t.z+Math.cos(e)*u,-1,2);return}let o=s,l=6.5+n*11,c=Vt(o.x+a*l+o.vx*.3,-dt+3,Math.abs(o.z)<14?dt-11.5:dt-5),f=Vt(o.z+o.vz*.5-Math.sign(o.z)*(Math.abs(c)>38?4:0),-Ne+2,Ne-2),h=0;for(let u of this.P)u.team!==t.team&&this.lane(t.x,t.z,c,f,u.x,u.z)<1.4&&h++;o.run=2.2,h>0&&tt(c-t.x,f-t.z)>20?this.loft(t,c,f,o.i):this.ground(t,c,f,o.i,2.6)}loft(t,e,n,s){this.faceTo(t,e,n),e=Vt(e,-dt+1.5,dt-1.5),n=Vt(n,-Ne+1.5,Ne-1.5),this.begin(t,"drive",.14,()=>{let r=this.b,a=tt(e-r.x,n-r.z),o=this.err(t,.1),l=.62+a*.031,c=Math.cos(o),f=Math.sin(o),h=e-r.x,u=n-r.z,d=r.x+h*c+u*f,m=r.z+u*c-h*f;this.launch(t,fi(r,d,.3,m,l),"loft",s),this.rx=d,this.rz=m})}cross(t,e){let n=this.dir[t.team],s=null,r=-1e9;for(let l of this.P){if(l.team!==t.team||l===t||l.k===0)continue;let c=l.x*n;if(c<32||Math.abs(l.z)>13)continue;let f=9;for(let u of this.P)u.team!==t.team&&u.k&&(f=Math.min(f,tt(u.x-l.x,u.z-l.z)));let h=f+(c-34)*.25+(this.human(l.i)?4:0);h>r&&(r=h,s=l)}let a=s?Vt((s.x+s.vx*1)*n,36,dt-5.6)*n:n*(dt-9),o=s?Vt(s.z+s.vz*.8,-8,8):-Math.sign(t.z)*(2+e*4);this.faceTo(t,a,o),this.begin(t,"drive",.14,()=>{let l=this.b,c=tt(a-l.x,o-l.z),f=this.err(t,2.2);this.launch(t,fi(l,a+f*.6,1.75,o+f,.62+c*.027,0),"cross",s?s.i:-1),this.rx=a,this.rz=o})}shoot(t,e,n,s){let r=this.dir[t.team],a=this.b,o=tt(r*dt-t.x,t.z);this.faceTo(t,r*dt,0);let l=()=>{let c=this.P[(1-t.team)*11],f=e;f===null&&(f=c.z>0?-.86:.86);let h=this.aiTeam(t.team),u=h?this.diff(t.team).shot:.82,d=this.duoOn&&!h&&this.duo>=1,m=()=>(this.r()+this.r()+this.r()-1.5)/1.5,_=0;for(let y of this.P)if(y.team!==t.team&&y.k){let D=tt(y.x-t.x,y.z-t.z);D<2.4&&(_+=(2.4-D)/2.4)}let g=Math.abs(Cn(Math.atan2(r*dt-t.x,-t.z)-t.h)),p=d?.35:u*(1.5-t.sh)*(1+Math.min(1.4,_)*.55+g*.35)*(.55+o/26),v=Math.max(0,n-.82)*7,T=f*(Zn-.62)+m()*4.3*p,w=(s?.5+this.r()*1.2:.25+Math.pow(n,1.4)*1.95)+m()*1.35*p+v*(d?.2:.55+this.r()*.6);w=Math.max(.12,w);let E=s?13+t.jm*2:(18.5+n*11.5+t.sh*2)*(d?1.15:1),M=s||o<13?0:(f>0?1:-1)*r*(d?.5:.16+this.r()*.16)*(n<.75?1:.4),x=fi(a,r*dt,w,T,tt(r*dt-a.x,T-a.z)/E,M);this.stats[t.team].shots++,this.launch(t,x,d?"duo":"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:T,y:w,on:Math.abs(T)<Zn&&w<ra,duo:d,done:!1,react:this.diff(1-t.team)&&(this.aiTeam(1-t.team)?this.diff(1-t.team).react:h?.2:.3),e:m()},this.shot.on&&this.stats[t.team].on++,d&&(this.duo=0,this.duoOn=!1,this.duoFx=1.6)};s?l():this.begin(t,"shot",.17,l)}launch(t,e,n,s){let r=this.b;Object.assign(r,{vx:e.vx,vy:e.vy,vz:e.vz,cur:e.cur||0}),r.y<un+.03&&(r.y=un+.03),this.own=-1,this.hands=!1,t.noball=.42,this.last=t.team,this.lastP=t.i,this.rcv=s,this.pathT=-1;let a=n!=="shot"&&n!=="duo"&&n!=="clear"&&n!=="touch";if(this.lastK={by:t.i,team:t.team,type:n,to:s,t:this.t,done:!a},a&&this.stats[t.team].pass++,this.off=null,a&&this.kind0!=="throw"&&this.kind0!=="corner"&&this.kind0!=="goalkick"){let l=[];for(let c of this.P)c.team===t.team&&c!==t&&this.isOff(c)&&l.push(c.i);l.length&&(this.off=l)}this.kind0=null,this.ev(n==="shot"||n==="duo"?n:n==="pass"?"pass":"kick",t.i);let o=this.human(t.i);o&&s>=0&&!this.human(s)&&(o.c=s,o.sw=.6)}isOff(t){if(this.tr)return!1;let e=this.dir[t.team],n=t.x*e;if(n<.5||n<this.b.x*e+.2)return!1;let s=-99,r=-99;for(let a of this.P)if(a.team!==t.team){let o=a.x*e;o>s?(r=s,s=o):o>r&&(r=o)}return n>r+.35}faceTo(t,e,n){t.th=Math.atan2(e-t.x,n-t.z),t.h=Cn(t.h+Vt(Cn(t.th-t.h),-1.5,1.5))}kicks(t){for(let e of this.P)if(e.busy>0&&(e.busy-=t),e.noball>0&&(e.noball-=t),e.cool>0&&(e.cool-=t),e.boost>0&&(e.boost-=t),e.run>0&&(e.run-=t),e.wall>0&&(e.wall-=t),e.kick&&(e.kick.t-=t,e.th!==null&&e.th!==void 0&&this.face(e,e.th,t,14),e.kick.t<=0)){let n=e.kick;e.kick=null,this.own===e.i&&n.fn()}}slide(t,e){let n=this.b,s=e?tt(e.x,e.z):0,r=.3,a=Math.atan2(n.x+n.vx*r-t.x,n.z+n.vz*r-t.z);if(s>.3){let l=Math.atan2(e.x,e.z);a=Math.abs(Cn(a-l))<.9?a:l}t.h=a,t.act="slide",t.at=0,t.busy=1.5,t.sl={hit:!1,foul:!1};let o=Math.max(7.6,Math.min(9,tt(t.vx,t.vz)+1.5));t.vx=Math.sin(a)*o,t.vz=Math.cos(a)*o,this.ev("slide",t.i)}predict(){if(this.t-this.pathT<.1&&this.pathT>=0)return;this.pathT=this.t;let t={...this.b};this.path.length=0;for(let e=0;e<=50;e++){this.path.push([t.x,t.y,t.z]);for(let n=0;n<4;n++)oa(t,.02)}for(let e of this.P)e.mt=null}meet(t){if(this.own>=0)return null;if((this.pathT<0||!this.path.length)&&this.predict(),t.mt&&t.mt[3]===this.pathT)return t.mt;let e=this.top(t)*.93,n=this.path,s=null;for(let r=0;r<n.length;r++){let[a,o,l]=n[r],c=r*.08;if(o>(t.k===0?2.3:1.7))continue;if(Math.abs(a)>dt+1||Math.abs(l)>Ne+1)break;if(Math.max(0,tt(a-t.x-t.vx*.12,l-t.z-t.vz*.12)-.55)<=e*Math.max(0,c-.22)+.15){s=[a,l,c,this.pathT,o];break}}if(!s){let r=n[n.length-1];s=[Vt(r[0],-dt,dt),Vt(r[2],-Ne,Ne),4+tt(r[0]-t.x,r[2]-t.z)/e,this.pathT,0]}return t.mt=s}lane(t,e,n,s,r,a){let o=n-t,l=s-e,c=o*o+l*l||1,f=Vt(((r-t)*o+(a-e)*l)/c,0,1);return tt(t+o*f-r,e+l*f-a)+(f<.04?3:0)-f*1.2}brains(t){let e=this.b,n=this.P,s=this.own>=0?n[this.own]:null;if(this.own<0){this.predict();for(let r of[0,1]){let a=1e9,o=-1;for(let l of n)if(l.team===r&&l.act!=="fall"&&l.act!=="slide"&&(l.k||Math.abs(e.x+this.dir[r]*dt)<17)){let c=this.meet(l)[2]+(l.i===this.rcv?-.25:0)+(l.k===0?.15:0);c<a&&(a=c,o=l.i)}this.chase[r]=o,this["ct"+r]=a}}else this.chase=[-1,-1];if(s&&(this.poss=s.team),!this.mk||this.t-this.mk>.2){this.mk=this.t;for(let r of[0,1])this.plan(r,s)}for(let r of n){if(r.k===0){this.keeper(r,t);continue}if(this.human(r.i)&&this.ph==="play")continue;if(r.ctl=0,r.want=0,this.ph==="set"&&r.i===this.taker){r.wx=r.wz=0;continue}if(r.busy>0||r.act==="slide"||r.act==="fall"){r.wx=r.wz=0;continue}let a=this.aiTeam(r.team)?this.diff(r.team):Cl[2],o=this.top(r);if(s===r){this.carry(r,a,t,o);continue}if(this.own<0&&this.ph==="play"&&this.chase[r.team]===r.i&&!(this.rcv>=0&&this.rcv!==r.i&&n[this.rcv].team===r.team&&this.human(this.rcv))){let m=this.meet(r),_=m[0]-r.x,g=m[1]-r.z,p=tt(_,g)||1,v=m[2]>.5&&p<1.2,T=this.lastK;if(T&&T.team!==r.team&&this.t-T.t<a.react*2.2&&p>1.5)continue;let w=p<.25?0:Math.min(o,v?3:Math.max(4.5,p/Math.max(.12,m[2]-.05)*1.1));r.wx=_/p*w,r.wz=g/p*w,r.th=p<2?Math.atan2(e.x-r.x,e.z-r.z):null;continue}let l=r.gx,c=r.gz,f;if(r.press&&s){let m=-this.dir[r.team]*dt,_=m-s.x,g=-s.z,p=tt(_,g)||1,v=r.press===1?.55:4.2;l=e.x+s.vx*.3+_/p*v,c=e.z+s.vz*.3+g/p*v,r.want=r.press===1?1:0}let h=l-r.x,u=c-r.z,d=tt(h,u)||1;if(f=d<.6?0:r.press===1?Math.min(o,3.5+d*1.6):r.run>0?o*.98:d>9?o*.9:Math.min(5.2,1.1+d*.75),r.wx=h/d*f,r.wz=u/d*f,r.th=d<3&&!r.run&&(f<.7||tt(e.x-r.x,e.z-r.z)<9)||r.press===1&&d<2.5?Math.atan2(e.x-r.x,e.z-r.z):null,r.press===1&&s&&r.want&&this.aiTeam(r.team)&&r.cool<=0&&!r.act){let m=tt(e.x-r.x,e.z-r.z);m<2.6&&m>1.3&&this.r()<t*.16*a.bold&&s.k&&(this.slide(r,null),r.cool=4)}}}plan(t,e){let n=this.P,s=this.b,r=this.dir[t],a=this.poss===t,o=this.aiTeam(t)?this.diff(t):Cl[2],l=n.filter(h=>h.team===t&&h.k),c=n.filter(h=>h.team!==t);for(let h of l)h.press=0;let f=this.lineX(t);for(let h of l){let u=this.anchor(h,s.x,s.z,a),d=u[0]*r,m=u[1];if(a){if(h.run>0)d=Math.min(dt-6,f+10),m=h.z*.8,this.rcv===h.i&&(d=this.rx*r,m=this.rz);else{if(d=Math.min(d,Math.max(f-.6,s.x*r-1)),e&&e!==h){let _=0,g=0;for(let v of c){let T=tt(v.x-d*r,v.z-m);T<6&&(_+=(d*r-v.x)/(T+.3)*(6-T)*.45,g+=(m-v.z)/(T+.3)*(6-T)*.6)}d+=_*r,m+=g;let p=tt(e.x-d*r,e.z-m);p<8&&(m+=(m>=e.z?1:-1)*(8-p)),d=Math.min(d,Math.max(f-.4,s.x*r-1))}e&&(h.role==="F"||h.role==="M"&&this.r()<.3)&&h.x*r>f-9&&h.x*r<f+.3&&s.x*r>-25&&this.r()<(this.aiTeam(t)?.11:.2)*(.6+o.bold)&&(h.run=1.7+this.r())}if(s.x*r>30&&Math.abs(s.z)>13&&(h.k===9||h.k===7||h.k===6||(s.z>0?h.k===8:h.k===10))){let _={9:[8,-1.5],7:[13,3],6:[15,-4],8:[7,-5],10:[7,5]}[h.k];d=Math.min(dt-_[0],Math.max(f,s.x*r-1)),m=_[1]+Math.sin(this.t*.7+h.k)*2}}h.gx=Vt(d,-48,dt-3)*r,h.gz=Vt(m,-32.5,32.5)}if(!a){if(e){let m=-r*dt,_=l.filter(v=>!this.human(v.i)&&v.act!=="fall").map(v=>[tt(v.x-s.x-e.vx*.4,v.z-s.z-e.vz*.4)+(Math.abs(v.x-m)>Math.abs(s.x-m)+1?5:0),v]).sort((v,T)=>v[0]-T[0]),g=this.H.some(v=>v.team===t&&tt(n[v.c].x-s.x,n[v.c].z-s.z)<7),p=s.x*r>24&&!this.aiTeam(t)?0:1;_[0]&&(p||_[0][0]<8)&&(_[0][1].press=g?2:1),_[1]&&_[1][0]<16&&o.press>1&&!g&&(_[1][1].press=2)}let h=new Set,u=-r*dt,d=c.filter(m=>m.k&&m!==e&&tt(m.x-u,m.z)<44).sort((m,_)=>tt(m.x-u,m.z)-tt(_.x-u,_.z));for(let m of d.slice(0,6)){let _=null,g=13;for(let p of l){if(p.press||h.has(p.i)||p.role==="F"||this.human(p.i))continue;let v=tt(p.gx-m.x,p.gz-m.z)*.6+tt(p.x-m.x,p.z-m.z)*.4;v<g&&(g=v,_=p)}if(_){h.add(_.i);let p=u-m.x,v=-m.z,T=tt(p,v)||1,w=1.3+Math.min(3,tt(m.x-s.x,m.z-s.z)*.07),E=this.aiTeam(t)?o.mark:this.aiTeam(1-t)?.75:.42;_.gx=_.gx*(1-E)+(m.x+p/T*w+m.vx*.3)*E,_.gz=_.gz*(1-E)+(m.z+v/T*w+m.vz*.3)*E}}}}lineX(t){let e=this.dir[t],n=-99,s=-99;for(let r of this.P)if(r.team!==t){let a=r.x*e;a>n?(s=n,n=a):a>s&&(s=a)}return Math.max(0,s)}carry(t,e,n,s){let r=this.b,a=this.dir[t.team],o=this.P;t.nx-=n;let l=t.x*a,c=tt(dt-l,t.z),f=99,h=null;for(let m of o)if(m.team!==t.team){let _=tt(m.x-t.x,m.z-t.z);_<f&&(f=_,h=m)}if(t.nx<=0&&!t.kick){t.nx=e.think*(.9+this.r()*.8),(t.hold===void 0||t.hold<this.t-6)&&(t.hold=this.t);let m=this.t-(t.gain||this.t);if(l>24&&c<29){let M=Math.abs(Math.atan2(Zn+t.z,dt-l)+Math.atan2(Zn-t.z,dt-l)),x=0;for(let D of o)D.team!==t.team&&D.k&&this.lane(t.x,t.z,a*dt,t.z*.2,D.x,D.z)<1.2&&x++;if(M*1.5+(c<12?.35:c<18?.14:-.08)-x*.16+(f<2?.08:0)>.3+this.r()*.34*(1.6-e.bold)){this.shoot(t,this.r()<.75?null:this.r()*2-1,Vt(.38+c/60+this.r()*.3,0,.86),!1);return}}if(l>36&&Math.abs(t.z)>14&&(f<5||l>45)&&this.r()<.6){this.cross(t,.5);return}let _=null,g=-1e9;for(let M of o){if(M.team!==t.team||M===t||M.act==="fall")continue;let x=tt(M.x-t.x,M.z-t.z);if(x<5||x>44||this.isOff(M)&&this.r()<.93)continue;let y=9,D=14;for(let P of o)P.team!==t.team&&(y=Math.min(y,this.lane(t.x,t.z,M.x+M.vx*.5,M.z+M.vz*.5,P.x,P.z)),D=Math.min(D,tt(P.x-M.x,P.z-M.z)));let A=x>26;if(y-=x*.045,y<1.6&&!A)continue;let U=(M.x*a-l)*.082+Math.min(D,9)*.15+Math.min(y,4)*.16-x*.012-(M.k===0?1.1:0)-(A?1.5:0)+(M.x*a>32&&Math.abs(M.z)<16?.7:0);U+=(this.r()-.5)*.8*(1.5-e.bold),U>g&&(g=U,_=[M,y,A])}let p=null;for(let M of o)M.team===t.team&&M.run>.5&&M.k&&!this.isOff(M)&&M.x*a>l-4&&tt(M.x-t.x,M.z-t.z)<34&&(p=M);if(p&&m>.6&&this.r()<.6*e.bold){let M=Math.atan2(p.x+a*10-t.x,p.z-t.z);this.through(t,M,this.r()*.3);return}let v=f<3.2?1-f/3.2:0,T=(m<.9&&f>1.9?-1.4:0)+.25+v*1.25+Math.min(1.2,m*.3)-(l<-20?-.3:0);if(_&&g+T>1.75+this.r()*.7){_[2]||_[1]<1.15?this.loft(t,_[0].x+_[0].vx*.8,_[0].z+_[0].vz*.8,_[0].i):this.pass(t,_[0]);return}if(l<-34&&v>.4){this.loft(t,t.x+a*42,t.z*1.1+(this.r()-.5)*20,-1);return}let w=-1e9,E=0;for(let M=-4;M<=4;M++){let x=Math.atan2(a*(dt-l>8?dt-l:8),-t.z*(l>15?1:.25)),y=x+M*.38,D=Math.cos(M*.38)*2.1,A=t.x+Math.sin(y)*5,L=t.z+Math.cos(y)*5;(Math.abs(L)>Ne-1.5||Math.abs(A)>dt-1.5)&&(D-=3);for(let U of o)if(U.team!==t.team){let P=this.lane(t.x,t.z,A,L,U.x+U.vx*.3,U.z+U.vz*.3);P<3&&(D-=(3-P)*.85)}D-=Math.abs(Cn(y-t.h))*.25,D+=this.r()*.3,D>w&&(w=D,E=y)}t.da=E,t.ds=f>5||f>2.4&&h&&(h.x-t.x)*Math.sin(E)+(h.z-t.z)*Math.cos(E)<0?s*.9:5}if(t.kick)return;let u=t.da===void 0?Math.atan2(a,0):t.da,d=t.ds||5;t.wx=Math.sin(u)*d,t.wz=Math.cos(u)*d,t.th=null}keeper(t,e){let n=this.b,s=this.dir[t.team],r=-s*dt,a=this.P,o=this.own>=0?a[this.own]:null,l=this.aiTeam(t.team)?this.diff(t.team):{gk:this.aiTeam(1-t.team)?1.1:1.7,react:.2};if(t.th=Math.atan2(n.x-t.x,n.z-t.z),t.ctl=0,t.want=0,t.act.startsWith("dive")||t.act==="high"||t.act==="fall"){t.wx=t.dvx||0,t.wz=t.dvz||0,t.at>.5&&(t.wx=t.wz=0);return}if(this.ph==="set"&&t.i===this.taker){t.wx=t.wz=0;return}if(o===t){if(t.wx=t.wz=0,this.human(t.i)&&this.t-t.gain<5)return;if(!t.kick&&this.t-t.gain>1.3){let p=null,v=-9;for(let T of a)if(T.team===t.team&&T.k){let w=20;for(let x of a)x.team!==t.team&&(w=Math.min(w,tt(x.x-T.x,x.z-T.z)));let E=tt(T.x-t.x,T.z-t.z);if(E>34)continue;let M=Math.min(w,12)-E*.1+this.r()*2;M>v&&(v=M,p=T)}p&&v>5?this.pass(t,p):this.loft(t,t.x+s*46,(this.r()-.5)*36,-1)}return}let c=this.shot;if(c&&c.team!==t.team&&!c.done&&this.own<0){c.t+=e;let p=this.kind==="penalty";if(n.vx*s<-3||c.t<.05){let T=(t.x-n.x)/(n.vx||.001);if(c.t>c.react*(c.duo?1.6:1)&&T>0&&T<1.6&&!p){let w={...n},E=Math.round(T/.02);for(let A=0;A<E;A++)oa(w,.02);let M=c.e*.62*l.gk*(tt(n.vx,n.vz)/24),x=w.z+M,y=x-t.z,D=Math.abs(y);t.wz=Vt(y*5,-4.2,4.2),t.wx=0,Math.abs(x)<Zn+1.2&&T<.6&&!t.act&&(D>.85?this.dive(t,y,T,w.y):w.y>1.75&&(t.act="high",t.at=Math.max(0,.25-T),t.dvx=0,t.dvz=y/Math.max(.1,T)));return}if(!p){t.wx=t.wz=0;return}}}if(this.kind==="penalty"&&(this.ph==="set"||this.shot))return;let f=(p,v)=>Math.abs(p-r)<15.5&&Math.abs(v)<19;if(this.own<0&&this.chase[t.team]===t.i&&this.ph==="play"){let p=this.meet(t);if(f(p[0],p[1])&&p[2]<this["ct"+(1-t.team)]-.1){let v=tt(p[0]-t.x,p[1]-t.z)||1,T=Math.min(this.top(t),v/Math.max(.1,p[2])*1.2+1);t.wx=(p[0]-t.x)/v*T,t.wz=(p[1]-t.z)/v*T;return}}let[h,u]=this.gkPos(t,n.x,n.z);if(o&&o.team!==t.team&&Math.abs(o.x-r)<19&&Math.abs(o.z)<17){let p=0;for(let v of a)v.team===t.team&&v.k&&Math.abs(v.x-r)<Math.abs(o.x-r)&&this.lane(o.x,o.z,r,0,v.x,v.z)<2.2&&p++;if(!p){let v=tt(n.x-r,n.z),T=Math.min(v-2.2,6.5);if(T>1&&(h=r+(n.x-r)/v*T,u=n.z/v*T),tt(n.x-t.x,n.z-t.z)<2.6&&!t.act&&t.cool<=0){let w=n.z-t.z;t.cool=1.6,this.r()<.6/l.gk&&this.dive(t,w,.25,.3)}}}let d=h-t.x,m=u-t.z,_=tt(d,m)||1,g=_<.15?0:Math.min(5,_*3.2);t.wx=d/_*g,t.wz=m/_*g}dive(t,e,n,s){t.h=Math.atan2(this.dir[t.team],0);let r=Math.sin(t.h)*-1*1,a=-Math.sin(t.h),o=Math.sign(e)===Math.sign(a)?1:-1;t.act=o>0?"dive":"diveM",t.at=Math.max(0,.42-n),t.dy=s;let l=Math.abs(e)-1.55;t.dvz=Math.sign(e)*Vt(l/Math.max(.18,n),-1.5,4.6),t.dvx=0,t.busy=1.5,t.dz=Math.sign(e),this.ev("dive",t.i)}move(t,e,n){for(let s of this.P){if(this.anim1(s,t),e&&(s.wx=s.vx*.9,s.wz=s.vz*.9),n&&s.i===this.taker){s.vx=s.vz=0;continue}if(s.act==="slide"){let a=s.at<.75?.982:.86;s.vx*=a,s.vz*=a}else if(s.act==="fall")s.vx*=.93,s.vz*=.93;else if(s.act.startsWith("dive")||s.act==="high")s.vx=s.wx||0,s.vz=s.wz||0;else if(s.wall>0)s.vx=s.vz=0;else if(s.busy>0&&(s.kick||s.act))s.vx*=.955,s.vz*=.955;else{let a=s.boost>0?1.12:1;n&&this.kind!=="kickoff"?this.accel(s,(s.wx||0)*.5,(s.wz||0)*.5,t):n?s.vx=s.vz=0:this.accel(s,(s.wx||0)*a,(s.wz||0)*a,t)}if(this.integ(s,t),s.k===0){let a=dt-.25;s.x=Vt(s.x,-a,a)}let r=tt(s.vx,s.vz);s.stam=Math.min(1,s.stam+t*(r<5.5?.03:-.004)),!(s.act==="slide"||s.act==="fall"||s.act.startsWith("dive"))&&(s.th!==null&&s.th!==void 0&&(r<5.6||s.kick)?this.face(s,s.th,t,8):r>.6&&this.face(s,Math.atan2(s.vx,s.vz),t,13-r*.5))}this.apart()}apart(){let t=this.P;for(let e=0;e<22;e++)for(let n=e+1;n<22;n++){let s=t[e],r=t[n],a=r.x-s.x,o=r.z-s.z,l=a*a+o*o;if(l>.42||l<1e-6||s.act==="slide"||r.act==="slide"||s.act==="fall"||r.act==="fall"||s.wall>0&&r.wall>0)continue;let c=Math.sqrt(l),f=(.65-c)*.5,h=s.i===this.own?.35:.5;s.x-=a/c*f*h*2,s.z-=o/c*f*h*2,r.x+=a/c*f*(1-h)*2,r.z+=o/c*f*(1-h)*2}}ballTick(t,e){let n=this.b,s=n.x,r=this.own>=0?this.P[this.own]:null;if(r&&!e){if(this.hands){n.x=r.x+Math.sin(r.h)*.34,n.z=r.z+Math.cos(r.h)*.34,n.y=1.08,n.vx=r.vx,n.vz=r.vz,n.vy=0;return}let c=tt(r.vx,r.vz),f=this.human(r.i),h=c>6;r.dph=(r.dph||0)+t*(h?7.2:9);let u=r.kick?.5:.52+c*.05+(h?.55:.18)*(.5+.5*Math.sin(r.dph)),d=r.h,m=r.x+Math.sin(d)*u+Math.cos(d)*.12*r.foot,_=r.z+Math.cos(d)*u-Math.sin(d)*.12*r.foot,g=r.kick?16:11;n.vx=r.vx+(m-n.x)*g,n.vz=r.vz+(_-n.z)*g;let p=tt(n.vx,n.vz),v=c+7;p>v&&(n.vx*=v/p,n.vz*=v/p),n.y>un+.01?(n.vy-=9.81*t,n.y=Math.max(un,n.y+n.vy*t),n.vy*=.9):(n.y=un,n.vy=0),n.x+=n.vx*t,n.z+=n.vz*t,tt(n.x-r.x,n.z-r.z)>2.1&&(this.own=-1)}else{let c=oa(n,t);c>2&&this.ev("bounce",Math.round(c))}if(this.path.length&&this.own<0&&!e){let c=this.path[0]}let a=Math.abs(n.x),o=Math.abs(n.z),l=Math.sign(n.x);if(a>dt-.5&&a<dt+.4&&!this.inNet){let c=(h,u,d,m)=>{let _=n.vx*h+n.vy*u+n.vz*d;n.x+=h*m,n.y+=u*m,n.z+=d*m,_<0&&(n.vx-=1.62*_*h,n.vy-=1.62*_*u,n.vz-=1.62*_*d,_<-3&&this.ev("post",0),this.pathT=-1,this.shot&&this.ph==="play"&&(this.ev("ooh",1),this.shot.done=!0))},f=.06+un;if(n.y<2.55){let h=n.x-l*(dt+.06),u=o-3.72,d=tt(h,u);d<f&&d>1e-4&&c(h/d,0,u/d*Math.sign(n.z),f-d)}if(o<3.78){let h=n.x-l*(dt+.06),u=n.y-2.5,d=tt(h,u);d<f&&d>1e-4&&c(h/d,u/d,0,f-d)}}if(this.inNet){let c=n.x*this.inNet;c>dt+1.72&&(n.x=this.inNet*(dt+1.72),n.vx*=-.12,n.vz*=.5),c<dt+.2&&(n.x=this.inNet*(dt+.2),n.vx=Math.abs(n.vx)*.2*this.inNet),Math.abs(n.z)>3.5&&(n.z=Math.sign(n.z)*3.5,n.vz*=-.15),n.y>2.3&&(n.y=2.3,n.vy*=-.1),n.vx*=.985,n.vz*=.985;return}if(!e&&this.ph==="play")if(a>dt+un){if(o<Zn&&n.y<ra){this.goal(l);return}let c=this.dir[0]===l?0:1;if(this.shot&&this.shot.team===c&&o<9&&n.y<6&&this.ev("ooh",0),this.pens){this.penEnd(!1);return}let f=Math.sign(n.z)||1;this.ev("out",0),this.kind="x",this.last===c?this.dead("goalkick",1-c,l*(dt-5.5),f*5):(this.stats[c].corners++,this.dead("corner",c,l*(dt-.3),f*(Ne-.3)))}else o>Ne+un&&(this.ev("out",0),this.dead("throw",1-this.last,Vt(n.x,-dt+1,dt-1),Math.sign(n.z)*(Ne+.1),.95))}goal(t){let e=this.dir[0]===t?0:1;if(this.inNet=t,this.ev("net",0),this.tr){this.tr.goal=!0,this.own=-1,this.ev("ooh",0);return}if(this.pens){this.penEnd(!0);return}this.score[e]++;let n=this.lastP;this.shot&&this.shot.team===e&&(n=this.shot.by),this.og=this.P[n].team!==e,this.scorer=this.og?e*11+9:n,this.scorT=e,this.assist=-1,!this.og&&this.asst&&this.asst[0]===n&&this.t-this.asst[2]<9&&(this.assist=this.asst[1]),this.goals.push([e,n,this.min(),this.og?1:0,this.assist]),this.stats[e].on<this.score[e]&&this.stats[e].on++,this.celK=this.r()<.5,this.ph="goal",this.pt=0,this.own=-1,this.ev("goal",e);for(let s of this.P)s.kick=null,s.buf=null}min(){return Math.min(90,Math.floor(Math.min(this.clock,this.cfg.half*(this.halfN+1))/this.cfg.half*45)+1)}gainBall(t,e){let n=this.b,s=this.lastK;if(this.off&&this.off.includes(t.i)){this.off=null,this.ev("offside",t.i),this.dead("free",1-t.team,Vt(t.x,-dt+1,dt-1),Vt(t.z,-Ne+1,Ne-1),1.7);return}if(this.off=null,s&&!s.done&&s.team===t.team&&s.by!==t.i){this.stats[t.team].ok++,this.asst=[t.i,s.by,this.t];let r=this.human(s.by)||this.H.find(o=>o.team===t.team&&o.last===s.by),a=this.human(t.i);if(this.H.length>1&&this.H[0].team===this.H[1].team&&this.passBy!==void 0){let o=this.H.find(l=>l.id===this.passBy);o&&a&&a!==o&&(this.duo=Math.min(1,this.duo+.25),this.duo>=1&&(this.duoOn=!0),this.ev("duo+",0))}}if(s&&(s.done=!0),this.own=t.i,this.hands=!1,this.last=t.team,this.lastP=t.i,this.shot=null,this.rcv=-1,t.gain=this.t,t.nx=Math.max(t.nx,.16),this.poss!==t.team&&(this.duo=Math.max(0,this.duo-(this.duo<1?.12:0))),this.poss=t.team,t.buf&&this.t-t.buf.at<.9&&t.buf.h.c===t.i){let r=t.buf,a=r.h;t.buf=null;let o=a.x,l=a.z;tt(a.x,a.z)<.2&&(a.x=r.x,a.z=r.z),this.humanKick(a,t,r.t,r.pw),a.x=o,a.z=l}else t.buf=null}contacts(t){if(this.ph!=="play")return;let e=this.b,n=this.P;for(let o of n)if(o.act==="slide"&&o.at>.08&&o.at<.72){let l=o.x+Math.sin(o.h)*.85,c=o.z+Math.cos(o.h)*.85,f=this.own>=0?n[this.own]:null;if(!o.sl.hit&&e.y<.6&&!this.hands&&tt(e.x-l,e.z-c)<.8){o.sl.hit=!0,this.stats[o.team].tackles++;let h=o.h+(this.r()-.5)*.9,u=5+this.r()*4;this.own=-1,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,e.vx=Math.sin(h)*u,e.vz=Math.cos(h)*u,e.vy=.8,this.pathT=-1,o.noball=.5,this.ev("tackle",o.i),f&&(f.noball=.6,tt(f.x-o.x,f.z-o.z)<1.5&&this.r()<.7&&(f.act="fall",f.at=0,f.busy=1.7))}for(let h of n)if(h.team!==o.team&&h.act!=="fall"&&h.act!=="jump"&&!o.sl.foul&&tt(h.x-l,h.z-c)<.55){if(o.sl.hit){this.r()<.3&&(h.act="fall",h.at=0,h.busy=1.6),o.sl.foul=!0;continue}o.sl.foul=!0,h.act="fall",h.at=0,h.busy=1.7,this.foul(o,h);return}}if(this.own>=0){let o=n[this.own];if(this.hands)return;for(let l of n){if(l.team===o.team||l.busy>0||l.cool>0||l.act==="fall"||l.act==="slide")continue;let c=tt(l.x-e.x,l.z-e.z),f=tt(o.x-e.x,o.z-e.z),h=this.human(l.i);if(!(l.want||h&&c<.75||l.k===0)||c>(l.k===0?1.5:1.12))continue;let d=Math.abs(Cn(Math.atan2(l.x-o.x,l.z-o.z)-o.h)),m=this.aiTeam(l.team)?this.diff(l.team).tackle:.74,_=(d<1.2?1:d<2.1?.62:.22)*m*(.7+l.tk*.5)*(c<f?1.25:.85)*(tt(o.vx,o.vz)>6?1.18:.92);if(this.human(o.i)&&(_*=this.aiTeam(l.team)?this.diff(l.team).steal:.62),l.k===0&&(_=.5/(this.aiTeam(l.team)?m*0+this.diff(l.team).gk:1)),this.r()<_){if(this.stats[l.team].tackles++,this.ev("tackle",l.i),l.k===0&&this.keepBox(l)){this.catchBall(l);return}if(o.noball=.75,o.busy=.22,o.kick=null,this.lastK=null,this.off=null,this.r()<.82)this.gainBall(l),l.nx=.5;else{let g=l.h+(this.r()-.5)*1.6;this.own=-1,this.last=l.team,this.lastP=l.i,e.vx=Math.sin(g)*4.5,e.vz=Math.cos(g)*4.5,this.pathT=-1}l.cool=.5;return}l.cool=this.aiTeam(l.team)?1.15+(1-m)*.8:.8}return}let s=tt(e.vx,e.vy,e.vz),r=null,a=9;for(let o of n){if(o.noball>0||o.act==="fall"||o.act==="slide"||this.ph!=="play")continue;let l=tt(o.x-e.x,o.z-e.z);if(o.k===0){if(this.save(o,l,s))return;continue}if(o.busy>0)continue;let c=o.i===this.rcv?1.1:this.lastK&&!this.lastK.done&&this.last!==o.team?.62:.8;if(!(l>c+.2)){if(e.y<1.25&&l<c)l<a&&(a=l,r=o);else if(e.y>=1.25&&e.y<2.6*o.jm&&!o.act&&l<.95){let f=9;for(let d of n)d.team!==o.team&&d.act!=="fall"&&(f=Math.min(f,tt(d.x-o.x,d.z-o.z)));let h=o.x*this.dir[o.team];if(h>36&&Math.abs(o.z)<11&&(!this.human(o.i)||o.buf)||f<1.9||o.buf||h<-36&&e.vx*this.dir[o.team]<0){this.header(o);return}if(e.y<1.75&&l<.7){e.vx*=.2,e.vz*=.2,e.vy=Math.min(e.vy,-.5),this.ev("touch",o.i),this.gainBall(o);return}}}}if(r){let o=r,l=this.shot,c=this.last===o.team;if(s>19&&!(o.i===this.rcv&&c)){a<.5&&(!l||this.r()<.8)&&(e.vx*=-.25+(this.r()-.5)*.3,e.vz=e.vz*.3+(this.r()-.5)*7,e.vy=1+this.r()*3,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,l&&(l.done=!0,this.shot=null),this.pathT=-1,o.noball=.3,this.ev("block",o.i));return}if(!c&&this.lastK&&!this.lastK.done&&s>11&&this.r()>.35){a<.55&&(e.vx=e.vx*.3+o.vx*.4+(this.r()-.5)*3,e.vz=e.vz*.3+o.vz*.4+(this.r()-.5)*3,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,o.noball=.12,this.rcv=-1,this.pathT=-1,this.ev("block",o.i));return}this.ev("touch",o.i),this.gainBall(o)}}keepBox(t){let e=-this.dir[t.team]*dt;return Math.abs(t.x-e)<16.5&&Math.abs(t.z)<20}catchBall(t){if(this.gainBall(t),this.ph!=="play")return;this.hands=!0,t.act||(t.act="gkcatch",t.at=.1),t.kick=null,t.gain=this.t;let e=this.H.filter(n=>n.team===t.team);e.length&&!this.human(t.i)&&(e[0].c=t.i),this.ev("catch",t.i)}save(t,e,n){let s=this.b,r=this.shot,a=this.keepBox(t);if(e>3.2)return!1;let o=this.lastK&&this.lastK.team===t.team&&this.lastK.to===t.i&&this.lastK.type==="pass";if(t.act.startsWith("dive")||t.act==="high"){let l=t.dz||1,c=!1;if(t.act==="high")c=e<.75&&s.y<2.75;else{let u=1.95*Vt((t.at-.05)/.34,0,1)*Vt(1.35-(t.at-.42)*.55,.75,1),d=(s.z-t.z)*l;c=Math.abs(s.x-t.x)<.55&&d>-.45&&d<u+.22&&s.y<2.55&&!(s.y>1.95&&d>1.35&&this.r()<.06)&&t.at<1.2}if(!c||t.done===r&&r)return!1;r&&this.stats[t.team].saves++;let f=n<15&&this.r()<.7||t.act==="high"&&n<22;if(r&&(t.done=r),f&&a)return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0;let h=this.dir[t.team];return s.vx=h*(2+this.r()*4)*(Math.abs(s.z)>2.2&&this.r()<.75?-1.6:1),s.vz=(t.dz||Math.sign(s.z)||1)*(4+this.r()*5),s.vy=1.5+this.r()*3,s.cur=0,this.last=t.team,this.lastP=t.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,t.noball=.7,this.pathT=-1,this.ev("save",t.i),this.ev("ooh",1),this.pens&&this.penEnd(!1),!0}return t.noball>0||t.act==="fall"||e>(n>14?.8:1.05)||s.y>2.5?!1:o||!a?(s.y<1&&this.gainBall(t),!0):(r&&this.stats[t.team].saves++,n>24&&this.r()<.45?(s.vx=this.dir[t.team]*6,s.vz=(this.r()-.5)*12,s.vy=2,this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.off=null,t.noball=.4,this.pathT=-1,this.ev("save",t.i),this.pens&&this.penEnd(!1),!0):(this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0))}header(t){let e=this.b,n=this.P,s=t,r=-1;for(let p of n)if(p.k&&p.noball<=0&&p.busy<=0&&!p.act&&tt(p.x-e.x,p.z-e.z)<1.15){let v=p.jm+this.r()*.7+(p.star?.15:0)-tt(p.x-e.x,p.z-e.z)*.4;v>r&&(r=v,s=p)}t=s,t.act="jump",t.at=.42,t.nod=1;let a=this.dir[t.team],o=t.x*a,l=tt(dt-o,t.z);this.ev("head",t.i);let c=this.human(t.i),f=t.buf?t.buf.t==="S":!0;if(this.off&&this.off.includes(t.i)){this.gainBall(t);return}if(this.lastK&&!this.lastK.done&&this.lastK.team===t.team&&(this.stats[t.team].ok++,this.asst=[t.i,this.lastK.by,this.t]),l<15&&Math.abs(t.z)<12&&f){let p=c&&tt(c.x,c.z)>.3?Vt(c.z*1.2,-1,1):null;this.shoot(t,p,.4,!0),t.buf=null;return}let h=null,u=1e9,d=c&&tt(c.x,c.z)>.3?Math.atan2(c.x,c.z):o<-25?Math.atan2(a,Math.sign(t.z)*.5):null;for(let p of n)if(p.team===t.team&&p!==t&&p.k){let v=tt(p.x-t.x,p.z-t.z);if(v<4||v>18)continue;let T=d===null?0:Math.abs(Cn(Math.atan2(p.x-t.x,p.z-t.z)-d)),w=v*.2+T*6-(p.x-t.x)*a*.1;w<u&&(u=w,h=p)}let m,_;if(h&&!(o<-34))m=h.x+h.vx*.5,_=h.z+h.vz*.5;else{let p=d===null?Math.atan2(a,0):d;m=t.x+Math.sin(p)*14,_=t.z+Math.cos(p)*14,h=null}let g=tt(m-e.x,_-e.z);this.launch(t,fi(e,m+this.err(t,3),.2,_+this.err(t,3),.45+g*.035),"head",h?h.i:-1),this.rx=m,this.rz=_,t.busy=.4,t.buf=null}foul(t,e){let n=this.dir[e.team],s=e.x*n,r=s>dt-16.5&&Math.abs(e.z)<20.16;this.stats[t.team].fouls++,this.ev("foul",t.i),this.r()<.4&&t.yel<1&&(t.yel++,this.ev("yellow",t.i)),r?(this.ev("pen",e.team),this.dead("penalty",e.team,n*(dt-11),0,2.4)):this.dead("free",e.team,Vt(e.x,-dt+2,dt-2),Vt(e.z,-Ne+1,Ne-1),2.1)}setTick(t){let e=this.P[this.taker],n=this.b,s=this.kind,r=this.dir[e.team];for(let l of this.H){for(let c of l.q)l.c===e.i?c[1]!=="W"&&c[1]!=="L"&&!e.kick&&this.takeSet(e,l,c[1],c[2]||0):s==="penalty"&&l.c===(1-e.team)*11?this.keep=Math.sign(l.z)||(this.r()<.5?-1:1):c[1]==="W"&&l.team!==e.team&&(l.c=this.nextFree(l));l.q.length=0,s==="penalty"&&l.team!==e.team&&l.c===(1-e.team)*11&&(l.kz=l.z)}s==="throw"&&(n.x=e.x+Math.sin(e.h)*.1,n.z=e.z+Math.cos(e.h)*.1,n.y=2.05,e.act="throwin",e.kick||(e.at=0));let a=this.human(e.i);if(a&&s!=="kickoff"&&!e.kick&&tt(a.x,a.z)>.3&&s!=="penalty"){let l=Math.atan2(a.x,a.z);if(s==="throw"){let c=n.z>0?Math.PI:0;l=c+Vt(Cn(l-c),-1.2,1.2)}this.face(e,l,t,4),(s==="free"||s==="goalkick")&&(e.x=n.x-Math.sin(e.h)*1.8,e.z=n.z-Math.cos(e.h)*1.8)}let o=a?s==="penalty"?12:9:s==="kickoff"?1:s==="penalty"?2.2:1.3;if(!e.kick&&this.kt>o&&this.takeSet(e,null,"P",.3),e.kick){if(e.at+=t,e.kick.t-=t,s!=="throw"&&e.kick.run){let l=e.kick.run,c=Vt(1-e.kick.t/l,0,1),f=e.kick.ox,h=e.kick.oz,u=e.kick.a,d=n.x-Math.sin(u)*.45,m=n.z-Math.cos(u)*.45;e.vx=(d-f)/l,e.vz=(m-h)/l,e.x=f+(d-f)*c,e.z=h+(m-h)*c,e.h=u,e.kick.t<aa[e.kick.act]&&!e.act&&(e.act=e.kick.act+(e.foot<0?"M":""),e.at=aa[e.kick.act]-e.kick.t)}if(e.kick.t<=0){let l=e.kick.fn;e.kick=null,this.ph="play",this.pt=0,this.kind0=s,this.own=e.i,this.mk=0,e.busy=.3,e.wx=e.wz=0,l(),s!=="penalty"&&(this.kind="open")}}}nextFree(t){let e=this.b;return this.P.filter(s=>s.team===t.team&&s.k&&!this.human(s.i)).sort((s,r)=>tt(s.x-e.x,s.z-e.z)-tt(r.x-e.x,r.z-e.z))[0].i}takeSet(t,e,n,s){let r=this.kind,a=this.b,o=this.dir[t.team],l=e?tt(e.x,e.z):0,c=l>.25?Math.atan2(e.x,e.z):t.h,f="pass",h,u=c,d=0;this.passBy=e?e.id:void 0;let m=(g,p)=>this.pick(t,c,g,p),_=()=>{let g=null,p=1e9;for(let v of this.P)if(v.team===t.team&&v!==t&&v.k){let T=9;for(let M of this.P)M.team!==t.team&&(T=Math.min(T,tt(M.x-v.x,M.z-v.z)));let w=tt(v.x-t.x,v.z-t.z);if(w<4)continue;let E=w-T*2.2-(v.x-t.x)*o*.15+(this.human(v.i)?-2:0);E<p&&(p=E,g=v)}return g};if(r==="kickoff"){let g=this.P[t.team*11+(this.H.filter(v=>v.team===t.team).length>1?8:10)],p=e&&l>.3&&m(12)||g;u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,5)}else if(r==="throw"){let g=(e&&l>.3?m(8+s*18):null)||_(),p=g?g.x+g.vx*.5:t.x+o*8,v=g?g.z+g.vz*.5:t.z*.7;t.h=Math.atan2(p-t.x,v-t.z),t.at=0,t.kick={t:aa.throwin,fn:()=>{let T=Math.min(26,tt(p-a.x,v-a.z));this.launch(t,fi(a,p,.35,v,.45+T*.035),"throw",g?g.i:-1),this.rx=p,this.rz=v}},t.act="throwin";return}else if(r==="penalty"){let g=!e,p=g?(this.r()<.5?-1:1)*(.55+this.r()*.45):l>.2?Vt(e.z*1.25,-1,1):0,v=g?.3+this.r()*.4:s;f="shot",u=Math.atan2(o*11,p*2.4),h=()=>this.penShot(t,p,v,g)}else if(r==="corner"){f="drive";let p=e&&l>.3&&n==="P"&&s<.15?_():null;if(p)u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,5),f="pass";else{let v=e&&l>.3?Vt(-Math.sign(a.z)*0+e.z*6,-7,7):(this.r()-.5)*9,T=this.P.filter(x=>x.team===t.team&&x!==t&&x.x*o>33&&Math.abs(x.z)<12).sort((x,y)=>Math.abs(x.z-v)-Math.abs(y.z-v)),w=T[0],E=o*(dt-6.5-this.r()*3),M=w?w.z*.8:v;u=Math.atan2(E-a.x,M-a.z),h=()=>{let x=tt(E-a.x,M-a.z),y=this.err(t,2);this.launch(t,fi(a,E+y,1.8,M+y,.65+x*.028,Math.sign(a.z)*o*.12),"cross",w?w.i:-1),this.rx=E,this.rz=M,w&&(w.run=1)}}}else{let g=tt(o*dt-a.x,a.z);if(e&&n==="S"&&g<36||!e&&r==="free"&&g<27&&this.r()<.75){f="shot",u=Math.atan2(o*dt-a.x,-a.z);let v=e&&l>.25?Vt(e.z*1.25,-1,1):null,T=e?s:.5+this.r()*.2;h=()=>{this.own=t.i,this.freeShot(t,v,T)}}else{let v=r==="goalkick"?e?s>.3:this.r()<.5:s>.5,T=(e&&l>.3?m(10+s*34,v):null)||(v?this.P[t.team*11+[9,6,7,5][Math.floor(this.r()*4)]]:_());f=v?"drive":"pass",u=Math.atan2(T.x-a.x,T.z-a.z),h=()=>{if(v){let w=tt(T.x-a.x,T.z-a.z);this.launch(t,fi(a,T.x,.3,T.z,.62+w*.032),"loft",T.i)}else this.rollTo(t,T.x,T.z,T.i,6);this.rx=T.x,this.rz=T.z}}}d=r==="kickoff"?.32:r==="penalty"?.85:.62,t.act="",t.kick={t:d,run:d,act:f,fn:h,ox:t.x,oz:t.z,a:u}}freeShot(t,e,n){let s=this.b,r=this.dir[t.team],a=this.P[(1-t.team)*11];e===null&&(e=s.z>0?-.8:.8);let o=this.aiTeam(t.team),l=o?this.diff(t.team).shot:.75,c=()=>(this.r()+this.r()+this.r()-1.5)/1.5,f=tt(r*dt-s.x,s.z),h=e*(Zn-.55)+c()*1.1*l*f/22,u=1+n*1.35+c()*.55*l*f/22+Math.max(0,n-.85)*6,d=this.duoOn&&!o&&this.duo>=1,m=f/(20+n*5)+.12,_=fi(s,r*dt,u,h,m,(h>0?1:-1)*r*.42);this.stats[t.team].shots++,this.launch(t,_,"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:h,y:u,on:Math.abs(h)<Zn&&u<ra,duo:d,done:!1,react:.32,e:c()},this.shot.on&&this.stats[t.team].on++}penShot(t,e,n,s){let r=this.b,a=this.dir[t.team],o=this.P[(1-t.team)*11],l=()=>(this.r()+this.r()+this.r()-1.5)/1.5,c=s?this.diff(t.team).shot:.7,f=e*(Zn-.5)+l()*.55*c*(1+n),h=.25+n*1.55+l()*.35*c+Math.max(0,n-.8)*7,u=19+n*9;this.launch(t,fi(r,a*dt,Math.max(.12,h),f,tt(a*dt-r.x,f-r.z)/u),"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:f,y:h,on:Math.abs(f)<Zn&&h<ra,done:!1,react:9,e:0},this.pens||(this.stats[t.team].shots++,this.shot.on&&this.stats[t.team].on++);let d=this.human(o.i),m=this.keep;if(d&&!m&&(m=Math.abs(d.kz||0)>.3?Math.sign(d.kz):0),!d){let _=this.aiTeam(o.team)?this.diff(o.team).gk:1;m=this.r()<.52/_?Math.sign(f):this.r()<.2?0:-Math.sign(f)}if(o.dvx=o.dvz=0,m){let _=11/u,g=Math.sign(f)===m;this.dive(o,m*(g?Math.max(1.2,Math.min(2.6,Math.abs(f)+(this.r()-.5)*.8)):2.2),Math.max(.3,_),h),o.at=0}this.keep=null}penMove(t){for(let s of this.P)this.anim1(s,s.i===this.taker?0:t),s.i!==this.taker&&(s.vx=s.vz=0);let e=this.P[(1-this.setTeam)*11],n=this.human(e.i);e.z=Vt(e.z+(n?Vt(n.z,-1,1)*.9:Math.sin(this.t*2.2)*.5)*t,-1,1),e.vz=0}startPens(){this.pens={s:[[],[]],n:0,turn:this.r()<.5?0:1,order:[0,0],over:0},this.dir=[1,1],this.ev("pens",0),this.ph="wait",this.pt=0,this.nextPen()}nextPen(){let t=this.pens,e=t.turn,n=[9,8,10,6,7,5,4,1,3,2],r=this.H.filter(o=>o.team===e).map(o=>o.cap),a=[...r,...n.filter(o=>!r.includes(o))];t.tk=e*11+a[t.order[e]%a.length],this.inNet=0,this.dir=e===0?[1,-1]:[-1,1],e===1&&(this.dir=[-1,1]);for(let o of this.P)o.done=null;this.setup("penalty",e,this.dir[e]*(dt-11),0)}penEnd(t){let e=this.pens;if(!e||e.wait)return;e.wait=2.6,e.res=t,e.s[e.turn].push(t),e.order[e.turn]++,this.ev(t?"pgoal":"pmiss",e.turn);let n=this.P[this.taker];t?(n.act="win",n.at=0):(n.act="sad",n.at=0),this.shot=null}penWatch(t){let e=this.pens;if(!e.wait&&this.pt>3.2&&this.penEnd(!1),e.wait&&(e.wait-=t,e.wait<=0)){e.wait=0;let n=e.s[0],s=e.s[1],r=n.filter(f=>f).length,a=s.filter(f=>f).length,o=Math.max(0,5-n.length),l=Math.max(0,5-s.length),c=r>a+l||a>r+o;if(n.length>=5&&s.length>=5&&(c=n.length===s.length&&r!==a),c){this.finish();return}e.turn=1-e.turn,this.nextPen()}}},ur=116;function Pl(i){let t=new Float32Array(ur);for(let n=0;n<22;n++){let s=i.P[n],r=n*5;t[r]=s.x,t[r+1]=s.z,t[r+2]=s.h,t[r+3]=hr.indexOf(s.act),t[r+4]=s.at}let e=110;return t[e]=i.b.x,t[e+1]=i.b.y,t[e+2]=i.b.z,t[e+3]=i.own,t[e+4]=i.hands?1:0,t[e+5]=i.t,t}function Il(i){return{t:i.t,ph:i.ph,pt:i.pt,k:i.kind,tk:i.taker,st:i.setTeam,sc:i.score,cl:i.clock,hn:i.halfN,dir:i.dir,po:i.poss,own:i.own,hands:i.hands,rcv:i.rcv,H:i.H.map(t=>[t.id,t.c,Math.round(i.P[t.c].stam*100),t.aim===void 0?-1:t.aim]),ev:i.evs,duo:i.duo,dOn:i.duoOn,dfx:i.duoFx>0,scr:i.scorer,sct:i.scorT,og:i.og,as:i.assist,G:i.goals,S:i.stats,pens:i.pens&&{s:i.pens.s,turn:i.pens.turn,wait:i.pens.wait>0},net:i.inNet||0,bv:[i.b.vx,i.b.vy,i.b.vz]}}var hu=0,oc=1,uu=2;var Lr=1,fu=2,$s=3,ri=0,en=1,Ie=2,os=0,Zs=1,ls=2,lc=3,cc=4,du=5;var cs=100,pu=101,mu=102,gu=103,xu=104,vu=200,_u=201,yu=202,Mu=203,hc=204,uc=205,Su=206,bu=207,wu=208,Tu=209,Eu=210,Au=211,Ru=212,Cu=213,Pu=214,Oa=0,za=1,Ba=2,Us=3,ka=4,Ha=5,Ga=6,Va=7,fc=0,Iu=1,Lu=2,ai=0,dc=1,pc=2,mc=3,gc=4,xc=5,vc=6,_c=7;var yc=300,Si=301,Hi=302,Dr=303,Nr=304,es=1e3,jn=1001,Wa=1002,Pe=1003,mo=1004;var Mc=1005;var pn=1006,Du=1007;var hs=1008;var Tn=1009,Sc=1010,bc=1011,Js=1012,go=1013,Vn=1014,gn=1015,Wn=1016,xo=1017,vo=1018,us=1020,wc=35902,Tc=35899,Ec=1021,Ac=1022,En=1023,ti=1026,oi=1027,Rc=1028,_o=1029,Gi=1030,yo=1031;var Mo=1033,Ur=33776,Fr=33777,Or=33778,zr=33779,So=35840,bo=35841,wo=35842,To=35843,Eo=36196,Ao=37492,Ro=37496,Co=37488,Po=37489,Br=37490,Io=37491,Lo=37808,Do=37809,No=37810,Uo=37811,Fo=37812,Oo=37813,zo=37814,Bo=37815,ko=37816,Ho=37817,Go=37818,Vo=37819,Wo=37820,Xo=37821,qo=36492,Yo=36494,$o=36495,Zo=36283,Jo=36284,kr=36285,Ko=36286;var gr=2300,Xa=2301,Na=2302,ec=2303,nc=2400,ic=2401,sc=2402;var Nu=3200;var Cc=0,Uu=1,bi="",je="srgb",ns="srgb-linear",xr="linear",Me="srgb";var Ua=7680,Pc=7681;var Ic=517;var Fu=519,Ou=512,zu=513,Bu=514,Lc=515,ku=516,Hu=517,Dc=518,Nc=519,Uc=35044,Fc=35048;var An="300 es",In=2e3,vr=2001;function Ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rd.Float16Array=Float16Array);function Cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=Fs("canvas");return i.style.display="block",i}var zh={},Os=null;function _r(...i){let t="THREE."+i.shift();Os?Os("log",t,...i):console.log(t,...i)}function Vu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Vu(i);let t="THREE."+i.shift();if(Os)Os("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Vu(i);let t="THREE."+i.shift();if(Os)Os("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in zh||(zh[t]=!0,Wt(...i))}function Wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xu={[Oa]:Oa,[Ba]:Ga,[ka]:ka,[Us]:Ha,[za]:za,[Ga]:Ba,[Va]:Va,[Ha]:Us},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,qa=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Pd(i,t){return(i%t+t)%t}function Dl(i,t,e){return(1-e)*i+e*t}function jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Hc=class Hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var Yt=Hc,ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(h!==_||l!==u||c!==d||f!==m){let g=l*u+c*d+f*m+h*_;g<0&&(u=-u,d=-d,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+_*o}else{l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+_*o;let v=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=v,c*=v,f*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*h+l*d-c*u,t[e+1]=l*m+f*u+c*h-o*d,t[e+2]=c*m+f*d+o*u-l*h,t[e+3]=f*m-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gc=class Gc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gc.prototype.isVector3=!0;var z=Gc,Nl=new z,Bh=new ni,Vc=class Vc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],T=s[4],w=s[7],E=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*g+o*T+l*M,r[6]=a*p+o*w+l*x,r[1]=c*_+f*v+h*E,r[4]=c*g+f*T+h*M,r[7]=c*p+f*w+h*x,r[2]=u*_+d*v+m*E,r[5]=u*g+d*T+m*M,r[8]=u*p+d*w+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,m=e*h+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=h*_,t[1]=(s*c-f*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vc.prototype.isMatrix3=!0;var Xt=Vc,Ul=new Xt,kh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ns]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var le=Id();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=Fs("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ld=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fl(s[a].image)):r.push(Fl(s[a]))}else r=Fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Dd=0,Ol=new z,on=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=pn,a=hs,o=En,l=Tn,c=i.DEFAULT_ANISOTROPY,f=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=fs(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=yc;on.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(d+1)/2,E=(p+1)/2,M=(f+u)/4,x=(h+_)/4,y=(m+g)/4;return T>w&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=x/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-_)/v,this.z=(u-f)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var ye=Wc,$a=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var po=class po{constructor(t,e,n,s,r,a,o,l,c,f,h,u,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,_,g)}set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new po().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,m=o*f,_=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,m=c*f,_=c*h;e[0]=u+_*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,m=c*f,_=c*h;e[0]=u-_*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,m=o*f,_=o*h;e[0]=l*f,e[4]=m*c-d,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*f,e[4]=_-u*h,e[8]=m*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+m,e[10]=u-_*h}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+_,e[5]=a*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*f,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Ud)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Li.crossVectors(n,yn),Li.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Li.crossVectors(n,yn)),Li.normalize(),ca.crossVectors(yn,Li),s[0]=Li.x,s[4]=ca.x,s[8]=yn.x,s[1]=Li.y,s[5]=ca.y,s[9]=yn.y,s[2]=Li.z,s[6]=ca.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],T=n[7],w=n[11],E=n[15],M=s[0],x=s[4],y=s[8],D=s[12],A=s[1],L=s[5],U=s[9],P=s[13],O=s[2],B=s[6],Y=s[10],V=s[14],X=s[3],W=s[7],j=s[11],rt=s[15];return r[0]=a*M+o*A+l*O+c*X,r[4]=a*x+o*L+l*B+c*W,r[8]=a*y+o*U+l*Y+c*j,r[12]=a*D+o*P+l*V+c*rt,r[1]=f*M+h*A+u*O+d*X,r[5]=f*x+h*L+u*B+d*W,r[9]=f*y+h*U+u*Y+d*j,r[13]=f*D+h*P+u*V+d*rt,r[2]=m*M+_*A+g*O+p*X,r[6]=m*x+_*L+g*B+p*W,r[10]=m*y+_*U+g*Y+p*j,r[14]=m*D+_*P+g*V+p*rt,r[3]=v*M+T*A+w*O+E*X,r[7]=v*x+T*L+w*B+E*W,r[11]=v*y+T*U+w*Y+E*j,r[15]=v*D+T*P+w*V+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=l*d-c*u,T=o*d-c*h,w=o*u-l*h,E=a*d-c*f,M=a*u-l*f,x=a*h-o*f;return e*(_*v-g*T+p*w)-n*(m*v-g*E+p*M)+s*(m*T-_*E+p*x)-r*(m*w-_*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=e*o-n*a,T=e*l-s*a,w=e*c-r*a,E=n*l-s*o,M=n*c-r*o,x=s*c-r*l,y=f*_-h*m,D=f*g-u*m,A=f*p-d*m,L=h*g-u*_,U=h*p-d*_,P=u*p-d*g,O=v*P-T*U+w*L+E*A-M*D+x*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*P-l*U+c*L)*B,t[1]=(s*U-n*P-r*L)*B,t[2]=(_*x-g*M+p*E)*B,t[3]=(u*M-h*x-d*E)*B,t[4]=(l*A-a*P-c*D)*B,t[5]=(e*P-s*A+r*D)*B,t[6]=(g*w-m*x-p*T)*B,t[7]=(f*x-u*w+d*T)*B,t[8]=(a*U-o*A+c*y)*B,t[9]=(n*A-e*U-r*y)*B,t[10]=(m*M-_*w+p*v)*B,t[11]=(h*w-f*M-d*v)*B,t[12]=(o*D-a*L-l*y)*B,t[13]=(e*L-n*D+s*y)*B,t[14]=(_*T-m*E-g*v)*B,t[15]=(f*E-h*T+u*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,m=r*h,_=a*f,g=a*h,p=o*h,v=l*c,T=l*f,w=l*h,E=n.x,M=n.y,x=n.z;return s[0]=(1-(_+p))*E,s[1]=(d+w)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(d-w)*M,s[5]=(1-(u+p))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(m+T)*x,s[9]=(g-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,f=1/o,h=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=f,Fn.elements[5]*=f,Fn.elements[6]*=f,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===In)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===vr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};po.prototype.isMatrix4=!0;var Ue=po,Ms=new z,Fn=new Ue,Nd=new z(0,0,0),Ud=new z(1,1,1),Li=new z,ca=new z,yn=new z,Gh=new Ue,Vh=new ni,Fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,Wh=new z,Ss=new ni,di=new Ue,ha=new z,fr=new z,Od=new z,zd=new ni,Xh=new z(1,0,0),qh=new z(0,1,0),Yh=new z(0,0,1),$h={type:"added"},Bd={type:"removed"},bs={type:"childadded",child:null},zl={type:"childremoved",child:null},Bl=!0,kl=!0,ii=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Fi,n=new ni,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Xt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(fr,ha,this.up):di.lookAt(ha,fr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(di),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),bs.child=t,this.dispatchEvent(bs),bs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=t}};ii.DEFAULT_UP=new z(0,1,0);var Hn=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Pd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return le.workingToColorSpace(an.copy(this),t),Math.round(se(an.r*255,0,255))*65536+Math.round(se(an.g*255,0,255))*256+Math.round(se(an.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=je){le.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Ji),On.s===0&&(On.h=Ji.h),Ji.s===0&&(Ji.h=On.h);let n=Dl(On.h,Ji.h,e),s=Dl(On.s,Ji.s,e),r=Dl(On.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new re;re.NAMES=$u;var Sr=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new z,pi=new z,Gl=new z,mi=new z,ws=new z,Ts=new z,Zh=new z,Vl=new z,Wl=new z,Xl=new z,ql=new ye,Yl=new ye,$l=new ye,br=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),pi.subVectors(n,e),Gl.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(pi),l=zn.dot(Gl),c=pi.dot(pi),f=pi.dot(Gl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ql.setScalar(0),Yl.setScalar(0),$l.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),pi.subVectors(t,e),zn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ts.subVectors(r,n),Vl.subVectors(t,n);let l=ws.dot(Vl),c=Ts.dot(Vl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,s);let f=ws.dot(Wl),h=Ts.dot(Wl);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(ws,a);Xl.subVectors(t,r);let d=ws.dot(Xl),m=Ts.dot(Xl);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ts,o);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return Zh.subVectors(r,s),o=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(Zh,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),fa.subVectors(this.max,dr),Es.subVectors(t.a,dr),As.subVectors(t.b,dr),Rs.subVectors(t.c,dr),!Zl(Hd,Es,As,Rs,fa)))return!1;Di.subVectors(As,Es),Ni.subVectors(Rs,As),Ki.subVectors(Es,Rs);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Ki.z,Ki.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Ki.z,0,-Ki.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Ki.y,Ki.x,0];return Zl(e,Es,As,Rs,fa)?(da.crossVectors(Di,Ni),e=[da.x,da.y,da.z],Zl(e,Es,As,Rs,fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new z,new z,new z,new z,new z,new z,new z,new z],Bn=new z,ua=new Oi,Es=new z,As=new z,Rs=new z,Di=new z,Ni=new z,Ki=new z,dr=new z,fa=new z,da=new z,ji=new z,Hd=[1,0,0,0,1,0,0,0,1];function Zl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),f=n.dot(ji);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var He=new z,pa=new Yt,Gd=0,Fe=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?Qo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yu(t,this.array)}};var wr=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vd=new Oi,pr=new z,Jl=new z,ks=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Jl)),this.expandByPoint(pr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wd=0,Pn=new Ue,Kl=new ii,Cs=new z,Mn=new Oi,mr=new Oi,Jn=new z,ma=new z,ga=new z,Oe=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,Mn.min),ga.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(ma.addVectors(Mn.min,mr.min),ga.addVectors(Mn.max,mr.max),Mn.expandByPoint(ma),Mn.expandByPoint(ga)):(Mn.expandByPoint(mr.min),Mn.expandByPoint(mr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Jn.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(t,c),Jn.add(Cs)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let f=new z,h=new z,u=new z,d=new Yt,m=new Yt,_=new Yt,g=new z,p=new z;function v(D,A,L){c[D]=c[A]=c[L]=1,f.fromBufferAttribute(n,D),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),h.sub(f),u.sub(f),m.sub(d),_.sub(d);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(U),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(U),o[D].add(g),o[A].add(g),o[L].add(g),l[D].add(p),l[A].add(p),l[L].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,A=T.length;D<A;++D){let L=T[D],U=L.start,P=L.count;for(let O=U,B=Math.min(t.count,U+P);O<B;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new z,E=new z,M=new z,x=new z;function y(D){M.fromBufferAttribute(s,D),x.copy(M);let A=o[D];w.copy(A),w.sub(M.multiplyScalar(M.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),E.crossVectors(x,A);let U=E.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,U)}for(let D=0,A=n.count;D<A;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,f=new z,h=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new Fe(u,f,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new z,bn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Qo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yu(t,this.data.array)}},jl=new z,Xd=new z,qd=new Xt,kn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yd=0,is=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Zs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new z,Ql=new z,xa=new z,va=new z,Ja=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),va.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=va.dot(this.direction),l=-va.dot(xa),c=va.lengthSq(),f=Math.abs(1-a*a),h,u,d,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let _=1/f;h*=_,u*=_,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ql).addScaledVector(xa,u),d}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,w=Math.abs(l),E=Math.abs(c),M=Math.abs(f),x,y,D,A,L,U,P,O,B,Y,V,X;if(w>=E&&w>=M?(D=l,U=h,B=m,X=p,l>=0?(x=c,y=f,A=u,L=d,P=_,O=g,Y=v,V=T):(x=f,y=c,A=d,L=u,P=g,O=_,Y=T,V=v)):E>=M?(D=c,U=u,B=_,X=v,c>=0?(x=f,y=l,A=d,L=h,P=g,O=m,Y=T,V=p):(x=l,y=f,A=h,L=d,P=m,O=g,Y=p,V=T)):(D=f,U=d,B=g,X=T,f>=0?(x=l,y=c,A=h,L=u,P=m,O=_,Y=p,V=v):(x=c,y=l,A=u,L=h,P=_,O=m,Y=v,V=p)),D===0)return null;let W=x/D,j=y/D,rt=1/D,ut=A-W*U,Ot=L-j*U,$=P-W*B,lt=O-j*B,bt=Y-W*X,Pt=V-j*X,ct=bt*lt-Pt*$,zt=ut*Pt-Ot*bt,Nt=$*Ot-lt*ut;if(s){if(ct<0||zt<0||Nt<0)return null}else if((ct<0||zt<0||Nt<0)&&(ct>0||zt>0||Nt>0))return null;let xt=ct+zt+Nt;if(xt===0)return null;let Tt=rt*(ct*U+zt*B+Nt*X);return(xt>0?Tt<0:Tt>0)?null:this.at(Tt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hs=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kh=new Ue,Qi=new Ja,_a=new ks,jh=new z,ya=new z,Ma=new z,Sa=new z,Qh=new z,tu=new z,eu=new z,ba=new Yt,wa=new Yt,Ta=new Yt,tc=new ye,Ea=new ye,nu=new z,Aa=new z,fe=class extends ii{constructor(t=new Oe,e=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ea.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(tc.fromBufferAttribute(a[c],e),o?Ea.addScaledVector(tc,h):Ea.addScaledVector(tc.sub(n),h))}n.add(Ea)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(_a.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(_a,jh)===null||Qi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,E=T;w<E;w+=3){let M=o.getX(w),x=o.getX(w+1),y=o.getX(w+2);s=Ra(this,p,t,n,c,f,h,M,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=o.getX(g),T=o.getX(g+1),w=o.getX(g+2);s=Ra(this,a,t,n,c,f,h,v,T,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,E=T;w<E;w+=3){let M=w,x=w+1,y=w+2;s=Ra(this,p,t,n,c,f,h,M,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=g,T=g+1,w=g+2;s=Ra(this,a,t,n,c,f,h,v,T,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $d(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:i}}function Ra(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ya),i.getVertexAttribute("position",l,Ma),i.getVertexAttribute("position",c,Sa);let f=$d(i,t,e,n,ya,Ma,Sa,nu);if(f){let h=new z;br.getBarycoord(nu,ya,Ma,Sa,h),s&&(i.getVertexAttribute("uv",o,ba),i.getVertexAttribute("uv",l,wa),i.getVertexAttribute("uv",c,Ta),f.uv=new Yt().addScaledVector(ba,h.x).addScaledVector(wa,h.y).addScaledVector(Ta,h.z)),r&&(i.getVertexAttribute("uv1",o,ba),i.getVertexAttribute("uv1",l,wa),i.getVertexAttribute("uv1",c,Ta),f.uv1=new Yt().addScaledVector(ba,h.x).addScaledVector(wa,h.y).addScaledVector(Ta,h.z)),a&&(i.getVertexAttribute("normal",o,Qh),i.getVertexAttribute("normal",l,tu),i.getVertexAttribute("normal",c,eu),f.normal=new z().addScaledVector(Qh,h.x).addScaledVector(tu,h.y).addScaledVector(eu,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};br.getNormal(ya,Ma,Sa,u.normal),f.face=u,f.barycoord=h}return f}var Gs=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pe,f=Pe,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ts=new ks,Zd=new Yt(.5,.5),Ca=new z,ss=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-a,d-f,p-m,E-v).normalize(),s[1].setComponents(c+a,d+f,p+m,E+v).normalize(),s[2].setComponents(c+o,d+h,p+_,E+T).normalize(),s[3].setComponents(c-o,d-h,p-_,E-T).normalize(),n)s[4].setComponents(l,u,g,w).normalize(),s[5].setComponents(c-l,d-u,p-g,E-w).normalize();else if(s[4].setComponents(c-l,d-u,p-g,E-w).normalize(),e===In)s[5].setComponents(c+l,d+u,p+g,E+w).normalize();else if(e===vr)s[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Zd.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new Ue,Ka=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Er=class extends on{constructor(t=[],e=Si,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends on{constructor(t,e,n=Vn,s,r,a,o=Pe,l=Pe,c,f=ti,h=1){if(f!==ti&&f!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends yi{constructor(t,e=Vn,n=Si,s,r,a=Pe,o=Pe,l,c=ti){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vs=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(h,2));function m(_,g,p,v,T,w,E,M,x,y,D){let A=w/x,L=E/y,U=w/2,P=E/2,O=M/2,B=x+1,Y=y+1,V=0,X=0,W=new z;for(let j=0;j<Y;j++){let rt=j*L-P;for(let ut=0;ut<B;ut++){let Ot=ut*A-U;W[_]=Ot*v,W[g]=rt*T,W[p]=O,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[p]=M>0?1:-1,f.push(W.x,W.y,W.z),h.push(ut/x),h.push(1-j/y),V+=1}}for(let j=0;j<y;j++)for(let rt=0;rt<x;rt++){let ut=u+rt+B*j,Ot=u+rt+B*(j+1),$=u+(rt+1)+B*(j+1),lt=u+(rt+1)+B*j;l.push(ut,Ot,lt),l.push(Ot,$,lt),X+=6}o.addGroup(d,X,D),d+=X,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ws=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,_=[],g=n/2,p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(d,2));function v(){let w=new z,E=new z,M=0,x=(e-t)/n;for(let y=0;y<=r;y++){let D=[],A=y/r,L=A*(e-t)+t;for(let U=0;U<=s;U++){let P=U/s,O=P*l+o,B=Math.sin(O),Y=Math.cos(O);E.x=L*B,E.y=-A*n+g,E.z=L*Y,h.push(E.x,E.y,E.z),w.set(B,x,Y).normalize(),u.push(w.x,w.y,w.z),d.push(P,1-A),D.push(m++)}_.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let A=_[D][y],L=_[D+1][y],U=_[D+1][y+1],P=_[D][y+1];(t>0||D!==0)&&(f.push(A,L,P),M+=3),(e>0||D!==r-1)&&(f.push(L,U,P),M+=3)}c.addGroup(p,M,0),p+=M}function T(w){let E=m,M=new Yt,x=new z,y=0,D=w===!0?t:e,A=w===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),m++;let L=m;for(let U=0;U<=s;U++){let O=U/s*l+o,B=Math.cos(O),Y=Math.sin(O);x.x=D*Y,x.y=g*A,x.z=D*B,h.push(x.x,x.y,x.z),u.push(0,A,0),M.x=B*.5+.5,M.y=Y*.5*A+.5,d.push(M.x,M.y),m++}for(let U=0;U<s;U++){let P=E+U,O=L+U;w===!0?f.push(O,O+1,P):f.push(O+1,O,P),y+=3}c.addGroup(p,y,w===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cr=class i extends Oe{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,h=new z,u=new Yt,d=new z,m=new z,_=new z,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=e;v++){let T=n+v*f*s,w=Math.sin(T),E=Math.cos(T);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*w,h.y=t[M].y,h.z=t[M].x*E,a.push(h.x,h.y,h.z),u.x=v/e,u.y=M/(t.length-1),o.push(u.x,u.y);let x=l[3*M+0]*w,y=l[3*M+1],D=l[3*M+0]*E;c.push(x,y,D)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let w=T+v*t.length,E=w,M=w+t.length,x=w+t.length+1,y=w+1;r.push(E,M,y),r.push(x,y,M)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Gn=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<f;p++){let v=p*u-a;for(let T=0;T<c;T++){let w=T*h-r;m.push(w,-v,0),_.push(0,0,1),g.push(T/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,w=v+c*(p+1),E=v+1+c*(p+1),M=v+1+c*p;d.push(T,w,M),d.push(w,E,M)}this.setIndex(d),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xs=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new z,u=new z,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],T=p/n,w=a+T*o,E=t*Math.cos(w),M=Math.sqrt(t*t-E*E),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let D=y/e,A=s+D*r;h.x=-M*Math.cos(A),h.y=E,h.z=M*Math.sin(A),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(D+x,1-T),v.push(c++)}f.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let T=f[p][v+1],w=f[p][v],E=f[p+1][v],M=f[p+1][v+1];(p!==0||a>0)&&d.push(T,w,M),(p!==n-1||l<Math.PI)&&d.push(w,E,M)}this.setIndex(d),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(su(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Zu={clone:ds,merge:ln},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ja=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qa=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=t,o=2*e-n;break;case sc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,l=2*n-e;break;case sc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,T=(-1-d)*g+(1.5+d)*_+.5*m,w=d*g-d*_;for(let E=0;E!==o;++E)r[E]=p*a[f+E]+v*a[c+E]+T*a[l+E]+w*a[h+E];return r}},no=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},io=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},so=class extends zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let _=a[c+m],g=a[l+m],p=d*u+m*2,v=h[p],T=h[p+1],w=t*u+m*2,E=f[w],M=f[w+1],x=tp(n,e,v,E,s);r[m]=Ju(x,_,T,M,g)}return r}};function Ju(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ju(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Pa(t.settings)&&(n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new so(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Pa(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Pa(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[u+m]||_!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Xa;var Bi=class extends wn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=gr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="color";var ao=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ao.prototype.ValueTypeName="number";var oo=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends wn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=gr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};lo.prototype.ValueTypeName="vector";var Fa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ou(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ou(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ou(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var co=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new co,qs=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=new WeakMap,ho=class extends qs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Fa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Is.get(a);h===void 0&&(h=[],Is.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=Fs("img");function l(){f(),e&&e(this);let h=Is.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),Fa.remove(`image:${t}`);let u=Is.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(h)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var as=class extends qs{constructor(t){super(t)}load(t,e,n,s){let r=new on,a=new ho(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ia=new z,La=new ni,Kn=new z,Ir=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ia,La,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new z,lu=new Yt,cu=new Yt,dn=class extends Ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uo=class extends Ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Mi=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ls=-90,Ds=1,Ys=class extends ii{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new dn(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new dn(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new dn(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new dn(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new dn(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fo=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",ep=new RegExp("["+zc+"]","g"),Bc="[^"+zc+"]",np="[^"+zc.replace("\\.","")+"]",ip=/((?:WC+[\/:])*)/.source.replace("WC",Bc),sp=/(WCOD+)?/.source.replace("WCOD",np),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),op=new RegExp("^"+ip+sp+rp+ap+"$"),lp=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],rc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(t){let e=op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(e.objectIndex)||Da.includes(s)||Da.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=rc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Xc=class Xc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xc.prototype.isMatrix2=!0;var ac=Xc;function kc(i,t,e,n){let s=cp(n);switch(e){case Ec:return i*t;case Rc:return i*t/s.components*s.byteLength;case _o:return i*t/s.components*s.byteLength;case Gi:return i*t*2/s.components*s.byteLength;case yo:return i*t*2/s.components*s.byteLength;case Ac:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Mo:return i*t*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:case To:return Math.max(i,16)*Math.max(t,8)/4;case So:case wo:return Math.max(i,8)*Math.max(t,8)/2;case Eo:case Ao:case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Br:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qo:case Yo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(i){switch(i){case Tn:case Sc:return{byteLength:1,components:1};case Js:case bc:case Wn:return{byteLength:2,components:1};case xo:case vo:return{byteLength:2,components:4};case Vn:case go:case gn:return{byteLength:4,components:1};case wc:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function up(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,h),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let _=u[d],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ep=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Fp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,im=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,hm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ag=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_g=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ig=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ng=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:fp,alphahash_pars_fragment:dp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:xp,aomap_fragment:vp,aomap_pars_fragment:_p,batching_pars_vertex:yp,batching_vertex:Mp,begin_vertex:Sp,beginnormal_vertex:bp,bsdfs:wp,iridescence_fragment:Tp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Pp,color_fragment:Ip,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Np,common:Up,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Op,displacementmap_vertex:zp,emissivemap_fragment:Bp,emissivemap_pars_fragment:kp,colorspace_fragment:Hp,colorspace_pars_fragment:Gp,envmap_fragment:Vp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Zp,fog_fragment:Jp,fog_pars_fragment:Kp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:am,lights_phong_pars_fragment:om,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:fm,lightprobes_pars_fragment:dm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:vm,map_pars_fragment:_m,map_particle_fragment:ym,map_particle_pars_fragment:Mm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:bm,morphinstance_vertex:wm,morphcolor_vertex:Tm,morphnormal_vertex:Em,morphtarget_pars_vertex:Am,morphtarget_vertex:Rm,normal_fragment_begin:Cm,normal_fragment_maps:Pm,normal_pars_fragment:Im,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Om,iridescence_pars_fragment:zm,opaque_fragment:Bm,packing:km,premultiplied_alpha_fragment:Hm,project_vertex:Gm,dithering_fragment:Vm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Ym,shadowmap_pars_vertex:$m,shadowmap_vertex:Zm,shadowmask_pars_fragment:Jm,skinbase_vertex:Km,skinning_pars_vertex:jm,skinning_vertex:Qm,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:fg,backgroundCube_vert:dg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:vg,distance_vert:_g,distance_frag:yg,equirect_vert:Mg,equirect_frag:Sg,linedashed_vert:bg,linedashed_frag:wg,meshbasic_vert:Tg,meshbasic_frag:Eg,meshlambert_vert:Ag,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Pg,meshnormal_vert:Ig,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ng,meshphysical_vert:Ug,meshphysical_frag:Fg,meshtoon_vert:Og,meshtoon_frag:zg,points_vert:Bg,points_frag:kg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Wg},Vr=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vs(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:os});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=pn),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new fe(new Vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(i,t,e){return new Vr(i,{minFilter:hs,generateMipmaps:t,type:Wn,colorSpace:ns,depthBuffer:e})}function js(i,t,e){return new Ge({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:en,blending:os,depthTest:!1,depthWrite:!1})}function ju(i){return js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qu(i){return js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,tf=256,qg=512,$c=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jo(6/r),16),Xg),o=Math.min(2*a,tf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=il(a,!1,!1),n.texture.minFilter=pn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yg());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jo(s),tf),qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yg(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Mt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ci={basic:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ln([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ln([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new re(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ln([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ln([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ln([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ln([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:ln([Mt.common,Mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:ln([Mt.lights,Mt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ci.physical={uniforms:ln([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var tl={r:0,b:0,g:0},$g=new Ue,Mf=new Xt;Mf.set(-1,0,0,0,1,0,0,0,1);function Zg(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,m=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Si||x===Hi||x===Dr||x===Nr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==y){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new $c(i)),x.renderTarget=m.fromTexture(M,y,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function p(E){let M=!1,x=_(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new fe(new Vs(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:ds(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=le.getTransfer(x.colorSpace)!==Me,(f!==x||h!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fe(new Gn(2,2),new Ge({name:"BackgroundMaterial",uniforms:ds(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=le.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,M){E.getRGB(tl,Oc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:p,addToRenderList:v,dispose:w}}function Jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,U,P,O,B){let Y=!1,V=h(L,O,P,U);r!==V&&(r=V,c(r.object)),Y=d(L,O,P,B),Y&&m(L,O,P,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(L,U,P,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function h(L,U,P,O){let B=O.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let V=L.isInstancedMesh===!0?L.id:0,X=Y[V];X===void 0&&(X={},Y[V]=X);let W=X[P.id];W===void 0&&(W={},X[P.id]=W);let j=W[B];return j===void 0&&(j=u(l()),W[B]=j),j}function u(L){let U=[],P=[],O=[];for(let B=0;B<e;B++)U[B]=0,P[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,U,P,O){let B=r.attributes,Y=U.attributes,V=0,X=P.getAttributes();for(let W in X)if(X[W].location>=0){let rt=B[W],ut=Y[W];if(ut===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(L,U,P,O){let B={},Y=U.attributes,V=0,X=P.getAttributes();for(let W in X)if(X[W].location>=0){let rt=Y[W];rt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor));let ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),B[W]=ut,V++}r.attributes=B,r.attributesNum=V,r.index=O}function _(){let L=r.newAttributes;for(let U=0,P=L.length;U<P;U++)L[U]=0}function g(L){p(L,0)}function p(L,U){let P=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;P[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),B[L]!==U&&(i.vertexAttribDivisor(L,U),B[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let P=0,O=U.length;P<O;P++)U[P]!==L[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function T(L,U,P,O,B,Y,V){V===!0?i.vertexAttribIPointer(L,U,P,B,Y):i.vertexAttribPointer(L,U,P,O,B,Y)}function w(L,U,P,O){_();let B=O.attributes,Y=P.getAttributes(),V=U.defaultAttributeValues;for(let X in Y){let W=Y[X];if(W.location>=0){let j=B[X];if(j===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let rt=j.normalized,ut=j.itemSize,Ot=t.get(j);if(Ot===void 0)continue;let $=Ot.buffer,lt=Ot.type,bt=Ot.bytesPerElement,Pt=lt===i.INT||lt===i.UNSIGNED_INT||j.gpuType===go;if(j.isInterleavedBufferAttribute){let ct=j.data,zt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Nt=j.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt,ct.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xt=0;xt<W.locationSize;xt++)T(W.location+xt,ut/W.locationSize,lt,rt,zt*bt,(Nt+ut/W.locationSize*xt)*bt,Pt)}else{if(j.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,j.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ct=0;ct<W.locationSize;ct++)T(W.location+ct,ut/W.locationSize,lt,rt,ut*bt,ut/W.locationSize*ct*bt,Pt)}}else if(V!==void 0){let rt=V[X];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(W.location,rt);break;case 3:i.vertexAttrib3fv(W.location,rt);break;case 4:i.vertexAttrib4fv(W.location,rt);break;default:i.vertexAttrib1fv(W.location,rt)}}}}v()}function E(){D();for(let L in n){let U=n[L];for(let P in U){let O=U[P];for(let B in O){let Y=O[B];for(let V in Y)f(Y[V].object),delete Y[V];delete O[B]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let P in U){let O=U[P];for(let B in O){let Y=O[B];for(let V in Y)f(Y[V].object),delete Y[V];delete O[B]}}delete n[L.id]}function x(L){for(let U in n){let P=n[U];for(let O in P){let B=P[O];if(B[L.id]===void 0)continue;let Y=B[L.id];for(let V in Y)f(Y[V].object),delete Y[V];delete B[L.id]}}}function y(L){for(let U in n){let P=n[U],O=L.isInstancedMesh===!0?L.id:0,B=P[O];if(B!==void 0){for(let Y in B){let V=B[Y];for(let X in V)f(V[X].object),delete V[X];delete B[Y]}delete P[O],Object.keys(P).length===0&&delete n[U]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Kg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==En&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==gn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Wt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:M}}function Qg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let v=r?0:n,T=v*4,w=p.clippingState||null;l.value=w,w=f(m,u,T,d);for(let E=0;E!==T;++E)w[E]=e[E];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,m){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,w=d;T!==_;++T,w+=4)a.copy(h[T]).applyMatrix4(v,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var ef=256,t0=3,e0=20,Sf=256,bf=16,n0=3,i0=new z,s0=new re,sl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(s0));let g=new Ys(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ef,jo(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Hi?this._setSize(t.image.length===0?ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-t0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r0(),this._integrationMaterial=a0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function r0(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a0(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o0(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function l0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Dr||d===Nr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Vr(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Dr||d===Nr,_=d===Si||d===Hi;if(m||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new sl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new sl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===Dr?u.mapping=Si:d===Nr&&(u.mapping=Hi),u}function l(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function c0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function h0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function f(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function h(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,T=g.count>=65535?Tr:wr,w=new T(Math.ceil(v/3)*6,1),E=w.array;if(_!==null){let x=_.array;p=_.version;for(let y=0,D=0;y<v;y+=3){let A=x[y+0],L=x[y+1],U=x[y+2];E[D++]=A,E[D++]=L,E[D++]=L,E[D++]=U,E[D++]=U,E[D++]=A}}else{p=g.version;for(let x=0,y=0;x<v;x+=3){let D=x+0,A=x+1,L=x+2;E[y++]=D,E[y++]=A,E[y++]=A,E[y++]=L,E[y++]=L,E[y++]=D}}w.version=p;let M=r.get(m);M&&t.remove(M),r.set(m,w)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function u0(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function f0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d0(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let w=o.attributes.position.count*T,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*E*4*h),x=new yr(M,w,E,h);x.type=gn,x.needsUpdate=!0;let y=T*4;for(let A=0;A<h;A++){let L=g[A],U=p[A],P=v[A],O=w*E*4*A;for(let B=0;B<L.count;B++){let Y=B*y;d===!0&&(s.fromBufferAttribute(L,B),M[O+Y+0]=s.x,M[O+Y+1]=s.y,M[O+Y+2]=s.z,M[O+Y+3]=0),m===!0&&(s.fromBufferAttribute(U,B),M[O+Y+4]=s.x,M[O+Y+5]=s.y,M[O+Y+6]=s.z,M[O+Y+7]=0),_===!0&&(s.fromBufferAttribute(P,B),M[O+Y+8]=s.x,M[O+Y+9]=s.y,M[O+Y+10]=s.z,M[O+Y+11]=P.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new Yt(w,E)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p0(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var m0={[dc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function g0(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Oe;f.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new _e([0,2,0,0,2,0],2));let h=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new fe(f,h),d=new uo(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,T=[],w=!1,E=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let y=0;y<T.length;y++){let D=T[y];D.setSize&&D.setSize(M,x)}},this.setEffects=function(M){T=M,w=T.length>0&&T[0].isRenderPass===!0;let x=a.width,y=a.height;T.length>0&&o===null&&(o=new Sn(x,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(x,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new yi(x,y),r===!0&&(c.format=oi,c.type=us)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(x,y),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===ai&&T.length===0)return!1;if(v=x,x!==null){let y=x.width,D=x.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return w===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=ai,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=p,g=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let D=a,A=o;for(let L=0;L<T.length;L++){let U=T[L];U.enabled!==!1&&(U.render(M,A,D,y),U.needsSwap!==!1&&(D=A,A=A===o?l:o))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,h.defines={},le.getTransfer(m)===Me&&(h.defines.SRGB_TRANSFER="");let L=m0[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var wf=new on,Tf=new yi(1,1),Ef=new Ar(1),Af=new yr,Rf=new Za,Cf=new Er,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function Qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function al(i,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function M0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),$e(e,n)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),$e(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),$e(e,n)}}function w0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function ol(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ol(Tf):r=wf,e.setTexture2D(t||r,s)}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rf,s)}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ol(Ef):r=Cf,e.setTextureCube(t||r,s)}function U0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Af,s)}function F0(i){switch(i){case 5126:return x0;case 35664:return v0;case 35665:return _0;case 35666:return y0;case 35674:return M0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return E0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return U0}}function O0(i,t){i.uniform1fv(this.addr,t)}function z0(i,t){let e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function B0(i,t){let e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function k0(i,t){let e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function H0(i,t){let e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G0(i,t){let e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V0(i,t){let e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W0(i,t){i.uniform1iv(this.addr,t)}function X0(i,t){i.uniform2iv(this.addr,t)}function q0(i,t){i.uniform3iv(this.addr,t)}function Y0(i,t){i.uniform4iv(this.addr,t)}function $0(i,t){i.uniform1uiv(this.addr,t)}function Z0(i,t){i.uniform2uiv(this.addr,t)}function J0(i,t){i.uniform3uiv(this.addr,t)}function K0(i,t){i.uniform4uiv(this.addr,t)}function j0(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ol(Tf):a=wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Q0(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rf,r[a])}function tx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ol(Ef):a=Cf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=al(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Af,r[a])}function nx(i){switch(i){case 5126:return O0;case 35664:return z0;case 35665:return B0;case 35666:return k0;case 35674:return H0;case 35675:return G0;case 35676:return V0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return $0;case 36294:return Z0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}var Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function lf(i,t){i.seq.push(t),i.map[t.id]=t}function ix(i,t,e){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lf(e,c===void 0?new Zc(o,i,t):new Jc(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Kc(o),lf(e,h)),e=h}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ix(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sx=37297,rx=0;function ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hf=new Xt;function ox(i){le._getMatrix(hf,le.workingColorSpace,i);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ax(i.getShaderSource(t),o)}else return r}function lx(i,t){let e=ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[dc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[vc]:"AgX",[_c]:"Neutral",[xc]:"Custom"};function hx(i,t){let e=cx[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new z;function ux(){le.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gr(i){return i!==""}function ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(mx,gx)}function gx(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jc(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(i){return i.replace(xx,vx)}function vx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _x={[Lr]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function yx(i){return _x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[Hi]:"ENVMAP_MODE_REFRACTION"};function Sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bx={[fc]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bx[i.combine]||"ENVMAP_BLENDING_NONE"}function Tx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Sx(e),h=wx(e),u=fx(e),d=dx(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gr).join(`
`),g.length>0&&(g+=`
`)):(_=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),g=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ai?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,lx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=jc(a),a=ff(a,e),a=df(a,e),o=jc(o),o=ff(o,e),o=df(o,e),a=pf(a),o=pf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===An?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===An?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+a,T=p+g+o,w=cf(s,s.VERTEX_SHADER,v),E=cf(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(E)||"",O=L.trim(),B=U.trim(),Y=P.trim(),V=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,E);else{let W=uf(s,w,"vertex"),j=uf(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Wt("WebGLProgram: Program Info Log:",O):(B===""||Y==="")&&(X=!1);X&&(A.diagnostics={runnable:V,programLog:O,vertexShader:{log:B,prefix:_},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(w),s.deleteShader(E),x=new Ks(s,m),y=px(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,sx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var Ex=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new th(t),e.set(t,n)),n}},th=class{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}};function Ax(i){return i===Gi||i===Br||i===kr}function Rx(i,t,e,n,s,r){let a=new Mr,o=new Qc,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,D,A,L,U){let P=A.fog,O=L.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||B,Y),X=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=j!==void 0?j.length:0,ut=0;O.morphAttributes.position!==void 0&&(ut=1),O.morphAttributes.normal!==void 0&&(ut=2),O.morphAttributes.color!==void 0&&(ut=3);let Ot,$,lt,bt;if(X){let yt=ci[X];Ot=yt.vertexShader,$=yt.fragmentShader}else{Ot=x.vertexShader,$=x.fragmentShader;let yt=o.getVertexShaderStage(x),jt=o.getFragmentShaderStage(x);o.update(x,yt,jt),lt=yt.id,bt=jt.id}let Pt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),zt=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,xt=!!x.map,Tt=!!x.matcap,Dt=!!V,Ct=Dt&&V.isPMREMTexture===!0,ge=!!x.aoMap,$t=!!x.lightMap,Se=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,Je=!!x.displacementMap,ue=!!x.emissiveMap,xe=!!x.metalnessMap,be=!!x.roughnessMap,We=x.anisotropy>0,F=x.clearcoat>0,Be=x.diffuseRoughness>0,Zt=x.dispersion>0,ee=x.retroreflectivity>0,at=x.iridescence>0,Xe=x.sheen>0,Bt=x.transmission>0,qt=We&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,S=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,et=Be&&!!x.diffuseRoughnessMap,Q=at&&!!x.iridescenceMap,ht=at&&!!x.iridescenceThicknessMap,pt=Xe&&!!x.sheenColorMap,J=Xe&&!!x.sheenRoughnessMap,K=!!x.specularMap,ft=!!x.specularColorMap,Et=!!x.specularIntensityMap,I=Bt&&!!x.transmissionMap,Z=Bt&&!!x.thicknessMap,nt=!!x.gradientMap,ot=!!x.alphaMap,vt=x.alphaTest>0,_t=!!x.alphaHash,kt=!!x.extensions,it=ai;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Jt=Ct?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Lt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:$,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:zt,instancingColor:zt&&L.instanceColor!==null,instancingMorph:zt&&L.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Tt,envMap:Dt,envMapMode:Dt&&V.mapping,envMapPMREM:Ct,envMapMaxLod:Ct?Jt.length-1:null,envMapSize:Ct?Jt[0].width:null,aoMap:ge,lightMap:$t,bumpMap:Se,normalMap:he,displacementMap:Je,emissiveMap:ue,normalMapObjectSpace:he&&x.normalMapType===Uu,normalMapTangentSpace:he&&x.normalMapType===Cc,packedNormalMap:he&&x.normalMapType===Cc&&Ax(x.normalMap.format),metalnessMap:xe,roughnessMap:be,anisotropy:We,anisotropyMap:qt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:Be,diffuseRoughnessMap:et,dispersion:Zt,retroreflection:ee,iridescence:at,iridescenceMap:Q,iridescenceThicknessMap:ht,sheen:Xe,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:K,specularColorMap:ft,specularIntensityMap:Et,transmission:Bt,transmissionMap:I,thicknessMap:Z,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:vt,alphaHash:_t,combine:x.combine,mapUv:xt&&d(x.map.channel),aoMapUv:ge&&d(x.aoMap.channel),lightMapUv:$t&&d(x.lightMap.channel),bumpMapUv:Se&&d(x.bumpMap.channel),normalMapUv:he&&d(x.normalMap.channel),displacementMapUv:Je&&d(x.displacementMap.channel),emissiveMapUv:ue&&d(x.emissiveMap.channel),metalnessMapUv:xe&&d(x.metalnessMap.channel),roughnessMapUv:be&&d(x.roughnessMap.channel),anisotropyMapUv:qt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ft&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:ot&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(he||We),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(xt||ot),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:ue&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ie,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(y,x),p(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function p(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=u[x.type],D;if(y){let A=ci[y];D=Zu.clone(A.uniforms)}else D=x.uniforms;return D}function T(x,y){let D=f.get(y);return D!==void 0?++D.usedTimes:(D=new Tx(i,y,x,s),c.push(D),f.set(y,D)),D}function w(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:M}}function Cx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,_,g,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function l(u,d,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let T=o(u,d,m,_,g,p);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(u,d,m,_,g,p){let v=o(u,d,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function f(u,d){e.length>1&&e.sort(u||Px),n.length>1&&n.sort(d||gf),s.length>1&&s.sort(d||gf)}function h(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function Ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xf,i.set(n,[a])):s>=r.length?(a=new xf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new re};break;case"SpotLight":e={position:new z,direction:new z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function Ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){let t=new Lx,e=Dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ue,a=new Ue;function o(c){let f=0,h=0,u=0,d=0,m=0,_=0,g=0,p=0,v=0,T=0,w=0,E=0,M=0,x=0,y=0,D=0;c.sort(Ux);for(let L=0,U=c.length;L<U;L++){let P=c[L],O=P.color,B=P.intensity,Y=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Gi?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=O.r*B,h+=O.g*B,u+=O.b*B;else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=V;let rt=W.getViewportCount();for(let ut=0;ut<rt;ut++)n.sunShadowMatrix[_+ut]=W.getMatrix(ut),n.sunShadowCascade[_+ut]=W._cascadeData[ut];_+=rt,m++}n.sun[d]=X,d++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=X,g++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=Y,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;let W=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,W.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[v]=W.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=V,x++}v++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=X,T++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=X,p++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(B),X.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[w]=X,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==w||A.numSunShadows!==m||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,A.sunLength=d,A.directionalLength=g,A.pointLength=p,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=w,A.numSunShadows=m,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=y,n.version=Nx++)}function l(c,f){let h=0,u=0,d=0,m=0,_=0,g=0,p=f.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let w=c[v];if(w.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),h++}else if(w.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(w.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function vf(i){let t=new Fx(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ox(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vf(i),t.set(s,[o])):r>=a.length?(o=new vf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Hx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],_f=new Ue,Hr=new z,Yc=new z;function Gx(i,t,e){let n=new ss,s=new Yt,r=new Yt,a=new ye,o=new Qa,l=new to,c={},f=e.maxTextureSize,h={[ri]:en,[en]:ri,[Ie]:Ie},u=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:zx,fragmentShader:Bx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Oe;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let p=this.type;this.render=function(M,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===fu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(os),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=p!==this.type;P&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=M.length;O<B;O++){let Y=M[O],V=Y.shadow;if(V===void 0){Wt("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===$s){if(Y.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Sn(s.x,s.y,{format:Gi,type:Wn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new yi(s.x,s.y,gn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=ti,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pe,V.map.depthTexture.magFilter=Pe}else Y.isPointLight?(V.map=new Vr(s.x),V.map.depthTexture=new Ar(s.x,Vn)):(V.map=new Sn(s.x,s.y),V.map.depthTexture=new yi(s.x,s.y,Vn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=ti,this.type===Lr?(V.map.depthTexture.compareFunction=W?Dc:Lc,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pe,V.map.depthTexture.magFilter=Pe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,y);let rt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let ut=0;ut<j;ut++){let Ot=V.getCamera(ut);if(Y.isPointLight){let $=V.camera,lt=V.matrix,bt=Y.distance||$.far;bt!==$.far&&($.far=bt,$.updateProjectionMatrix()),Hr.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Hr),Yc.copy($.position),Yc.add(kx[ut]),$.up.copy(Hx[ut]),$.lookAt(Yc),$.updateMatrixWorld(),lt.makeTranslation(-Hr.x,-Hr.y,-Hr.z),_f.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(_f,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(ut);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=V.getFrustum(ut),w(x,y,Ot,Y,rt,this.type)}V.isPointLightShadow!==!0&&this.type===$s&&v(V,y),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(D,A,L)};function v(M,x){let y=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Sn(s.x,s.y,{format:Gi,type:Wn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,y,d,_,null)}function T(M,x,y,D){let A=null,L=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,P=x.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let B=O[P];B===void 0&&(B=A.clone(),O[P]=B,x.addEventListener("dispose",E)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,D===$s?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=y}return A}function w(M,x,y,D,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===$s)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let O=t.update(M),B=M.material;if(Array.isArray(B)){let Y=O.groups;for(let V=0,X=Y.length;V<X;V++){let W=Y[V],j=B[W.materialIndex];if(j&&j.visible){let rt=T(M,j,D,L);M.onBeforeShadow(i,M,x,y,O,rt,W),i.renderBufferDirect(y,null,O,rt,M,W),M.onAfterShadow(i,M,x,y,O,rt,W)}}}else if(B.visible){let Y=T(M,B,D,L);M.onBeforeShadow(i,M,x,y,O,Y,null),i.renderBufferDirect(y,null,O,Y,M,null),M.onAfterShadow(i,M,x,y,O,Y,null)}}let P=M.children;for(let O=0,B=P.length;O<B;O++)w(P[O],x,y,D,A,L)}function E(M){M.target.removeEventListener("dispose",E);for(let y in c){let D=c[y],A=M.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function Vx(i,t){function e(){let I=!1,Z=new ye,nt=null,ot=new ye(0,0,0,0);return{setMask:function(vt){nt!==vt&&!I&&(i.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){I=vt},setClear:function(vt,_t,kt,it,Jt){Jt===!0&&(vt*=it,_t*=it,kt*=it),Z.set(vt,_t,kt,it),ot.equals(Z)===!1&&(i.clearColor(vt,_t,kt,it),ot.copy(Z))},reset:function(){I=!1,nt=null,ot.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,nt=null,ot=null,vt=null;return{setReversed:function(_t){if(Z!==_t){let kt=t.get("EXT_clip_control");_t?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Z=_t;let it=vt;vt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(_t){_t?ct(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!I&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(Z&&(_t=Xu[_t]),ot!==_t){switch(_t){case Oa:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=_t}},setLocked:function(_t){I=_t},setClear:function(_t){vt!==_t&&(vt=_t,Z&&(_t=1-_t),i.clearDepth(_t))},reset:function(){I=!1,nt=null,ot=null,vt=null,Z=!1}}}function s(){let I=!1,Z=null,nt=null,ot=null,vt=null,_t=null,kt=null,it=null,Jt=null;return{setTest:function(Lt){I||(Lt?ct(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Lt){Z!==Lt&&!I&&(i.stencilMask(Lt),Z=Lt)},setFunc:function(Lt,yt,jt){(nt!==Lt||ot!==yt||vt!==jt)&&(i.stencilFunc(Lt,yt,jt),nt=Lt,ot=yt,vt=jt)},setOp:function(Lt,yt,jt){(_t!==Lt||kt!==yt||it!==jt)&&(i.stencilOp(Lt,yt,jt),_t=Lt,kt=yt,it=jt)},setLocked:function(Lt){I=Lt},setClear:function(Lt){Jt!==Lt&&(i.clearStencil(Lt),Jt=Lt)},reset:function(){I=!1,Z=null,nt=null,ot=null,vt=null,_t=null,kt=null,it=null,Jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,w=null,E=null,M=null,x=null,y=new re(0,0,0),D=0,A=!1,L=null,U=null,P=null,O=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=X>=2);let j=null,rt={},ut=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),$=new ye().fromArray(ut),lt=new ye().fromArray(Ot);function bt(I,Z,nt,ot){let vt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(I,_t),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<nt;kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Z+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return _t}let Pt={};Pt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(Us),he(!1),Je(oc),ct(i.CULL_FACE),$t(os);function ct(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function zt(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function Nt(I,Z){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[I]===Z?!1:(i.bindFramebuffer(I,Z),u[I]=Z,!0)}function xt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function Tt(I,Z){let nt=m,ot=!1;if(I){nt=d.get(Z),nt===void 0&&(nt=[],d.set(Z,nt));let vt=I.textures;if(nt.length!==vt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,kt=vt.length;_t<kt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=vt.length,ot=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(nt)}function Dt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let Ct={[cs]:i.FUNC_ADD,[pu]:i.FUNC_SUBTRACT,[mu]:i.FUNC_REVERSE_SUBTRACT};Ct[gu]=i.MIN,Ct[xu]=i.MAX;let ge={[vu]:i.ZERO,[_u]:i.ONE,[yu]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(I,Z,nt,ot,vt,_t,kt,it,Jt,Lt){if(I===os){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(ct(i.BLEND),g=!0),I!==du){if(I!==p||Lt!==A){if((v!==cs||E!==cs)&&(i.blendEquation(i.FUNC_ADD),v=cs,E=cs),Lt)switch(I){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}T=null,w=null,M=null,x=null,y.set(0,0,0),D=0,p=I,A=Lt}return}vt=vt||Z,_t=_t||nt,kt=kt||ot,(Z!==v||vt!==E)&&(i.blendEquationSeparate(Ct[Z],Ct[vt]),v=Z,E=vt),(nt!==T||ot!==w||_t!==M||kt!==x)&&(i.blendFuncSeparate(ge[nt],ge[ot],ge[_t],ge[kt]),T=nt,w=ot,M=_t,x=kt),(it.equals(y)===!1||Jt!==D)&&(i.blendColor(it.r,it.g,it.b,Jt),y.copy(it),D=Jt),p=I,A=!1}function Se(I,Z){I.side===Ie?zt(i.CULL_FACE):ct(i.CULL_FACE);let nt=I.side===en;Z&&(nt=!nt),he(nt),I.blending===Zs&&I.transparent===!1?$t(os):$t(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ot=I.stencilWrite;o.setTest(ot),ot&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Je(I){I!==hu?(ct(i.CULL_FACE),I!==U&&(I===oc?i.cullFace(i.BACK):I===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),U=I}function ue(I){I!==P&&(V&&i.lineWidth(I),P=I)}function xe(I,Z,nt){I?(ct(i.POLYGON_OFFSET_FILL),(O!==Z||B!==nt)&&(O=Z,B=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):zt(i.POLYGON_OFFSET_FILL)}function be(I){I?ct(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function We(I){I===void 0&&(I=i.TEXTURE0+Y-1),j!==I&&(i.activeTexture(I),j=I)}function F(I,Z,nt){nt===void 0&&(j===null?nt=i.TEXTURE0+Y-1:nt=j);let ot=rt[nt];ot===void 0&&(ot={type:void 0,texture:void 0},rt[nt]=ot),(ot.type!==I||ot.texture!==Z)&&(j!==nt&&(i.activeTexture(nt),j=nt),i.bindTexture(I,Z||Pt[I]),ot.type=I,ot.texture=Z)}function Be(){let I=rt[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function at(){try{i.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function S(){try{i.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function et(){try{i.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Q(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function ht(I,Z){h[I]!==Z&&(i.pixelStorei(I,Z),h[I]=Z)}function pt(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function J(I){lt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function K(I,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let ot=nt.get(I);ot===void 0&&(ot=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,ot,ot),nt.set(I,ot))}function ft(I,Z,nt){let vt=c.get(Z).get(I);l[vt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},j=null,rt={},u={},l={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,w=null,E=null,M=null,x=null,y=new re(0,0,0),D=0,A=!1,L=null,U=null,P=null,O=null,B=null,$.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:zt,bindFramebuffer:Nt,getBoundFramebuffer:xt,drawBuffers:Tt,useProgram:Dt,setBlending:$t,setMaterial:Se,setFlipSided:he,setCullFace:Je,setLineWidth:ue,setPolygonOffset:xe,setScissorTest:be,activeTexture:We,bindTexture:F,unbindTexture:Be,compressedTexImage2D:Zt,compressedTexImage3D:ee,texImage2D:k,texImage3D:et,pixelStorei:ht,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ft,texStorage2D:C,texStorage3D:S,texSubImage2D:at,texSubImage3D:Xe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:qt,scissor:pt,viewport:J,reset:Et}}function Wx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,f=new WeakMap,h=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return g?new OffscreenCanvas(C,S):Fs("canvas")}function v(C,S,k){let et=1,Q=qt(C);if((Q.width>k||Q.height>k)&&(et=k/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(et*Q.width),pt=Math.floor(et*Q.height);u===void 0&&(u=p(ht,pt));let J=S?p(ht,pt):u;return J.width=ht,J.height=pt,J.getContext("2d").drawImage(C,0,0,ht,pt),Wt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ht+"x"+pt+")."),J}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function T(C){return C.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,S,k,et,Q,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),k===i.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),S===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),k===i.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),k===i.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let K=ht?xr:le.getTransfer(Q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=K===Me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),k===i.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,S){let k;return C?S===null||S===Vn||S===us?k=i.DEPTH24_STENCIL8:S===gn?k=i.DEPTH32F_STENCIL8:S===Js&&(k=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vn||S===us?k=i.DEPTH_COMPONENT24:S===gn?k=i.DEPTH_COMPONENT32F:S===Js&&(k=i.DEPTH_COMPONENT16),k}function y(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pe&&C.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function D(C){let S=new WeakRef(C);n.get(C).__ref=S,m.add(S),_.register(C,S,S)}function A(C){let S=n.get(C).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function L(C){P(C.target)}function U(C){O(C.target)}function P(C){C.removeEventListener("dispose",L),A(C),Y(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&h.delete(C)}function O(C){C.removeEventListener("dispose",U),A(C),X(C)}function B(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):P(S))}m.clear(),h.clear()}function Y(C){let S=n.get(C);if(S.__webglInit===void 0)return;let k=C.source,et=d.get(k);if(et){let Q=et[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(C),Object.keys(et).length===0&&d.delete(k)}n.remove(C)}function V(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let k=C.source,et=d.get(k);delete et[S.__cacheKey],a.memory.textures--}function X(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&P(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ht=0;ht<S.__webglFramebuffer[Q].length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ht]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=C.textures;for(let Q=0,ht=et.length;Q<ht;Q++){let pt=n.get(et[Q]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(C)}let W=0;function j(){W=0}function rt(){return W}function ut(C){W=C}function Ot(){let C=W;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function $(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function lt(C,S){let k=n.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let et=C.image;if(et===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(k,C,S);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function bt(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$t(k,C,S);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Pt(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$t(k,C,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function ct(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Se(k,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let zt={[es]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},Nt={[Pe]:i.NEAREST,[mo]:i.NEAREST_MIPMAP_NEAREST,[Mc]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Du]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},xt={[Ou]:i.NEVER,[Nc]:i.ALWAYS,[zu]:i.LESS,[Lc]:i.LEQUAL,[Bu]:i.EQUAL,[Dc]:i.GEQUAL,[ku]:i.GREATER,[Hu]:i.NOTEQUAL};function Tt(C,S){let k=S.magFilter,et=S.minFilter;if(S.type===gn&&S.format!==ti&&S.format!==oi&&t.has("OES_texture_float_linear")===!1&&((k!==Pe||et!==Pe&&et!==mo)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Pe,et=et!==Pe&&et!==pn&&S.mipmaps.length>0?mo:Pe),i.texParameteri(C,i.TEXTURE_WRAP_S,zt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,zt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,zt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Nt[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Nt[et]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Pe||S.minFilter!==Mc&&S.minFilter!==hs||S.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Dt(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),D(S));let et=S.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let ht=$(S);if(ht!==C.__cacheKey){Q[ht]===void 0&&(Q[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ht].usedTimes++;let pt=Q[C.__cacheKey];pt!==void 0&&(Q[C.__cacheKey].usedTimes--,pt.usedTimes===0&&V(S)),C.__cacheKey=ht,C.__webglTexture=Q[ht].texture}return k}function Ct(C,S,k){return Math.floor(Math.floor(C/k)/S)}function ge(C,S,k,et){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,et,S.data);else{ht.sort((Et,I)=>Et.start-I.start);let pt=0;for(let Et=1;Et<ht.length;Et++){let I=ht[pt],Z=ht[Et],nt=I.start+I.count,ot=Ct(Z.start,S.width,4),vt=Ct(I.start,S.width,4);Z.start<=nt+1&&ot===vt&&Ct(Z.start+Z.count-1,S.width,4)===ot?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++pt,ht[pt]=Z)}ht.length=pt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Et=0,I=ht.length;Et<I;Et++){let Z=ht[Et],nt=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),vt=nt%S.width,_t=Math.floor(nt/S.width),kt=ot,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,vt,_t,kt,it,k,et,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function $t(C,S,k){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);let Q=Dt(C,S),ht=S.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+k);let pt=n.get(ht);if(ht.version!==pt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let it=le.getPrimaries(le.workingColorSpace),Jt=S.colorSpace===bi?null:le.getPrimaries(S.colorSpace),Lt=S.colorSpace===bi||it===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,s.maxTextureSize);K=Bt(S,K);let ft=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),I=M(S.internalFormat,ft,Et,S.normalized,S.colorSpace,S.isVideoTexture);Tt(et,S);let Z,nt=S.mipmaps,ot=S.isVideoTexture!==!0,vt=pt.__version===void 0||Q===!0,_t=ht.dataReady,kt=y(S,K);if(S.isDepthTexture)I=x(S.format===oi,S.type),vt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,ft,Et,null));else if(S.isDataTexture)if(nt.length>0){ot&&vt&&e.texStorage2D(i.TEXTURE_2D,kt,I,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)Z=nt[it],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Et,Z.data):e.texImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,ft,Et,Z.data);S.generateMipmaps=!1}else ot?(vt&&e.texStorage2D(i.TEXTURE_2D,kt,I,K.width,K.height),_t&&ge(S,K,ft,Et)):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,ft,Et,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,I,nt[0].width,nt[0].height,K.depth);for(let it=0,Jt=nt.length;it<Jt;it++)if(Z=nt[it],S.format!==En)if(ft!==null)if(ot){if(_t)if(S.layerUpdates.size>0){let Lt=kc(Z.width,Z.height,S.format,S.type);for(let yt of S.layerUpdates){let jt=Z.data.subarray(yt*Lt/Z.data.BYTES_PER_ELEMENT,(yt+1)*Lt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,yt,Z.width,Z.height,1,ft,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,ft,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,I,Z.width,Z.height,K.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,ft,Et,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,I,Z.width,Z.height,K.depth,0,ft,Et,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ot&&vt&&e.texStorage2D(i.TEXTURE_2D,kt,I,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)Z=nt[it],S.format!==En?ft!==null?ot?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Et,Z.data):e.texImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,ft,Et,Z.data)}else if(S.isDataArrayTexture)if(ot){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,I,K.width,K.height,K.depth),_t)if(S.layerUpdates.size>0){let it=kc(K.width,K.height,S.format,S.type);for(let Jt of S.layerUpdates){let Lt=K.data.subarray(Jt*it/K.data.BYTES_PER_ELEMENT,(Jt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,K.width,K.height,1,ft,Et,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,Et,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,ft,Et,K.data);else if(S.isData3DTexture)ot?(vt&&e.texStorage3D(i.TEXTURE_3D,kt,I,K.width,K.height,K.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,Et,K.data)):e.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,ft,Et,K.data);else if(S.isFramebufferTexture){if(vt)if(ot)e.texStorage2D(i.TEXTURE_2D,kt,I,K.width,K.height);else{let it=K.width,Jt=K.height;for(let Lt=0;Lt<kt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,I,it,Jt,0,ft,Et,null),it>>=1,Jt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),h.add(S),it.onpaint=jt=>{let ke=jt.changedElements;for(let Nn of h)ke.includes(Nn.image)&&(Nn.needsUpdate=!0)},it.requestPaint();return}let Jt;try{Jt=it.getElementImageDefaultSize(K)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;it.requestPaint();return}let Lt=Math.ceil(Jt.width),yt=Math.ceil(Jt.height);if(Lt===0||yt===0)return;(vt||C.__width!==Lt||C.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Lt,C.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Lt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&vt){let it=qt(nt[0]);e.texStorage2D(i.TEXTURE_2D,kt,I,it.width,it.height)}for(let it=0,Jt=nt.length;it<Jt;it++)Z=nt[it],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft,Et,Z):e.texImage2D(i.TEXTURE_2D,it,I,ft,Et,Z);S.generateMipmaps=!1}else if(ot){if(vt){let it=qt(K);e.texStorage2D(i.TEXTURE_2D,kt,I,it.width,it.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Et,K)}else e.texImage2D(i.TEXTURE_2D,0,I,ft,Et,K);T(S)&&S.mipmapsAutoUpdate===!0&&w(et),pt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Se(C,S,k){if(S.image.length!==6)return;let et=Dt(C,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ht=n.get(Q);if(Q.version!==ht.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let pt=le.getPrimaries(le.workingColorSpace),J=S.colorSpace===bi?null:le.getPrimaries(S.colorSpace),K=S.colorSpace===bi||pt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,Et=S.image[0]&&S.image[0].isDataTexture,I=[];for(let yt=0;yt<6;yt++)!ft&&!Et?I[yt]=v(S.image[yt],!0,s.maxCubemapSize):I[yt]=Et?S.image[yt].image:S.image[yt],I[yt]=Bt(S,I[yt]);let Z=I[0],nt=r.convert(S.format,S.colorSpace),ot=r.convert(S.type),vt=M(S.internalFormat,nt,ot,S.normalized,S.colorSpace),_t=S.isVideoTexture!==!0,kt=ht.__version===void 0||et===!0,it=Q.dataReady,Jt=y(S,Z);Tt(i.TEXTURE_CUBE_MAP,S);let Lt;if(S.isDepthTexture){if(vt=x(S.format===oi,S.type),kt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,Z.width,Z.height,0,nt,ot,null)}else if(ft){_t&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,vt,Z.width,Z.height);for(let yt=0;yt<6;yt++){Lt=I[yt].mipmaps;for(let jt=0;jt<Lt.length;jt++){let ke=Lt[jt];S.format!==En?nt!==null?_t?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,ke.width,ke.height,nt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,vt,ke.width,ke.height,0,ke.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,ke.width,ke.height,nt,ot,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,vt,ke.width,ke.height,0,nt,ot,ke.data)}}}else{if(Lt=S.mipmaps,_t&&kt){Lt.length>0&&Jt++;let yt=qt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,vt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Et){_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,I[yt].width,I[yt].height,nt,ot,I[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,I[yt].width,I[yt].height,0,nt,ot,I[yt].data);for(let jt=0;jt<Lt.length;jt++){let Nn=Lt[jt].image[yt].image;_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,Nn.width,Nn.height,nt,ot,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,vt,Nn.width,Nn.height,0,nt,ot,Nn.data)}}else{_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,nt,ot,I[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,nt,ot,I[yt]);for(let jt=0;jt<Lt.length;jt++){let ke=Lt[jt];_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,nt,ot,ke.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,vt,nt,ot,ke.image[yt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ht.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function he(C,S,k,et,Q,ht){let pt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=M(k.internalFormat,pt,J,k.normalized,k.colorSpace),ft=n.get(S),Et=n.get(k);if(Et.__renderTarget=S,!ft.__hasExternalTextures){let I=Math.max(1,S.width>>ht),Z=Math.max(1,S.height>>ht);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ht,K,I,Z,S.depth,0,pt,J,null):e.texImage2D(Q,ht,K,I,Z,0,pt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Et.__webglTexture,0,ee(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Et.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let et=S.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ht=x(S.stencilBuffer,Q),pt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(S),ht,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let et=S.textures;for(let Q=0;Q<et.length;Q++){let ht=et[Q],pt=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),K=M(ht.internalFormat,pt,J,ht.normalized,ht.colorSpace);at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(S),K,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(C,S,k){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let ht=et?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ht.width!==S.width||ht.height!==S.height)&&(ht.width=S.width,ht.height=S.height,S.depthTexture.needsUpdate=!0),et?ct(S.depthTexture,0):lt(S.depthTexture,0);let pt=Q.__webglTexture,J=ee(S),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ft=S.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ti)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,pt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,pt,0);else if(S.depthTexture.format===oi)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,pt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(C){let S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=et}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)ue(S.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?ue(S.__webglFramebuffer[0],C,0):ue(S.__webglFramebuffer,C,0);else if(k){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=i.createRenderbuffer(),Je(S.__webglDepthbuffer[et],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Je(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(C,S,k){let et=n.get(C);S!==void 0&&he(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&xe(C)}function We(C){let S=C.texture,k=n.get(C),et=n.get(S);C.addEventListener("dispose",U),D(C);let Q=C.textures,ht=C.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,a.memory.textures++),ht){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<S.mipmaps.length;K++)k.__webglFramebuffer[J][K]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(pt)for(let J=0,K=Q.length;J<K;J++){let ft=n.get(Q[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&at(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ft=r.convert(K.format,K.colorSpace),Et=r.convert(K.type),I=M(K.internalFormat,ft,Et,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Z=ee(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)he(k.__webglFramebuffer[J][K],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else he(k.__webglFramebuffer[J],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,K=Q.length;J<K;J++){let ft=Q[J],Et=n.get(ft),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Et.__webglTexture),Tt(I,ft),he(k.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+J,I,0),T(ft)&&w(I)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Tt(J,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)he(k.__webglFramebuffer[K],C,S,i.COLOR_ATTACHMENT0,J,K);else he(k.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,J,0);T(S)?w(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&xe(C)}function F(C){let S=C.textures;for(let k=0,et=S.length;k<et;k++){let Q=S[k];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ht=E(C),pt=n.get(Q).__webglTexture;e.bindTexture(ht,pt),w(ht),e.unbindTexture()}}}let Be=[];function Zt(C){if(C.samples>0){if(at(C)===!1){let S=C.textures,k=C.width,et=C.height,Q=i.COLOR_BUFFER_BIT,ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),J=S.length>1;if(J)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let Et=n.get(S[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,Q,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Be.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let Et=n.get(S[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ee(C){return Math.min(s.maxSamples,C.samples)}function at(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xe(C){let S=a.render.frame;f.get(C)!==S&&(f.set(C,S),C.update())}function Bt(C,S){let k=C.colorSpace,et=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ns&&k!==bi&&(le.getTransfer(k)===Me?(et!==En||Q!==Tn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",k)),S}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=j,this.getTextureUnits=rt,this.setTextureUnits=ut,this.setTexture2D=lt,this.setTexture2DArray=bt,this.setTexture3D=Pt,this.setTextureCube=ct,this.rebindTextures=be,this.setupRenderTarget=We,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=at,this.dispose=B}function Xx(i,t){function e(n,s=bi){let r,a=le.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===bc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Ac)return i.RGB;if(n===En)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Rc)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===zr)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===bo||n===wo||n===To)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===Ao||n===Ro||n===Co||n===Po||n===Br||n===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===Ao)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Co)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Br)return r.COMPRESSED_RG11_EAC;if(n===Io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===zo||n===Bo||n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Yo||n===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===kr||n===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new eh,p={},v=e.getContextAttributes(),T=null,w=null,E=[],M=[],x=new Yt,y=null,D=null,A=new dn;A.viewport=new ye;let L=new dn;L.viewport=new ye;let U=[A,L],P=new fo,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=E[$];return lt===void 0&&(lt=new Bs,E[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=E[$];return lt===void 0&&(lt=new Bs,E[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=E[$];return lt===void 0&&(lt=new Bs,E[$]=lt),lt.getHandSpace()};function Y($){let lt=M.indexOf($.inputSource);if(lt===-1)return;let bt=E[lt];bt!==void 0&&(bt.update($.inputSource,$.frame,c||a),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let $=0;$<E.length;$++){let lt=M[$];lt!==null&&(M[$]=null,E[$].disconnect(lt))}O=null,B=null,g.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(T),d=null,u=null,h=null,s=null,w=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Pt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?oi:ti,Pt=v.stencil?us:Vn);let zt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Sn(u.textureWidth,u.textureHeight,{format:En,type:Tn,depthTexture:new yi(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Sn(d.framebufferWidth,d.framebufferHeight,{format:En,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let lt=0;lt<$.removed.length;lt++){let bt=$.removed[lt],Pt=M.indexOf(bt);Pt>=0&&(M[Pt]=null,E[Pt].disconnect(bt))}for(let lt=0;lt<$.added.length;lt++){let bt=$.added[lt],Pt=M.indexOf(bt);if(Pt===-1){for(let zt=0;zt<E.length;zt++)if(zt>=M.length){M.push(bt),Pt=zt;break}else if(M[zt]===null){M[zt]=bt,Pt=zt;break}if(Pt===-1)break}let ct=E[Pt];ct&&ct.connect(bt)}}function W($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,bt=$.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),P.near=L.near=A.near=lt,P.far=L.far=A.far=bt,(O!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,B=P.far),P.layers.mask=$.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Pt=$.parent,ct=P.cameras;W(P,Pt);for(let zt=0;zt<ct.length;zt++)W(ct[zt],Pt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),j($,P,Pt)};function j($,lt,bt){bt===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return p[$]};let rt=null;function ut($,lt){if(f=lt.getViewerPose(c||a),m=lt,f!==null){let bt=f.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let Pt=!1;bt.length!==P.cameras.length&&(P.cameras.length=0,Pt=!0);for(let xt=0;xt<bt.length;xt++){let Tt=bt[xt],Dt=null;if(d!==null)Dt=d.getViewport(Tt);else{let ge=h.getViewSubImage(u,Tt);Dt=ge.viewport,xt===0&&(t.setRenderTargetTextures(w,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(w))}let Ct=U[xt];Ct===void 0&&(Ct=new dn,Ct.layers.enable(xt),Ct.viewport=new ye,U[xt]=Ct),Ct.matrix.fromArray(Tt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(Tt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),xt===0&&(P.matrix.copy(Ct.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pt===!0&&P.cameras.push(Ct)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let xt=h.getDepthInformation(bt[0]);xt&&xt.isValid&&xt.texture&&g.init(xt,s.renderState)}if(ct&&ct.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<bt.length;xt++){let Tt=bt[xt].camera;if(Tt){let Dt=p[Tt];Dt||(Dt=new Rr,p[Tt]=Dt);let Ct=h.getCameraImage(Tt);Dt.sourceTexture=Ct}}}}for(let bt=0;bt<E.length;bt++){let Pt=M[bt],ct=E[bt];Pt!==null&&ct!==void 0&&ct.update(Pt,lt,c||a)}rt&&rt($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let Ot=new yf;Ot.setAnimationLoop(ut),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}},$x=new Ue,Pf=new Xt;Pf.set(-1,0,0,0,1,0,0,0,1);function Zx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Oc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,T,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,w=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jx(i,t,e,n){let s={},r={};function a(v,T){let w=T.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,T){let w=s[v.id];w===void 0&&(m(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",g));let E=T.program;n.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=i.createBuffer(),w=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],w=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,x=w.length;M<x;M++){let y=w[M];if(Array.isArray(y))for(let D=0,A=y.length;D<A;D++)f(y[D],M,D,E);else f(y,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,T,w,E){if(u(v,T,w,E)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){let A=x[D],L=_(A,!0);h(A,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function h(v,T,w){typeof v=="number"||typeof v=="boolean"?T[w]=v:v.isMatrix3?(T[w]=v.elements[0],T[w+1]=v.elements[1],T[w+2]=v.elements[2],T[w+3]=0,T[w+4]=v.elements[3],T[w+5]=v.elements[4],T[w+6]=v.elements[5],T[w+7]=0,T[w+8]=v.elements[6],T[w+9]=v.elements[7],T[w+10]=v.elements[8],T[w+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-w),w):v.toArray(T,w)}function u(v,T,w,E){let M=v.value,x=T+"_"+w;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let y=E[x],D=!1;for(let A=0;A<M.length;A++)d(M[A],y,A)===!0&&(D=!0);return D}return d(M,E,x)}function d(v,T,w){if(T[w]===void 0)return typeof v=="number"||typeof v=="boolean"?T[w]=v:ArrayBuffer.isView(v)?T[w]=v.slice():T[w]=v.clone(),!0;{let E=T[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let T=v.uniforms,w=0,E=16;for(let x=0,y=T.length;x<y;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,L=D.length;A<L;A++){let U=D[A],P=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(T[x])||Array.isArray(U.value),B=w;for(let V=0,X=P.length;V<X;V++){let W=P[V],j=_(W,O),rt=w%E,ut=rt%j.boundary,Ot=rt+ut;w+=ut,Ot!==0&&E-Ot<j.storage&&(w+=E-Ot),V===0&&(B=w),w+=j.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((w-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let M=w%E;return M>0&&(w+=E-M),v.__size=w,v.__cache={},this}function _(v,T){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){let T=v.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function jx(){return li===null&&(li=new Gs(Kx,16,16,Gi,Wn),li.name="DFG_LUT",li.minFilter=pn,li.magFilter=pn,li.wrapS=jn,li.wrapT=jn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var rl=class{constructor(t={}){let{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=d,g=new Set([Mo,yo,_o]),p=new Set([Tn,Vn,Js,us,xo,vo]),v=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,P=null,O=null,B=null;this._outputColorSpace=je;let Y=0,V=0,X=null,W=-1,j=null,rt=new ye,ut=new ye,Ot=null,$=new re(0),lt=0,bt=e.width,Pt=e.height,ct=1,zt=null,Nt=null,xt=new ye(0,0,bt,Pt),Tt=new ye(0,0,bt,Pt),Dt=!1,Ct=new ss,ge=new Ka,$t=!1,Se=!1,he=new Ue,Je=new z,ue=new ye,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function We(){return X===null?ct:1}let F=n;function Be(b,N){return e.getContext(b,N)}let Zt,ee,at,Xe,Bt,qt,C,S,k,et,Q,ht,pt,J,K,ft,Et,I,Z,nt,ot,vt,_t;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),F===null){let N="webgl2";if(F=Be(N,b),F===null)throw Be(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(b){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ht("WebGLRenderer: "+b.message),b}function kt(){Zt=new c0(F),Zt.init(),ot=new Xx(F,Zt),ee=new jg(F,Zt,t,ot),at=new Vx(F,Zt),ee.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),P=F.createFramebuffer(),O=F.createFramebuffer(),B=F.createFramebuffer(),Xe=new f0(F),Bt=new Cx,qt=new Wx(F,Zt,at,Bt,ee,ot,Xe),C=new l0(A),S=new up(F),vt=new Jg(F,S),k=new h0(F,S,Xe,vt),et=new p0(F,k,S,vt,Xe),I=new d0(F,ee,qt),K=new Qg(Bt),Q=new Rx(A,C,Zt,ee,vt,K),ht=new Zx(A,Bt),pt=new Ix,J=new Ox(Zt),Et=new Zg(A,C,at,et,m,l),ft=new Gx(A,et,ee),_t=new Jx(F,Xe,ee,at),Z=new Kg(F,Zt,Xe),nt=new u0(F,Zt,Xe),Xe.programs=Q.programs,A.capabilities=ee,A.extensions=Zt,A.properties=Bt,A.renderLists=pt,A.shadowMap=ft,A.state=at,A.info=Xe}_!==Tn&&(D=new g0(_,e.width,e.height,o,s,r));let it=new nh(A,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=Zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(b){b===void 0||b===ct||(ct=b,this.setSize(bt,Pt,!1))},this.getSize=function(b){return b.set(bt,Pt)},this.setSize=function(b,N,q=!0){if(it.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=b,Pt=N,e.width=Math.floor(b*ct),e.height=Math.floor(N*ct),q===!0&&(e.style.width=b+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(bt*ct,Pt*ct).floor()},this.setDrawingBufferSize=function(b,N,q){bt=b,Pt=N,ct=q,e.width=Math.floor(b*q),e.height=Math.floor(N*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===Tn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(rt)},this.getViewport=function(b){return b.copy(xt)},this.setViewport=function(b,N,q,H){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,N,q,H),at.viewport(rt.copy(xt).multiplyScalar(We()).round())},this.getScissor=function(b){return b.copy(Tt)},this.setScissor=function(b,N,q,H){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,N,q,H),at.scissor(ut.copy(Tt).multiplyScalar(We()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(b){at.setScissorTest(Dt=b)},this.setOpaqueSort=function(b){zt=b},this.setTransparentSort=function(b){Nt=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,q=!0){let H=0;if(b){let G=!1;if(X!==null){let mt=X.texture.format;G=g.has(mt)}if(G){let mt=X.texture.type,At=p.has(mt),gt=Et.getClearColor(),wt=Et.getClearAlpha(),Ft=gt.r,Gt=gt.g,oe=gt.b;At?(v[0]=Ft,v[1]=Gt,v[2]=oe,v[3]=wt,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=Ft,T[1]=Gt,T[2]=oe,T[3]=wt,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),D!==null&&D.dispose(),Et.dispose(),pt.dispose(),J.dispose(),qt.dispose(),Bt.dispose(),C.dispose(),et.dispose(),k.dispose(),vt.dispose(),_t.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Th),it.removeEventListener("sessionend",Eh),Yi.stop()};function Jt(b){b.preventDefault(),_r("WebGLRenderer: Context Lost."),L=!0}function Lt(){_r("WebGLRenderer: Context Restored."),L=!1;let b=Xe.autoReset,N=ft.enabled,q=ft.autoUpdate,H=ft.needsUpdate,G=ft.type;kt(),Xe.autoReset=b,ft.enabled=N,ft.autoUpdate=q,ft.needsUpdate=H,ft.type=G}function yt(b){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function jt(b){let N=b.target;N.removeEventListener("dispose",jt),ke(N)}function ke(b){Nn(b),Bt.remove(b)}function Nn(b){let N=Bt.get(b).programs;N!==void 0&&(N.forEach(function(q){Q.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,q,H,G,mt){N===null&&(N=xe);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Md(b,N,q,H,G);at.setMaterial(H,At);let wt=q.index,Ft=1;if(H.wireframe===!0){if(wt=k.getWireframeAttribute(q),wt===void 0)return;Ft=2}let Gt=q.drawRange,oe=q.attributes.position,It=Gt.start*Ft,ne=(Gt.start+Gt.count)*Ft;mt!==null&&(It=Math.max(It,mt.start*Ft),ne=Math.min(ne,(mt.start+mt.count)*Ft)),wt!==null?(It=Math.max(It,0),ne=Math.min(ne,wt.count)):oe!=null&&(It=Math.max(It,0),ne=Math.min(ne,oe.count));let De=ne-It;if(De<0||De===1/0)return;vt.setup(G,H,gt,q,wt);let Ae,Ee=Z;if(wt!==null&&(Ae=S.get(wt),Ee=nt,Ee.setIndex(Ae)),G.isMesh)H.wireframe===!0?(at.setLineWidth(H.wireframeLinewidth*We()),Ee.setMode(F.LINES)):Ee.setMode(F.TRIANGLES);else if(G.isLine){let nn=H.linewidth;nn===void 0&&(nn=1),at.setLineWidth(nn*We()),G.isLineSegments?Ee.setMode(F.LINES):G.isLineLoop?Ee.setMode(F.LINE_LOOP):Ee.setMode(F.LINE_STRIP)}else G.isPoints?Ee.setMode(F.POINTS):G.isSprite&&Ee.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let nn=G._multiDrawStarts,Rt=G._multiDrawCounts,hn=G._multiDrawCount,ve=wt?S.get(wt).bytesPerElement:1,$i=Bt.get(H).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)$i.setValue(F,"_gl_DrawID",sn),Ee.render(nn[sn]/ve,Rt[sn])}else if(G.isInstancedMesh)Ee.renderInstances(It,De,G.count);else if(q.isInstancedBufferGeometry){let nn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,nn);Ee.renderInstances(It,De,Rt)}else Ee.render(It,De)};function wh(b,N,q,H){U!==null&&b.isNodeMaterial&&U.setObject(H,b),$t===!0&&K.setState(b,q,!1),b.transparent===!0&&b.side===Ie&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,cr(b,N,H),b.side=ri,b.needsUpdate=!0,cr(b,N,H),b.side=Ie):cr(b,N,H)}this.compile=function(b,N,q=null){q===null&&(q=b),U!==null&&U.renderStart(b,N,q),M=J.get(q),M.init(N),y.push(M),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),b!==q&&b.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Se=this.localClippingEnabled,$t=K.init(this.clippingPlanes,Se),$t===!0&&K.setGlobalState(this.clippingPlanes,N),U!==null&&ft.render(M.state.shadowsArray,q,N);let H=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let gt=mt[At];wh(gt,q,N,G),H.add(gt)}else wh(mt,q,N,G),H.add(mt)}),M=y.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(b,N,q=null){let H=this.compile(b,N,q);return new Promise(G=>{function mt(){if(H.forEach(function(At){let wt=Bt.get(At).currentProgram;(wt===void 0||wt.isReady())&&H.delete(At)}),H.size===0){G(b);return}setTimeout(mt,10)}Zt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let El=null;function _d(b){El&&El(b)}function Th(){Yi.stop()}function Eh(){Yi.start()}let Yi=new yf;Yi.setAnimationLoop(_d),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(b){El=b,it.setAnimationLoop(b),b===null?Yi.stop():Yi.start()},it.addEventListener("sessionstart",Th),it.addEventListener("sessionend",Eh),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(b,N);let q=it.enabled===!0&&it.isPresenting===!0,H=D!==null&&(X===null||q)&&D.begin(A,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,N,X),M=J.get(b,y.length),M.init(N),M.state.textureUnits=qt.getTextureUnits(),y.push(M),he.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ge.setFromArrayCamera(N):Ct.setFromProjectionMatrix(he,In,N.reversedDepth),Se=this.localClippingEnabled,$t=K.init(this.clippingPlanes,Se),E=pt.get(b,x.length),E.init(),x.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&Al(At,N,-1/0,A.sortObjects)}Al(b,N,0,A.sortObjects),E.finish(),U!==null&&U.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(zt,Nt),be=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,be&&Et.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),$t===!0&&K.beginShadows();let G=M.state.shadowsArray;if(ft.render(G,b,N),$t===!0&&K.endShadows(),(H&&D.hasRenderPass())===!1){let At=E.opaque,gt=E.transmissive;if(M.setupLights(),N.isArrayCamera){let wt=N.cameras;if(gt.length>0)for(let Ft=0,Gt=wt.length;Ft<Gt;Ft++){let oe=wt[Ft];Rh(At,gt,b,oe)}be&&Et.render(b);for(let Ft=0,Gt=wt.length;Ft<Gt;Ft++){let oe=wt[Ft];Ah(E,b,oe,oe.viewport)}}else gt.length>0&&Rh(At,gt,b,N),be&&Et.render(b),Ah(E,b,N)}X!==null&&V===0&&(qt.updateMultisampleRenderTarget(X),qt.updateRenderTargetMipmap(X)),H&&D.end(A),b.isScene===!0&&b.onAfterRender(A,b,N),vt.resetDefaultState(),W=-1,j=null,y.pop(),y.length>0?(M=y[y.length-1],qt.setTextureUnits(M.state.textureUnits),$t===!0&&K.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Al(b,N,q,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let At=N.isArrayCamera?ge:Ct;if(!b.frustumCulled||b.intersectsFrustum(At)){H&&ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(he);let gt=et.update(b),wt=b.material;wt.visible&&E.push(b,gt,wt,q,ue.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let At=N.isArrayCamera?ge:Ct;if(!b.frustumCulled||b.intersectsFrustum(At)){let gt=et.update(b),wt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ue.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),ue.copy(gt.boundingSphere.center)),ue.applyMatrix4(b.matrixWorld).applyMatrix4(he)),Array.isArray(wt)){let Ft=gt.groups;for(let Gt=0,oe=Ft.length;Gt<oe;Gt++){let It=Ft[Gt],ne=wt[It.materialIndex];ne&&ne.visible&&E.push(b,gt,ne,q,ue.z,It,N)}}else wt.visible&&E.push(b,gt,wt,q,ue.z,null,N)}}}let mt=b.children;for(let At=0,gt=mt.length;At<gt;At++)Al(mt[At],N,q,H)}function Ah(b,N,q,H){let{opaque:G,transmissive:mt,transparent:At}=b;M.setupLightsView(q),$t===!0&&K.setGlobalState(A.clippingPlanes,q),H&&at.viewport(rt.copy(H)),G.length>0&&ia(G,N,q),mt.length>0&&ia(mt,N,q),At.length>0&&ia(At,N,q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Rh(b,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let It=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Sn(1,1,{generateMipmaps:!0,type:It?Wn:Tn,minFilter:hs,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=M.state.transmissionRenderTarget[H.id],At=H.viewport||rt;mt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor($),lt=A.getClearAlpha(),lt<1&&A.setClearColor(16777215,.5),A.clear(),be&&Et.render(q);let Gt=A.toneMapping;A.toneMapping=ai;let oe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),$t===!0&&K.setGlobalState(A.clippingPlanes,H),ia(b,q,H),qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ne=0,De=N.length;ne<De;ne++){let Ae=N[ne],{object:Ee,geometry:nn,material:Rt,group:hn}=Ae;if(Rt.side===Ie&&Ee.layers.test(H.layers)){let ve=Rt.side;Rt.side=en,Rt.needsUpdate=!0,Ch(Ee,q,H,nn,Rt,hn),Rt.side=ve,Rt.needsUpdate=!0,It=!0}}It===!0&&(qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,wt,Ft),A.setClearColor($,lt),oe!==void 0&&(H.viewport=oe),A.toneMapping=Gt}function ia(b,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,mt=b.length;G<mt;G++){let At=b[G],{object:gt,geometry:wt,group:Ft}=At,Gt=At.material;Gt.allowOverride===!0&&H!==null&&(Gt=H),gt.layers.test(q.layers)&&Ch(gt,N,q,wt,Gt,Ft)}}function Ch(b,N,q,H,G,mt){U!==null&&G.isNodeMaterial&&U.setObject(b,G),b.onBeforeRender(A,N,q,H,G,mt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(A,N,q,H,b,mt),G.transparent===!0&&G.side===Ie&&G.forceSinglePass===!1?(G.side=en,G.needsUpdate=!0,A.renderBufferDirect(q,N,H,G,b,mt),G.side=ri,G.needsUpdate=!0,A.renderBufferDirect(q,N,H,G,b,mt),G.side=Ie):A.renderBufferDirect(q,N,H,G,b,mt),b.onAfterRender(A,N,q,H,G,mt)}function Ph(b){let N=0;for(let q of b)q.texture!==null&&N++;return N}function cr(b,N,q){N.isScene!==!0&&(N=xe);let H=Bt.get(b),G=M.state.lights,mt=M.state.shadowsArray,At=G.state.version,gt=Q.getParameters(b,G.state,mt,N,q,M.state.lightProbeGridArray),wt=Q.getProgramCacheKey(gt),Ft=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Gt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=C.get(b.envMap||H.environment,Gt),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ft===void 0&&(b.addEventListener("dispose",jt),Ft=new Map,H.programs=Ft,H.programVariants=new Map);let oe=Ft.get(wt);if(oe!==void 0){if(H.currentProgram===oe&&H.lightsStateVersion===At)return Lh(b,gt),oe}else gt.uniforms=Q.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,q,gt),b.onBeforeCompile(gt,A),oe=Q.acquireProgram(gt,wt),Ft.set(wt,oe),H.uniforms=gt.uniforms;let It=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=K.uniform),Lh(b,gt),H.needsLights=bd(b),H.lightsStateVersion=At,H.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Ph(M.state.lightProbeGridArray),H.currentProgram=oe,H.uniformsList=null,oe}function yd(b,N,q,H,G){let mt=Bt.get(b),At=mt.currentProgram.id+","+H+","+G,gt=mt.programVariants.get(At);return gt===void 0?(gt=cr(b,N,q),mt.programVariants.set(At,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=G),gt}function Ih(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Ks.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Lh(b,N){let q=Bt.get(b);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Md(b,N,q,H,G){N.isScene!==!0&&(N=xe),qt.resetTextureUnits();let mt=N.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,gt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:le.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ft=C.get(H.envMap||At,wt),Gt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,oe=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),It=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,De=!!q.morphAttributes.color,Ae=ai;H.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ae=A.toneMapping);let Ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nn=Ee!==void 0?Ee.length:0,Rt=Bt.get(H),hn=M.state.lights;if($t===!0&&(Se===!0||b!==j)){let Re=b===j&&H.id===W;K.setState(H,b,Re)}let ve=!1,$i=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==hn.state.version||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==Ft||H.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==oe||Rt.morphTargets!==It||Rt.morphNormals!==ne||Rt.morphColors!==De||Rt.morphTargetsCount!==nn||Rt.numLightProbeGrids!==Ph(M.state.lightProbeGridArray)?ve=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==Ae)&&($i=!0):(ve=!0,Rt.__version=H.version);let sn=Rt.currentProgram;(ve===!0||$i===!0)&&(sn=$i===!0?yd(H,N,G,gt,Ae):cr(H,N,G),U&&H.isNodeMaterial&&U.onUpdateProgram(H,sn,Rt));let sa=!1,Pi=!1,Zi=!1,ce=sn.getUniforms(),Ke=Rt.uniforms;if(at.useProgram(sn.program)&&(sa=!0,Pi=!0,Zi=!0),H.id!==W&&(W=H.id,Pi=!0),sa||j!==b){at.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ce.setValue(F,"projectionMatrix",b.projectionMatrix),ce.setValue(F,"viewMatrix",b.matrixWorldInverse);let qe=ce.map.cameraPosition;qe!==void 0&&qe.setValue(F,Je.setFromMatrixPosition(b.matrixWorld)),ee.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,Pi=!0,Zi=!0)}if(Rt.needsLights&&(hn.state.sunShadowMap.length>0&&ce.setValue(F,"sunShadowMap",hn.state.sunShadowMap,qt),hn.state.directionalShadowMap.length>0&&ce.setValue(F,"directionalShadowMap",hn.state.directionalShadowMap,qt),hn.state.spotShadowMap.length>0&&ce.setValue(F,"spotShadowMap",hn.state.spotShadowMap,qt),hn.state.pointShadowMap.length>0&&ce.setValue(F,"pointShadowMap",hn.state.pointShadowMap,qt)),G.isSkinnedMesh){ce.setOptional(F,G,"bindMatrix"),ce.setOptional(F,G,"bindMatrixInverse");let Re=G.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ce.setValue(F,"boneTexture",Re.boneTexture,qt))}G.isBatchedMesh&&(ce.setOptional(F,G,"batchingTexture"),ce.setValue(F,"batchingTexture",G._matricesTexture,qt),ce.setOptional(F,G,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",G._indirectTexture,qt),ce.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",G._colorsTexture,qt));let Un=q.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&I.update(G,q,sn),(Pi||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,ce.setValue(F,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ke.envMapIntensity.value=N.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=jx()),Pi){if(ce.setValue(F,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&Sd(Ke,Zi),mt&&H.fog===!0&&ht.refreshFogUniforms(Ke,mt),ht.refreshMaterialUniforms(Ke,H,ct,Pt,M.state.transmissionRenderTarget[b.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Re=w,qe=0;for(let $n of M.state.lightProbeGridArray)$n.texture!==null&&(Re.textures[qe]=$n.texture,Re.min[qe]=$n.boundingBox.min,Re.max[qe]=$n.boundingBox.max,Re.resolution[qe]=$n.resolution,Re.intensity[qe]=$n.intensity,qe++);for(let $n in Re)Re[$n].length=qe;Ke.probesSH.value=Re.textures,Ke.probesMin.value=Re.min,Ke.probesMax.value=Re.max,Ke.probesResolution.value=Re.resolution,Ke.probesIntensity.value=Re.intensity}Ks.upload(F,Ih(Rt),Ke,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ks.upload(F,Ih(Rt),Ke,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(F,"center",G.center),ce.setValue(F,"modelViewMatrix",G.modelViewMatrix),ce.setValue(F,"normalMatrix",G.normalMatrix),ce.setValue(F,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Re=H.uniformsGroups;for(let qe=0,$n=Re.length;qe<$n;qe++){let Nh=Re[qe];_t.update(Nh,sn),_t.bind(Nh,sn)}}return sn}function Sd(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function bd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,N,q){let H=Bt.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=N,Bt.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let q=Bt.get(b);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,q=0){X=b,Y=N,V=q;let H=null,G=!1,mt=!1;if(b){let gt=Bt.get(b);if(gt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),rt.copy(b.viewport),ut.copy(b.scissor),Ot=b.scissorTest,at.viewport(rt),at.scissor(ut),at.setScissorTest(Ot),W=-1;return}else if(gt.__webglFramebuffer===void 0)qt.setupRenderTarget(b);else if(gt.__hasExternalTextures)qt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Gt=b.depthTexture;if(gt.__boundDepthTexture!==Gt){if(Gt!==null&&Bt.has(Gt)&&(b.width!==Gt.image.width||b.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Ft=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?H=Ft[N][q]:H=Ft[N],G=!0):b.samples>0&&qt.useMultisampledRTT(b)===!1?H=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[q]:H=Ft,rt.copy(b.viewport),ut.copy(b.scissor),Ot=b.scissorTest}else rt.copy(xt).multiplyScalar(ct).round(),ut.copy(Tt).multiplyScalar(ct).round(),Ot=Dt;if(q!==0&&(H=P),at.bindFramebuffer(F.FRAMEBUFFER,H)&&at.drawBuffers(b,H),at.viewport(rt),at.scissor(ut),at.setScissorTest(Ot),G){let gt=Bt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,q)}else if(mt){let gt=N;for(let wt=0;wt<b.textures.length;wt++){let Ft=Bt.get(b.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,q,gt)}}else if(b!==null&&q!==0){let gt=Bt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,q)}W=-1};function Dh(b){let N=Bt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=ee.textureFormatReadable(b.format),N.__typeReadable=ee.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,q,H,G,mt,At,gt=0){if(!(b&&b.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ft=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,wt);try{let Gt=b.textures[gt],oe=Gt.format,It=Gt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let ne=Dh(Gt);if(ne.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&q>=0&&q<=b.height-G&&F.readPixels(N,q,H,G,ot.convert(oe),ot.convert(It),mt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(b,N,q,H,G,mt,At,gt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=b.width-H&&q>=0&&q<=b.height-G){let Ft=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,wt);let Gt=b.textures[gt],oe=Gt.format,It=Gt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let ne=Dh(Gt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(N,q,H,G,ot.convert(oe),ot.convert(It),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Ft);let Ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Wu(F,Ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(De),F.deleteSync(Ae),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,q=0){let H=Math.pow(2,-q),G=Math.floor(b.image.width*H),mt=Math.floor(b.image.height*H),At=N!==null?N.x:0,gt=N!==null?N.y:0;qt.setTexture2D(b,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,At,gt,G,mt),at.unbindTexture()},this.copyTextureToTexture=function(b,N,q=null,H=null,G=0,mt=0){let At,gt,wt,Ft,Gt,oe,It,ne,De,Ae=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(q!==null)At=q.max.x-q.min.x,gt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Gt=q.min.y,oe=q.isBox3?q.min.z:0;else{let ce=Math.pow(2,-G);At=Math.floor(b.width*ce),gt=Math.floor(b.height*ce),b.isDataArrayTexture?wt=Ae.depth:b.isData3DTexture?wt=Math.floor(Ae.depth*ce):wt=1,Ft=0,Gt=0,oe=0}H!==null?(It=H.x,ne=H.y,De=H.z):(It=0,ne=0,De=0);let Ee=ot.convert(N.format),nn=ot.convert(N.type),Rt;N.isData3DTexture?(qt.setTexture3D(N,0),Rt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),Rt=F.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),Rt=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let hn=at.getParameter(F.UNPACK_ROW_LENGTH),ve=at.getParameter(F.UNPACK_IMAGE_HEIGHT),$i=at.getParameter(F.UNPACK_SKIP_PIXELS),sn=at.getParameter(F.UNPACK_SKIP_ROWS),sa=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),at.pixelStorei(F.UNPACK_SKIP_ROWS,Gt),at.pixelStorei(F.UNPACK_SKIP_IMAGES,oe);let Pi=b.isDataArrayTexture||b.isData3DTexture,Zi=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let ce=Bt.get(b),Ke=Bt.get(N),Un=Bt.get(ce.__renderTarget),Re=Bt.get(Ke.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,Un.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<wt;qe++)Pi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,G,oe+qe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,mt,De+qe)),F.blitFramebuffer(Ft,Gt,Ft+At,Gt+gt,It,ne,It+At,ne+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Bt.has(b)){let ce=Bt.get(b),Ke=Bt.get(N);at.bindFramebuffer(F.READ_FRAMEBUFFER,O),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Un=0;Un<wt;Un++)Pi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.__webglTexture,G,oe+Un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,G),Zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.__webglTexture,mt,De+Un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ke.__webglTexture,mt),G!==0?F.blitFramebuffer(Ft,Gt,Ft+At,Gt+gt,It,ne,It+At,ne+gt,F.COLOR_BUFFER_BIT,F.NEAREST):Zi?F.copyTexSubImage3D(Rt,mt,It,ne,De+Un,Ft,Gt,At,gt):F.copyTexSubImage2D(Rt,mt,It,ne,Ft,Gt,At,gt);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Zi?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Rt,mt,It,ne,De,At,gt,wt,Ee,nn,Ae.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Rt,mt,It,ne,De,Ae.width,Ae.height,wt,Ee,Ae.data):F.texSubImage3D(Rt,mt,It,ne,De,At,gt,wt,Ee,nn,Ae):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,It,ne,At,gt,Ee,nn,Ae.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,It,ne,Ae.width,Ae.height,Ee,Ae.data):F.texSubImage2D(F.TEXTURE_2D,mt,It,ne,At,gt,Ee,nn,Ae);at.pixelStorei(F.UNPACK_ROW_LENGTH,hn),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),at.pixelStorei(F.UNPACK_SKIP_PIXELS,$i),at.pixelStorei(F.UNPACK_SKIP_ROWS,sn),at.pixelStorei(F.UNPACK_SKIP_IMAGES,sa),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Rt),at.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&qt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qt.setTextureCube(b,0):b.isData3DTexture?qt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qt.setTexture2DArray(b,0):qt.setTexture2D(b,0),at.unbindTexture()},this.resetState=function(){Y=0,V=0,X=null,at.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Qx=[[-62,44,58],[62,44,58],[-62,44,-58],[62,44,-58]],Dn=`
precision highp float;
uniform float uExp;
vec3 tone(vec3 c){c*=uExp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
`,ps={uExp:{value:1},uTime:{value:0}},ll=82,Wi=22,Qe,sh,nr,If,Ln={},Xn={},Lf={};async function Nf(i,t=()=>{}){let e=async a=>{let o=await fetch(i+a);if(!o.ok)throw new Error(a);return t(),o},n=new as,s=a=>new Promise((o,l)=>n.load(i+a,c=>{c.colorSpace=je,c.flipY=!1,c.anisotropy=4,t(),o(c)},void 0,l)),r;[Qe,nr,sh,If,...r]=await Promise.all([e("people.json").then(a=>a.json()),e("people.bin").then(a=>a.arrayBuffer()),e("anim.json").then(a=>a.json()),e("anim.bin").then(a=>a.arrayBuffer()),s("m.webp"),s("f.webp"),s("mh.webp"),s("fh.webp")]),Qe.tex={m:r[0],f:r[1],mh:r[2],fh:r[3]},Qe.bones.forEach((a,o)=>Xn[a]=o),Qe.bones.forEach((a,o)=>Lf[o]=Xn[a.endsWith("_l")?a.slice(0,-1)+"r":a.endsWith("_r")?a.slice(0,-1)+"l":a]);for(let a in sh){let[o,l,c,f]=sh[a],h=new Int16Array(If,o,l*91),u=new Float32Array(l*91);for(let m=0;m<u.length;m++)u[m]=m%91<3?h[m]/8e3:h[m]/32767;Ln[a]={n:a,f:l,loop:!!c,ev:f,d:u,dur:(c?l:l-1)/30};let d=new Float32Array(u.length);for(let m=0;m<l;m++){let _=m*91;d[_]=-u[_],d[_+1]=u[_+1],d[_+2]=u[_+2];for(let g=0;g<Wi;g++){let p=_+3+Lf[g]*4,v=_+3+g*4;d[v]=u[p],d[v+1]=-u[p+1],d[v+2]=-u[p+2],d[v+3]=u[p+3]}}Ln[a+"M"]={n:a+"M",f:l,loop:!!c,ev:f,d,dur:Ln[a].dur}}for(let a of"mf"){let o=Qe[a].heads;Qe[a].off=Qe.parents.map((l,c)=>l<0?o[c]:[o[c][0]-o[l][0],o[c][1]-o[l][1],o[c][2]-o[l][2]]),Qe[a].leg=o[Xn.pelvis][1]/Qe.m.heads[Xn.pelvis][1]}return Qe}var Wr=Xn;var tv=new Set(["spine_02","spine_03","neck_01","head","clavicle_l","upperarm_l","lowerarm_l","hand_l","clavicle_r","upperarm_r","lowerarm_r","hand_r"]),wi=new Float32Array(91),Vi=new Float32Array(Wi*4),tr=new Float32Array(Wi*3);function cl(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Math.max(0,Math.min(i.f-1,n));let s=Math.floor(n),r=n-s,a=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),o=s*91,l=a*91,c=i.d;for(let f=0;f<91;f++)e[f]=c[o+f]+(c[l+f]-c[o+f])*r}function hl(i,t,e,n){if(!(e<=0)){if(!n)for(let s=0;s<3;s++)i[s]+=(t[s]-i[s])*e;for(let s=0;s<Wi;s++){if(n&&!n[s])continue;let r=3+s*4,a=i[r]*t[r]+i[r+1]*t[r+1]+i[r+2]*t[r+2]+i[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)i[r+l]=i[r+l]*(1-e)+t[r+l]*o}}}function ev(i){for(let t=0;t<Wi;t++){let e=3+t*4,n=1/(Math.hypot(i[e],i[e+1],i[e+2],i[e+3])||1);i[e]*=n,i[e+1]*=n,i[e+2]*=n,i[e+3]*=n}}function er(i,t,e,n){let s=3+t*4,r=Math.sin(n/2),a=Math.cos(n/2),o=e===0?r:0,l=e===1?r:0,c=e===2?r:0,f=i[s],h=i[s+1],u=i[s+2],d=i[s+3];i[s]=a*f+o*d+l*u-c*h,i[s+1]=a*h-o*u+l*d+c*f,i[s+2]=a*u+o*h-l*f+c*d,i[s+3]=a*d-o*f-l*h-c*u}var rh=null,ah=class{constructor(t,e=1){this.k=t,this.scale=e,this.o=new Float32Array(91),this.ph=Math.random(),this.idt=Math.random()*3,this.w=[1,0,0,0,0,0],this.act=null,this.aw=0,this.at=0,this.old=null,this.ow=0,this.lean=0,this.pitch=0,this.look=0,this.up=0,this.upc=null,this.bones=new Float32Array(Wi*12),this.joint=new Float32Array(Wi*3),this.lv=0,rh||(rh=Qe.bones.map(n=>tv.has(n)))}update(t,e){let n=this.o,s=Math.hypot(t.vx,t.vz),r=Math.sin(t.h),a=Math.cos(t.h),o=t.vx*r+t.vz*a,l=t.vx*a-t.vz*r,c=1-Math.exp(-e*11),f=this.w,h=[0,0,0,0,0,0],u=s>.5?Math.abs(l)/s:0,d=o<-.35*s&&s>.5;if(s<.35)h[0]=1;else if(u>.72&&s<5.2)h[l>0?4:5]=Math.min(1,s/1.6),h[0]=1-Math.min(1,s/1.6);else if(s<1.7){let y=(s-.35)/1.35;h[0]=1-y,h[1]=y}else if(s<3.6){let y=(s-1.7)/1.9;h[1]=1-y,h[2]=y}else{let y=Math.min(1,(s-3.6)/2.6);h[2]=1-y,h[3]=y}let m=0;for(let y=0;y<6;y++)f[y]+=(h[y]-f[y])*c,m+=f[y];let _=.95/Math.max(.62,Math.min(1.45,s<1.7?.85+(s-.35)*.2:1.1+(s-1.7)*.085));this.ph+=(d?-1:1)*e/_*(s>.2?1:0),this.ph-=Math.floor(this.ph),this.idt+=e;let g=!0,p=0,v=[Ln.idle,Ln.walk,Ln.jog,Ln.run,Ln.side,Ln.sideM];for(let y=0;y<6;y++){let D=f[y]/m;D<.01||(cl(t.idle&&y===0?Ln[t.idle]:v[y],y?this.ph*v[y].dur:this.idt,wi),p+=D,g?(n.set(wi),g=!1):hl(n,wi,D/p))}if(t.act!==(this.act&&this.act.n)&&(this.act&&this.aw>.05&&(this.old=this.act,this.ot=this.at,this.ow=this.aw),this.act=t.act?Ln[t.act]:null,this.act?this.aw=0:this.aw=0),this.old&&(this.ow-=e*5,this.ow<=0?this.old=null:(cl(this.old,this.ot+=e,wi),hl(n,wi,Math.min(1,this.ow)))),this.act){this.at=t.at||0;let y=this.act,D=y.loop?1:Math.min(1,Math.max(0,(y.dur+.02-this.at)/.2));this.aw=Math.min(1,this.aw+e*(t.snap?60:13)),cl(y,this.at,wi),hl(n,wi,this.aw*(y.n[0]==="f"?1:D)),!y.loop&&y.n[0]!=="f"&&(this.aw=Math.min(this.aw,Math.max(D,.001)))}t.up&&(this.upc=Ln[t.up]),this.up+=((t.up?1:0)-this.up)*(1-Math.exp(-e*9)),this.up>.02&&this.upc&&(cl(this.upc,this.idt,wi),hl(n,wi,this.up*.92,rh)),ev(n);let T=e>0?(s-this.lv)/e:0;this.lv=s;let w=1-this.aw*(this.act?1:0),E=this.ph0===void 0?0:Math.atan2(Math.sin(t.h-this.ph0),Math.cos(t.h-this.ph0))/Math.max(e,.004);this.ph0=t.h;let M=1-Math.exp(-e*7);this.lean+=(Math.max(-.38,Math.min(.38,-E*s*.012))-this.lean)*M,this.pitch+=(Math.max(-.16,Math.min(.2,T*.016+s*.009))-this.pitch)*M;let x=Math.max(-1.15,Math.min(1.15,t.look||0));this.look+=(x-this.look)*(1-Math.exp(-e*8)),(w>.1||t.lookAlways)&&(er(n,Xn.head,1,this.look*.55),er(n,Xn.neck_01,1,this.look*.3),er(n,Xn.spine_03,1,this.look*.15)),t.nod&&(er(n,Xn.head,0,t.nod*.5),er(n,Xn.spine_02,0,t.nod*.5),er(n,Xn.spine_01,0,t.nod*.3)),this.solve(t,w)}solve(t,e=1){let n=this.o,s=Qe[this.k].off,r=Qe[this.k].heads,a=this.scale,o=Qe.parents,l=this.bones,c=this.joint,f=this.lean*e,h=this.pitch*e,u=Math.sin(t.h/2),d=Math.cos(t.h/2),m=Math.sin(f/2),_=Math.cos(f/2),g=Math.sin(h/2),p=Math.cos(h/2),v=g*_,T=g*-m*0,w=p*m,E=p*_,M=1/Math.hypot(v,T,w,E);v*=M,w*=M,E*=M;let x=d*v+u*w,y=d*T+u*E,D=d*w-u*v,A=d*E-u*T;for(let L=0;L<Wi;L++){let U=3+L*4,P=n[U],O=n[U+1],B=n[U+2],Y=n[U+3],V=o[L],X=L*4,W,j,rt,ut,Ot,$,lt,bt,Pt,ct;if(V<0)W=x,j=y,rt=D,ut=A,Ot=t.x,$=t.y||0,lt=t.z,bt=n[0]*a,Pt=n[1]*Qe[this.k].leg*a,ct=n[2]*a;else{let ee=V*4;W=Vi[ee],j=Vi[ee+1],rt=Vi[ee+2],ut=Vi[ee+3],Ot=tr[V*3],$=tr[V*3+1],lt=tr[V*3+2];let at=s[L];bt=at[0]*a,Pt=at[1]*a,ct=at[2]*a}let zt=2*(j*ct-rt*Pt),Nt=2*(rt*bt-W*ct),xt=2*(W*Pt-j*bt);Ot+=bt+ut*zt+j*xt-rt*Nt,$+=Pt+ut*Nt+rt*zt-W*xt,lt+=ct+ut*xt+W*Nt-j*zt,tr[L*3]=c[L*3]=Ot,tr[L*3+1]=c[L*3+1]=$,tr[L*3+2]=c[L*3+2]=lt;let Tt=ut*P+W*Y+j*B-rt*O,Dt=ut*O-W*B+j*Y+rt*P,Ct=ut*B+W*O-j*P+rt*Y,ge=ut*Y-W*P-j*O-rt*B;Vi[X]=Tt,Vi[X+1]=Dt,Vi[X+2]=Ct,Vi[X+3]=ge;let $t=r[L],Se=L*12,he=(1-2*(Dt*Dt+Ct*Ct))*a,Je=2*(Tt*Dt-Ct*ge)*a,ue=2*(Tt*Ct+Dt*ge)*a,xe=2*(Tt*Dt+Ct*ge)*a,be=(1-2*(Tt*Tt+Ct*Ct))*a,We=2*(Dt*Ct-Tt*ge)*a,F=2*(Tt*Ct-Dt*ge)*a,Be=2*(Dt*Ct+Tt*ge)*a,Zt=(1-2*(Tt*Tt+Dt*Dt))*a;l[Se]=he,l[Se+1]=Je,l[Se+2]=ue,l[Se+3]=Ot-(he*$t[0]+Je*$t[1]+ue*$t[2]),l[Se+4]=xe,l[Se+5]=be,l[Se+6]=We,l[Se+7]=$-(xe*$t[0]+be*$t[1]+We*$t[2]),l[Se+8]=F,l[Se+9]=Be,l[Se+10]=Zt,l[Se+11]=lt-(F*$t[0]+Be*$t[1]+Zt*$t[2])}}},Df=`
precision highp sampler2D;
uniform sampler2D uB; in float row; in float part; in vec4 bj; in vec4 bw;
vec4 B(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(out vec3 wp,out vec3 wn){
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<.004)continue; int j=int(bj[i]+.5)*3; a+=B(j)*w; b+=B(j+1)*w; c+=B(j+2)*w;}
  vec4 p=vec4(position*2.0479375,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
}`,nv=`
vec3 lit(vec3 n,vec3 v,float wrap){ // إضاءة استاد ليلي: أربع أبراج + ارتداد من العشب
  vec3 r=mix(vec3(.13,.20,.10),vec3(.36,.42,.54),n.y*.5+.5);
  float a=max(0.,(dot(n,vec3(-.53,.62,.58))+wrap)/(1.+wrap)),b=max(0.,(dot(n,vec3(.53,.62,.58))+wrap)/(1.+wrap)),c=max(0.,(dot(n,vec3(-.53,.62,-.58))+wrap)/(1.+wrap)),d=max(0.,(dot(n,vec3(.53,.62,-.58))+wrap)/(1.+wrap));
  return r+vec3(1.,.97,.90)*(a*.62+b*.48+c*.40+d*.46);
}`,ul=class{constructor(t,e,n=2){this.max=e,this.data=new Float32Array(ll*e*4);let s=this.tex=new Gs(this.data,ll,e,En,gn);s.minFilter=s.magFilter=Pe,s.needsUpdate=!0,this.kit=document.createElement("canvas"),this.kit.width=1024,this.kit.height=1024,this.kt=new rs(this.kit),this.kt.flipY=!1,this.kt.anisotropy=4,this.people=[],this.group=new Hn,t.add(this.group),this.batches={},this.shadowN=n,this.sh=[],this.uni={uB:{value:s},uKit:{value:this.kt},uExp:ps.uExp,uM:{value:new ye}}}batch(t,e,n,s){let r=t+e+n+(s?"S":"");if(this.batches[r])return this.batches[r];let[a,o,l,c]=Qe[t].meshes[e+"_"+n],f=new si(new Int16Array(nr,a,o*12),12),h=new Mi,u=new si(new Uint8Array(nr,a,o*24),24),d=new si(new Int8Array(nr,a,o*24),24),m=new si(new Uint16Array(nr,a,o*12),12);h.setAttribute("position",new bn(f,3,0,!0)),h.setAttribute("part",new bn(u,1,6,!1)),h.setAttribute("normal",new bn(d,3,8,!0)),h.setAttribute("uv",new bn(m,2,6,!0)),h.setAttribute("bj",new bn(u,4,16,!1)),h.setAttribute("bw",new bn(u,4,20,!0)),h.setIndex(new Fe(new Uint16Array(nr,l,c),1));let _=new _i(new Float32Array(this.max),1);_.setUsage(Fc),h.setAttribute("row",_),h.instanceCount=0;let g=e!=="body",p=new fe(h,this.mat(t,g));p.frustumCulled=!1,p.renderOrder=5,this.group.add(p);let v={g:h,row:_,m:p,n:0,sh:[],only:s};if(s&&this.group.remove(p),s)for(let T=0;T<this.shadowN;T++){let w=new fe(h,this.smat(T));w.frustumCulled=!1,w.renderOrder=2,this.group.add(w),v.sh.push(w)}return this.batches[r]=v}smat(t){return this.sh[t]||(this.sh[t]=new Ge({glslVersion:An,uniforms:{...this.uni,uL:{value:new z(...Qx[t])}},transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1<<t,stencilFuncMask:1<<t,stencilWriteMask:1<<t,stencilFunc:Ic,stencilZPass:Pc,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ie,vertexShader:"uniform vec3 uL;"+Df+"void main(){vec3 p,n;skin(p,n);p.y=max(p.y,0.);vec3 q=uL+(p-uL)*(uL.y/(uL.y-p.y));q.y=.015;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(0.,.015,.01,"+(this.shadowN>2?".24":".34")+");}"}))}mat(t,e){let n=Qe[t];return new Ge({glslVersion:An,side:e?Ie:ri,uniforms:{...this.uni,uT:{value:Qe.tex[t+(e?"h":"")]},uD:{value:new ye(n.knee,n.short,n.top,n.sleeve)},uE:{value:new ye(n.wrist,n.ankle,n.hem,n.height)}},vertexShader:Df+"out vec2 vU;out vec3 vN;out vec3 vR;out vec3 vP;out vec3 vRn;flat out int vPart;flat out int vRow;void main(){vec3 p,n;skin(p,n);vU=uv;vN=n;vP=p;vR=position*2.0479375;vRn=normal;vPart=int(part+.5);vRow=int(row+.5);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Dn+nv+`precision highp sampler2D;uniform sampler2D uB,uT,uKit;uniform vec4 uD,uE;in vec2 vU;in vec3 vN,vR,vP,vRn;flat in int vPart,vRow;out vec4 o;
vec4 I(int i){return texelFetch(uB,ivec2(66+i,vRow),0);}
float st(float x){float w=fwidth(x)*.75+1e-4;return smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.);}
float ed(float a,float x){float w=fwidth(x)+1e-4;return smoothstep(a-w,a+w,x);}
void main(){
  vec4 t=texture(uT,vU); vec3 c; float sp=.04,gl=18.,wrap=.25; vec4 A=I(0),Bc=I(1); // A: لون أول+نقشة، B: لون تاني+رقم
  int pat=int(A.w+.5); bool gk=I(2).w>.5;
  ${e?"if(t.a<.42)discard; c=I(6).rgb*(.35+1.5*t.r*t.r); sp=.16;gl=26.;wrap=.35;":`
  if(vPart==0){ vec4 S=I(5); c=t.rgb*S.rgb; c=mix(c,I(6).rgb*.6,(1.-t.a)*S.w); float leg=step(abs(vR.x),.45)*step(vR.y,uD.x-.035);
    if(leg>.5){ c=I(3).rgb*(.90+.10*sin(vR.y*900.)); float b=ed(uD.x-.075,vR.y); c=mix(c,Bc.rgb,b*.9); } else if(gk&&abs(vR.x)>uD.w-.06){ c=abs(vR.x)>uE.x-.05?vec3(.9,.92,.95):A.rgb*.92; } else {sp=.09;gl=22.;wrap=.42;} }
  else if(vPart==1){ vec3 a=A.rgb,b=Bc.rgb; float m=0.; vec2 q=vR.xy; float body=1.-ed(uD.w-.16,abs(q.x));
    if(pat==1)m=st(q.x*7.2+.0); else if(pat==2)m=st(q.y*6.)*body; else if(pat==3){float s=q.y-uD.z+.33-q.x*1.05;m=ed(-.062,s)*(1.-ed(.062,s))*body;} else if(pat==4)m=ed(0.,q.x); else if(pat==5)m=st(q.x*24.)*.55*body; else if(pat==6){ vec2 g=vec2(q.x,q.y-uD.z+.30)*64.; vec2 cc=abs(mod(floor(g)+vec2(7.,0.),14.)-7.); float yy=abs(floor(g.y)); float d=cc.x+yy; float on=(d<2.||(d>3.&&d<5.)||(d>6.&&d<8.)||(abs(yy-7.)<.6&&mod(floor(g.x),2.)<1.))?1.:0.; m=on*step(yy,7.6)*body; } else if(pat==7)m=ed(uD.z-.20,q.y);
    float slv=ed(uD.w-.028,abs(q.x))+(1.-ed(uE.z+.014,q.y)); c=mix(a,b,clamp(m+slv,0.,1.)); 
    // رقم واسم
    float id=Bc.w; vec2 cell=vec2(mod(id,8.),floor(id/8.)); vec4 NC=I(4); float bk=step(vRn.z,-.15),fr=step(.15,vRn.z);
    vec2 nu=vec2(-q.x/.25+.5,(uD.z-.165-q.y)/.26); vec2 fu=vec2((q.x-.0)/.13+.5,(uD.z-.20-q.y)/.135); vec2 mu=vec2(-q.x/.31+.5,(uD.z-.075-q.y)/.078);
    vec2 e=vec2(.004,.004); float al=0.;
    vec2 dx=dFdx(q),dy=dFdy(q);
    if(bk>.5&&all(greaterThan(nu,vec2(0.)))&&all(lessThan(nu,vec2(1.))))al=textureGrad(uKit,(cell+nu)/vec2(8.,8.),dx*.5,dy*.5).a;
    if(fr>.5&&pat!=6&&all(greaterThan(fu,vec2(0.)))&&all(lessThan(fu,vec2(1.))))al=textureGrad(uKit,(cell+fu)/vec2(8.,8.),dx,dy).a;
    if(bk>.5&&all(greaterThan(mu,vec2(0.)))&&all(lessThan(mu,vec2(1.))))al=textureGrad(uKit,vec2(mod(id,4.)*.25+mu.x*.25,.5+(floor(id/4.)+mu.y)/16.),dx*.4,dy*.8).a;
    c=mix(c,NC.rgb,al); c*=t.r*1.55; sp=.05;gl=12.; }
  else if(vPart==2){ c=I(2).rgb; float sd=ed(.90,abs(vRn.x)); c=mix(c,Bc.rgb,sd*.85); c*=t.r*1.55; }
  else if(vPart==3){ c=t.rgb*mix(I(7).rgb,vec3(1.),0.)*1.1; if(vR.y>uE.y-.02)c=I(3).rgb*(.90+.10*sin(vR.y*900.)); else {sp=.3;gl=40.;} }
  else { if(vPart==5&&t.a<.4)discard; c=t.rgb; if(vPart==5)c*=I(6).rgb*2.; else {sp=.5;gl=90.;} }`}
  vec3 n=normalize(vN);  vec3 v=normalize(cameraPosition-vP); if(dot(n,v)<0.&&${e})n=-n;
  vec3 l=lit(n,v,wrap); float ao=smoothstep(-.05,.5,vP.y)*.3+.7; vec3 h1=normalize(v+vec3(-.53,.62,.58)),h2=normalize(v+vec3(.53,.62,-.58)); float s=(pow(max(0.,dot(n,h1)),gl)+pow(max(0.,dot(n,h2)),gl))*sp; float rim=pow(1.-max(0.,dot(n,v)),3.)*.22*max(0.,n.y*.5+.6);
  c=c*l*ao+s*vec3(1.,.96,.9)+rim*(c+.08); c=mix(c,I(8).rgb,I(8).w); o=vec4(tone(c),1.); }`})}add(t){return t.row=this.people.length,t.an=new ah(t.k,t.scale||1),this.people.push(t),this.paint(t),t}clear(){this.people.length=0}paint(t){let e=a=>{let o=new re(a);return[o.r,o.g,o.b]},n=(t.row*ll+66)*4,s=(a,o,l)=>{this.data.set(typeof o=="string"?e(o):o,n+a*4),this.data[n+a*4+3]=l},r=t.kit;s(0,r.a,r.p),s(1,r.b,t.row%32),s(2,r.s,t.gk?1:0),s(3,r.o,0),s(4,r.n,0),s(5,t.skin,t.beard||0),s(6,t.hc,0),s(7,r.shoe||"#ffffff",0),s(8,[0,0,0],0)}names(t){let e=this.kit.getContext("2d");e.clearRect(0,0,1024,1024),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let n of this.people){let s=n.row%32,r=s%8*128,a=(s>>3)*128;e.font=`800 ${n.num>9?104:118}px ${t}`,e.save(),e.translate(r+64,a+70),e.scale(n.num>9?.92:1,1),e.fillText(n.num,0,0),e.restore();let o=s%4*256,l=512+(s>>2)*64;e.font=`800 46px ${t}`,e.fillText(n.name,o+128,l+33,240)}this.kt.needsUpdate=!0}draw(t,e=16,n=90){for(let r in this.batches)this.batches[r].n=0;let s=(r,a,o,l,c)=>{let f=this.batch(r,a,o,c);f.row.array[f.n++]=l};for(let r of this.people){if(r.hide)continue;this.data.set(r.an.bones,r.row*ll*4);let a=r.an.joint,o=Math.hypot(a[0]-t.x,a[1]-t.y,a[2]-t.z),l=o<e?"hi":o<n?"mid":"low";s(r.k,"body",l,r.row),r.hair&&s(r.k,r.hair,l,r.row),r.lod=l,this.shadowN&&(s(r.k,"body",o<e?"mid":"low",r.row,!0),r.hair&&s(r.k,r.hair,"low",r.row,!0))}for(let r in this.batches){let a=this.batches[r];a.g.instanceCount=a.n,a.m.visible=a.n>0,a.row.needsUpdate=a.n>0;for(let o of a.sh)o.visible=a.n>0}this.tex.needsUpdate=!0}};var oh="out vec3 vP;out vec2 vU;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}",qn=i=>new Ge({glslVersion:An,...i,uniforms:{uExp:ps.uExp,uTime:ps.uTime,...i.uniforms||{}}}),tn=i=>{let t=new re(i);return new z(t.r,t.g,t.b)};async function Uf(i,t,e,n=()=>{}){let s=new as,r=(Nt,xt)=>new Promise((Tt,Dt)=>s.load(t+Nt,Ct=>{Ct.flipY=!1,xt&&(Ct.colorSpace=je),n(),Tt(Ct)},void 0,Dt)),[a,o,l,c]=await Promise.all([fetch(t+"stadium.json").then(Nt=>Nt.json()),fetch(t+"stadium.bin").then(Nt=>(n(),Nt.arrayBuffer())),r("grass.webp"),r("crowd.webp",!0)]),f={meta:a};l.wrapS=l.wrapT=es,l.anisotropy=e>0?8:4;let h=new fe(new Gn(150,118).rotateX(-Math.PI/2),qn({uniforms:{uG:{value:l}},vertexShader:oh,fragmentShader:Dn+`uniform sampler2D uG;in vec3 vP;out vec4 o;
float bx(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return abs(length(max(d,0.))+min(max(d.x,d.y),0.));}
void main(){ vec2 p=vP.xz,a=abs(p); vec3 v=cameraPosition-vP; float dist=length(v); v/=dist;
  float ln=bx(p,vec2(0.),vec2(52.5,34.)); if(a.x<52.6&&a.y<34.1){ ln=min(ln,a.x>0.?a.x:9.); ln=min(ln,abs(length(p)-9.15)); ln=min(ln,length(p)-.10);
    ln=min(ln,bx(a,vec2(52.5-8.25,0.),vec2(8.25,20.16))); ln=min(ln,bx(a,vec2(52.5-2.75,0.),vec2(2.75,9.16))); ln=min(ln,length(a-vec2(41.5,0.))-.10);
    if(a.x<36.)ln=min(ln,abs(length(a-vec2(41.5,0.))-9.15)); ln=min(ln,abs(length(a-vec2(52.5,34.))-1.)); }
  float w=.062,fw=max(fwidth(vP.x),fwidth(vP.z)*.8)*.7; float L=1.-smoothstep(w-fw*.4,w+fw,ln); L*=min(1.,w*2.4/max(fw,.06)); if(a.x>52.63||a.y>34.13)L=0.;
  vec3 g=texture(uG,p*.42).rgb; vec3 gb=texture(uG,p*.021).rgb; vec3 gc=texture(uG,p*.09+.3).rgb; float near=clamp(1.-dist/70.,0.,1.);
  float st=step(.5,fract(p.x/10.5+.25)); float dir=st*2.-1.; float sh=dir*(.10+.12*v.z*sign(1.)+.05*v.x);
  float inp=smoothstep(56.2,56.,a.x)*smoothstep(37.4,37.2,a.y); vec3 c=mix(vec3(.031,.074,.020),vec3(.050,.106,.028),.5+sh*1.9*inp); 
  c*=.80+.40*gb.g; c*=mix(1.,.35+1.3*g.r,.42+.55*near); c*=.86+.28*gc.g; float wear=smoothstep(7.,0.,length((a-vec2(50.,0.))*vec2(1.,.75)))*.45+smoothstep(3.5,0.,length(p))*.2; c=mix(c,vec3(.15,.145,.055)*(.5+.8*g.r),wear*gb.b*1.15);
  float pool=.80+.30*exp(-dot(p*vec2(.9,1.2),p*vec2(.9,1.2))/3400.); c*=pool*1.55*vec3(1.02,1.,.92);
  c=mix(c,vec3(.80,.84,.78)*(.72+.45*g.r),L*.93); float gl=pow(1.-max(v.y,0.),5.); c+=vec3(.10,.13,.12)*gl*.55;
  float edge=smoothstep(57.6,60.,a.x)+smoothstep(39.2,41.5,a.y); c=mix(c,vec3(.012,.018,.026),clamp(edge,0.,1.)); o=vec4(tone(c),1.); }`}));h.renderOrder=0,i.add(h);let[u,d]=a.stand,m=0,_=new Oe;_.setAttribute("position",new Fe(new Float32Array(o,0,u*3),3)),m+=u*12,_.setAttribute("col",new Fe(new Uint8Array(o,m,u*4),4,!0)),m+=u*4,_.setIndex(new Fe(new Uint32Array(o,m,d),1)),m+=d*4;let g=new fe(_,qn({side:Ie,vertexShader:"in vec4 col;out vec3 vC;void main(){vC=col.rgb*col.rgb;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Dn+"in vec3 vC;out vec4 o;void main(){o=vec4(tone(vC*.52*vec3(.92,.97,1.1)+vec3(.003,.005,.010)),1.);}"}));g.frustumCulled=!1,i.add(g);let[p,v]=a.crowd,T=new si(new Float32Array(o,m,p*7),7);m+=p*28;let w=new Oe;w.setAttribute("position",new bn(T,3,0)),w.setAttribute("d",new bn(T,4,3)),w.setIndex(new Fe(new Uint32Array(o,m,v),1));let E=f.crowdU={uC:{value:c},uA:{value:tn("#0f4fc4")},uB2:{value:tn("#e8357f")},uA2:{value:tn("#ffffff")},uB3:{value:tn("#ffffff")},uMood:{value:new Yt(.15,.15)}};c.anisotropy=2,c.generateMipmaps=!0;let M=new fe(w,qn({side:Ie,uniforms:E,vertexShader:"in vec4 d;out vec4 vD;out vec3 vP;void main(){vD=d;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Dn+`uniform sampler2D uC;uniform vec3 uA,uB2,uA2,uB3;uniform vec2 uMood;uniform float uTime;in vec4 vD;in vec3 vP;out vec4 o;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){ float W=.66; float u=vD.x/W+mod(vD.z,2.)*.5,id=floor(u),f=fract(u); vec2 k=vec2(id,vD.z); float r=h(k),r2=h(k+7.7),r3=h(k+19.1); if(r3<.04)discard; float al=abs(fract(vD.x/19.)-.5)*19.; if(al<.62)discard;
  float side=smoothstep(-16.,16.,vP.x+(r-.5)*26.); float mood=mix(uMood.x,uMood.y,step(.5,side)); float wave=sin(uTime*(3.4+r*2.6)+r2*40.);
  float up=step(1.-mood,r2*.75+.25*(wave*.5+.5)); float y=vD.y*1.95+.50*(1.-up)-abs(wave)*.20*mood*up-(r-.5)*.12-.10; if(y>2.25||y<0.)discard;
  float cell=floor(r*15.99); vec2 cs=vec2(mod(cell,8.),floor(cell/8.)*2.+up); vec2 q=vec2(.5+(f-.5)*.60,1.-y/2.28); vec2 uv=(cs+q)/vec2(8.,4.); vec2 dx=vec2(dFdx(vD.x)/W*.60/8.,-dFdx(vD.y)*1.95/2.28/4.),dy=vec2(dFdy(vD.x)/W*.60/8.,-dFdy(vD.y)*1.95/2.28/4.);
  vec4 t=textureGrad(uC,uv,dx*.7,dy*.7); if(t.a<.36)discard; vec3 c=t.rgb; if(t.a<.86){ vec3 tc=side<.5?(r2<.72?uA:uA2):(r2<.72?uB2:uB3); vec3 nt=r3<.4?vec3(.55):r3<.6?vec3(.05,.06,.09):r3<.8?vec3(.30,.06,.05):vec3(.05,.12,.25); c=t.r*mix(nt,tc,step(.24,fract(r3*7.3))*.94+.02); }
  float b=clamp(vD.w,.25,1.6)*.52; b*=.45+.55*smoothstep(.05,1.0,vD.y*1.95); c*=b*vec3(.92,.97,1.08)*1.25; float fl=step(.99935,h(k+floor(uTime*7.)))*step(.35,vD.y)*step(vD.y,.6); c+=fl*vec3(2.5); o=vec4(tone(c),1.); }`}));M.frustumCulled=!1,i.add(M),f.crowd=M;let x=document.createElement("canvas");x.width=2048,x.height=128;let y=new rs(x);y.wrapS=es,y.flipY=!0,y.colorSpace=je,y.anisotropy=4,f.ads={cv:x,at:y};let D=f.adM=qn({side:Ie,uniforms:{uT:{value:y},uF:{value:0},uFc:{value:new z(1,.8,.2)}},vertexShader:oh,fragmentShader:Dn+"uniform sampler2D uT;uniform float uTime,uF;uniform vec3 uFc;in vec2 vU;in vec3 vP;out vec4 o;void main(){float pg=floor(uTime/9.),k=fract(uTime/9.)*9.;float s=(dFdx(vU.x)<0.?-vU.x:vU.x)+uTime*.006+pg*.25+smoothstep(0.,.5,k)*.0;vec3 c=texture(uT,vec2(s,vU.y)).rgb;float w=smoothstep(.55,0.,abs(fract(vU.x*.5)-fract(uTime*.9)));c=mix(c,uFc*(.35+1.2*w),uF);vec2 px=abs(fract(vec2(vU.x*1024.,vU.y*32.))-.5);c*=1.05;o=vec4(tone(c*1.35),1.);}"}),A=[],L=[],U=[],P=(Nt,xt,Tt,Dt,Ct,ge)=>{let $t=A.length/3;A.push(Nt[0],Tt,Nt[1],xt[0],Tt,xt[1],xt[0],Dt,xt[1],Nt[0],Dt,Nt[1]),L.push(Ct,0,ge,0,ge,1,Ct,1),U.push($t,$t+1,$t+2,$t,$t+2,$t+3)};P([-56,-38.6],[56,-38.6],.05,.98,0,3.5),P([56,38.6],[-56,38.6],.05,.98,0,3.5),P([-57.4,37],[-57.4,5.4],.05,.98,0,1),P([-57.4,-5.4],[-57.4,-37],.05,.98,.5,1.5),P([-57.4,5.4],[-57.4,-5.4],.05,.98,0,.34),P([57.4,-37],[57.4,37],.05,.98,0,2.3);let O=0,B=a.led;for(let Nt=0;Nt<B.p.length;Nt++){let xt=B.p[Nt],Tt=B.p[(Nt+1)%B.p.length],Dt=Math.hypot(xt[0]-Tt[0],xt[1]-Tt[1])/44;P(Tt,xt,B.y0,B.y1,40+O+Dt,40+O),O+=Dt}let Y=new Oe;Y.setAttribute("position",new _e(A,3)),Y.setAttribute("uv",new _e(L,2)),Y.setIndex(U);let V=new fe(Y,D);V.frustumCulled=!1,i.add(V);let X=[],W=[],j=[];a.lamps.forEach((Nt,xt)=>{let Tt=X.length/3;for(let[Dt,Ct]of[[-1,-1],[1,-1],[1,1],[-1,1]])X.push(Nt[0],Nt[1],Nt[2]),W.push(Dt,Ct);j.push(Tt,Tt+1,Tt+2,Tt,Tt+2,Tt+3)});let rt=new Oe;rt.setAttribute("position",new _e(X,3)),rt.setAttribute("uv",new _e(W,2)),rt.setIndex(j);let ut=new fe(rt,qn({transparent:!0,depthWrite:!1,blending:ls,vertexShader:"out vec2 vU;void main(){vU=uv;vec4 p=viewMatrix*vec4(position,1.);p.xy+=uv*3.4;gl_Position=projectionMatrix*p;}",fragmentShader:"precision mediump float;in vec2 vU;out vec4 o;void main(){float d=length(vU*vec2(.75,1.));float c=smoothstep(.17,.10,abs(vU.x)*.8)*smoothstep(.12,.06,abs(vU.y));float g=pow(max(0.,1.-d),3.2);float s=pow(max(0.,1.-abs(vU.y)*7.),2.)*pow(max(0.,1.-abs(vU.x)),2.)*.35;o=vec4(vec3(.92,.96,1.)*(c*1.2+g*.52+s),1.);}"}));ut.frustumCulled=!1,ut.renderOrder=8,i.add(ut),f.lamps=ut;let Ot=new fe(new Xs(300,24,12),qn({side:en,depthWrite:!1,vertexShader:oh,fragmentShader:Dn+"in vec3 vP;out vec4 o;void main(){float y=normalize(vP).y;vec3 c=mix(vec3(.030,.045,.10),vec3(.004,.007,.022),smoothstep(0.,.6,y));o=vec4(tone(c),1.);}"}));Ot.renderOrder=-1,Ot.frustumCulled=!1,i.add(Ot);let $=qn({vertexShader:"out vec3 vN;void main(){vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Dn+"in vec3 vN;out vec4 o;void main(){vec3 n=normalize(vN);o=vec4(tone(vec3(.85)*(.55+.55*max(0.,n.y*.6+abs(n.z)*.4))),1.);}"});f.nets=[];for(let Nt of[-1,1]){let xt=new Hn;xt.position.x=Nt*52.56,xt.scale.x=Nt;let Tt=(ue,xe,be,We,F,Be)=>{let Zt=new fe(new Ws(F,F,We,10),$);Zt.position.set(ue,xe,be),Be==="z"&&(Zt.rotation.x=Math.PI/2),Be==="x"&&(Zt.rotation.z=Math.PI/2),xt.add(Zt)};Tt(0,1.25,3.72,2.5,.06),Tt(0,1.25,-3.72,2.5,.06),Tt(0,2.5,0,7.56,.06,"z");for(let ue of[-1,1])Tt(.95,2.46,ue*3.72,1.9,.025,"x"),Tt(1.9,.02,0,7.4,.025,"z");let Dt={uHit:{value:new ye(0,0,0,0)}},Ct=[],ge=[],$t=[],Se=(ue,xe,be,We,F)=>{let Be=Ct.length/3;for(let Zt=0;Zt<=xe;Zt++)for(let ee=0;ee<=be;ee++)Ct.push(...ue(Zt/xe,ee/be)),ge.push(Zt/xe*We,ee/be*F);for(let Zt=0;Zt<xe;Zt++)for(let ee=0;ee<be;ee++){let at=Be+Zt*(be+1)+ee;$t.push(at,at+1,at+be+2,at,at+be+2,at+be+1)}};Se((ue,xe)=>[1.9+.22*Math.sin(xe*Math.PI)*.6+0,(1-xe)*2.44,(ue-.5)*7.4],24,9,7.4,2.44),Se((ue,xe)=>[xe*1.9,2.46-.12*Math.sin(xe*Math.PI),(ue-.5)*7.4],24,6,7.4,1.9);for(let ue of[-1,1])Se((xe,be)=>[xe*1.9,(1-be)*2.44,ue*3.7],6,8,1.9,2.44);let he=new Oe;he.setAttribute("position",new _e(Ct,3)),he.setAttribute("uv",new _e(ge,2)),he.setIndex($t);let Je=new fe(he,qn({side:Ie,transparent:!0,depthWrite:!1,uniforms:Dt,vertexShader:"uniform vec4 uHit;uniform float uTime;out vec2 vU;void main(){vU=uv;vec3 p=position;float d=length((p-uHit.xyz)*vec3(.6,1.,1.));float k=uHit.w*exp(-d*d*1.1);float e=smoothstep(0.,.5,p.x)*smoothstep(0.,.25,p.y);p.x+=k*e*1.0;p.y+=sin(d*5.-uTime*18.)*abs(uHit.w)*.05*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Dn+"in vec2 vU;out vec4 o;void main(){vec2 q=vU/.125;q=vec2(q.x+q.y,q.x-q.y)*.5;vec2 w=fwidth(q);vec2 d=abs(fract(q)-.5);vec2 l=smoothstep(vec2(.43)-w*.8,vec2(.47),d);float a=max(l.x,l.y)*min(1.,.16/max(w.x,w.y)+.12);o=vec4(tone(vec3(.75)),a*.85);}"}));Je.renderOrder=6,Je.frustumCulled=!1,xt.add(Je),i.add(xt),f.nets.push(Dt.uHit.value)}for(let Nt of[-1,1])for(let xt of[-1,1]){let Tt=new fe(new Ws(.02,.02,1.5,6),$);Tt.position.set(Nt*52.5,.75,xt*34),i.add(Tt);let Dt=new fe(new Gn(.45,.3,6,1),qn({side:Ie,uniforms:{uC:{value:tn("#ffc42e")}},vertexShader:"uniform float uTime;void main(){vec3 p=position;p.z+=sin(p.x*9.-uTime*7.)*.05*(p.x+.22);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Dn+"uniform vec3 uC;out vec4 o;void main(){o=vec4(tone(uC*.9),1.);}"}));Dt.position.set(Nt*52.5+.23,1.33,xt*34),i.add(Dt)}let lt=new Mi,bt=new Gn(1,1,8,3);lt.index=bt.index,lt.attributes.position=bt.attributes.position,lt.attributes.uv=bt.attributes.uv;let Pt=[],ct=new Float32Array(o,u*16+d*4,p*7);for(let Nt=0;Nt<46;Nt++){let xt,Tt,Dt=0;do xt=Math.floor(p/2*((Nt*.6180339+Dt*.137)%1))*2,Tt=ct[xt*7],Dt++;while(Math.abs(Tt)<22&&Dt<9);Pt.push(Tt,ct[xt*7+1]+2.1,ct[xt*7+2],Nt*1.7)}lt.setAttribute("ins",new _i(new Float32Array(Pt),4)),lt.instanceCount=46;let zt=new fe(lt,qn({side:Ie,uniforms:{uA:E.uA,uB2:E.uB2,uA2:E.uA2,uB3:E.uB3,uMood:E.uMood},vertexShader:"in vec4 ins;uniform float uTime;uniform vec2 uMood;out vec2 vU;out float vS;out float vL;void main(){vU=uv;vS=ins.x;float m=ins.x<0.?uMood.x:uMood.y;float a=sin(uTime*(1.1+m*2.)+ins.w)*.75;vec2 p=vec2((position.x+.5)*2.6,position.y*1.7+1.2);float r=sin(p.x*3.-uTime*6.+ins.w)*.16*p.x;vL=.8+r*.9;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vec3 t=normalize(vec3(-ins.z,0.,ins.x));vec3 w=ins.xyz+t*p.x+vec3(0.,p.y+.4,0.)+vec3(0.,0.,r);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Dn+"uniform vec3 uA,uB2,uA2,uB3;in vec2 vU;in float vS,vL;out vec4 o;void main(){vec3 a=vS<0.?uA:uB2,b=vS<0.?uA2:uB3;vec3 c=abs(vU.y-.5)<.17?b:a;o=vec4(tone(c*.62*vL),1.);}"}));return zt.frustumCulled=!1,i.add(zt),f}function Ff(i,t,e,n,s){let{cv:r,at:a}=i.ads,o=r.getContext("2d"),l=s.length,c=r.width/l;o.textAlign="center",o.textBaseline="middle",s.forEach((f,h)=>{let[u,d,m]=f;o.fillStyle=d,o.fillRect(h*c,0,c+1,128),o.fillStyle="#0003",o.fillRect(h*c,0,5,128),o.fillStyle=m,o.font=`800 78px ${t}`,o.direction="rtl",o.fillText(u,h*c+c/2,68,c-34)}),a.needsUpdate=!0}function Of(i){let t=(1+Math.sqrt(5))/2,e=[];for(let a of[-1,1])for(let o of[-t,t])e.push([0,a,o],[a,o,0],[o,0,a]);let n=e.map(a=>new z(...a).normalize()),s=new fe(new Xs(.125,28,18),qn({uniforms:{uV:{value:n},uK:{value:tn("#101426")},uK2:{value:tn("#ff9d1e")}},vertexShader:"out vec3 vO,vN,vP;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Dn+"uniform vec3 uV[12],uK,uK2;in vec3 vO,vN,vP;out vec4 o;void main(){vec3 q=normalize(vO);float a=-1.,b=-1.;for(int i=0;i<12;i++){float d=dot(q,uV[i]);if(d>a){b=a;a=d;}else if(d>b)b=d;}float w=fwidth(a)+.002;float pn=smoothstep(.925-w,.925+w,a-.35*(b-.45)*(1.));float rg=smoothstep(.895-w,.895+w,a-.35*(b-.45))-pn;float sm=1.-smoothstep(.004,.012+w,abs(a-b));vec3 c=mix(vec3(.93),uK,pn);c=mix(c,uK2,rg*.9);c*=1.-sm*.35;vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float l=.42+.62*max(0.,n.y*.75+.25)+.2*max(0.,n.z);float s=pow(max(0.,dot(n,normalize(v+vec3(-.4,.8,.4)))),40.)*.35;o=vec4(tone(c*l+s),1.);}"}));return s.renderOrder=5,i.add(s),s.frustumCulled=!1,{m:s,sh:[]}}var fl=(i,t,e)=>i<t?t:i>e?e:i,iv=i=>Math.atan2(Math.sin(i),Math.cos(i));var dl=class{constructor(t,e){this.level=e;let n=this.r=new rl({canvas:t,antialias:e>=0,stencil:!0,powerPreference:"high-performance"});n.outputColorSpace=ns,n.setClearColor(329487),this.scene=new Sr,this.cam=new dn(28,2,.4,700),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.7,2,2.5][e]||1),this.cp=new z(0,20,50),this.cl=new z,this.cf=28,this.mode="menu",this.t=0,this.prev=null,this.vel=new Float32Array(44),this.shake=0,this.fr=0,this.ft=0,this.goalN=0}async load(t,e){await Nf(t,e),this.S=await Uf(this.scene,t,this.level,e),this.squad=new ul(this.scene,32,[2,2,4][this.level]||1),this.ball=Of(this.scene),this.marks(),this.confetti()}size(t,e){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}marks(){let t=(l,c)=>{let f=new fe(new Gn(c,c).rotateX(-Math.PI/2),new Ge({glslVersion:An,transparent:!0,depthWrite:!1,uniforms:{uC:{value:new z(1,1,1)},uA:{value:1},uTime:ps.uTime},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform vec3 uC;uniform float uA,uTime;out vec4 o;void main(){"+l+"}"}));return f.renderOrder=3,f.frustumCulled=!1,this.scene.add(f),f},e="float d=length(v);float w=fwidth(d);float a=smoothstep(.98,.98-w*1.5,d)*smoothstep(.72-w,.72+w,d);float an=atan(v.x,v.y);a+=smoothstep(.72,.3,d)*.16;o=vec4(uC,a*uA*(.8+.2*sin(uTime*6.)));";this.rings=[t(e,1.75),t(e,1.75)],this.rings.forEach(l=>l.visible=!1),this.tgt=t("float d=length(v);float w=fwidth(d);float an=atan(v.x,v.y)+uTime*1.5;float a=smoothstep(1.,1.-w*1.5,d)*smoothstep(.80-w,.80+w,d)*smoothstep(-.1,.1,sin(an*4.));o=vec4(uC,a*uA);",1.9),this.tgt.visible=!1,this.bsh=t("float d=length(v);o=vec4(0.,.02,.01,smoothstep(1.,.35,d)*uA);",.42),this.land=t("float d=length(v);float w=fwidth(d);float a=smoothstep(1.,1.-w*2.,d)*smoothstep(.8-w,.8+w,d);o=vec4(uC,a*uA);",1.6),this.land.visible=!1,this.aim=t("o=vec4(uC,smoothstep(1.,.2,abs(v.x))*smoothstep(1.,-.6,-v.y)*uA);",1),this.aim.visible=!1;let n=new Oe;n.setAttribute("position",new _e([-.24,.36,0,.24,.36,0,0,0,0],3)),this.arrows=[0,1].map(()=>{let l=new fe(n,new Hs({color:"#fff",depthTest:!1,transparent:!0,side:Ie}));return l.renderOrder=9,l.visible=!1,l.frustumCulled=!1,this.scene.add(l),l});let s=18;this.trN=s,this.trP=new Float32Array(s*6);let r=new Oe;r.setAttribute("position",new Fe(this.trP,3)),r.setAttribute("a",new Fe(new Float32Array(Array.from({length:s*2},(l,c)=>1-(c>>1)/(s-1))),1));let a=[];for(let l=0;l<s-1;l++)a.push(l*2,l*2+1,l*2+3,l*2,l*2+3,l*2+2);r.setIndex(a),this.trail=new fe(r,new Ge({glslVersion:An,transparent:!0,depthWrite:!1,blending:ls,side:Ie,uniforms:{uC:{value:new z(1,1,1)},uA:{value:0}},vertexShader:"in float a;out float vA;void main(){vA=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in float vA;uniform vec3 uC;uniform float uA;out vec4 o;void main(){o=vec4(uC,vA*vA*uA);}"})),this.trail.frustumCulled=!1,this.trail.renderOrder=7,this.scene.add(this.trail),this.hist=[];let o=[[0,0],[.16,0],[.17,.03],[.07,.07],[.04,.16],[.06,.22],[.17,.32],[.2,.46],[.18,.5],[.16,.46],[0,.36]].map(l=>new Yt(...l));this.cup=new fe(new Cr(o,28),new Ge({glslVersion:An,side:Ie,vertexShader:"out vec3 n;out vec3 p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision mediump float;in vec3 n;in vec3 p;out vec4 o;void main(){vec3 v=normalize(cameraPosition-p),m=normalize(n);if(dot(m,v)<0.)m=-m;vec3 r=reflect(-v,m);float s=pow(max(0.,r.y),2.)*.7+pow(max(0.,dot(r,normalize(vec3(.5,.6,.6)))),24.)*1.3+.22+.18*sin(r.x*9.);o=vec4(vec3(1.,.76,.28)*s+vec3(.12,.06,.0),1.);}"})),this.cup.visible=!1,this.cup.renderOrder=5,this.scene.add(this.cup)}confetti(){let e=new Mi;e.setAttribute("position",new _e([-.06,-.035,0,.06,-.035,0,.06,.035,0,-.06,.035,0],3)),e.setIndex([0,1,2,0,2,3]);let n=new Float32Array(420*4);for(let s=0;s<420*4;s++)n[s]=Math.random();e.setAttribute("s",new _i(n,4)),e.instanceCount=420,this.conf=new fe(e,new Ge({glslVersion:An,side:Ie,uniforms:{uT:{value:0},uO:{value:new z},uA:{value:new z(1,.8,.2)},uB:{value:new z(1,1,1)}},vertexShader:"in vec4 s;uniform float uT;uniform vec3 uO;out float vK;void main(){vK=s.w;float t=mod(uT*(.22+s.z*.12)+s.y,1.);vec3 c=uO+vec3((s.x-.5)*16.+sin(uT*2.+s.w*30.)*.5,9.*(1.-t),(s.z*7.13-floor(s.z*7.13)-.5)*13.);float a=uT*(3.+s.x*5.)+s.y*20.;vec3 p=position;p=vec3(p.x*cos(a),p.y,p.x*sin(a));p=vec3(p.x,p.y*cos(a*1.3)-p.z*sin(a*1.3),p.y*sin(a*1.3)+p.z*cos(a*1.3));gl_Position=projectionMatrix*viewMatrix*vec4(c+p,1.);}",fragmentShader:"precision mediump float;in float vK;uniform vec3 uA,uB;out vec4 o;void main(){o=vec4(vK<.45?uA:vK<.8?uB:vec3(1.,.8,.25),1.);}"})),this.conf.frustumCulled=!1,this.conf.visible=!1,this.conf.renderOrder=7,this.scene.add(this.conf)}teams(t,e,n,s,r,a){let o=this.squad;o.clear(),[...n,...s].forEach(c=>o.add({...c})),o.names(r);let l=this.S.crowdU;l.uA.value.copy(tn(t.fan[0])),l.uA2.value.copy(tn(t.fan[1])),l.uB2.value.copy(tn(e.fan[0])),l.uB3.value.copy(tn(e.fan[1])),Ff(this.S,r,t,e,a),this.fans=[t.fan,e.fan],this.prev=null,this.hist.length=0}flip(t){let e=this.S.crowdU,[n,s]=t>0?this.fans:[this.fans[1],this.fans[0]];e.uA.value.copy(tn(n[0])),e.uA2.value.copy(tn(n[1])),e.uB2.value.copy(tn(s[0])),e.uB3.value.copy(tn(s[1])),this.fside=t}frame(t,e,n){this.t+=n,ps.uTime.value=this.t;let s=this.squad.people,r=this.prev,a=t[113],o=t[110],l=t[111],c=t[112],f=t[115]-(this.pt===void 0?t[115]:this.pt);this.pt=t[115];let h=e.dt===void 0?n:e.dt;for(let A=0;A<s.length;A++){let L=s[A],U=A*5,P=A*2,O=t[U],B=t[U+1];if(r&&!e.cut&&h>0){let rt=(O-r[U])/h,ut=(B-r[U+1])/h;Math.hypot(rt,ut)>14&&(rt=ut=0);let Ot=1-Math.exp(-h*16);this.vel[P]+=(rt-this.vel[P])*Ot,this.vel[P+1]+=(ut-this.vel[P+1])*Ot}else e.cut&&(this.vel[P]=this.vel[P+1]=0);let Y=hr[t[U+3]]||"",V=t[U+2],X=L.st||(L.st={});X.x=O,X.z=B,X.y=0,X.h=V,X.vx=this.vel[P],X.vz=this.vel[P+1],X.act=Y===""?null:Y,X.at=t[U+4],X.snap=e.cut,X.up=null,X.idle=null,X.nod=0;let W=Math.hypot(X.vx,X.vz)<.5;(e.calm&&W||W&&(Math.hypot(o-O,c-B)>7||a===A))&&(X.idle="stand"),L.gk&&!e.calm&&!Y&&Math.hypot(X.vx,X.vz)<1.4&&(X.idle="gkset"),a===A&&t[114]&&(X.up="hold",X.idle=null),Y==="jump"&&(X.nod=Math.max(0,1-Math.abs(X.at-.55)*5)),e.wide===A&&!Y&&(X.up="wide");let j=iv(Math.atan2(o-O,c-B)-V);X.look=Math.abs(j)<2?j:0,(Y==="arms"||Y==="win"||Y==="lift")&&(X.look=0),L.hide=e.hide&&e.hide(A),L.hide||L.an.update(X,Math.max(h,0))}this.prev=this.prev||new Float32Array(t.length),this.prev.set(t);let u=this.ball.m,d=o,m=l,_=c;if(a>=0&&t[114]){let A=s[a].an.joint,L=0,U=this.hl||(this.hl=Wr.hand_l),P=this.hr||(this.hr=Wr.hand_r);d=(A[U*3]+A[P*3])/2,m=(A[U*3+1]+A[P*3+1])/2+.04,_=(A[U*3+2]+A[P*3+2])/2;let O=Math.sin(t[a*5+2])*.1,B=Math.cos(t[a*5+2])*.1;d+=O,_+=B}if(e.throwin>=0){let A=s[e.throwin].an.joint,L=this.hl||(this.hl=Wr.hand_l),U=this.hr||(this.hr=Wr.hand_r);d=(A[L*3]+A[U*3])/2,m=(A[L*3+1]+A[U*3+1])/2,_=(A[L*3+2]+A[U*3+2])/2}let g=d-u.position.x,p=_-u.position.z,v=Math.hypot(g,p);v>1e-4&&v<2&&u.rotateOnWorldAxis(new z(p/v,0,-g/v),v/.115),u.position.set(d,Math.max(.115,m),_),u.visible=!e.noball;{let A=e.cam&&e.cam.m==="tele"&&!t[114]&&!(e.throwin>=0)?1.32:1;u.scale.setScalar(A),A>1&&(u.position.y=Math.max(.125*A,m))}this.bsh.position.set(d,.017,_),this.bsh.visible=!e.noball;let T=1+m*.12;this.bsh.scale.set(T,1,T),this.bsh.material.uniforms.uA.value=.62/T;let w=h>0?Math.hypot(g,p)/h:0;this.hist.unshift([d,m,_]),this.hist.length>this.trN&&this.hist.pop(),(e.cut||v>4)&&(this.hist=[[d,m,_]]);let E=this.trail.material.uniforms;E.uA.value+=((w>17||e.duo?e.duo?.75:.3:0)-E.uA.value)*Math.min(1,n*7),e.duo?E.uC.value.set(1,.72,.2):E.uC.value.set(.9,.95,1);let M=this.hist;for(let A=0;A<this.trN;A++){let L=M[Math.min(A,M.length-1)],U=.1*(1-A/this.trN);this.trP.set([L[0],Math.max(.03,L[1]-U),L[2],L[0],L[1]+U,L[2]],A*6)}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.visible=E.uA.value>.02;for(let A=0;A<2;A++){let L=e.ctl&&e.ctl[A],U=this.rings[A],P=this.arrows[A];if(U.visible=P.visible=!!L,!L)continue;let O=s[L[0]],B=O.an.joint;U.position.set(B[0],.02,B[2]),U.material.uniforms.uC.value.copy(tn(L[1])),U.material.uniforms.uA.value=L[2]?.95:.55,P.position.set(B[0],t[L[0]*5+3]?2.15:2.12,B[2]),P.quaternion.copy(this.cam.quaternion);let Y=(L[2]?1.25:.9)*fl(this.cam.position.distanceTo(P.position)/34,.4,1.5);P.scale.setScalar(Y),P.material.color.set(L[1]).convertLinearToSRGB(),P.material.color.set(L[1])}if(this.land.visible=!!e.spot,e.spot){this.land.position.set(e.spot[0],.02,e.spot[1]);let A=1.7+Math.sin(this.t*5)*.15;this.land.scale.set(A,1,A),this.land.material.uniforms.uC.value.set(1,.75,.1)}let x=this.tgt,y=e.aim>=0&&s[e.aim];if(x.visible=!!y,y){let A=s[e.aim].an.joint;x.position.set(A[0],.022,A[2]),x.material.uniforms.uA.value=.9}let D=e.ctl&&e.ctl.find(A=>A[2]);if(D){this.lastMe!==D[0]&&(this.lastMe=D[0],this.pulse=1),this.pulse=Math.max(0,(this.pulse||0)-n*1.8);let A=1+this.pulse*1.6;this.rings[e.ctl.indexOf(D)].scale.set(A,1,A)}for(let A=0;A<2;A++){let L=this.S.nets[A];e.net===(A?1:-1)?Math.abs(d)-52.56>.9&&(L.x=1.9,L.y=m,L.z=_,L.w+=(.55-L.w)*Math.min(1,n*14)):L.w*=Math.exp(-n*3)}this.camera(t,e,n),this.squad.draw(this.cam.position,this.level>0?22:13,95),this.conf.visible=!!e.conf,e.conf&&(this.conf.material.uniforms.uT.value=this.t,this.conf.material.uniforms.uO.value.set(...e.conf)),this.render(n)}camera(t,e,n){let s=e.cam||{m:"tele"},r=t[110],a=t[111],o=t[112],l,c,f,h,u,d,m=28,_=3.2;if(s.m==="tele"){let v=fl((s.vx||0)*.55,-7,7),T=fl(r+v,-43,43),w=o*.72;s.p&&(T=T*.72+fl(s.p[0],T-16,T+16)*.28,w=w*.8+s.p[1]*.72*.2);let E=s.zoom||1;l=T*.93,c=15.5*E,f=w+31*E,s.low&&(w+=6.5),h=T,u=0,d=w-.5,m=29,_=2.3}else s.m==="fixed"&&([l,c,f]=s.p,[h,u,d]=s.l,m=s.f||30,_=s.k||99);(e.cut||s.cut)&&(_=1e3);let g=1-Math.exp(-n*_);this.cp.x+=(l-this.cp.x)*g,this.cp.y+=(c-this.cp.y)*g,this.cp.z+=(f-this.cp.z)*g,this.cl.x+=(h-this.cl.x)*g,this.cl.y+=(u-this.cl.y)*g,this.cl.z+=(d-this.cl.z)*g,this.cf+=(m-this.cf)*g,this.shake*=Math.exp(-n*5);let p=this.cam;p.position.copy(this.cp),this.shake>.01&&(p.position.x+=Math.sin(this.t*61)*this.shake*.22,p.position.y+=Math.sin(this.t*53)*this.shake*.16),p.lookAt(this.cl),(Math.abs(p.fov-this.cf)>.01||this.asp!==p.aspect)&&(p.fov=this.cf,this.asp=p.aspect,p.updateProjectionMatrix()),this.yaw=Math.atan2(this.cl.x-this.cp.x,this.cl.z-this.cp.z)}render(t){if(this.r.render(this.scene,this.cam),!(this.fixed||!(t>0)||t>.25)&&(this.ft+=t,this.fr++,this.ft>1.6)){let e=this.fps=this.fr/this.ft;this.ft=this.fr=0;let n=this.pr;e<43&&n>.7?n=Math.max(.7,n*.86):e>57&&n<this.want&&(n=Math.min(this.want,n*1.07)),Math.abs(n-this.pr)>.02&&(this.pr=n,this.size(this.w,this.h))}}color(t){return tn(t)}project(t,e,n){let s=new z(t,e,n).project(this.cam);return[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,s.z<1]}};var sv="https://uitwqjlrogdzrbtygcaa.supabase.co",rv="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",pl=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(sv,rv,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("koora-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&this.send("ping",performance.now())},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",e);return}if(t==="pong"){this.rtt=this.rtt*.6+(performance.now()-e)/1e3*.4;return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};function zf(i){let e=new Uint8Array(188),n=new DataView(e.buffer);for(let r=0;r<22;r++){let a=r*5,o=r*8;n.setInt16(o,Math.round(i[a]*500)),n.setInt16(o+2,Math.round(i[a+1]*500)),n.setInt16(o+4,Math.round(i[a+2]*1e4)),n.setUint8(o+6,i[a+3]),n.setUint8(o+7,Math.min(255,Math.round(i[a+4]%4*60)))}n.setInt16(176,Math.round(i[110]*500)),n.setInt16(178,Math.round(i[111]*500)),n.setInt16(180,Math.round(i[112]*500)),n.setInt8(182,i[113]),n.setUint8(183,i[114]),n.setFloat32(184,i[115]);let s="";for(let r=0;r<188;r++)s+=String.fromCharCode(e[r]);return btoa(s)}function Bf(i){let t=atob(i),e=new Uint8Array(t.length);for(let r=0;r<e.length;r++)e[r]=t.charCodeAt(r);let n=new DataView(e.buffer),s=new Float32Array(116);for(let r=0;r<22;r++){let a=r*5,o=r*8;s[a]=n.getInt16(o)/500,s[a+1]=n.getInt16(o+2)/500,s[a+2]=n.getInt16(o+4)/1e4,s[a+3]=n.getUint8(o+6),s[a+4]=n.getUint8(o+7)/60}return s[110]=n.getInt16(176)/500,s[111]=n.getInt16(178)/500,s[112]=n.getInt16(180)/500,s[113]=n.getInt8(182),s[114]=n.getUint8(183),s[115]=n.getFloat32(184),s}var we,Ti,Xr,qr,ir={},lh=!1,Yr=null,av=["crowd","goal","ooh","chant","kick","net","post","w1","w2"],ie={async prep(i){Yr={},await Promise.all(av.map(async t=>{try{Yr[t]=await(await fetch(i+t+".mp3")).arrayBuffer()}catch{}})),we&&this.decode()},unlock(){if(we){we.state==="suspended"&&we.resume();return}try{we=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ti=we.createGain(),Ti.gain.value=lh?0:.8;let i=we.createDynamicsCompressor();i.threshold.value=-14,Ti.connect(i).connect(we.destination),Xr=we.createGain(),Xr.gain.value=0,Xr.connect(Ti),qr=we.createGain(),qr.gain.value=0,qr.connect(Ti),this.decode()},async decode(){if(!Yr||!we)return;let i=Yr;Yr=null;for(let t in i)try{ir[t]=await we.decodeAudioData(i[t])}catch{}for(let[t,e]of[["crowd",Xr],["chant",qr]])if(ir[t]){let n=we.createBufferSource();n.buffer=ir[t],n.loop=!0,n.loopStart=.03,n.loopEnd=ir[t].duration-.06,n.connect(e),n.start()}},play(i,t=1,e=1,n=0){if(!we||!ir[i])return;let s=we.createBufferSource(),r=we.createGain();s.buffer=ir[i],s.playbackRate.value=e,r.gain.value=t;let a=s.connect(r);if(n&&we.createStereoPanner){let o=we.createStereoPanner();o.pan.value=Math.max(-.8,Math.min(.8,n)),a=a.connect(o)}a.connect(Ti),s.start()},mood(i,t){we&&(Xr.gain.setTargetAtTime(i,we.currentTime,.5),qr.gain.setTargetAtTime(t,we.currentTime,1.2))},tick(i,t=.1){if(!we)return;let e=we.createOscillator(),n=we.createGain();e.type="triangle",e.frequency.value=i;let s=we.currentTime;n.gain.setValueAtTime(t,s),n.gain.exponentialRampToValueAtTime(.001,s+.12),e.connect(n).connect(Ti),e.start(s),e.stop(s+.13)},mute(i){lh=i,Ti&&(Ti.gain.value=i?0:.8)},get muted(){return lh}};document.addEventListener("visibilitychange",()=>{we&&(document.hidden?we.suspend():we.resume())});var mn=[{id:"gaza",name:"غزة",k:{a:"#1450c8",b:"#ffffff",p:6,s:"#0c2f82",o:"#1450c8",n:"#ffffff"},fan:["#1450c8","#f4f6ff"],say:"موج البحر"},{id:"jericho",name:"أريحا",k:{a:"#e8357f",b:"#ffffff",p:1,s:"#ffffff",o:"#e8357f",n:"#1b1033"},fan:["#e8357f","#fff0f6"],say:"مدينة القمر"},{id:"jaffa",name:"يافا",k:{a:"#f4700f",b:"#fff6e6",p:7,s:"#1b1b26",o:"#f4700f",n:"#1b1b26"},fan:["#f4700f","#fff3dd"],say:"البرتقالة"},{id:"quds",name:"القدس",k:{a:"#f2b81c",b:"#15151d",p:3,s:"#15151d",o:"#f2b81c",n:"#15151d"},fan:["#f2b81c","#1a1a22"],say:"القبة الذهبية"},{id:"nablus",name:"نابلس",k:{a:"#c4172a",b:"#ffffff",p:2,s:"#ffffff",o:"#c4172a",n:"#10121c"},fan:["#c4172a","#ffffff"],say:"جبل النار"},{id:"amman",name:"عمّان",k:{a:"#f5f5f2",b:"#0e6b46",p:5,s:"#0e6b46",o:"#f5f5f2",n:"#0e6b46"},fan:["#0e8a58","#f5f5f2"],say:"السبع جبال"},{id:"beirut",name:"بيروت",k:{a:"#0f8f8a",b:"#0b1f3f",p:4,s:"#0b1f3f",o:"#0f8f8a",n:"#ffffff"},fan:["#12a39d","#0b1f3f"],say:"ست الدنيا"},{id:"sham",name:"الشام",k:{a:"#5a1836",b:"#ecd9a8",p:6,s:"#ecd9a8",o:"#5a1836",n:"#ecd9a8"},fan:["#7a2048","#ecd9a8"],say:"الياسمين"}],ov=[{a:"#c8f02c",b:"#12240a",p:0,s:"#12240a",o:"#c8f02c",n:"#12240a"},{a:"#22d3ee",b:"#06222b",p:0,s:"#06222b",o:"#22d3ee",n:"#06222b"}],lv=["سامي","خالد","عمر","يزن","كرم","آدم","رامي","زيد","مجد","وسيم","فارس","نور","إياد","تامر","باسل","ليث"],cv=["سلمى","ريم","دانا","يارا","هلا","جنى","ميار","تالا","رنا","لين","مايا","سما","نادين","جود","شهد","رغد"],hv=[1,2,4,5,3,6,8,14,11,9,17],kf=["#fff4ea","#f2cfae","#dcb08a","#c08d66","#8f5f40","#6b4329"],Hf=["#120b08","#1d120c","#2c1a10","#3d2616","#0c0908","#5a3a20"];function $r(i,t,e,n,s){let r=s*7919+i*104729+13,a=()=>(r=r*48271%2147483647)/2147483647,o=[],l=[...lv].sort(()=>a()-.5),c=[...cv].sort(()=>a()-.5);for(let f=0;f<11;f++){let h=n[f],u=h?h==="h"?"m":"f":e==="x"?f%2?"f":"m":e,d={k:u,num:hv[f],name:u==="m"?l.pop():c.pop(),skin:kf[Math.floor(a()*kf.length)],hc:Hf[Math.floor(a()*Hf.length)],hair:u==="m"?["short02","short01","short03"][Math.floor(a()*3)]:["ponytail01","braid01","ponytail01","afro01"][Math.floor(a()*4)],beard:u==="m"&&a()<.45?.35+a()*.5:0,scale:(u==="m"?.97:.985)+a()*.05,kit:f?t.k:ov[i],gk:f===0};d.shoe=["#ffffff","#ffe14a","#ff5a7a","#8affd0","#1b1b22"][Math.floor(a()*5)],h==="h"&&Object.assign(d,{name:"حمود",num:7,skin:"#f0cdb0",hc:"#1c110b",hair:"short02",beard:.5,scale:1,shoe:"#ffd23e"}),h==="l"&&Object.assign(d,{name:"لولو",num:10,skin:"#ffeee2",hc:"#4a2a18",hair:"ponytail01",beard:0,scale:1,shoe:"#ff7ab0"}),o.push(d)}return o}var ch=[["حمود ❤ لولو","#0b1c4d","#ffffff"],["قهوة الدار","#4a2210","#ffd9a0"],["سوا للنهاية","#d62a72","#ffffff"],["شاي بالنعنع","#0b5236","#e9ffe0"],["كلاسيكو","#ffb51f","#14100a"],["كنافة نابلسية","#8a2f0a","#ffe7b8"]],ml=["سهل","وسط","صعب","أسطوري"],Zr=["ربع النهائي","نصف النهائي","النهائي"];var St=i=>document.querySelector(i),jr=new URLSearchParams(location.search),me={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}},Rn=(i,t,e)=>i<t?t:i>e?e:i,$f=i=>Math.atan2(Math.sin(i),Math.cos(i)),vs=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Zf="Changa",bl=jr.has("test"),ae=(i,t)=>St(i).classList.toggle("hide",!t),pe=me.get("mk_me")==="l"?"l":"h",Xi=me.get("mk_room"),uv=!!me.get("mk_me"),Ri={h:"حمود",l:"لولو"},Yn=()=>pe==="h"?"l":"h",_n=(i,t)=>pe==="h"?i:t,xs=(i,t)=>pe==="h"?t:i,gh=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches,ui=jr.has("q")?+jr.get("q"):me.get("koora_g")!==null?+me.get("koora_g"):gh?0:1;me.get("koora_try")!==null&&!jr.has("q")&&(ui=Math.max(0,+me.get("koora_try")-1),me.set("koora_g",ui));var gl=12;jr.has("q")||me.set("koora_try",ui);var or=()=>me.set("koora_try",null);addEventListener("pagehide",or);document.addEventListener("visibilitychange",()=>{document.hidden&&or()});var Ut=new dl(St("#c"),ui),Jr=!1,xl=0,vl=0;St("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),me.set("koora_g",Math.max(0,ui-1)),or(),window.__diag("koora","context lost lvl "+ui),location.reload()});function Jf(){let i=innerWidth,t=innerHeight;Jr=t>i*1.05;let e=St("#app").style;xl=Jr?t:i,vl=Jr?i:t,e.width=xl+"px",e.height=vl+"px",e.transformOrigin="0 0",e.transform=Jr?`translateX(${i}px) rotate(90deg)`:"",Ut.size(xl,vl)}addEventListener("resize",Jf);var Kf=i=>Jr?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY],st={mode:"solo",t:{h:0,l:1},ai:3,diff:1,half:120,bet:"",ready:{h:0,l:0},v:0};try{let i=JSON.parse(me.get("koora_cfg")||"{}");mn[i.a]&&(st.t[pe]=i.a),i.diff>=0&&(st.diff=i.diff),i.half&&(st.half=i.half)}catch{}var R=null,te=null,xn="load",Ci=!1,qi={h:0,l:0,d:0},Kt=null;try{Kt=JSON.parse(me.get("koora_cup")||"null")}catch{}var cn=()=>st.mode==="vs"||st.mode==="coop"||st.mode==="cup2",xh=()=>st.mode==="cup"||st.mode==="cup2",jf=()=>{let i=[{},{}];return st.mode==="vs"?(i[0][9]="h",i[1][9]="l"):st.mode==="coop"||st.mode==="cup2"?(i[0][9]="h",i[0][8]="l"):(i[0][9]=pe,i[0][8]=Yn()),i},fv=()=>me.set("koora_cfg",JSON.stringify({a:st.t[pe],diff:st.diff,half:st.half}));function ea(){let i={mode:st.mode,diff:st.diff,half:st.half,bet:st.bet,seed:Math.floor(Math.random()*1e6)+1,id:Date.now()};if(st.mode==="vs")i.a=st.t.h,i.b=st.t.l;else if(i.a=cn()?st.t.h:st.t[pe],xh())i.a=Kt.team,i.b=Kt.opp[Kt.round],i.diff=Rn(Kt.round+(Kt.hard?1:0),0,3),i.round=Kt.round;else{do i.b=st.ai;while(!1);i.b===i.a&&(i.b=(i.a+1)%mn.length)}return i.a===i.b&&(i.b=(i.b+1)%mn.length),i}function lr(i,t){let e=mn[i.a],n=mn[i.b],s=jf(),r=i.mode==="vs",a=$r(0,e,r?"m":"x",s[0],i.seed),o=$r(1,n,r?"f":"x",s[1],i.seed+5);Ut.teams(e,n,a,o,Zf,ch);let l=[...a,...o];if(R={n:0,c:i,host:t,A:e,B:n,R:l,sim:null,t:0,acc:0,cur:null,prv:null,buf:[],ring:[],seen:0,m:null,slow:{},off:null,intro:0,camCut:!0,cid:te&&te.partner?te.partner.cid:null,begun:!1,tips:+(me.get("koora_n")||0)<3,rep:null,lastPh:"",inp:{ev:[],id:0},pred:null,over:!1,snt:0,myTeam:r&&pe==="l"?1:0,lag:.1,res:!1},t){let f=r?[{id:"h",team:0,cap:9},{id:"l",team:1,cap:9}]:i.mode==="coop"||i.mode==="cup2"?[{id:"h",team:0,cap:9},{id:"l",team:0,cap:8}]:[{id:pe,team:0,cap:9}];R.sim=new la({half:i.half,teams:[{diff:i.diff},{diff:i.diff}],humans:f,cup:i.mode.startsWith("cup")}),R.cur=Pl(R.sim),R.prv=R.cur}let c=document.documentElement.style;c.setProperty("--A",e.k.a),c.setProperty("--A2",e.k.b),c.setProperty("--B",n.k.a),c.setProperty("--B2",n.k.b),St("#tA").textContent=e.name,St("#tB").textContent=n.name,St("#intro .v").innerHTML=`<div>${e.name}<small>${r?"فريق حمود":e.say}</small></div><span>${i.round!==void 0?Zr[i.round]:"ضد"}</span><div>${n.name}<small>${r?"فريق لولو":ml[i.diff]}</small></div>`,vn("match"),ae("#hud",!1),ae("#intro",!0),Ci=!1,dv(),Ut.cp.set(-70,34,60),window.__diag("koora","start "+i.mode+" lvl "+ui)}function dv(){if(!(!gh||bl))try{let i=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var Te={x:0,z:0,s:!1,down:{},keys:{}},sr=null,Ai=[0,0],Gf=0,Qf=()=>{let i=R&&R.m;return i?i.po===R.myTeam:!0},Kr=(i,t=0)=>{if(!R)return;let e=R.inp.ev;e.push([++R.inp.id,i,Math.round(t*100)/100]),e.length>6&&e.shift()},na=()=>{let i=R&&R.m&&R.m.H.find(t=>t[0]===pe);return i?i[1]:-1};function vh(i){if(Te.down[i]||!R)return;ie.unlock();let t=R.m,e=Qf()||t&&t.ph==="set"&&t.tk===na();if(Te.down[i]={t:performance.now(),a:e},i==="D"){let n=performance.now();n-Gf<300&&e&&Kr("K"),Gf=n;return}e||(i==="A"&&Kr("W"),i==="B"&&Kr("L"))}function _h(i){let t=Te.down[i];t&&(delete Te.down[i],!(i==="D"||!t.a)&&Kr({A:"P",B:"T",C:"S"}[i],td(t)))}var td=i=>Rn((performance.now()-i.t-70)/800,0,1);for(let i of"ABCD"){let t=St("#b"+i);t.addEventListener("pointerdown",n=>{n.preventDefault();try{t.setPointerCapture(n.pointerId)}catch{}t.classList.add("dn"),vh(i)});let e=n=>{t.classList.remove("dn"),_h(i)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}var Qr=St("#lz"),gs=St("#joy"),ed=St("#joy i");Qr.addEventListener("pointerdown",i=>{if(sr!==null)return;ie.unlock(),sr=i.pointerId;try{Qr.setPointerCapture(sr)}catch{}let[t,e]=Kf(i);Ai=[Rn(t,70,xl*.44),Rn(e,90,vl-66)],gs.style.left=Ai[0]-64+"px",gs.style.top=Ai[1]-64+"px",gs.style.bottom="auto",gs.classList.add("on"),nd(t,e)});function nd(i,t){let e=i-Ai[0],n=t-Ai[1],s=Math.hypot(e,n),r=50;s>r&&(s>r*1.5&&(Ai[0]+=e/s*(s-r*1.5),Ai[1]+=n/s*(s-r*1.5),gs.style.left=Ai[0]-64+"px",gs.style.top=Ai[1]-64+"px"),e*=r/s,n*=r/s),ed.style.transform=`translate(${e}px,${n}px)`,Te.x=e/r,Te.z=n/r,Math.hypot(Te.x,Te.z)<.16&&(Te.x=Te.z=0)}Qr.addEventListener("pointermove",i=>{i.pointerId===sr&&nd(...Kf(i))});var id=i=>{i.pointerId===sr&&(sr=null,Te.x=Te.z=0,ed.style.transform="",gs.classList.remove("on"))};Qr.addEventListener("pointerup",id);Qr.addEventListener("pointercancel",id);var _l={KeyJ:"A",KeyK:"B",KeyL:"C",ShiftLeft:"D",ShiftRight:"D",Space:"C"},yl={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};addEventListener("keydown",i=>{i.target.tagName==="INPUT"||i.repeat||(_l[i.code]&&(vh(_l[i.code]),R&&i.preventDefault()),yl[i.code]&&(Te.keys[i.code]=1,sd()),i.code==="Escape"&&R&&dd(),i.code==="Enter"&&R&&yh())});addEventListener("keyup",i=>{_l[i.code]&&_h(_l[i.code]),yl[i.code]&&(delete Te.keys[i.code],sd())});var sd=()=>{let i=0,t=0;for(let n in Te.keys)i+=yl[n][0],t+=yl[n][1];let e=Math.hypot(i,t)||1;Te.x=i/e,Te.z=t/e};addEventListener("contextmenu",i=>i.preventDefault());function rd(){let i=Te.x,t=Te.z,e=Ut.yaw||Math.PI,n=Math.sin(e),s=Math.cos(e);return R&&R.camK?[-s*i-n*t,n*i-s*t]:[i,t]}function ad(){let i=rd();return{x:Math.round(i[0]*100)/100,z:Math.round(i[1]*100)/100,s:Te.down.D?1:0,p:Te.down.C&&!Te.down.C.a?1:0,e:R.inp.ev}}function yh(){if(!R)return;if(R.intro<90&&R.intro>.4){R.host?R.intro=99:te.send("skip",1);return}let i=R.m;i&&(i.ph==="replay"||i.ph==="goal")&&(R.host?R.sim.skip():te.send("skip",1))}St("#app").addEventListener("pointerdown",i=>{ie.unlock(),R&&!i.target.closest("button,.sc,.pop")&&yh()});var Ei=_n("","ي"),_s=[{t:`حرّك${Ei} العصا، ووصّل${Ei} الكورة للدايرة`,s:"العصا عالشمال، حط إصبعك واسحب",on:{9:[-14,4,1.57]},b:[-13.4,4,9],spot:[-2,-5]},{t:`ضل${Ei} كابس${_n("","ة")} سرعة وروح${Ei} للدايرة`,s:"بالركض بتبعد الكورة عنك شوي، واللفّة بدها وقت",on:{9:[-4,-4,1.57]},b:[-3.4,-4,9],spot:[22,6],tip:"D"},{t:`وجّه${Ei} العصا على زميلك واكبس${Ei} تمرير`,s:"الدايرة المقطّعة بتبيّن لمين رايحة. وبعدها بتصير إنت اللي استلم",on:{9:[0,9,1.57],10:[13,-5,-1.57]},b:[.6,9,9],tip:"A",n:2},{t:`سدّد${Ei} عالمرمى`,s:"كبسة طويلة أقوى وأعلى، والعصا بتحدّد الزاوية",on:{9:[33,5,1.57],11:[51,0,-1.57]},b:[33.6,5,9],tip:"C"},{t:`ضل${Ei} كابس${_n("","ة")} ضغط لتاخد${Ei} الكورة`,s:"لما الكورة مع الخصم، ضغط بيلاحقه وبيفتك لحاله",on:{9:[-9,3,1.57],20:[6,-2,-1.57]},b:[5.4,-2,20],tip:"C"}];function fh(){st.mode="solo";let i=ea();i.diff=0,lr(i,!0),R.tr={i:0,w:0,n:0},cd(),ae("#sb",!1),ae("#tr",!0),dh()}function dh(){let i=R.tr,t=_s[i.i],e=R.sim;e.train(t.on,...t.b),i.n=0,i.w=0,i.l=e.own,i.shot=0,i.ok=!1,R.pred=null,R.camCut=!0,St("#tr").innerHTML=`<b>${t.t}</b><span>${t.s}</span><i>${_s.map((n,s)=>`<u class="${s<=i.i?"y":""}"></u>`).join("")}</i>`;for(let n of"ABCD")St("#b"+n).classList.toggle("tip",t.tip===n)}function pv(i){let t=R.tr,e=_s[t.i],n=R.sim,s=n.P[n.H[0].c];if(t.ok){if((t.w+=i)>1.3){if(++t.i>=_s.length){mv();return}dh()}return}let r=!1;if(e.spot?r=n.own===s.i&&Math.hypot(s.x-e.spot[0],s.z-e.spot[1])<2.2:t.i===2?(n.own>=0&&n.own!==t.l&&(t.l=n.own,t.n++),r=t.n>=e.n):t.i===3?r=n.tr.goal:r=n.own===9,r){t.ok=!0,t.w=0,Ve(_n("ممتاز!","ممتازة!"),"",1e3,"#5fe08a"),ie.tick(880);return}let a=n.tr.out||t.i===3&&n.hands||t.i===4&&n.b.x<-44||t.i<4&&n.own<0&&Math.hypot(n.b.vx,n.b.vz)<.3;t.w=a?t.w+i:0,t.w>1.1&&(Ve("كمان مرة","",800),dh())}function mv(){me.set("koora_tr",1),od(),vn("menu"),ar(`<h2>${_n("صرت جاهز","صرتي جاهزة")}</h2><p class="sub">باقي زرين: بينية بتمرّر بالمساحة قدام زميلك، وزحلقة للحظة الأخيرة بس.</p><button class="b p" id="x1"><span>${_n("العب","العبي")} ماتش سهل</span></button><button class="b" id="x"><span>القائمة</span></button>`),St("#x").onclick=Tl(),St("#x1").onclick=()=>{ae("#pop",!1),st.mode="solo",st.diff=0,lr(ea(),!0)}}function od(){ae("#tr",!1),ae("#sb",!0);for(let i of"ABCD")St("#b"+i).classList.remove("tip")}function Mh(i,t,e,n){for(let r=0;r<22;r++){let a=r*5,o=t[a]-i[a],l=t[a+1]-i[a+1],c=Math.abs(o)+Math.abs(l)>3;n[a]=c?t[a]:i[a]+o*e,n[a+1]=c?t[a+1]:i[a+1]+l*e,n[a+2]=c?t[a+2]:i[a+2]+$f(t[a+2]-i[a+2])*e,n[a+3]=t[a+3],n[a+4]=i[a+3]===t[a+3]&&t[a+4]>=i[a+4]?i[a+4]+(t[a+4]-i[a+4])*e:t[a+4]}let s=Math.abs(t[110]-i[110])+Math.abs(t[112]-i[112])>7;for(let r=110;r<113;r++)n[r]=s?t[r]:i[r]+(t[r]-i[r])*e;return n[113]=t[113],n[114]=t[114],n[115]=i[115]+(t[115]-i[115])*e,n}var ze=new Float32Array(ur),gv=i=>({ph:i.ph,pt:+i.pt.toFixed(2),k:i.k,tk:i.tk,st:i.st,sc:i.sc,cl:+i.cl.toFixed(2),hn:i.hn,dir:i.dir,po:i.po,own:i.own,rcv:i.rcv,H:i.H,ev:i.ev.slice(-8),duo:i.duo,dOn:i.dOn,dfx:i.dfx,net:i.net,bv:i.bv.map(t=>+t.toFixed(1))}),xv=i=>({G:i.G,S:i.S,pens:i.pens,scr:i.scr,sct:i.sct,og:i.og,as:i.as});function vv(i){let t=R.sim;for(t.input(pe,ad()),R.acc=Math.min(.12,R.acc+i);R.acc>=Ii;)R.acc-=Ii,t.step(),R.prv=R.cur,R.cur=Pl(t),++R.n%2===0&&ld(R.cur);if(R.m=Il(t),Mh(R.prv,R.cur,R.acc/Ii,ze),t.ph==="half"&&t.pt>6.5&&t.second(),te&&cn()){R.snt+=i;let e=te.direct()?1/30:1/16;if(R.snt>=e){R.snt=Math.min(e,R.snt-e);let n=xv(R.m),s=JSON.stringify(n);R.fc=(R.fc||0)+1;let r={a:zf(R.cur),m:gv(R.m)};(s!==R.sj||R.fc%12===0)&&(r.s=n,R.sj=s),te.send("f",r,!0)}}}function ld(i){R.ring.push(i.slice()),R.ring.length>420&&R.ring.shift()}function _v(i){if(!R||R.host)return;let t=Bf(i.a);i.s&&Object.assign(R.slow,i.s);let e=performance.now()/1e3,n=R.buf;if(n.length&&t[115]<=n[n.length-1].a[115])return;let s=t[115]-e;R.off===null||Math.abs(s-R.off)>1.5?R.off=s:s>R.off?R.off+=(s-R.off)*.3:R.off+=(s-R.off)*.015,R.lag+=(Rn(R.off-s+.055,.05,.3)-R.lag)*(R.off-s+.055>R.lag?.25:.02),R.intro<90&&i.m.ph!=="intro"&&(R.intro=99),n.push({a:t,m:i.m}),n.length>40&&n.shift(),R.got=e}function yv(i){let t=performance.now()/1e3;R.snt+=i,R.snt>1/22&&(R.snt=0,te.send("i",ad(),!0));let e=R.buf;if(!e.length)return!1;let n=t+R.off-R.lag,s=e.length-1;for(;s>0&&e[s].a[115]>n;)s--;let r=e[s],a=e[Math.min(s+1,e.length-1)],o=a.a[115]-r.a[115];Mh(r.a,a.a,o>0?Rn((n-r.a[115])/o,0,1):1,ze),R.m={...R.slow,...e[e.length-1].m,hands:ze[114]>0,duo:a.m.duo,ph:a.m.ph,pt:a.m.pt,own:a.m.own},(R.rt=(R.rt||0)+i)>1/30&&(R.rt=0,ld(ze));let l=na(),c=R.m;if(l>=0&&c.ph==="play"){let f=l*5,h=e[e.length-1],u=e[Math.max(0,e.length-3)],d=h.a[115]-u.a[115]||1,m=(h.a[f]-u.a[f])/d,_=(h.a[f+1]-u.a[f+1])/d,g=Math.min(.25,te.rtt*.5+.03),p=R.pred;(!p||p.c!==l)&&(p=R.pred={c:l,x:ze[f],z:ze[f+1],vx:m,vz:_,k:0}),p.k=Math.min(1,p.k+i*3);let v=rd(),T=Math.hypot(...v),w=h.a[f+3],E=m,M=_;if(T>.2&&!w){let O=Te.down.D?7.9:5.1;E=v[0]/T*O*.75+m*.25,M=v[1]/T*O*.75+_*.25}let x=1-Math.exp(-i*9);p.vx+=(E-p.vx)*x,p.vz+=(M-p.vz)*x,p.x+=p.vx*i,p.z+=p.vz*i;let y=h.a[f]+m*g,D=h.a[f+1]+_*g,A=Math.hypot(y-p.x,D-p.z),L=1-Math.exp(-i*(A>1.6||w?9:3.2));A>5&&(p.x=y,p.z=D),p.x+=(y-p.x)*L,p.z+=(D-p.z)*L;let U=(p.x-ze[f])*p.k,P=(p.z-ze[f+1])*p.k;ze[f]+=U,ze[f+1]+=P,T>.2&&!w&&Math.hypot(p.vx,p.vz)>1&&(ze[f+2]+=$f(Math.atan2(p.vx,p.vz)-ze[f+2])*.7),ze[113]===l&&!ze[114]&&(ze[110]+=U,ze[112]+=P)}else R.pred=null;return!0}var Le=new Float32Array(ur),hi=(i,t,e,n,s="",r=0)=>{let a=i*5;Le[a]=t,Le[a+1]=e,Le[a+2]=n,Le[a+3]=hr.indexOf(s),Le[a+4]=r};function Mv(i){let t=R.intro+=i,e=[3.4,7.4];St("#intro .v").style.opacity=t<7.2?1:0;let n;Le.fill(0),Le[113]=-1,Le[111]=.11,Le[115]=Ut.t;for(let l=0;l<22;l++){let c=l>10;hi(l,(c?1:-1)*(1.4+l%11*1.15),-3,0,"stand",l*.37)}let s=jf(),r=9,a=R.c.mode==="vs"?20:8;if(hi(r,-.62,1,.12,"arms",t),hi(a,.62,1,-.12,"arms",t+.7),R.c.mode!=="vs"&&hi(10,-11.7,-3,0,"stand"),Le[110]=0,Le[112]=6,t<e[0]){let l=t/e[0],c=-2.3+l*.55;n={m:"fixed",p:[Math.sin(c)*60,21-l*5,Math.cos(c)*-42],l:[0,4,0],f:58}}else if(t<e[1]){let l=(t-e[0])/(e[1]-e[0]);n={m:"fixed",p:[1.3-l*2.6,1.55,5.6-l*.5],l:[0,1.22,0],f:34}}else t<90&&(R.intro=99);let o=Math.abs(t-e[0])<i||t<=i;return R.intro<90?(Ut.frame(Le,{cam:{...n,k:99},cut:o,dt:i,noball:!0},i),!0):!1}function cd(){R.intro=99,R.begun=!0,rr(),ae("#intro",!1),ae("#hud",!0),R.host&&R.sim.start(),R.camCut=!0}function Sv(i){let t=Ut.t;Le.fill(0),Le[113]=-1,Le[111]=.11,Le[110]=-2.55,Le[112]=1.35,Le[115]=t,hi(9,-1.75,0,.34,"arms",t%3),hi(8,-.62,.15,.12,"arms",(t+1.2)%3);let e=Math.sin(t*.12)*.5;Ut.frame(Le,{cam:{m:"fixed",p:[1.1+e,1.45,5.9],l:[.72,1.08,0],f:31,k:3},hide:n=>n!==9&&n!==8,dt:i,cut:Ut.first!==!1},i),Ut.first=!1}var Vf="";function ph(){let i=mn[st.t[pe]],t=mn[st.mode==="vs"?st.t[Yn()]:st.t[pe]],e=[st.t[pe],st.t[Yn()],st.mode].join();if(e===Vf)return;Vf=e;let n=st.mode==="vs",s=n?mn[st.t.h]:i,r=$r(0,s,"x",{9:"h",8:"l"},5);n&&(r[8].kit=mn[st.t.l].k);let a=n?mn[st.t.l]:mn[(st.t[pe]+1)%8];Ut.teams(s,a,r,$r(1,a,"x",{},9),Zf,ch)}function Wf(i){if(R.tr&&(pv(i),!R))return;if(R.intro<90&&Mv(i)){R.host&&te&&cn()&&(R.snt+=i,R.snt>.5&&(R.snt=0,te.send("go",{...R.c,r:1}))),R.host||(R.m=null);return}if(R.begun||cd(),R.host)vv(i);else if(!yv(i)){Ut.frame(Le,{cam:{m:"tele"},dt:i,noball:!0},i);return}let t=R.m,e=ze;Ev(t);let n={dt:i,ctl:[],net:t.net,duo:t.dfx,calm:t.ph==="dead"||t.ph==="half"||t.ph==="set"&&t.k!=="penalty"},s=t.ph!==R.lastPh&&(t.ph==="set"||t.ph==="full"||t.ph==="half");if(t.ph!==R.lastPh&&Tv(t,R.lastPh),t.pens&&t.ph==="set"&&R.lastTk!==t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length&&(R.lastTk=t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length,n.cut=!0),(s||R.camCut)&&(n.cut=!0,R.camCut=!1),R.lastPh=t.ph,Ut.fside!==t.dir[0]&&!t.pens&&Ut.flip(t.dir[0]),t.ph==="replay"){wv(i,t);return}R.rep=null;let r={[pe]:"#ffe14a",[Yn()]:pe==="h"?"#ff6fae":"#4da3ff"};for(let f of t.H)["play","set","dead"].includes(t.ph)&&!(t.k==="penalty"||R.camK)&&n.ctl.push([f[1],r[f[0]],f[0]===pe]);let a=na();R.camK=!1;let o=e[110],l=e[112],c={m:"tele",vx:t.bv?t.bv[0]:0,p:a>=0&&t.ph==="play"?[e[a*5],e[a*5+1]]:null,zoom:me.zoom||1,low:t.ph==="set"&&l>20};n.cam=c,R.tr&&(n.spot=_s[R.tr.i].spot,n.hide=f=>!_s[R.tr.i].on[f]),t.k==="throw"&&t.ph==="set"&&(n.throwin=t.tk);{let f=t.H.find(h=>h[0]===pe);n.aim=f&&t.ph==="play"&&!R.camK&&f[3]!==a?f[3]:-1}if(t.k==="penalty"&&(t.ph==="set"||t.ph==="play"||t.pens&&t.ph!=="full")){let f=t.dir[t.st];n.cam={m:"fixed",p:[f*31.5,3,1.9],l:[f*52.5,1.15,0],f:31,k:6},R.camK=!0}else if(t.k==="free"&&t.ph==="set"&&Math.hypot(t.dir[t.st]*dt-o,l)<34){let f=t.dir[t.st],h=f*dt-o,u=-l,d=Math.hypot(h,u);n.cam={m:"fixed",p:[o-h/d*8.5,3.3,l-u/d*8.5],l:[o+h/d*14,.9,l+u/d*14],f:40,k:9},R.camK=!0,R.fkc=.7}else if(t.k==="corner"&&t.ph==="set"&&l>0){let f=Math.sign(o);n.cam={m:"fixed",p:[o+f*3.5,6.2,l+10.5],l:[o-f*5,.2,l-14],f:42,k:9},R.camK=!0,R.fkc=.5}else R.fkc>0&&t.ph==="play"&&(R.fkc-=i,n.cam={m:"fixed",p:[Ut.cp.x,Ut.cp.y,Ut.cp.z],l:[o,1.2,l],f:36,k:6});if(t.ph==="goal"){let f=t.scr*5,h=Math.sign(e[f])||1,u=Math.sign(e[f+1])||1;t.pt>1.1&&(n.cam={m:"fixed",p:[e[f]-h*3.2,1.75,Rn(e[f+1]+u*5.2,-36,36)],l:[e[f],.85,e[f+1]],f:38,k:5,cut:!R.gc},R.gc=!0),n.wide=t.scr}else R.gc=!1;if(t.ph==="half"){let f=t.pt;n.cam={m:"fixed",p:[-40+f*4,17,46],l:[0,2,0],f:48}}t.ph==="full"&&bv(e,n,t,i),n.cam.m==="tele"&&n.cut&&(n.cam.cut=!0),Ut.frame(e,n,i),Av(t,e,i);{let f=St("#tag"),h=a>=0&&["play","set"].includes(t.ph)&&!R.camK;if(h){let u=Ut.squad.people[a].an.joint,d=Ut.project(u[0],2.75,u[2]);f.style.transform=`translate(${d[0].toFixed(1)}px,${d[1].toFixed(1)}px) translate(-50%,-100%)`}Ze.tg!==h&&(Ze.tg=h,ae("#tag",h)),ms("tgn",f,a>=0?R.R[a].name:"")}}function bv(i,t,e,n){let s=Sh(e);if(R.ft=(R.ft||0)+n,t.noball=!0,s<0){t.cam={m:"fixed",p:[Math.sin(R.ft*.12)*14,5,22],l:[0,1,0],f:34,k:3};return}let r=R.c.round===2&&s===0;Le.set(i),Le[115]=Ut.t;let a=s*11+9,o=R.c.mode==="vs",l=0;for(let h=0;h<22;h++){if(Math.floor(h/11)!==s){hi(h,(h%11-5)*2+1,-13,0,"sad",(R.ft+h*.37)%2.1);continue}if(h===a||!o&&h===8)continue;let u=l%2?1:-1;hi(h,u*(1.5+(l>>1)*.95),-1.6-l%3*.8,-u*.15,"win",(R.ft+h*.21)%1.3),l++}hi(a,o?0:-.55,.4,.05,r||o?"lift":"win",R.ft%1),o||hi(8,.55,.4,-.05,r?"lift":"win",(R.ft+.4)%1),i.set(Le),(r||o)&&(Ut.cup.visible=!0,Ut.cup.position.set(0,(o?1.98:1.95)+Math.sin(R.ft*6.28)*.02,.52)),t.conf=[0,0,0];let c=R.ft;t.cam={m:"fixed",p:[2.2-Math.min(c,9)*.42,1.7+Math.min(c,6)*.06,6.8],l:[0,1.45,0],f:36,k:4,cut:R.ft<=n};let f=s?R.B.fan:R.A.fan;Ut.conf.material.uniforms.uA.value.copy(Ut.color(f[0])),Ut.conf.material.uniforms.uB.value.copy(Ut.color(f[1]))}function wv(i,t){let e=R.ring;if(!R.rep){let u=(R.goalIdx===void 0,e.length-1),d=R.goalT;for(;u>0&&e[u][115]>d+1;)u--;let m=u;for(;m>0&&e[m][115]>d-3.7&&!(Math.abs(e[m][110]-e[m-1][110])+Math.abs(e[m][112]-e[m-1][112])>6);)m--;R.rep={t:e[m][115],i:m,e:u,s:m,c:Math.floor(R.goalT*7)%3,sg:Math.sign(e[u][110]),first:!0},rr(),ae("#rep",!0),ae("#hud",!1)}let n=R.rep;if(n.t+=i*(n.t>R.goalT-.7&&n.t<R.goalT+.3?.35:.72),n.t>e[n.e][115]&&(n.t=e[n.e][115],R.host&&!n.done)){n.done=!0;let u=R.sim;setTimeout(()=>u===(R&&R.sim)&&u.skip(),250)}for(;n.i<n.e-1&&e[n.i+1][115]<n.t;)n.i++;let s=e[n.i],r=e[Math.min(n.e,n.i+1)],a=r[115]-s[115],o=new Float32Array(ur);Mh(s,r,a>0?Rn((n.t-s[115])/a,0,1):1,o);let l=o[110],c=o[112],f=n.sg,h=[{p:[f*58.6,5.2,7],l:[l,.9,c],f:40},{p:[l-f*9,2,Rn(c+11,-30,34)],l:[l+f*1.5,1,c],f:34},{p:[Rn(l-f*13,-50,50),6.5,c*.5],l:[l+f*3,.8,c],f:38}];Ut.frame(o,{cam:{m:"fixed",...h[n.c],k:5},cut:n.first,dt:i*.7,net:n.t>R.goalT-.02?f:0},i),n.first=!1}var Sh=i=>{let[t,e]=i.sc;return i.pens&&(t=i.pens.s[0].filter(n=>n).length,e=i.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1};function rr(){let i=St("#wipe");i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),clearTimeout(rr.t),rr.t=setTimeout(()=>i.classList.remove("on"),800)}function Ve(i,t="",e=1500,n=""){let s=St("#cap");s.innerHTML=vs(i)+(t?`<small>${vs(t)}</small>`:""),s.style.color=n,s.classList.add("on"),clearTimeout(Ve.t),Ve.t=setTimeout(()=>s.classList.remove("on"),e)}function Tv(i,t){if(i.ph==="set"&&t&&t!=="intro"&&rr(),i.ph!=="replay"&&ae("#rep",!1),(t==="replay"||i.ph==="set")&&ae("#hud",!0),St("#goal").classList.remove("on"),Ut.cup.visible=!1,i.ph==="goal"){R.goalT=ze[115];let e=i.sct,n=R.R[i.scr],s=(e?R.B:R.A).k,r=St("#goal");r.style.setProperty("--gc",s.a),r.style.setProperty("--gt",mh(s.a)>.55?"#0b0f1c":"#fff");let a=i.G&&i.G[i.G.length-1];St("#goal .n").innerHTML=(i.og?"هدف عكسي":vs(n.name))+`<small>${(e?R.B:R.A).name} · الدقيقة ${a?a[2]:""}${i.as>=0&&!i.og?" · صناعة "+vs(R.R[i.as].name):""}</small>`,r.classList.add("on"),ae("#hud",!1),Ut.shake=.8,Ut.S.adM.uniforms.uFc.value.copy(Ut.color(mh(s.a)<.12?s.b:s.a)),navigator.vibrate&&e===R.myTeam&&navigator.vibrate([60,40,160])}i.ph==="half"&&Ve("نهاية الشوط الأول",i.sc.join(" - "),5200),i.ph==="set"&&i.k==="kickoff"&&i.hn===1&&t==="half"&&Ve("الشوط الثاني","",1500),i.ph==="full"&&(rr(),R.ft=0,ae("#hud",!1),setTimeout(()=>R&&R.m&&R.m.ph==="full"&&md(),bl?300:4200))}var mh=i=>{let t=parseInt(i.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255};function Ev(i){for(let[t,e,n]of i.ev){if(t<=R.seen)continue;R.seen=t;let s=R.R[n]||{},r=(ze[110]-Ut.cl.x)/24,a=n>=0&&Math.floor(n/11)===R.myTeam;e==="pass"?ie.play("kick",.35,1.15,r):e==="kick"?ie.play("kick",.6,.95,r):e==="touch"||e==="bounce"?ie.play("kick",.13,1.5,r):e==="head"||e==="block"?ie.play("kick",.4,1.35,r):e==="tackle"?ie.play("kick",.5,.8,r):e==="shot"||e==="duo"?(ie.play("kick",1,.82,r),Ut.shake=e==="duo"?.5:.15,R.exc=1,e==="duo"&&Ve("تسديدة الثنائي","حمود ولولو",1300,"#ffc23d")):e==="post"?(ie.play("post",.8,1,r),Ve("بالقائم!","",1200)):e==="net"?ie.play("net",.9,1,r):e==="goal"?(ie.play("goal",1),R.exc=3):e==="ooh"?(ie.play("ooh",.7),R.exc=1.4):e==="save"?(ie.play("kick",.6,.7,r),(i.ph==="play"||i.pens)&&Ve("تصدّي!",s.name||"",1100)):e==="whistle"?ie.play(n?"w2":"w1",.5):e==="foul"?(ie.play("w1",.55),Ve("خطأ",s.name||"",1300),navigator.vibrate&&n===na()&&navigator.vibrate(50)):e==="yellow"?setTimeout(()=>Ve("بطاقة صفرا",s.name||"",1500,"#ffe14a"),700):e==="pen"?setTimeout(()=>Ve("ضربة جزاء","",1500,"#ffc23d"),900):e==="offside"?(ie.play("w1",.5),Ve("تسلل",s.name||"",1400)):e==="out"?i.k!=="penalty"&&(R.exc=Math.max(R.exc||0,.3)):e==="full"?(ie.play("w2",.55),ie.play("goal",.7)):e==="pgoal"?(ie.play("goal",.8),Ve("دخلت!","",1500,"#5fe08a")):e==="pmiss"?(ie.play("ooh",.8),Ve("ضاعت!","",1500,"#ff6a5a")):e==="pens"?Ve("ركلات الترجيح","",2200,"#ffc23d"):e==="duo+"&&(i.duo>=1&&Ve("التفاهم كامل","سدّدوا هلأ!",1300,"#ffc23d"),ie.tick(520+i.duo*500))}}var Ze={},ms=(i,t,e)=>{Ze[i]!==e&&(Ze[i]=e,t.textContent=e)},de=St("#radar").getContext("2d"),hh=0;function Av(i,t,e){ms("sc",St("#sc"),i.sc[0]+" - "+i.sc[1]);let n=i.cl/R.c.half*2700,s=2700*(i.hn+1),r=`${String(Math.floor(Math.min(n,s)/60)).padStart(2,"0")}:${String(Math.floor(Math.min(n,s)%60)).padStart(2,"0")}`;n>s&&(r=(i.hn+1)*45+"+"+Math.ceil((n-s)/60)),ms("ck",St("#ck"),r);let a=na(),o=Qf()||i.ph==="set"&&i.tk===a,l=i.k==="penalty"&&i.ph==="set",c=l&&i.tk!==a;if(ms("bA",St("#bA"),c?"غطسة":o?"تمرير":"بدّل"),ms("bB",St("#bB"),o?"بينية":"زحلقة"),ms("bC",St("#bC"),c?"غطسة":o?"تسديد":"ضغط"),a>=0){ms("nm",St("#me span"),R.R[a].num+" "+R.R[a].name);let v=i.H.find(w=>w[0]===pe),T=v?v[2]:100;if(Ze.st!==T){Ze.st=T;let w=St("#me b").style;w.width=T+"%",w.background=T>45?"#6be38a":T>20?"#ffd23d":"#ff5a4d"}}let f=null;for(let v of"ABC")Te.down[v]&&Te.down[v].a&&(f=Te.down[v]);!!f!==Ze.pw&&(Ze.pw=!!f,ae("#pw",!!f)),f&&(St("#pw b").style.width=td(f)*100+"%");let h=R.c.mode==="coop"||R.c.mode==="cup2";Ze.co!==h&&(Ze.co=h,ae("#duo",h)),h&&Ze.du!==i.duo&&(Ze.du=i.duo,St("#duo b").style.width=i.duo*100+"%",St("#duo").classList.toggle("on",i.duo>=1),St("#duot").textContent=i.duo>=1?"سدّدوا!":"التفاهم");let u="";if(i.ph==="set"){let v=i.tk===a,T=Math.floor(i.tk/11)===R.myTeam;u=i.k==="penalty"?v?"حدّد الزاوية بالعصا، واكبس تسديد":a===(1-i.st)*11?"العصا لجهة الغطسة":"":v?{kickoff:"مرّر لتبدأ",throw:"حدّد الاتجاه ومرّر",corner:"اكبس تمرير لترفعها",free:"سدّد أو مرّر",goalkick:"مرّر، وطوّل الكبسة للبعيد"}[i.k]:T?"":{corner:"ركنية عليكم",free:"ركلة حرة عليكم"}[i.k]||"",pe==="l"&&(u=u.replace("حدّد","حدّدي").replace("اكبس","اكبسي").replace("مرّر","مرّري").replace("سدّد أو مرّر","سدّدي أو مرّري").replace("وطوّل","وطوّلي").replace("سدّد أو","سدّدي أو"))}if(i.ph==="play"&&!R.tr&&R.tips&&a>=0){let v=i.dir[R.myTeam]*t[a*5],T=99;for(let w=0;w<22;w++)Math.floor(w/11)!==R.myTeam&&(T=Math.min(T,Math.hypot(t[w*5]-t[a*5],t[w*5+1]-t[a*5+1])));i.own===a&&!i.hands?u=Math.hypot(dt-v,t[a*5+1])<21?_n("سدّد","سدّدي")+"، المرمى قريب":T<2.6?_n("مرّر","مرّري")+"، الخصم لازق فيك":"":i.own>=0&&Math.floor(i.own/11)!==R.myTeam&&!Te.down.C&&(u=_n("ضل كابس","ضلي كابسة")+" ضغط لتفتك الكورة"),u!==R.hiN&&(R.hiN=u,R.hiT=0),R.hiT+=e,R.hiT<.35&&(u=Ze.hi||"")}Ze.hi!==u&&(Ze.hi=u,ae("#hint",!!u),St("#hint").textContent=u);let d=i.pens?JSON.stringify(i.pens.s)+i.pens.turn:"";if(Ze.ps!==d&&(Ze.ps=d,ae("#pens",!!d),d&&(St("#pens").innerHTML=[0,1].map(v=>{let T=i.pens.s[v],w=Math.max(5,i.pens.s[0].length,i.pens.s[1].length);return`<div><b>${(v?R.B:R.A).name}</b>${Array.from({length:w},(E,M)=>`<i class="${T[M]===void 0?"":T[M]?"y":"n"}"></i>`).join("")}</div>`}).join(""))),te&&cn()){let v=Math.round(te.rtt*1e3);(R.pgt===void 0||(R.pgt+=e)>1)&&(R.pgt=0,St("#ping").textContent=v+" ms")}if(Ze.ck!==R.camK&&(Ze.ck=R.camK,ae("#radar",!R.camK),ae("#me",!R.camK)),hh+=e,hh<.05)return;hh=0;let m=300,_=194,g=v=>(v/105+.5)*(m-24)+12,p=v=>(v/68+.5)*(_-20)+10;de.clearRect(0,0,m,_),de.fillStyle="#07140bb0",de.beginPath(),de.roundRect?de.roundRect(0,0,m,_,12):de.rect(0,0,m,_),de.fill(),de.strokeStyle="#ffffff66",de.lineWidth=2,de.strokeRect(12,10,m-24,_-20),de.beginPath(),de.moveTo(m/2,10),de.lineTo(m/2,_-10),de.stroke(),de.beginPath(),de.arc(m/2,_/2,25,0,7),de.stroke();for(let v of[0,1])de.strokeRect(v?m-55:12,_/2-50,43,100);for(let v=0;v<22;v++){if(R.tr&&!_s[R.tr.i].on[v])continue;let T=v>10,w=(T?R.B:R.A).k;de.fillStyle=w.a,de.strokeStyle=v===a?"#ffffff":mh(w.a)>.5?"#0009":"#fff9",de.lineWidth=v===a?4:1.5,de.beginPath(),de.arc(g(t[v*5]),p(t[v*5+1]),v===a?8:6,0,7),de.fill(),de.stroke()}de.fillStyle="#fff",de.strokeStyle="#000",de.lineWidth=2,de.beginPath(),de.arc(g(t[110]),p(t[112]),4.5,0,7),de.fill(),de.stroke()}var Rv=i=>{let t="s"+Math.random().toString(36).slice(2,7),e={0:"",1:[6,16,26].map(n=>`<rect x="${n+2}" y="0" width="5" height="40" fill="${i.b}"/>`).join(""),2:[8,18,28].map(n=>`<rect y="${n}" width="40" height="5" fill="${i.b}"/>`).join(""),3:`<path d="M6 4L34 36h-9L-3 4z" fill="${i.b}"/>`,4:`<rect x="20" width="20" height="40" fill="${i.b}"/>`,5:[11,15,19,23,27].map(n=>`<rect x="${n}" width="1.4" height="40" fill="${i.b}"/>`).join(""),6:`<path d="M8 19h24M8 27h24" stroke="${i.b}" stroke-width="1.3" stroke-dasharray="1.6 1.2"/><path d="M9 23l3-3 3 3-3 3zM17 23l3-3 3 3-3 3zM25 23l3-3 3 3-3 3z" fill="${i.b}"/>`,7:`<rect width="40" height="13" fill="${i.b}"/>`}[i.p];return`<svg viewBox="0 0 40 36"><clipPath id="${t}"><path d="M13 3q7 5 14 0l10 6-4 8-4-2v19H11V15l-4 2-4-8z"/></clipPath><g clip-path="url(#${t})"><rect width="40" height="40" fill="${i.a}"/>${e}</g></svg>`};function vn(i){xn=i;for(let t of["menu","set","end"])ae("#"+t,i===t);ae("#top",i!=="load"),ae("#ps",i==="match"),i!=="match"&&(ae("#hud",!1),ae("#intro",!1),ae("#rep",!1),St("#goal").classList.remove("on"),Ut.cup.visible=!1,St("#ping").textContent=""),i!=="match"&&od(),i==="menu"&&Ml(),i==="set"&&ta(),(i==="menu"||i==="set")&&(R=null,Ut.first=!0)}function Ml(){ph();let i=te&&te.online(),t=Ri[Yn()];St("#menu").innerHTML=`<div><h1>كلاسيكو</h1><p class="sub">${Xi?`<span class="dot ${i?"on":""}"></span>${i?t+xs(" فاتح اللعبة هلأ"," فاتحة اللعبة هلأ"):t+xs(" مش فاتح اللعبة هلأ"," مش فاتحة اللعبة هلأ")}`:"لتلعبوا سوا، كل واحد يفتح رابطه الخاص مرة وحدة."}</p>
  <button class="b p" data-m="vs" ${Xi?"":"disabled"}><span>حمود ضد لولو</span><small>${qi.h+qi.l+qi.d?`حمود ${qi.h} · لولو ${qi.l}`:"كل واحد بفريقه"}</small></button><button class="b" data-m="coop" ${Xi?"":"disabled"}><span>سوا بنفس الفريق</span><small>ضد الكمبيوتر</small></button><button class="b" data-m="${Xi&&i?"cup2":"cup"}"><span>الكاس</span><small>${Kt&&Kt.round<3&&Kt.team>=0?"وصلت "+Zr[Kt.round]:"ثلاث أدوار للكاس"}${Xi&&i?" · سوا":""}</small></button><button class="b" data-m="solo"><span>العب ${_n("لحالك","لحالك")}</span><small>تدريب وماتش</small></button><div class="ft" style="margin-top:8px"><button class="b" id="trn"><span>تدريب دقيقة</span></button><button class="b" id="opt"><span>الإعدادات</span></button></div><div class="ft" style="margin-top:8px"><button class="b" id="how"><span>طريقة اللعب</span></button><button class="b" id="all"><span>كل الألعاب</span></button></div></div>`,document.querySelectorAll("#menu [data-m]").forEach(e=>e.onclick=()=>{ie.unlock(),ie.tick(620),hd(e.dataset.m),Sl()}),St("#how").onclick=pd,St("#trn").onclick=()=>{ie.unlock(),fh()},St("#all").onclick=()=>{or(),location.href="../"},St("#opt").onclick=bh}function hd(i){st.mode=i,st.ready={h:0,l:0},i.startsWith("cup")&&(!Kt||Kt.round>2)&&(Kt={team:-1,round:0,opp:[],hard:!!(Kt&&Kt.won),won:Kt&&Kt.won}),vn("set")}function ta(){ph();let i=cn(),t=st.mode,e=t==="vs",n=xh(),s=Yn(),r=n&&Kt.team>=0,a=n&&r?Kt.team:i&&!e?st.t.h:st.t[pe];n&&r&&(st.t[pe]=Kt.team,ph());let o=(h,u,d)=>h.map(([m,_])=>`<button class="ch ${m===u?"me":""}" data-${d}="${m}">${_}</button>`).join(""),l=e?st.t[s]:t==="solo"||t==="coop"?st.ai:-1;St("#set").innerHTML=`<div class="w"><h2>${{vs:"حمود ضد لولو",coop:"سوا بنفس الفريق",cup:"الكاس",cup2:"الكاس، سوا",solo:_n("العب لحالك","العبي لحالك")}[t]}</h2>${r?`<p class="sub" style="margin:0">${Zr[Kt.round]} ضد <b style="color:#fff">${mn[Kt.opp[Kt.round]].name}</b> · ${ml[Rn(Kt.round+(Kt.hard?1:0),0,3)]}</p>`:""}
  <div class="tg">${mn.map((h,u)=>`<button class="tm ${u===a?"me":""} ${u===l&&u!==a?"ot":""} ${r&&u!==a?"no":""} ${e&&u===l?"no":""}" data-o="${e?Ri[s]:"الخصم"}" data-t="${u}">${Rv(h.k)}${h.name}</button>`).join("")}</div>
  ${t==="solo"||t==="coop"?`<div class="ln"><span>الصعوبة</span>${o(ml.map((h,u)=>[u,h]),st.diff,"d")}</div>`:""}<div class="ln"><span>الشوط</span>${o([[60,"دقيقة"],[120,"دقيقتين"],[180,"3 دقايق"]],st.half,"h")}${t==="solo"||t==="coop"?'<button class="ch" id="rnd">غيّر الخصم</button>':""}</div>
  ${e?`<div class="ln"><span>الرهان</span><input type="text" id="bet" maxlength="60" placeholder="شو على الخسران؟" value="${vs(st.bet)}">${["عزومة كنافة","أغنية بالصوت"].map(h=>`<button class="ch" data-b="${h}">${h}</button>`).join("")}</div>`:""}
  <div class="ft"><button class="b bk" id="bk">رجوع</button><button class="b p" id="go" ${i&&!te.online()?"disabled":""}><span>${i?st.ready[pe]?"جاهز، بنستنى "+Ri[s]:_n("أنا جاهز","أنا جاهزة"):"ابدأ الماتش"}</span><small>${i?te.online()?Ri[s]+(st.ready[s]?xs(" جاهز"," جاهزة"):xs(" عم يختار"," عم تختار")):xs("لازم يفتح "+Ri[s]+" اللعبة","لازم تفتح "+Ri[s]+" اللعبة"):""}</small></button></div></div>`;let c=(h,u)=>document.querySelectorAll("#set "+h).forEach(d=>d.onclick=()=>{ie.tick(560),u(d)}),f=()=>{st.ready={h:0,l:0},fv(),ta(),Sl()};c("[data-t]",h=>{let u=+h.dataset.t;r||e&&u===st.t[s]||(i&&!e?st.t.h=st.t.l=u:st.t[pe]=u,st.ai===u&&(st.ai=(u+1)%8),f())}),c("[data-d]",h=>{st.diff=+h.dataset.d,f()}),c("[data-h]",h=>{st.half=+h.dataset.h,f()}),c("[data-b]",h=>{st.bet=h.dataset.b,f()}),c("#rnd",()=>{do st.ai=(st.ai+1)%8;while(st.ai===a);f()}),St("#bet")&&(St("#bet").onchange=h=>{st.bet=h.target.value.trim(),f()}),St("#bk").onclick=()=>{st.ready={h:0,l:0},st.v++,i&&te.send("lb",{...st,leave:1}),vn("menu")},St("#go").onclick=()=>{if(ie.unlock(),St("#bet")&&(st.bet=St("#bet").value.trim()),n&&!r){let h=i?st.t.h:st.t[pe];Kt.team=h,Kt.round=0,Kt.opp=mn.map((u,d)=>d).filter(u=>u!==h).sort(()=>Math.random()-.5).slice(0,3),ud()}if(!i){lr(ea(),!0);return}st.ready[pe]=st.ready[pe]?0:1,ta(),Sl(),fd()}}var ud=()=>{me.set("koora_cup",JSON.stringify(Kt))};function Sl(){te&&cn()&&te.online()&&(st.v++,te.send("lb",{mode:st.mode,t:st.t,ai:st.ai,diff:st.diff,half:st.half,bet:st.bet,ready:st.ready,v:st.v,cup:xh()?Kt:null}))}function fd(){if(pe==="h"&&!R&&cn()&&st.ready.h&&st.ready.l){let i=ea();lr(i,!0),te.send("go",i)}}function Xf(i,t){if(i==="f"){_v(t);return}if(i==="i"){R&&R.host&&R.sim.input(Yn(),t);return}if(i==="lb"){if(xn==="match")return;if(t.leave){xn==="set"&&cn()&&(st.ready={h:0,l:0},ta());return}st.v=Math.max(st.v,t.v),st.mode=t.mode;let e=st.t[pe];Object.assign(st,{t:t.t,ai:t.ai,diff:t.diff,half:t.half,bet:t.bet,ready:t.ready}),t.cup&&(Kt=t.cup),document.activeElement===St("#bet")&&St("#bet").blur(),vn("set"),fd();return}if(i==="go"){if(pe==="h"||R&&R.c.id===t.id)return;st.mode=t.mode,lr(t,!1);return}if(i==="skip"){yh();return}if(i==="pz"){wl(t,!0);return}if(i==="quit"){R&&(Ve(Ri[Yn()]+xs(" طلع من الماتش"," طلعت من الماتش"),"",2500),ae("#pop",!1),vn("menu"));return}if(i==="again"){R&&R.over&&(st.ready={h:0,l:0},vn("set"));return}i==="st"&&(qi=t,xn==="menu"&&Ml())}function wl(i,t){R&&(Ci=i,i?(ar(`<h2>${t?Ri[Yn()]+xs(" وقّف اللعب"," وقّفت اللعب"):"توقيف"}</h2><button class="b p" id="res"><span>كمّل</span></button><button class="b" id="how2"><span>طريقة اللعب</span></button><button class="b" id="opt2"><span>الإعدادات</span></button><button class="b" id="out"><span>اطلع من الماتش</span></button>`),St("#res").onclick=()=>{wl(!1),cn()&&te.send("pz",!1)},St("#how2").onclick=()=>pd(!0),St("#opt2").onclick=()=>bh(!0),St("#out").onclick=()=>{cn()&&te.send("quit",1),ae("#pop",!1),Ci=!1,vn("menu")}):ae("#pop",!1))}function dd(){!R||R.over||xn!=="match"||(wl(!Ci),cn()&&te.send("pz",Ci))}St("#ps").onclick=dd;St("#mu").onclick=()=>{ie.unlock(),ie.mute(!ie.muted),St("#muw").style.display=ie.muted?"none":"",me.set("koora_mute",ie.muted?1:null)};function ar(i){St("#pop").innerHTML=`<div>${i}</div>`,ae("#pop",!0)}var Tl=i=>()=>{i?wl(!0):ae("#pop",!1)};function pd(i){ar(`<h2>طريقة اللعب</h2><div class="how"><b>العصا</b><span>الحركة واتجاه التمرير والتسديد</span><b>تمرير</b><span>كبسة قصيرة للقريب، وطويلة كورة عالية. وعالجناح بترفعها لقدام المرمى</span><b>بينية</b><span>بتمرّر بالمساحة قدام زميلك وهو راكض</span><b>تسديد</b><span>كل ما طوّلت الكبسة بتقوى وبتعلى. الأحمر بيطيّرها فوق العارضة</span><b>سرعة</b><span>كبسة مستمرة للركض، وكبستين ورا بعض لتدفش الكورة وتسبق المدافع</span><b>بدون كورة</b><span>ضغط: بيلاحق ويفتك. بدّل: لاعب أقرب. زحلقة: بس إذا متأكد، لأنها ممكن تصير خطأ</span><b>سوا</b><span>كل تمريرة بين حمود ولولو بتعبّي "التفاهم"، ولما يكمل بتطلع تسديدة الثنائي</span></div>${gh?"":'<p class="sub">كيبورد: الأسهم، J تمرير، K بينية، L تسديد، Shift سرعة</p>'}<button class="b p" id="x"><span>تمام</span></button>`),St("#x").onclick=Tl(i===!0)}function bh(i){ar(`<h2>الإعدادات</h2><div class="ln" style="margin:10px 0"><span>الرسم</span>${["خفيف","متوسط","عالي"].map((t,e)=>`<button class="ch ${e===ui?"me":""}" data-g="${e}">${t}</button>`).join("")}</div><div class="ln" style="margin:10px 0"><span>الكاميرا</span>${[[.76,"قريبة"],[.88,"عادية"],[1.08,"بعيدة"]].map(([t,e])=>`<button class="ch ${t===me.zoom?"me":""}" data-z="${t}">${e}</button>`).join("")}</div><p class="sub">تغيير الرسم بيعيد فتح اللعبة.${Ut.fps?" السرعة هلأ "+Math.round(Ut.fps)+" صورة بالثانية.":""}</p><button class="b p" id="x"><span>تمام</span></button>`),St("#x").onclick=Tl(i===!0),document.querySelectorAll("[data-g]").forEach(t=>t.onclick=()=>{+t.dataset.g!==ui&&(R&&cn()&&te.send("quit",1),me.set("koora_g",t.dataset.g),or(),location.reload())}),document.querySelectorAll("[data-z]").forEach(t=>t.onclick=()=>{me.zoom=+t.dataset.z,me.set("koora_z",me.zoom),bh(i)})}me.zoom=+(me.get("koora_z")||.88);function md(){let i=R.m,t=Sh(i),e=i.S,n=R.c,s=n.mode==="vs",r=n.round!==void 0;R.over=!0,R.res||me.set("koora_n",+(me.get("koora_n")||0)+1);let a=e[0].poss+e[1].poss||1,o="",l=t===R.myTeam;s?o=t<0?"تعادل!":t?"لولو كسبت":"حمود كسب":r?o=t===0?n.round===2?"الكاس إلكم!":"تأهلتوا على "+Zr[n.round+1]:"خسرتوا هالمرة":o=t<0?"تعادل":l?"فوز!":"خسارة",R.res||(R.res=!0,s&&R.host&&(async()=>{let h=await te.load("koora/stats")||{h:0,l:0,d:0};t<0?h.d++:h[t?"l":"h"]++,h.last={sc:i.sc,bet:n.bet,at:Date.now()},qi=h,te.save("koora/stats",h),te.send("st",h)})(),r&&t===0&&(Kt.round++,Kt.round>2&&(Kt.won=(Kt.won||0)+1),ud()));let c=(h,u,d,m=_=>_)=>{let _=u+d||1;return`<div class="st"><b>${m(u)}</b><u class="l"><i style="width:${u/_*100}%;background:var(--A)"></i></u><span>${h}</span><u><i style="width:${d/_*100}%;background:var(--B)"></i></u><b>${m(d)}</b></div>`},f=h=>(i.G||[]).filter(u=>u[0]===h).map(u=>`${vs(R.R[u[1]].name)} ${u[2]}'${u[3]?" (عكسي)":""}`).join("، ");St("#end").innerHTML=`<div><h2>${o}</h2><div class="r"><span>${R.A.name}</span><b>${i.sc[0]} - ${i.sc[1]}</b><span>${R.B.name}</span></div>${i.pens?`<p class="sub" style="margin:0">بركلات الترجيح ${i.pens.s[0].filter(h=>h).length} - ${i.pens.s[1].filter(h=>h).length}</p>`:""}<div class="gl"><span dir="rtl">${f(0)}</span><span dir="rtl">${f(1)}</span></div>${s&&n.bet&&t>=0?`<div id="bet2">${t?"على حمود":"على لولو"}: ${vs(n.bet)}</div>`:""}
  ${c("الاستحواذ",Math.round(e[0].poss/a*100),Math.round(e[1].poss/a*100),h=>h+"%")}${c("تسديدات",e[0].shots,e[1].shots)}${c("عالمرمى",e[0].on,e[1].on)}${c("تمريرات صح",e[0].ok,e[1].ok)}${c("تصدّيات",e[0].saves,e[1].saves)}<div class="ft" style="max-width:460px;margin:10px auto 0"><button class="b" id="hm">القائمة</button><button class="b p" id="ag"><span>${r?t===0?n.round===2?"كاس جديد":"الدور الجاي":_n("جرّب","جرّبي")+" كمان مرة":"كمان ماتش"}</span></button></div></div>`,xn="end",ae("#end",!0),St("#hm").onclick=()=>{cn()&&te.send("again",1),vn("menu")},St("#ag").onclick=()=>{cn()&&te.send("again",1),r&&Kt.round>2&&(Kt={team:-1,round:0,opp:[],hard:!0,won:Kt.won}),st.ready={h:0,l:0},vn("set")}}var qf=0,gd=bl;function xd(i){gl>0&&(gl-=i,gl<=0&&or());let t=.12,e=.12,n=.12,s=.1;if(R&&(xn==="match"||xn==="end")){let a=cn()&&xn==="match"&&R.intro>90&&(!te.online()||!R.host&&R.got&&performance.now()/1e3-R.got>3&&!Ci);a!==R.wt&&(R.wt=a,a?Ve("النت مقطوع","بنستنى "+Ri[Yn()],9e5):St("#cap").classList.remove("on")),!Ci&&!(a&&R.host)||!R.host&&!Ci?Wf(i):Ut.render(0);let o=R&&R.m;if(o&&o.bv){R.exc=Math.max(0,(R.exc||0)-i*.45);let l=Math.abs(ze[110]);t=.16+Rn((l-22)/40,0,.3)+Rn(R.exc,0,1)*.4;let c=o.dir[0]>0?0:1,f=o.ph==="goal"||o.ph==="replay"?o.sct:o.ph==="full"?Sh(o):-1;e=f===c?.95:f>=0?.03:t,n=f===1-c?.95:f>=0?.03:t,s=o.ph==="play"?.13:.2}}else xn!=="load"&&Sv(i);let r=Ut.S.crowdU.uMood.value;r.x+=(e-r.x)*Math.min(1,i*3),r.y+=(n-r.y)*Math.min(1,i*3),Ut.S.adM.uniforms.uF.value+=((R&&R.m&&R.m.ph==="goal"?1:0)-Ut.S.adM.uniforms.uF.value)*Math.min(1,i*5),ie.mood(R?.28+t*.5:.14,R?s:.05)}function vd(i){if(requestAnimationFrame(vd),gd)return;let t=Math.min(.1,(i-qf)/1e3||.016);qf=i,xd(t)}var Yf=0,uh=0;setInterval(()=>{if(Ut.fps&&R&&gl<=0){if(Ut.fps<26&&Ut.pr<=.75&&Ut.squad.shadowN>0){if(++uh>3){uh=0,Ut.squad.shadowN=0;for(let i in Ut.squad.batches)i.endsWith("S")&&Ut.squad.batches[i].sh.forEach(t=>t.removeFromParent());Ut.squad.batches=Object.fromEntries(Object.entries(Ut.squad.batches).filter(([i])=>!i.endsWith("S")))}}else uh=0;Yf||(Yf=1,window.__diag("koora","fps "+Math.round(Ut.fps)+" pr "+Ut.pr.toFixed(2)+" lvl "+ui+(te&&te.direct()?" p2p":"")))}},3e3);async function Cv(){Jf();let i=0,t=()=>{St("#ld b").style.width=Math.min(100,++i/13*100)+"%"};me.get("koora_mute")&&(ie.mute(!0),St("#muw").style.display="none");try{await Promise.all([Ut.load("assets/",t),Promise.all(["600","800"].flatMap(e=>[document.fonts.load(e+" 40px Changa","حمود"),document.fonts.load(e+" 40px Changa","10")])).then(t)])}catch(e){throw St("#ldm").textContent="ما قدرنا نحمّل ملفات اللعبة. تأكد من النت وافتحها من جديد.",window.__diag("koora-err","load "+e.message),e}ie.prep("assets/"),Xi&&window.supabase&&(te=new pl(Xi,pe,{msg:Xf,online:(e,n,s)=>{R&&e&&cn()&&s.cid!==R.cid&&(R.cid?(R.cid=s.cid,R.host&&!R.over?te.send("go",{...R.c,r:1}):!R.host&&!R.over&&(Ve("انقطع الماتش","",2500),ae("#pop",!1),Ci=!1,vn("menu"))):R.cid=s.cid),xn==="menu"?Ml():xn==="set"&&(e||(st.ready[Yn()]=0),document.activeElement!==St("#bet")&&ta(),e&&!n&&Sl())}}),te.load("koora/stats").then(e=>{e&&(qi=e,xn==="menu"&&Ml())})),ae("#ld",!1),Xi&&!uv?(vn("menu"),ar('<h2>مين معنا؟</h2><button class="b" data-w="h"><span>حمود</span></button><button class="b" data-w="l"><span>لولو</span></button>'),document.querySelectorAll("[data-w]").forEach(e=>e.onclick=()=>{me.set("mk_me",e.dataset.w),location.reload()})):(vn("menu"),!me.get("koora_tr")&&!bl&&(me.set("koora_tr",1),ar(`<h2>أول مرة؟</h2><p class="sub">خمس خطوات قصيرة بتعلّمك الأزرار.</p><button class="b p" id="x1"><span>${_n("ابدأ","ابدئي")} التدريب</span></button><button class="b" id="x"><span>بعدين</span></button>`),St("#x").onclick=Tl(),St("#x1").onclick=()=>{ae("#pop",!1),ie.unlock(),fh()})),requestAnimationFrame(vd),window.__k={view:Ut,get M(){return R},cfg:st,begin:lr,plan:ea,tick:xd,screen:vn,setMode:hd,got:Xf,get net(){return te},out:ze,inp:Te,emit:Kr,press:vh,rel:_h,get scr(){return xn},endScreen:md,train:fh,run:e=>{gd=!e},meta:Il,set cup(e){Kt=e},get cup(){return Kt}},window.__ready=1}Cv();})();
