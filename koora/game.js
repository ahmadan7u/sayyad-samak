(()=>{var Kd=Object.defineProperty;var Zd=(i,t,e)=>t in i?Kd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var lu=(i,t,e)=>Zd(i,typeof t!="symbol"?t+"":t,e);var on=.016666666666666666,ut=52.5,Ne=34,ti=3.66,yr=2.44,_n=.11,Sr=["","shot","shotM","pass","passM","drive","driveM","jump","fall","slide","dive","diveM","high","gkcatch","throwin","win","knees","sad","lift","arms","stand","spin","step","stepM","drag","diveL","diveLM","diveH","diveHM","trap"];var Jd={shot:.93,pass:.9,drive:.86,jump:1.1,fall:1.85,slide:1.6,dive:1.9,diveL:1.9,diveH:1.9,high:.75,gkcatch:.5,throwin:.85,spin:.56,step:.42,drag:.46,trap:.32},ba={spin:.56,step:.42,stepM:.42,drag:.46,trap:.32},Mr={shot:.345,pass:.3,drive:.3,throwin:.64},ql={shot:[.58,.5],pass:[.62,.48],drive:[.58,.56]},$l=[[-50,-46,0,"G"],[-37,14,-24,"D"],[-41,2,-8,"D"],[-41,2,8,"D"],[-37,14,24,"D"],[-30,17,0,"M"],[-26,30,-13,"M"],[-26,30,13,"M"],[-12,42,-25,"F"],[-6,44,0,"F"],[-12,42,25,"F"]],Gn=["G","FB","CB","CB","FB","DM","CM","CM","W","ST","W"],jl=["G","CB","FB","DM","CM","W","ST"],jd={G:[48,30,58,45,32,74,81],CB:[63,42,64,57,83,83,0],FB:[82,52,72,72,75,70,0],DM:[68,62,78,72,78,79,0],CM:[72,74,84,80,62,68,0],W:[89,76,75,85,40,60,0],ST:[81,86,67,78,36,79,0]};function Ql(i,t,e=0){return jd[i].map((n,s)=>n?Math.round(Math.max(30,Math.min(95,n+e+(t()-.5)*13))):0)}var tc={h:[90,91,84,90,52,80,0],l:[92,88,90,92,50,74,0]},Qd={G:[0,0,1,0,0,2,9],CB:[2,0,1.5,.5,6,4,0],FB:[3,.3,2,2,4,2,0],DM:[1,.7,3,2,4,3,0],CM:[1.5,2,4,3,1.5,1.5,0],W:[3,2.5,2,4,.2,.8,0],ST:[2.5,5,1,2.5,.2,2,0]},ec=(i,t)=>{let e=Qd[t],n=0,s=0;return e.forEach((r,a)=>{n+=r*i[a],s+=r}),Math.round(n/s)},Yl=[{think:.5,pass:1.1,shot:1.4,tackle:.24,press:1,gk:2,run:.9,bold:.45,react:.34,dive:.78,mark:.16,steal:.5},{think:.36,pass:.75,shot:1.05,tackle:.4,press:1,gk:1.6,run:.96,bold:.86,react:.26,dive:.94,mark:.26,steal:.62},{think:.3,pass:.7,shot:.95,tackle:.38,press:2,gk:1.45,run:1,bold:.92,react:.235,dive:.97,mark:.38,steal:.74},{think:.2,pass:.42,shot:.6,tackle:.6,press:2,gk:1.05,run:1.04,bold:1,react:.215,dive:1,mark:.5,steal:.82}],ya=i=>Math.max(.62,Math.min(1.45,i<1.7?.85+(i-.35)*.2:1.1+(i-1.7)*.085))/.95,k=Math.hypot,At=(i,t,e)=>i<t?t:i>e?e:i,Ke=i=>Math.atan2(Math.sin(i),Math.cos(i));function Rs(i,t){let e=k(i.vx,i.vy,i.vz);if(i.y>_n+.02||i.vy>.6){let s=.0095*e;if(i.vx-=i.vx*s*t,i.vz-=i.vz*s*t,i.vy-=(i.vy*s+9.81)*t,i.cur){let r=k(i.vx,i.vz)||1,a=i.cur*r*t,o=i.vx;i.vx+=-i.vz/r*a,i.vz+=o/r*a}}else{let s=k(i.vx,i.vz);if(s>0){let r=Math.max(0,s-(1+.22*s)*t)/s;i.vx*=r,i.vz*=r}i.cur=0,i.y=_n,i.vy=0}i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let n=0;return i.y<_n&&(i.y=_n,i.vy<-1.1?(n=-i.vy,i.vy*=-.56,i.vx*=.8,i.vz*=.8,i.cur*=.4):i.vy=0),n}var cu=i=>i/.22-Math.log(1+.22*i)/.0484;function Jl(i,t){let e=t,n=40,s=i+cu(t);for(let r=0;r<18;r++){let a=(e+n)/2;cu(a)<s?e=a:n=a}return e}var Kl=[],br=[0];for(let i=0;i<=70;i++)Kl.push(Jl(i,5.4)),i&&br.push(br[i-1]+2/(Kl[i]+Kl[i-1]));var Zl=i=>{i=At(i,0,69.9);let t=Math.floor(i);return br[t]+(br[t+1]-br[t])*(i-t)};function Mi(i,t,e,n,s,r=0){let a=(t-i.x)/s,o=(e-i.y)/s+4.905*s,l=(n-i.z)/s;for(let c=0;c<5;c++){let f={x:i.x,y:i.y+50,z:i.z,vx:a,vy:o,vz:l,cur:r},h=Math.max(4,Math.round(s/.025)),u=s/h;for(let d=0;d<h;d++)Rs(f,u);a+=(t-f.x)/s,o+=(e+50-f.y)/s,l+=(n-f.z)/s}return{vx:a,vy:o,vz:l,cur:r}}var Ma=class{constructor(t){lu(this,"chase",[-1,-1]);this.cfg=t,this.r=t.rng||Math.random,this.t=0,this.clock=0,this.halfN=0,this.score=[0,0],this.dir=[1,-1],this.ph="intro",this.pt=0,this.kind="kickoff",this.kt=0,this.taker=-1,this.evs=[],this.evn=0,this.poss=0,this.duo=0,this.duoOn=!1,this.pens=null,this.scorer=-1,this.scorT=0,this.assist=-1,this.extra=0,this.b={x:0,y:_n,z:0,vx:0,vy:0,vz:0,cur:0},this.own=-1,this.hands=!1,this.last=0,this.lastK=null,this.shot=null,this.path=[],this.pathT=-1,this.off=null,this.goals=[],this.stats=[0,1].map(()=>({poss:0,shots:0,on:0,pass:0,ok:0,corners:0,fouls:0,saves:0,tackles:0})),this.subs=[0,0],this.pend=[[],[]],this.tac=[t.teams[0].tac||0,t.teams[1].tac||0],this.reds=[0,0],this.sq=t.teams.map((e,n)=>(e.sq||[...Gn,...jl].map((s,r)=>{let a=t.humans.find(o=>o.team===n&&(o.cap===void 0?9:o.cap)===r);return{pos:s,a:a?tc[a.id==="l"?"l":"h"]:Ql(s,this.r)}})).map(s=>({pos:s.pos,a:s.a,used:!1,fit:1,yel:0}))),this.ord=t.teams.map(e=>e.ord&&e.ord.length===11?e.ord.slice():[0,1,2,3,4,5,6,7,8,9,10]),this.P=[];for(let e=0;e<22;e++){let n=e<11?0:1,s=e%11,r=$l[s][3];this.P.push({i:e,team:n,k:s,role:r,x:0,z:0,vx:0,vz:0,h:0,act:"",at:0,stam:1,busy:0,cool:0,noball:0,tx:0,tz:0,ts:1,th:null,nx:this.r()*.4,run:0,kick:null,buf:null,yel:0,fc:0,bal:1,tkc:0,foot:this.r()<.2?-1:1}),this.wear(this.P[e],this.ord[n][s])}this.H=t.humans.map(e=>({id:e.id,team:e.team,cap:e.cap===void 0?9:e.cap,c:e.team*11+(e.cap===void 0?9:e.cap),x:0,z:0,s:!1,pr:!1,seen:0,q:[],idle:0,sw:0}));for(let e of this.H){let n=this.P[e.c];n.star=!0}this.setup("kickoff",this.first=this.r()<.5?0:1,0,0),this.ph="intro",this.pt=0}ev(t,e){this.evs.push([++this.evn,t,e]),this.evs.length>14&&this.evs.shift()}input(t,e){let n=this.H.find(r=>r.id===t);if(!n)return;n.x=At(+e.x||0,-1,1),n.z=At(+e.z||0,-1,1);let s=k(n.x,n.z);if(s>1&&(n.x/=s,n.z/=s),n.s=!!e.s,n.pr=+e.p||0,e.e)for(let r of e.e)r[0]>n.seen&&(n.seen=r[0],n.q.push(r))}human(t){for(let e of this.H)if(e.c===t)return e;return null}diff(t){return Yl[this.cfg.teams[t].diff]}aiTeam(t){return!this.H.some(e=>e.team===t)}top(t){let e=this.aiTeam(t.team)?this.diff(t.team).run:1;return(6+t.pace*1.4)*e*(.85+.15*t.stam)*(.9+.1*t.fit)}wear(t,e){let n=this.sq[t.team][e],s=a=>At((a-48)/45,.02,1),r=n.a;t.who=e,n.used=!0,t.pace=s(r[0]),t.sh=s(r[1]),t.pa=s(r[2]),t.dr=s(r[3]),t.tk=s(r[4]),t.ph=s(r[5]),t.rf=s(r[6]),t.jm=.9+t.ph*.2,t.fit=n.fit,t.stam=Math.min(1,.5+n.fit*.5),t.yel=n.yel,t.fc=n.fc||0}order(t,e,n){let s=this.P,r=s[t*11+e];if(!r||r.out)return!1;let a=this.pend[t],o=l=>this.H.some(c=>c.team===t&&c.cap===l);if(n>=100){let l=n-100,c=this.sq[t][l];if(!c||c.used||o(e)||Gn[e]==="G"!=(c.pos==="G"))return!1;let f=a.findIndex(h=>h[1]===n||h[0]===e&&h[1]>=100);if(f>=0&&a.splice(f,1),this.subs[t]+a.filter(h=>h[1]>=100).length>=5)return!1;a.push([e,n])}else{if(e===n||!e||!n||o(e)||o(n)||s[t*11+n].out)return!1;a.push([e,n])}return!0}swapIn(){for(let t of[0,1])for(let[e,n]of this.pend[t].splice(0)){let s=this.P[t*11+e];if(s.out)continue;let r=a=>{let o=this.sq[t][a.who];o.fit=a.fit,o.yel=a.yel,o.fc=a.fc};if(n>=100){if(this.sq[t][n-100].used||this.subs[t]>=5)continue;r(s);let a=s.who;this.wear(s,n-100),this.subs[t]++,this.ev("sub",s.i*1e4+a*100+s.who)}else{let a=this.P[t*11+n];if(a.out)continue;r(s),r(a);let o=s.who;this.wear(s,a.who),this.wear(a,o)}}}coach(){let t=this.min();if(!(t<55||this.pens))for(let e of[0,1]){if(!this.aiTeam(e)||this.subs[e]>(t<65?0:t<75?2:4))continue;let n=this.P.filter(r=>r.team===e&&r.k&&!r.out).map(r=>[r.fit-(r.yel?.12:0),r]).sort((r,a)=>r[0]-a[0]),s=0;for(let[r,a]of n){if(s>=2||r>.74)break;let o=this.sq[e].findIndex(l=>!l.used&&(l.pos===Gn[a.k]||l.pos==={DM:"CM",CM:"DM",W:"ST",ST:"W",CB:"FB",FB:"CB"}[Gn[a.k]]));o>=0&&this.order(e,a.k,100+o)&&s++}}}bench(){for(let t of this.P)t.out&&(t.x=0,t.z=72+t.k,t.vx=t.vz=t.wx=t.wz=0,t.act="fall",t.at=0,t.kick=null,t.press=0,t.run=0,t.busy=1)}capOf(t){let e=this.P,n=t.team*11;if(e[n+t.cap].out){let s=this.H.filter(r=>r!==t&&r.team===t.team).map(r=>r.cap);for(let r of[9,8,10,6,7,5,4,1,2,3])if(!e[n+r].out&&!s.includes(r)){t.cap=r;break}}return t.cap}setup(t,e,n,s){this.kind=t,this.kt=0,this.ph="set",this.inNet=0,this.pt=0;let r=this.b;Object.assign(r,{x:n,y:_n,z:s,vx:0,vy:0,vz:0,cur:0}),this.own=-1,this.hands=!1,this.shot=null,this.off=null,this.poss=e,this.last=e,this.setTeam=e,this.rcv=-1,this.lastK=null,t!=="penalty"&&(this.coach(),this.swapIn());for(let h of this.H)this.capOf(h);let a=this.dir[e],o=this.P;for(let h of o){h.act="",h.at=0,h.kick=null,h.bal=1,h.buf=null,h.tc=null,h.sk=null,h.lunge=0,h.busy=0,h.noball=0,h.vx=h.vz=0,h.run=0,h.cool=0;let u=this.anchor(h,n,s,h.team===e);h.x=u[0],h.z=u[1],h.h=Math.atan2(n-h.x,s-h.z)}let l=-1,c=h=>{let u=-1,d=1e9;for(let m of o)if(m.team===e&&!m.out&&h(m)){let v=k(m.x-n,m.z-s);v<d&&(d=v,u=m.i)}return u},f=this.H.filter(h=>h.team===e);if(t==="kickoff"){for(let u of o){let d=$l[u.k],m=this.dir[u.team];if(u.x=m*(u.k===0?-48:Math.min(-1.2,d[0]*.62-(u.role==="F"?3:0))),u.z=d[2]*.95,u.team!==e&&k(u.x,u.z)<10){let v=k(u.x,u.z)||1;u.x=-Math.sqrt(Math.max(0,100-Math.min(99,u.z*u.z)))*m*-1*-1,Math.abs(u.z)<1&&(u.x=-m*10.2)}u.h=Math.atan2(-u.x,-u.z)}l=e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out),o[l].x=-a*.55,o[l].z=.3,o[l].h=Math.atan2(a,0);let h=o[e*11+(f.length>1?8:10)];h.x=-a*3.5,h.z=f.length>1?-6:6}else if(t==="throw"){l=c(u=>u.k!==0),o[l].x=n,o[l].z=Math.sign(s)*(Ne+.35),o[l].h=s>0?Math.PI:0,o[l].act="throwin",o[l].at=0;let h=o.filter(u=>u.team===e&&u.k&&!u.out&&u.i!==l).sort((u,d)=>k(u.x-n,u.z-s)-k(d.x-n,d.z-s));[[7,6],[-6,8],[2,13]].forEach((u,d)=>{h[d]&&(h[d].x=At(n+a*u[0],-50,50),h[d].z=s-Math.sign(s)*u[1])})}else if(t==="goalkick"){l=e*11,o[l].x=n-a*1.6,o[l].z=s,o[l].h=Math.atan2(a,0);for(let h of o)h.team!==e&&h.x*-a>34&&(h.x=-a*(32-this.r()*5)),h.team===e&&(h.k===2||h.k===3)&&(h.x=-a*42,h.z=h.k===2?-15:15)}else if(t==="corner"){l=c(p=>p.k!==0&&p.role!=="D"&&(f.length<2||!p.star));let h=Math.sign(s);o[l].x=n+a*.5,o[l].z=s+h*.7,o[l].h=Math.atan2(-a*.4,-h);let u=[[8,-3],[10.5,1.5],[6.5,3.5],[12,5],[15,-5],[19,2]],d=0;for(let p of[9,8,10,2,3,6,7]){let _=o[e*11+p];_.i===l||_.out||d>=u.length||(_.x=a*(ut-u[d][0]),_.z=u[d][1]*h,_.h=Math.atan2(0,h),d++)}let m=[[5,3.4],[5.5,0],[7,-3],[9.4,1.9],[6,4.4],[11,5],[14,-4],[17,3],[22,0],[32,-6]],v=0;for(let p=1;p<11;p++){let _=o[(1-e)*11+p];_.x=a*(ut-m[v][0]),_.z=m[v][1]*h,_.h=Math.atan2(0,h),v++}let g=o[(1-e)*11];g.x=a*(ut-1),g.z=-h*.4,g.h=Math.atan2(-a,h)}else if(t==="free"){l=c(m=>m.k!==0);let h=a*ut,u=k(h-n,s),d=Math.atan2(h-n,-s);if(f.length&&u<32){let m=f[Math.floor(this.r()*f.length)];l=e*11+m.cap}if(o[l].x=n-Math.sin(d)*2,o[l].z=s-Math.cos(d)*2+.4,o[l].h=d,u<31){let m=0;for(let v of[5,6,7,2]){let g=o[(1-e)*11+v],p=(m-1.5)*.62;g.x=n+Math.sin(d)*9.2+Math.cos(d)*p,g.z=s+Math.cos(d)*9.2-Math.sin(d)*p,g.h=d+Math.PI,g.wall=1.6,m++}}for(let m of o)if(m.team!==e&&!m.wall){let v=k(m.x-n,m.z-s);v<9.2&&(m.x=n+(m.x-n)/(v||1)*9.3,m.z=s+(m.z-s)/(v||1)*9.3)}}else if(t==="penalty"){l=this.pens?this.pens.tk:f.length?e*11+f[Math.floor(this.r()*f.length)].cap:e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out);let h=0;for(let u of o)if(u.i!==l){if(u.k===0&&u.team!==e){u.x=a*(ut-.35),u.z=0,u.h=Math.atan2(-a,0);continue}this.pens?(u.x=u.team===e?-4*a:4*a,u.z=-10+u.k*1.5,u.k===0&&(u.x=a*44,u.z=26),u.x=u.k===0?u.x:u.team?3:-3,u.z=-9+u.k*1.4,u.h=Math.atan2(a,0)):(u.x=a*(ut-17.5-h%4*1.7),u.z=-16+h++*1.65,k(u.x-n,u.z)<9.6&&(u.x=n-a*10),u.h=Math.atan2(a,0))}o[l].x=n-a*3.4,o[l].z=s+1.1,o[l].h=Math.atan2(a,-.3),this.keep=null,this.shot=null}for(let h of o)h.x=At(h.x,-ut-1,ut+1),h.z=At(h.z,-Ne-.8,Ne+.8);if(this.taker=l,f.length){let h=f.find(u=>u.c===l||u.team*11+u.cap===l)||f[Math.floor(this.r()*f.length)];h.c=l;for(let u of f)u!==h&&((u.c===l||o[u.c].k===0)&&(u.c=e*11+u.cap),u.c===l&&(u.c=this.free(u,n,s)))}for(let h of this.H)h.q.length=0,h.team!==e&&(h.c=t==="penalty"?h.team*11:this.free(h,n,s));if(t==="penalty"){let h=!1;for(let u of this.H)u.team!==e&&(h&&(u.c=u.team*11+u.cap),h=!0)}this.setX=n,this.setZ=s,this.bench()}free(t,e,n){let s=t.c,r=1e9;for(let a of this.P){if(a.team!==t.team||a.k===0||a.act==="fall"||this.H.some(l=>l!==t&&l.c===a.i))continue;let o=k(a.x-e,a.z-n);o<r&&(r=o,s=a.i)}return s}anchor(t,e,n,s){let r=$l[t.k],a=this.dir[t.team],o=e*a,l=At((o+ut)/(2*ut),0,1);if(t.k===0)return this.gkPos(t,e,n);let c=t.k,f=Math.sign(r[2]),h,u;if(s){let d=At(o-19,-40,6),m=f*n>4;c===2||c===3?(h=d,u=f*9.5+n*.14):c===1||c===4?(h=d+(m?13:5),u=f*(m?25:21)+n*.06):c===5?(h=Math.max(d+10,o-9),u=n*.22):t.role==="M"?(h=o+(m?6:3),u=f*13+n*.15,Math.abs(u-n)<6&&Math.abs(h-o)<7&&(h+=7)):c===9?(h=o+22,u=At(n*.22,-7,7)):(h=o+(m?17:19),u=f*(m?28.5:24)),h=At(h+this.tac[t.team]*(c<5?3:2),-44,c<5?20:47)}else{let d=At(o-18-At(o,0,30)*.35+this.tac[t.team]*4,-40,-3+this.tac[t.team]*3),m=At(n*.36,-11,11);t.role==="D"?(h=d,u=m+(c===2||c===3?f*5.2:f*17)):t.role==="M"?(h=d+(c===5?11:15),u=m*1.1+f*11.5):c===9?(h=Math.max(d+30,o-4),u=n*.25):(h=d+20,u=m*.8+f*22),t.role!=="F"&&(h=Math.min(h,Math.max(o+3,-44+(t.role==="M"?6:0)))),t.role==="D"&&(h=Math.max(h,-46))}return[At(h,-47,49)*a,At(u,-31,31)]}gkPos(t,e,n){let s=this.dir[t.team],r=-s*ut,a=e-r,o=k(a,n)||1,l=o>36?Math.min(6,2.4+(o-36)*.13):At(.7+o*.055,.9,2.4);return[r+a/o*l,At(n/o*l,-2.9,2.9)]}train(t,e,n,s){this.dir=[1,-1],this.setup("kickoff",0,0,0),this.ph="play",this.kind="open",this.taker=-1,this.tr={on:t,out:!1,goal:!1},this.off=null;for(let r of this.P){let a=t[r.i];r.vx=r.vz=0,a&&(r.x=a[0],r.z=a[1],r.h=a[2]||0,r.act="")}Object.assign(this.b,{x:e,z:n,y:_n,vx:0,vy:0,vz:0,cur:0}),this.own=s,this.poss=s>10?1:0,s>=0&&(this.P[s].gain=this.t),this.H[0].c=9,this.park()}park(){for(let t of this.P)this.tr.on[t.i]||(t.x=t.team?60:-60,t.z=0,t.vx=t.vz=0,t.act="fall",t.at=0,t.kick=null)}step(){if(this.tr&&(this.clock=0,this.park(),this.tr.out||this.tr.goal)){this.t+=on,this.move(on,!0),this.ballTick(on,!0);return}let t=on;this.t+=t,this.pt+=t,this.duoFx>0&&(this.duoFx-=t);let e=this.ph;if(e==="intro"){this.anims(t);return}if(e==="half"||e==="full"||e==="wait"){this.anims(t);return}if(e==="goal"){this.celebrate(t),this.ballTick(t,!0),this.pt>5.2&&(this.ph="replay",this.pt=0);return}if(e==="replay"){this.pt>9&&this.afterGoal();return}if(e==="dead"){this.move(t,!0),this.ballTick(t,!0),this.pt>this.deadT&&this.nextSet();return}if(e==="set"){this.kt+=t,this.setTick(t),this.kind!=="penalty"?(this.brains(t),this.move(t,!1,!0)):this.penMove(t);return}this.bench(),this.clock+=t;let n=this.stats;if(n[this.own>=0?this.P[this.own].team:this.poss].poss+=t,this.humans(t),this.brains(t),this.move(t),this.kicks(t),this.ballTick(t),this.contacts(t),this.ph==="play"&&this.kind!=="penalty"){let s=this.cfg.half;if(this.clock>=s*(this.halfN+1)){let r=this.dir[this.poss];(this.b.x*r<22&&!this.shot||this.clock>s*(this.halfN+1)+9)&&this.whistleHalf()}}else this.ph==="play"&&this.kind==="penalty"&&this.pens&&this.penWatch(t)}whistleHalf(){this.ev("whistle",2),this.halfN===0?(this.ph="half",this.pt=0):this.finish()}finish(){if(this.cfg.cup&&this.score[0]===this.score[1]&&!this.pens){this.startPens();return}this.ph="full",this.pt=0;let t=this.winner();for(let e of this.P)e.kick=null,e.vx=e.vz=0,e.act=t<0?"":e.team===t?"win":"sad",e.at=this.r();this.ev("full",t)}winner(){let[t,e]=this.score;return this.pens&&(t=this.pens.s[0].filter(n=>n).length,e=this.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1}second(){if(this.ph==="half"){for(let t of this.P)t.fit=Math.min(1,t.fit+.06);this.halfN=1,this.clock=this.cfg.half,this.dir=[-1,1],this.setup("kickoff",1-this.first,0,0)}}start(){this.ph==="intro"&&(this.setup("kickoff",this.first,0,0),this.ev("whistle",0))}skip(){(this.ph==="replay"||this.ph==="goal"&&this.pt>1.5)&&this.afterGoal()}afterGoal(){this.pens||(this.setup("kickoff",1-this.scorT,0,0),this.clock>=this.cfg.half*(this.halfN+1)&&this.whistleHalf())}dead(t,e,n,s,r=1.25){if(this.ph==="play"){if(this.tr){this.tr.out=!0;return}this.ph="dead",this.pt=0,this.deadT=r,this.next=[t,e,n,s],this.shot=null;for(let a of this.P)a.kick=null,a.buf=null;this.own>=0&&t!=="penalty"&&(this.own=-1),this.hands=!1}}nextSet(){if(this.gone>=0){let r=this.P[this.gone];this.gone=-1,r.out=!0,r.yel=2;for(let a of this.H)this.capOf(a),a.c===r.i&&(a.c=a.team*11+a.cap);this.bench()}let[t,e,n,s]=this.next;if(this.clock>=this.cfg.half*(this.halfN+1)&&t!=="penalty"&&t!=="free"&&t!=="corner"){this.whistleHalf();return}this.setup(t,e,n,s)}celebrate(t){let e=this.P[this.scorer],n=this.scorT;for(let s of this.P){if(s.act==="fall"||s.act.startsWith("dive")||s.act==="slide"||s.act==="high"){this.anim1(s,t),s.vx*=.92,s.vz*=.92,this.integ(s,t);continue}if(s.team===n&&e&&s.k)if(s===e){this.pt<.5&&(s.act="");let r=this.b.x>0?47:-47,a=(s.z>=0?1:-1)*30,o=k(r-s.x,a-s.z);if(this.pt<2.6&&o>3&&s.act!=="knees")this.steer(s,r,a,6.6,t);else{s.act!=="knees"&&s.act!=="win"&&(s.act=this.celK?"knees":"win",s.at=0,this.celK&&(s.h=Math.atan2(r-s.x,a-s.z)));let l=s.act==="knees"?.955:.85;s.vx*=l,s.vz*=l}}else k(e.x-s.x,e.z-s.z)>2.6+s.k*.22?this.steer(s,e.x,e.z,6,t):(s.vx*=.85,s.vz*=.85,s.act||(s.act="win",s.at=this.r()),s.h=Math.atan2(e.x-s.x,e.z-s.z));else this.pt>.4&&s.act!=="sad"&&(s.act="sad",s.at=this.r()*2),s.vx*=.9,s.vz*=.9;this.integ(s,t),this.anim1(s,t)}this.apart()}anims(t){for(let e of this.P)e.vx*=.9,e.vz*=.9,this.anim1(e,t)}anim1(t,e){if(!t.act)return;t.at+=e;let n=t.act.replace(/M$/,""),s=Jd[n];if(s&&t.at>=s){if(n.startsWith("dive")){let r=(t.act.endsWith("M")?-1:1)*1.05;t.x+=Math.cos(t.h)*r,t.z-=Math.sin(t.h)*r}t.act="",t.at=0}}steer(t,e,n,s,r){let a=e-t.x,o=n-t.z,l=k(a,o)||1,c=Math.min(s,l*3);this.accel(t,a/l*c,o/l*c,r)}accel(t,e,n,s){let r=k(t.vx,t.vz),a=k(e,n),o=t.ctl,l=(a<.3?o?11:9:o?a<5.5?12.5:11.5-r*.55:9.5-r*.4)*s,c=e-t.vx,f=n-t.vz,h=k(c,f),u=Math.min(l,h*(o?13:7)*s);h>u&&(c*=u/h,f*=u/h),t.vx+=c,t.vz+=f}integ(t,e){t.x+=t.vx*e,t.z+=t.vz*e,t.x=At(t.x,-ut-4,ut+4),t.z=At(t.z,-Ne-3.6,Ne+3.6)}face(t,e,n,s=11){let r=Ke(e-t.h);t.h=Ke(t.h+At(r,-s*n,s*n))}humans(t){let e=this.b,n=this.own>=0?this.P[this.own]:null;for(let s of this.H){s.sw-=t;let r=this.P[s.c],a=n&&n.team===s.team;if(a&&n.i!==s.c&&!this.human(n.i)&&!(n.k===0&&this.hands&&this.H.some(d=>d!==s&&d.team===s.team&&d.c===n.i))){let d=this.H.find(m=>m!==s&&m.team===s.team);(!d||k(r.x-n.x,r.z-n.z)<=k(this.P[d.c].x-n.x,this.P[d.c].z-n.z))&&(s.c=n.i,r=n)}if(!a&&r.k===0&&this.own!==r.i&&(s.c=this.free(s,e.x,e.z),r=this.P[s.c]),!a&&s.sw<0&&!this.shot){let d=k(r.x-e.x,r.z-e.z),m=this.P[this.free(s,e.x,e.z)],v=k(m.x-e.x,m.z-e.z);m!==r&&this.rcv!==r.i&&d>v+11&&!s.pr&&(s.c=m.i,s.sw=1.2,r=m)}let o=k(s.x,s.z);s.idle=o<.15?s.idle+t:0;for(let d of s.q)this.command(s,this.P[s.c],d);if(s.q.length=0,r=this.P[s.c],r.busy>0||r.act==="slide"||r.act==="fall")continue;let l=this.top(r),c=this.own===r.i,f=o<.15?0:(s.s?l:4.5)*Math.min(1,o+.1)*(c?s.s?.96:.97:1),h=0,u=0;if(o>.15&&(h=s.x/o,u=s.z/o),this.hands&&c&&(f=0),r.th=null,!c&&this.own<0&&(this.rcv===r.i||this.chase[r.team]===r.i)){let d=this.rcv===r.i?this.recv(r,h*f,u*f):this.meet(r);if(d){let m=d[0]-r.x,v=d[1]-r.z,g=k(m,v),p=g>.1?(m*h+v*u)/g:1,_=this.rcv===r.i&&d[2]<2;if(o<.15||_||p>.15&&g>.5){let S=o<.15||_?1:.65,M=Math.min(l,g<.4?0:Math.max(d[2]<.5?2.4:0,g/Math.max(.15,d[2])*1.12));h=h*(1-S)+(g>.1?m/g:0)*S,u=u*(1-S)+(g>.1?v/g:0)*S;let R=k(h,u)||1;h/=R,u/=R,f=o<.15?M:Math.max(M,f),g<1&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}}}if(r.lunge>0&&(r.lunge-=t),!a&&n&&r.lunge>0&&k(e.x-r.x,e.z-r.z)<2.4){let d=e.x+n.vx*.12-r.x,m=e.z+n.vz*.12-r.z,v=k(d,m)||1;h=d/v,u=m/v,f=Math.min(l,3+v*4),r.want=1,r.th=Math.atan2(d,m)}else if(!a&&s.pr&&n){let d=-this.dir[r.team]*ut,m=d-n.x,v=-n.z,g=k(m,v)||1,p=k(n.x-r.x,n.z-r.z),_=p>3.5?1.5:.6,S=e.x+n.vx*.22+m/g*_,M=e.z+n.vz*.22+v/g*_,R=S-r.x,w=M-r.z,x=k(R,w)||1,b=o<.15?1:.75;s.pr>1&&(r.stam=Math.max(0,r.stam-t*.02)),h=h*(1-b)+R/x*b,u=u*(1-b)+w/x*b,f=Math.min(l,Math.max(x*4,p>2.5?l:4)),r.want=1,p<3&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}else if(r.want=0,s.idle>.3&&this.ph==="play"&&!c&&this.rcv!==r.i&&this.chase[r.team]!==r.i&&r.gx!==void 0){let d=r.gx,m=r.gz,v=5.4;if(!a&&n&&n.k&&k(n.x-r.x,n.z-r.z)<14){let S=-this.dir[r.team]*ut,M=S-n.x,R=-n.z,w=k(M,R)||1;d=n.x+n.vx*.3+M/w*2.6,m=n.z+n.vz*.3+R/w*2.6,v=Math.min(l,6.6),r.th=Math.atan2(e.x-r.x,e.z-r.z)}let g=d-r.x,p=m-r.z,_=k(g,p)||1;h=g/_,u=p/_,f=_<.5?0:Math.min(v,.8+_*1.1)}if(c&&!this.hands){if((s.at=(s.at||0)-t)<=0){s.at=.1;let d=this.pick(r,o>.2?Math.atan2(s.x,s.z):r.h,10,!1);s.aim=d?d.i:-1;let m=k(this.dir[r.team]*ut-r.x,r.z);s.gz=m<34?this.aimShot(r,s.x,s.z):null,s.gs=m<34?this.spread(r,.5).s:0}}else s.gz=null,s.aim=this.rcv>=0&&this.P[this.rcv].team===s.team?this.rcv:-1;s.s&&f>6&&(r.stam=Math.max(0,r.stam-t*.035)),r.wx=h*f,r.wz=u*f,r.ctl=1}}command(t,e,n){let[,s,r=0]=n,a=this.b,o=this.own===e.i,l=o||this.own>=0&&this.P[this.own].team===t.team||this.own<0&&(this.rcv>=0?this.P[this.rcv].team===t.team:this.poss===t.team);if(s==="W"){if(this.own===e.i)return;let c=null,f=1e9;for(let h of this.P){if(h.team!==t.team||h.k===0||h.i===t.c||this.human(h.i)||h.act==="fall")continue;let u=-this.dir[h.team]*ut,d=k(h.x-a.x,h.z-a.z)-(Math.abs(h.x-u)<Math.abs(a.x-u)?3:0)+(h.i===t.prev&&t.sw>0?8:0);d<f&&(f=d,c=h)}c&&(t.prev=t.c,t.c=c.i,t.sw=1.6);return}if(s==="L"){e.busy<=0&&!e.act&&!o&&this.slide(e,t);return}if(s==="K"){o&&!this.hands&&e.busy<=0&&!e.kick&&this.skill(e,r>8?null:r);return}if(s==="G"){!o&&e.busy<=0&&!e.act&&(e.lunge=.38);return}if(o){if(e.kick||e.busy>0)return;this.humanKick(t,e,s,r);return}(l||k(e.x-a.x,e.z-a.z)<7)&&(e.buf={t:s,pw:r,x:t.x,z:t.z,at:this.t,h:t})}skill(t,e){if(this.t<(t.skT||0)||t.stam<.06)return!1;let n=this.b,s=e===null?0:Ke(e-t.h),r=k(t.vx,t.vz);if(t.skT=this.t+1.6,t.stam=Math.max(0,t.stam-.07),e!==null&&Math.abs(s)<.6)return n.vx=Math.sin(e)*12.5,n.vz=Math.cos(e)*12.5,this.own=-1,t.noball=.28,this.rcv=t.i,t.boost=.9,t.tc=null,this.pathT=-1,this.ev("touch",t.i),!0;let a=e===null?"spin":Math.abs(s)>2.3?"drag":s>0?"step":"stepM",o=ba[a],l=a==="spin"?t.h:a==="drag"?e:t.h+Math.sign(s)*Math.min(1.25,Math.abs(s)),c=a==="spin"?At(r,3.6,5.4):a==="drag"?3.2:At(r,4.2,6.2),f=a==="spin"?(this.r()<.5?-1:1)*.55:0;t.sk={k:a,t:0,T:o,h0:t.h,a:l,vx:t.vx,vz:t.vz,ex:Math.sin(l)*c,ez:Math.cos(l)*c,px:Math.cos(t.h)*f,pz:-Math.sin(t.h)*f},t.busy=o,t.act=a,t.at=0,t.th=null;let h=t.sk,u=t.x+(h.vx+h.ex)/2*o+h.px,d=t.z+(h.vz+h.ez)/2*o+h.pz;t.tc={sk:1,t:0,T:o,f:0,x0:n.x,z0:n.z,x1:u+Math.sin(l)*.5,z1:d+Math.cos(l)*.5,wx:h.ex,wz:h.ez};for(let m of this.P)if(m.team!==t.team&&m.k&&!m.act){let v=k(m.x-t.x,m.z-t.z);if(v<2.7&&v>.7&&Math.abs(Ke(Math.atan2(m.x-t.x,m.z-t.z)-h.h0))<1.2){let g=this.aiTeam(m.team)?this.diff(m.team).tackle:.5;this.r()>g*(v<1.1||v>2.3?1.5:.95)&&(m.cool=Math.max(m.cool,.7),m.busy=Math.max(m.busy,.3))}}return this.ev("skill",t.i),!0}humanKick(t,e,n,s){let r=t.x,a=t.z,o=k(r,a),l=o>.2?Math.atan2(r,a):e.h,c=this.dir[e.team];if(this.hands&&"SFHOU".includes(n)){this.loft(e,e.x+Math.sin(l)*1+c*48,At(e.z+Math.cos(l)*18,-28,28),-1);return}if(n==="S"||n==="F"||n==="H"){if(k(c*ut-e.x,e.z)>48){this.loft(e,e.x+Math.sin(l)*(24+s*26),e.z+Math.cos(l)*(24+s*26),-1);return}this.shoot(e,this.aimShot(e,r,a),s,!1,n);return}let f=e.x*c,h=f>30&&Math.abs(e.z)>14;if(n==="O"||n==="P"&&h&&s>.45){if(n==="O"&&(s=Math.max(s,.15)),h){this.cross(e,s);return}let d=this.pick(e,l,20+s*28,!0);d?this.loft(e,d.x+d.vx*1,d.z+d.vz*1,d.i):this.loft(e,e.x+Math.sin(l)*(18+s*26),e.z+Math.cos(l)*(18+s*26),-1);return}if(n==="T"||n==="U"){this.through(e,l,s,n==="U");return}let u=this.pick(e,l,10+s*26,!1);if(u)this.pass(e,u,0);else{let d=10+s*18;this.ground(e,e.x+Math.sin(l)*d,e.z+Math.cos(l)*d,-1,3)}}aimShot(t,e,n){if(Math.abs(n)>.3)return Math.sign(n)*(.62+.38*At((Math.abs(n)-.3)/.45,0,1));let s=this.P[(1-t.team)*11],r=this.dir[t.team]*ut,a=(s.x-t.x)/(r-t.x||1);return t.z+(s.z-t.z)/(a||1)>0?-.9:.9}safe(t,e,n,s,r){let a=s-e,o=r-n,l=k(a,o)||1,c=Zl(l),f=3;for(let h of this.P){if(h.team===t||h.act==="fall")continue;let u=h.x+h.vx*.2,d=h.z+h.vz*.2;if(k(u-e-a*.5,d-n-o*.5)>l*.5+14)continue;let m=Math.max(4,Math.min(9,Math.ceil(l/3)));for(let v=1;v<=m;v++){let g=v/m,p=Math.max(0,k(e+a*g-u,n+o*g-d)-.6)/6.4+.13-(c-Zl(l*(1-g)));p<f&&(f=p)}}return f}pick(t,e,n,s){let r=null,a=1e9;for(let o of this.P){if(o.team!==t.team||o===t||o.act==="fall"||o.k===0&&Math.abs(o.x-t.x)>25)continue;let l=o.x+o.vx*.35-t.x,c=o.z+o.vz*.35-t.z,f=k(l,c);if(f<2.5||f>62)continue;let h=Math.abs(Ke(Math.atan2(l,c)-e));if(h>(f<9?1:.75))continue;let u=9;for(let v of this.P)v.team!==t.team&&v.act!=="fall"&&(u=Math.min(u,k(v.x-o.x,v.z-o.z)));let d=s?1:this.safe(t.team,t.x,t.z,o.x+o.vx*.4,o.z+o.vz*.4),m=h*22+Math.abs(f-n)*(s?.8:.3)-(this.human(o.i)?3:0)+(this.isOff(o)?16:0)+(o.k===0?14:0)+(s?0:At(.25-d,0,.8)*14)+Math.max(0,3-u)*1.5;m<a&&(a=m,r=o)}return r}begin(t,e,n,s){let r=t.foot<0?"M":"";if(this.hands&&(this.hands=!1),t.act=e+r,t.at=Math.max(0,Mr[e]-n),t.kp=null,ql[e]&&this.own===t.i){let a=this.b,o=t.th===null||t.th===void 0?t.h:t.th,l=Math.min(.45,k(a.vx,a.vz)*n*.5),c=k(a.vx,a.vz)||1,f=a.x+a.vx/c*l,h=a.z+a.vz/c*l,u=t.foot<0?1:-1,d=Math.sin(o),m=Math.cos(o),[v,g]=ql[e],p=f-d*g-m*v*u,_=h-m*g+d*v*u,S=k(p-t.x,_-t.z);S/n>6.2&&(n+=Math.min(.16,S/6.2-n),t.at=Math.max(0,Mr[e]-n)),t.kp=[p,_,f,h]}t.kick={t:n,fn:s},t.busy=n+(e==="shot"?.34:.16),t.buf=null}err(t,e){let n=0;for(let a of this.P)if(a.team!==t.team){let o=k(a.x-t.x,a.z-t.z);o<2.6&&(n+=(2.6-o)/2.6)}let s=this.aiTeam(t.team)?this.diff(t.team).pass:.55;return(this.r()+this.r()+this.r()-1.5)/1.5*e*s*(1.35-t.pa)*(1+Math.min(1.5,n)*.7)}pass(t,e,n=0){this.faceTo(t,e.x,e.z),this.begin(t,"pass",.16,()=>{let s=e.x,r=e.z,a=0;for(let o=0;o<3;o++){let l=k(s-this.b.x,r-this.b.z);a=l/(Jl(l,5.4)*.74),s=At(e.x+e.vx*a*.8,-ut+1,ut-1),r=At(e.z+e.vz*a*.8,-Ne+1,Ne-1)}this.rollTo(t,s,r,e.i,5.4)})}ground(t,e,n,s,r){this.faceTo(t,e,n),this.begin(t,"pass",.16,()=>this.rollTo(t,e,n,s,r))}rollTo(t,e,n,s,r){let a=this.b,o=e-a.x,l=n-a.z,c=k(o,l)||1,f=Jl(c,r),h=Math.atan2(o,l)+this.err(t,.11);this.launch(t,{vx:Math.sin(h)*f,vy:c>16?.9:.2,vz:Math.cos(h)*f,cur:0},"pass",s),this.rx=a.x+Math.sin(h)*c,this.rz=a.z+Math.cos(h)*c}space(t,e,n){let s=this.dir[t.team],r=null;for(let a of[5,8,11,15,19]){let o=e.x+s*a,l=e.z+e.vz*.4-Math.sign(e.z)*(Math.abs(e.z)>12?a*.18:0);if(o*s>ut-6||Math.abs(l)>Ne-2)continue;let c=k(o-t.x,l-t.z);if(c>46)break;let f=.11+Math.max(0,Zl(c)*.92),h=Math.max(f,k(o-e.x,l-e.z)/7.1+.1),u=9;for(let g of this.P)g.team!==t.team&&g.act!=="fall"&&(u=Math.min(u,Math.max(0,k(o-g.x-g.vx*.3,l-g.z-g.vz*.3)-.8)/6.7+.3-h));let d=this.safe(t.team,t.x,t.z,o,l),m=Math.min(u,d+.15),v=Math.min(m,.5)-Math.abs(a-n)*.02;(!r||v>r.w)&&(r={x:o,z:l,v:m,w:v,L:a})}return r}through(t,e,n,s){let r=null,a=1e9,o=this.dir[t.team];for(let m of this.P){if(m.team!==t.team||m===t||m.k===0||m.act==="fall")continue;let v=8+n*10,g=m.x+o*v,p=m.z,_=g-t.x,S=p-t.z,M=k(_,S),R=Math.abs(Ke(Math.atan2(_,S)-e));if(R>.8||M>50)continue;let w=R*24+M*.15-m.x*o*.12+(this.isOff(m)?10:0);w<a&&(a=w,r=m)}if(!r){let m=14+n*16;this.ground(t,t.x+Math.sin(e)*m,t.z+Math.cos(e)*m,-1,2);return}let l=r,c=6.5+n*11,f=this.space(t,l,c),h=f?f.x:At(l.x+o*c+l.vx*.3,-ut+3,Math.abs(l.z)<14?ut-11.5:ut-5),u=f?f.z:At(l.z+l.vz*.5,-Ne+2,Ne-2),d=0;for(let m of this.P)m.team!==t.team&&this.lane(t.x,t.z,h,u,m.x,m.z)<1.4&&d++;l.run=2.2,s||d>0&&k(h-t.x,u-t.z)>20?this.loft(t,h,u,l.i):this.ground(t,h,u,l.i,2.6)}loft(t,e,n,s){this.faceTo(t,e,n),e=At(e,-ut+1.5,ut-1.5),n=At(n,-Ne+1.5,Ne-1.5),this.begin(t,"drive",.2,()=>{let r=this.b,a=k(e-r.x,n-r.z),o=this.err(t,.1),l=.62+a*.031,c=Math.cos(o),f=Math.sin(o),h=e-r.x,u=n-r.z,d=r.x+h*c+u*f,m=r.z+u*c-h*f;this.launch(t,Mi(r,d,.3,m,l),"loft",s),this.rx=d,this.rz=m})}cross(t,e){let n=this.dir[t.team],s=null,r=-1e9;for(let l of this.P){if(l.team!==t.team||l===t||l.k===0)continue;let c=l.x*n;if(c<32||Math.abs(l.z)>13)continue;let f=9;for(let u of this.P)u.team!==t.team&&u.k&&(f=Math.min(f,k(u.x-l.x,u.z-l.z)));let h=f+(c-34)*.25+(this.human(l.i)?4:0);h>r&&(r=h,s=l)}let a=s?At((s.x+s.vx*1)*n,36,ut-5.6)*n:n*(ut-9),o=s?At(s.z+s.vz*.8,-8,8):-Math.sign(t.z)*(2+e*4);this.faceTo(t,a,o),this.begin(t,"drive",.2,()=>{let l=this.b,c=k(a-l.x,o-l.z),f=this.err(t,2.2);this.launch(t,Mi(l,a+f*.6,1.75,o+f,.62+c*.027,0),"cross",s?s.i:-1),this.rx=a,this.rz=o})}shoot(t,e,n,s,r){let a=this.dir[t.team],o=this.b,l=k(a*ut-t.x,t.z);this.faceTo(t,a*ut,0);let c=()=>{let f=this.P[(1-t.team)*11],h=e;h===null&&(h=f.z>0?-.86:.86);let u=this.aiTeam(t.team),d=u?this.diff(t.team).shot:.92,m=this.duoOn&&!u&&this.duo>=1,v=()=>(this.r()+this.r()+this.r()-1.5)/1.5,g=this.spread(t,n,r,s,m),p=g.s*3,S=h*(ti-.62)*(r==="H"?.75:1)+v()*p,M=(s?.5+this.r()*1.2:r==="F"?.45+n*1.25:r==="H"?1+n*.9:.25+Math.pow(n,1.4)*1.5)+v()*p*.5+(s||r||m?0:Math.max(0,n-.85)*l*.11);M=Math.max(.12,M);let R=r==="H"?11.5+l*.16:r==="F"?17.5+n*5+t.sh*1.5:s?12+t.jm*3:(17+n*11.5+t.sh*4)*(m?1.15:1),w=r==="F"&&l>9?(h>0?1:-1)*a*.5:s||r==="H"||l<13?0:(h>0?1:-1)*a*(m?.5:.2)*(n<.75?1:.4),x=Mi(o,a*ut,M,S,k(a*ut-o.x,S-o.z)/R,w);this.stats[t.team].shots++,this.launch(t,x,m?"duo":"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:S,y:M,on:Math.abs(S)<ti&&M<yr,duo:m,done:!1,d0:l,why:g.why,scr:g.scr,react:this.diff(1-t.team)&&(this.aiTeam(1-t.team)?this.diff(1-t.team).react:u?.2:.3),e:v()},this.shot.on&&this.stats[t.team].on++,m&&(this.duo=0,this.duoOn=!1,this.duoFx=1.6)};s?c():this.begin(t,"shot",.25,c)}spread(t,e,n,s,r){let a=this.dir[t.team],o=this.b,l=k(a*ut-o.x,o.z),c=this.aiTeam(t.team),f=c?this.diff(t.team).shot:.95,h=0,u=0;for(let M of this.P)if(M.team!==t.team&&M.k&&!M.out){let R=k(M.x-t.x,M.z-t.z);R<2.2&&(h+=(2.2-R)/2.2),R>1&&M.act!=="fall"&&this.lane(o.x,o.z,a*ut,0,M.x,M.z)<.8&&u++}h=Math.min(1.4,h);let d=s?0:Math.max(0,Math.abs(Ke(Math.atan2(a*ut-t.x,-t.z)-t.h))-.5),m=Math.max(0,k(t.vx,t.vz)-5.5)*.1,v=t.sh*(.85+.15*t.fit),g=Math.pow(Math.max(0,(l-18)/12),1.4)*.85,p=Math.max(0,e-.8)*2.6,_=r?.4:f*(1+h*.6+d*.45+m)*(1+g)*(1+p)*(n==="F"?.78:s?1.7:1),S=g>.55?1:p>.3?2:h>.45?3:d>.6?4:v<.35?5:0;return{s:.046*(1.72-v)*_*l,why:S,scr:Math.min(2,u)}}launch(t,e,n,s){let r=this.b;Object.assign(r,{vx:e.vx,vy:e.vy,vz:e.vz,cur:e.cur||0}),r.y<_n+.03&&(r.y=_n+.03),this.own=-1,this.hands=!1,t.noball=.42,this.last=t.team,this.lastP=t.i,this.rcv=s,this.pathT=-1;let a=n!=="shot"&&n!=="duo"&&n!=="clear"&&n!=="touch";if(this.lastK={by:t.i,team:t.team,type:n,to:s,t:this.t,done:!a},a&&this.stats[t.team].pass++,this.off=null,a&&this.kind0!=="throw"&&this.kind0!=="corner"&&this.kind0!=="goalkick"){let l=[];for(let c of this.P)c.team===t.team&&c!==t&&this.isOff(c)&&l.push(c.i);l.length&&(this.off=l)}this.kind0=null,this.ev(n==="shot"||n==="duo"?n:n==="pass"?"pass":"kick",t.i);let o=this.human(t.i);o&&s>=0&&!this.human(s)&&(o.c=s,o.sw=.6)}isOff(t){if(this.tr)return!1;let e=this.dir[t.team],n=t.x*e;if(n<.5||n<this.b.x*e+.2)return!1;let s=-99,r=-99;for(let a of this.P)if(a.team!==t.team){let o=a.x*e;o>s?(r=s,s=o):o>r&&(r=o)}return n>r+.35}faceTo(t,e,n){t.th=Math.atan2(e-t.x,n-t.z)}kicks(t){for(let e of this.P)if(e.busy>0&&(e.busy-=t),e.noball>0&&(e.noball-=t),e.cool>0&&(e.cool-=t),e.boost>0&&(e.boost-=t),e.run>0&&(e.run-=t),e.wall>0&&(e.wall-=t),e.kick&&(e.kick.t-=t,e.th!==null&&e.th!==void 0&&this.face(e,e.th,t,Math.max(13,Math.abs(Ke(e.th-e.h))/Math.max(.05,e.kick.t))),e.kick.t<=0)){let n=e.kick;e.kick=null,this.own===e.i&&n.fn()}}slide(t,e){let n=this.b,s=e?k(e.x,e.z):0,r=.3,a=Math.atan2(n.x+n.vx*r-t.x,n.z+n.vz*r-t.z);if(s>.3){let l=Math.atan2(e.x,e.z);a=Math.abs(Ke(a-l))<.9?a:l}t.h=a,t.act="slide",t.at=0,t.busy=1.5,t.sl={hit:!1,foul:!1};let o=Math.max(7.6,Math.min(9,k(t.vx,t.vz)+1.5));t.vx=Math.sin(a)*o,t.vz=Math.cos(a)*o,this.ev("slide",t.i)}predict(){if(this.t-this.pathT<.1&&this.pathT>=0)return;this.pathT=this.t;let t={...this.b};this.path.length=0;for(let e=0;e<=50;e++){this.path.push([t.x,t.y,t.z]);for(let n=0;n<4;n++)Rs(t,.02)}for(let e of this.P)e.mt=null}meet(t){if(this.own>=0)return null;if((this.pathT<0||!this.path.length)&&this.predict(),t.mt&&t.mt[3]===this.pathT)return t.mt;let e=this.top(t)*.93,n=this.path,s=null;for(let r=0;r<n.length;r++){let[a,o,l]=n[r],c=r*.08;if(o>(t.k===0?2.3:1.7))continue;if(Math.abs(a)>ut+1||Math.abs(l)>Ne+1)break;if(Math.max(0,k(a-t.x-t.vx*.12,l-t.z-t.vz*.12)-.42)<=e*Math.max(0,c-.22)+.15){s=[a,l,c,this.pathT,o];break}}if(!s){let r=n[n.length-1];s=[At(r[0],-ut,ut),At(r[2],-Ne,Ne),4+k(r[0]-t.x,r[2]-t.z)/e,this.pathT,0]}return t.mt=s}recv(t,e,n){let s=this.meet(t);if(!s||s[4]>.6)return s;let r=this.path,a=this.top(t)*.9,o=s,l=1e9,c=this.P.filter(f=>f.team!==t.team&&f.act!=="fall");for(let f=Math.max(0,Math.floor(s[2]/.08));f<r.length;f++){let[h,u,d]=r[f],m=f*.08;if(Math.abs(h)>ut-1||Math.abs(d)>Ne-1||m>s[2]+1.8)break;if(u>.6)continue;let v=!0;for(let _ of c)if(k(h-_.x-_.vx*.3,d-_.z-_.vz*.3)-1<7*Math.max(0,m-.1)+.3){v=!1;break}if(!v)break;if(k(h-t.x,d-t.z)-.5>a*m)continue;let p=k(h-t.x-e*m,d-t.z-n*m)+m*.5;p<l&&(l=p,o=[h,d,m,s[3],u])}return o}lane(t,e,n,s,r,a){let o=n-t,l=s-e,c=o*o+l*l||1,f=At(((r-t)*o+(a-e)*l)/c,0,1);return k(t+o*f-r,e+l*f-a)+(f<.04?3:0)-f*1.2}brains(t){let e=this.b,n=this.P,s=this.own>=0?n[this.own]:null;if(this.own<0){this.predict();for(let r of[0,1]){let a=1e9,o=-1;for(let l of n)if(l.team===r&&l.act!=="fall"&&l.act!=="slide"&&(l.k||Math.abs(e.x+this.dir[r]*ut)<17)){let c=this.meet(l)[2]+(l.i===this.rcv?-.25:0)+(l.k===0?.15:0);c<a&&(a=c,o=l.i)}this.chase[r]=o,this["ct"+r]=a}}else this.chase=[-1,-1];if(s&&(this.poss=s.team),!this.mk||this.t-this.mk>.2){this.mk=this.t;for(let r of[0,1])this.plan(r,s)}for(let r of n){if(r.k===0){this.keeper(r,t);continue}if(this.human(r.i)&&this.ph==="play")continue;if(r.ctl=0,r.want=0,this.ph==="set"&&r.i===this.taker){r.wx=r.wz=0;continue}if(r.busy>0||r.act==="slide"||r.act==="fall"){r.wx=r.wz=0;continue}let a=this.aiTeam(r.team)?this.diff(r.team):Yl[2],o=this.top(r);if(s===r){this.carry(r,a,t,o);continue}if(this.own<0&&this.ph==="play"&&this.chase[r.team]===r.i&&!(this.rcv>=0&&this.rcv!==r.i&&n[this.rcv].team===r.team&&this.human(this.rcv))){let m=this.rcv===r.i?this.recv(r,r.run>0?this.dir[r.team]*5:0,0):this.meet(r),v=m[0]-r.x,g=m[1]-r.z,p=k(v,g)||1,_=m[2]>.5&&p<1.2,S=this.lastK;if(S&&S.team!==r.team&&this.t-S.t<a.react*2.2&&p>1.5)continue;let M=p<.25?0:Math.min(o,_?3:Math.max(4.5,p/Math.max(.12,m[2]-.05)*1.1));r.wx=v/p*M,r.wz=g/p*M,r.th=p<2?Math.atan2(e.x-r.x,e.z-r.z):null;continue}let l=r.gx,c=r.gz,f;if(r.press&&s){let m=-this.dir[r.team]*ut,v=m-s.x,g=-s.z,p=k(v,g)||1,_=r.press===1?.55:4.2;l=e.x+s.vx*.3+v/p*_,c=e.z+s.vz*.3+g/p*_,r.want=r.press===1?1:0}let h=l-r.x,u=c-r.z,d=k(h,u)||1;if(f=d<.6?0:r.hard>this.t&&r.press?Math.min(o,5+d*1.6):r.press===1?Math.min(o,s&&k(s.x-r.x,s.z-r.z)<2.2?Math.max(3.6,k(s.vx,s.vz)+1.2):9,3.5+d*1.6):r.run>0?o*.98:d>7?o*.9:Math.min(5.6,1.1+d*.85),r.wx=h/d*f,r.wz=u/d*f,r.th=d<3&&!r.run&&(f<.7||k(e.x-r.x,e.z-r.z)<9)||r.press===1&&d<2.5?Math.atan2(e.x-r.x,e.z-r.z):null,r.press===1&&s&&r.want&&this.aiTeam(r.team)&&r.cool<=0&&!r.act){let m=k(e.x-r.x,e.z-r.z);m<2.6&&m>1.3&&this.r()<t*.16*a.bold&&s.k&&(this.slide(r,null),r.cool=4)}}}plan(t,e){let n=this.P,s=this.b,r=this.dir[t],a=this.poss===t,o=this.aiTeam(t)?this.diff(t):Yl[2],l=n.filter(d=>d.team===t&&d.k),c=n.filter(d=>d.team!==t);for(let d of l)d.press=0;let f=this.lineX(t),h=0,u=99;for(let d of l)d.run>0&&h++;if(e)for(let d of c)u=Math.min(u,k(d.x-e.x,d.z-e.z));for(let d of l){let m=this.anchor(d,s.x,s.z,a),v=m[0]*r,g=m[1];if(a){if(d.run>0)v=Math.max(f-.9,s.x*r-1),g=d.z*.85,this.rcv===d.i&&(v=this.rx*r,g=this.rz);else{if(v=Math.min(v,Math.max(f-.9,s.x*r-1)),e&&e!==d){let p=Math.max(f-.9,s.x*r-1),_=-1e9,S=v,M=g;for(let R=-1;R<9;R++){let w=v,x=g;if(R<0){if(d.sx===void 0||(w=d.sx,x=d.sz,k(w-v,x-g)>6))continue}else if(R){let I=R*Math.PI/4;w+=Math.sin(I)*4,x+=Math.cos(I)*4}if(w=Math.min(w,p),Math.abs(x)>Ne-1.5)continue;let b=k(e.x-w*r,e.z-x),P=9;for(let I of c)I.k&&(P=Math.min(P,k(I.x-w*r,I.z-x)));for(let I of l)I!==d&&(P=Math.min(P,k(I.x-w*r,I.z-x)*.8+1));let A=Math.min(P,7)*.28-k(w-v,x-g)*.16+(R<0?.55:0)-Math.max(0,9-b)*.35;b>9&&b<19&&(A+=.45),b<28&&(A+=At(this.safe(t,s.x,s.z,w*r,x),-.3,.5)*2.2),A>_&&(_=A,S=w,M=x)}v=S,g=M,d.sx=S,d.sz=M}e&&!h&&u>1.6&&this.t>(this["rn"+t]||0)&&(d.role==="F"||d.k>5)&&d.x*r>f-14&&d.x*r<f&&s.x*r>-28&&s.x*r<f+4&&k(d.x-s.x,d.z-s.z)<34&&(d.run=1.8,h++,this["rn"+t]=this.t+2.6-o.bold*1.5)}if(s.x*r>30&&Math.abs(s.z)>13&&(d.k===9||d.k===7||d.k===6||(s.z>0?d.k===8:d.k===10))){let p={9:[8,-1.5],7:[13,3],6:[15,-4],8:[7,-5],10:[7,5]}[d.k];v=Math.min(ut-p[0],Math.max(f,s.x*r-1)),g=p[1]+Math.sin(this.t*.7+d.k)*2}}d.gx=At(v,-48,ut-3)*r,d.gz=At(g,-32.5,32.5)}if(!a){if(e){let g=-r*ut,p=l.filter(R=>!this.human(R.i)&&R.act!=="fall").map(R=>[k(R.x-s.x-e.vx*.4,R.z-s.z-e.vz*.4)+(Math.abs(R.x-g)>Math.abs(s.x-g)+1?5:0),R]).sort((R,w)=>R[0]-w[0]),_=this.H.some(R=>R.team===t&&k(n[R.c].x-s.x,n[R.c].z-s.z)<7),S=s.x*r>24&&!this.aiTeam(t)?0:1,M=this.H.some(R=>R.team===t&&R.pr>1);p[0]&&(S||M||p[0][0]<8)&&(p[0][1].press=M?1:_||!this.aiTeam(t)&&s.x*r>-30?2:1),M&&p[0]&&(p[0][1].hard=this.t+.4,p[1]&&p[1][0]<24&&(p[1][1].press=2,p[1][1].hard=this.t+.4)),p[1]&&p[1][0]<16&&o.press>1&&!_&&!M&&(p[1][1].press=2)}let d=new Set,m=-r*ut,v=c.filter(g=>g.k&&g!==e&&k(g.x-m,g.z)<36).sort((g,p)=>k(g.x-m,g.z)-k(p.x-m,p.z));for(let g of v.slice(0,6)){let p=null,_=8.5;for(let S of l){if(S.press||d.has(S.i)||S.role==="F"||this.human(S.i))continue;let M=k(S.gx-g.x,S.gz-g.z)*.6+k(S.x-g.x,S.z-g.z)*.4;M<_&&(_=M,p=S)}if(p){d.add(p.i);let S=m-g.x,M=-g.z,R=k(S,M)||1,w=1.3+Math.min(3,k(g.x-s.x,g.z-s.z)*.07),x=At(1.25-(k(g.x-m,g.z)-12)/24,.25,1),b=(this.aiTeam(t)?.35+o.mark:.8)*x;p.gx=p.gx*(1-b*.8)+(g.x+S/R*w+g.vx*.3)*b*.8,p.gz=p.gz*(1-b)+(g.z+M/R*w+g.vz*.3)*b}}}}lineX(t){let e=this.dir[t],n=-99,s=-99;for(let r of this.P)if(r.team!==t){let a=r.x*e;a>n?(s=n,n=a):a>s&&(s=a)}return Math.max(0,s)}carry(t,e,n,s){let r=this.b,a=this.dir[t.team],o=this.P;t.nx-=n;let l=t.x*a,c=k(ut-l,t.z),f=99,h=null;for(let m of o)if(m.team!==t.team){let v=k(m.x-t.x,m.z-t.z);v<f&&(f=v,h=m)}if(f<3&&t.nx>.14&&this.t-(t.gain||0)>.3&&(t.nx=Math.min(t.nx,.1+e.think*.3)),t.nx<=0&&!t.kick){t.nx=e.think*(.9+this.r()*.8),(t.hold===void 0||t.hold<this.t-6)&&(t.hold=this.t);let m=this.t-(t.gain||this.t);if(l>24&&c<29){let P=Math.abs(Math.atan2(ti+t.z,ut-l)+Math.atan2(ti-t.z,ut-l)),A=0;for(let N of o)N.team!==t.team&&N.k&&this.lane(t.x,t.z,a*ut,t.z*.2,N.x,N.z)<1.2&&A++;if(P*1.5+(c<12?.4:c<18?.2:0)-A*.16+(f<2?.08:0)+(t.sh-.6)*.2>.22+this.r()*.3*(1.6-e.bold)){this.shoot(t,this.r()<.75?null:this.r()*2-1,At(.4+c/60+this.r()*.2,0,.82),!1);return}}if(l>36&&Math.abs(t.z)>14&&(f<5||l>45)&&this.r()<.6){this.cross(t,.5);return}let v=null,g=-1e9;for(let P of o){if(P.team!==t.team||P===t||P.act==="fall")continue;let A=k(P.x-t.x,P.z-t.z);if(A<5||A>44||this.isOff(P)&&this.r()<.93)continue;let I=14;for(let V of o)V.team!==t.team&&(I=Math.min(I,k(V.x-P.x,V.z-P.z)));let N=this.safe(t.team,t.x,t.z,P.x+P.vx*.5,P.z+P.vz*.5),L=A>30||N<.06;if(L&&(A<18||I<4.5))continue;let F=L?1:1.6+N*5,O=P.x*a-l,H=O*(O<0?.075:.095)+Math.min(I,9)*.15+Math.min(F,4)*.16-A*.012-(P.k===0?1.1:0)-(L?2.5:0)+(P.x*a>30&&Math.abs(P.z)<16?1:0);H+=(this.r()-.5)*.8*(1.5-e.bold),H>g&&(g=H,v=[P,F,L])}let p=null;for(let P of o)P.team===t.team&&P.run>.5&&P.k&&!this.isOff(P)&&P.x*a>l-4&&k(P.x-t.x,P.z-t.z)<34&&(p=P);let _=p&&m>.35?this.space(t,p,9):null;if(_&&_.v>-.03){let P=Math.atan2(p.x+a*10-t.x,p.z-t.z);this.through(t,P,this.r()*.3);return}let S=h?((t.x-h.x)*(h.vx-t.vx)+(t.z-h.z)*(h.vz-t.vz))/(f||1):0,M=f-At(S,0,6)*.35,R=M<3.6?At(1-M/3.6,0,1):0,w=(m<.7&&M>2.4?-1.2:0)+.25+R*1.9+Math.min(1.2,m*.3)-(l<-20?-.3:0);if(v&&g+w>1.75+this.r()*.7){v[2]?this.loft(t,v[0].x+v[0].vx*.8,v[0].z+v[0].vz*.8,v[0].i):this.pass(t,v[0]);return}if(l<-34&&R>.4){this.loft(t,t.x+a*42,t.z*1.1+(this.r()-.5)*20,-1);return}let x=-1e9,b=0;for(let P=-4;P<=4;P++){let A=Math.atan2(a*(ut-l>8?ut-l:8),-t.z*(l>15?1:.25)),I=A+P*.38,N=Math.cos(P*.38)*2.1,L=t.x+Math.sin(I)*5,F=t.z+Math.cos(I)*5;(Math.abs(F)>Ne-1.5||Math.abs(L)>ut-1.5)&&(N-=3);for(let O of o)if(O.team!==t.team){let H=this.lane(t.x,t.z,L,F,O.x+O.vx*.3,O.z+O.vz*.3);H<3&&(N-=(3-H)*.85)}N-=Math.abs(Ke(I-t.h))*.25,N+=this.r()*.3,N>x&&(x=N,b=I)}t.da=b,t.ds=f>5||f>2.4&&h&&(h.x-t.x)*Math.sin(b)+(h.z-t.z)*Math.cos(b)<0?s*.9:5}if(!t.kick&&(!t.act||t.act==="trap")&&e.bold>.85&&f<2.3&&f>1.1&&h&&this.t>(t.skT||0)+2.5&&Math.abs(Ke(Math.atan2(h.x-t.x,h.z-t.z)-t.h))<.8&&this.r()<n*1.3*e.bold&&this.skill(t,this.r()<.25?null:t.h+(this.lane(t.x,t.z,t.x+Math.sin(t.h+1)*5,t.z+Math.cos(t.h+1)*5,h.x,h.z)>this.lane(t.x,t.z,t.x+Math.sin(t.h-1)*5,t.z+Math.cos(t.h-1)*5,h.x,h.z)?1.1:-1.1))||t.kick)return;let u=t.da===void 0?Math.atan2(a,0):t.da,d=t.ds||5;t.wx=Math.sin(u)*d,t.wz=Math.cos(u)*d,t.th=null}keeper(t,e){let n=this.b,s=this.dir[t.team],r=-s*ut,a=this.P,o=this.own>=0?a[this.own]:null,l=this.aiTeam(t.team)?this.diff(t.team):{gk:1.2,react:.22,dive:1};if(t.th=Math.atan2(n.x-t.x,n.z-t.z),t.ctl=0,t.want=0,t.act.startsWith("dive")||t.act==="high"||t.act==="fall"){t.wx=t.dvx||0,t.wz=t.dvz||0,t.at>.5&&(t.wx=t.wz=0);return}if(this.ph==="set"&&t.i===this.taker){t.wx=t.wz=0;return}if(o===t){if(t.wx=t.wz=0,this.human(t.i)&&this.t-t.gain<5)return;if(!t.kick&&this.t-t.gain>1.3){let p=null,_=-9;for(let S of a)if(S.team===t.team&&S.k){let M=20;for(let x of a)x.team!==t.team&&(M=Math.min(M,k(x.x-S.x,x.z-S.z)));let R=k(S.x-t.x,S.z-t.z);if(R>34)continue;let w=Math.min(M,12)-R*.1+this.r()*2;w>_&&(_=w,p=S)}p&&_>5?this.pass(t,p):this.loft(t,t.x+s*46,(this.r()-.5)*36,-1)}return}let c=this.shot;if(c&&c.team!==t.team&&!c.done&&this.own<0){c.t+=e;let p=this.kind==="penalty",_=n.vx*s;if(!p&&_<-2){let S=(n.x-t.x)/-n.vx;t.wx=0,t.wz=0;let M=Math.min(l.react*(1.3-.5*t.rf)*(c.duo?1.5:1)+(c.scr||0)*.05,.045+c.d0*.0114),R=c.t<M;if(S<0||R&&S>.13){t.vx*=.8,t.vz*=.8;return}let w={...n};for(let I=Math.min(120,Math.round(S/.02));I>0;I--)Rs(w,.02);let x={...w};for(let I=0;I<60&&Math.abs(x.x)<ut;I++)Rs(x,.02);let b=w.z-t.z;if(Math.abs(x.z)>ti+.9||x.y>yr+.5){t.wz=At(b,-1.5,1.5);return}let P=Math.abs(r-t.x);if(w.y>2.3&&P>1.1&&S>.3){let N=k(r-t.x,x.z-t.z)||1;t.wx=(r+s*.7-t.x)/N*4.8,t.wz=(x.z-t.z)/N*4.8;return}let A=Math.abs(b);if(S>.5){t.wz=Math.sign(b)*Math.min(2.3+t.rf*1.2,A/Math.max(.15,S-.15)*1.1);return}if(A<.6){t.wz=At(b/Math.max(S,.1),-3,3),S<.24&&(w.y>1.75?(t.act="high",t.at=.1,t.dvx=0,t.dvz=b/Math.max(.1,S)):S<.16&&(t.act="gkcatch",t.at=0));return}S<.46||A>1.6?(this.dive(t,b,S,w.y),R&&A>At(1.44-c.d0*.04,.88,1.14)*(.75+.35*t.rf)*(.55+.5*l.dive)&&(t.at=.08,t.done=c)):t.wz=Math.sign(b)*3;return}}if(this.kind==="penalty"&&(this.ph==="set"||this.shot))return;let f=(p,_)=>Math.abs(p-r)<15.5&&Math.abs(_)<19;if(this.own<0&&this.chase[t.team]===t.i&&this.ph==="play"){let p=this.meet(t);if(f(p[0],p[1])&&p[2]<this["ct"+(1-t.team)]-.1){let _=k(p[0]-t.x,p[1]-t.z)||1,S=Math.min(this.top(t),_/Math.max(.1,p[2])*1.2+1);t.wx=(p[0]-t.x)/_*S,t.wz=(p[1]-t.z)/_*S;return}}let[h,u]=this.gkPos(t,n.x,n.z);if(o&&o.team!==t.team&&Math.abs(o.x-r)<19&&Math.abs(o.z)<17){let p=0;for(let _ of a)_.team===t.team&&_.k&&Math.abs(_.x-r)<Math.abs(o.x-r)&&this.lane(o.x,o.z,r,0,_.x,_.z)<2.2&&p++;if(o.kick){t.wx=t.wz=0;return}if(!p){let _=k(n.x-r,n.z),S=Math.min(_-3.4,_<15?5.2:3.4);if(S>1&&(h=r+(n.x-r)/_*S,u=n.z/_*S),k(n.x-t.x,n.z-t.z)<2.6&&!t.act&&t.cool<=0){let M=n.z-t.z;t.cool=1.6,this.r()<.6/l.gk&&this.dive(t,M,.25,.3)}}}let d=h-t.x,m=u-t.z,v=k(d,m)||1,g=v<.2?0:Math.min(v>2.5?5.6:3.3,v*3);t.wx=d/v*g,t.wz=m/v*g}dive(t,e,n,s){t.h=Math.atan2(this.dir[t.team],0);let r=Math.sin(t.h)*-1*1,a=-Math.sin(t.h),o=Math.sign(e)===Math.sign(a)?1:-1;t.act=o>0?"dive":"diveM",t.at=Math.max(0,.34-n),t.dy=s;let l=this.aiTeam(t.team)?this.diff(t.team).dive:1;t.rch=l*(.84+.22*t.rf);{let f=s<.62?"L":s>1.62?"H":"";f&&(t.act="dive"+f+(o>0?"":"M"))}let c=Math.abs(e)-1.25*t.rch;t.dvz=Math.sign(e)*At(c/Math.max(.2,n),-1.2,3.1*t.rch),t.dvx=0,t.busy=1.5,t.dz=Math.sign(e),this.ev("dive",t.i)}move(t,e,n){for(let s of this.P){if(this.anim1(s,t),e&&(s.wx=s.vx*.9,s.wz=s.vz*.9),n&&s.i===this.taker){s.vx=s.vz=0;continue}if(this.own===s.i&&!this.hands&&!s.kick&&this.ph==="play"&&!e){let a=this.b,o=a.x+a.vx*.12-s.x,l=a.z+a.vz*.12-s.z,c=k(o,l),f=k(s.wx||0,s.wz||0);if(c>.72){let h=Math.max(5.2,f),u=Math.min(1,(c-.72)*2.2)*(s.tc&&k((s.wx||0)-s.tc.wx,(s.wz||0)-s.tc.wz)<1.5?.3:.85);s.wx=(s.wx||0)*(1-u)+o/c*h*u,s.wz=(s.wz||0)*(1-u)+l/c*h*u}}if(s.sk){let a=s.sk;if(this.own!==s.i||e)s.sk=null;else{a.t+=t;let o=Math.min(1,a.t/a.T),l=o*o*(3-2*o);s.vx=a.vx+(a.ex-a.vx)*o+a.px/a.T,s.vz=a.vz+(a.ez-a.vz)*o+a.pz/a.T,s.h=Ke(a.h0+(a.k==="spin"?Math.sign(a.px*Math.cos(a.h0)-a.pz*Math.sin(a.h0))*-6.2832*l:Ke(a.a-a.h0)*l)),this.integ(s,t),o>=1&&(s.sk=null,s.vx=a.ex,s.vz=a.ez,s.act===a.k&&(s.act="",s.at=0));continue}}if(s.act==="slide"){let a=s.at<.75?.982:.86;s.vx*=a,s.vz*=a}else if(s.act==="fall")s.vx*=.93,s.vz*=.93;else if(s.act.startsWith("dive")||s.act==="high")s.vx=s.wx||0,s.vz=s.wz||0;else if(s.wall>0)s.vx=s.vz=0;else if(s.kick&&s.kp&&!n){let a=Math.max(on,s.kick.t),o=(s.kp[0]-s.x)/a,l=(s.kp[1]-s.z)/a,c=k(o,l)||1,f=Math.min(1,8/c),h=Math.min(1,t*22+(a<.08?1:0));s.vx+=(o*f-s.vx)*h,s.vz+=(l*f-s.vz)*h}else if(s.busy>0&&(s.kick||s.act))s.vx*=.955,s.vz*=.955;else{let a=s.boost>0?1.12:1;n&&this.kind!=="kickoff"?this.accel(s,(s.wx||0)*.5,(s.wz||0)*.5,t):n?s.vx=s.vz=0:this.accel(s,(s.wx||0)*a,(s.wz||0)*a,t)}if(this.integ(s,t),s.k===0){let a=ut-.25;s.x=At(s.x,-a,a)}let r=k(s.vx,s.vz);s.fit=Math.max(.35,s.fit-(e||n?0:t/(2*this.cfg.half)*(.12+r*.066)*(1.3-s.ph*.5))),s.stam=Math.min(1,s.stam+t*(r<5.5?.018+.016*s.fit:-.004)),!(s.act==="slide"||s.act==="fall"||s.act.startsWith("dive"))&&(s.th!==null&&s.th!==void 0&&(r<5.6||s.kick)?this.face(s,s.th,t,8):r>.6&&this.face(s,Math.atan2(s.vx,s.vz),t,11.5-r*.6))}this.apart(),this.bench()}apart(){let t=this.P;for(let e=0;e<22;e++)for(let n=e+1;n<22;n++){let s=t[e],r=t[n],a=r.x-s.x,o=r.z-s.z,l=a*a+o*o;if(l>.42||l<1e-6||s.act==="slide"||r.act==="slide"||s.act==="fall"||r.act==="fall"||s.wall>0&&r.wall>0)continue;let c=Math.sqrt(l),f=(.65-c)*.5,h=s.i===this.own?.35:.5;s.x-=a/c*f*h*2,s.z-=o/c*f*h*2,r.x+=a/c*f*(1-h)*2,r.z+=o/c*f*(1-h)*2}}touch(t){let e=this.b,n=k(t.wx||0,t.wz||0),s=k(t.vx,t.vz),r=Math.max(0,k(e.vx,e.vz)-s-7),a=n>6||s>6.4;t.gp===void 0&&(t.gp=.97);let o=Math.abs((t.gp-.97+1.5)%1-.5)<.25?0:1,l,c,f,h,u={x:t.x,z:t.z,vx:t.vx,vz:t.vz,ctl:t.ctl};if(n<.6&&s<1.6){l=.2+Math.min(.15,r*.02),c=.6,f=.4,h=o?-.09:.09;let v=Math.round(l/on);for(let g=0;g<v;g++)this.accel(u,0,0,on),u.x+=u.vx*on,u.z+=u.vz*on;u.h=t.th!==null&&t.th!==void 0?t.th:t.h}else{let v=ya(Math.max(s,n*.75));t.gp=o?.46:.97;let g=a?o:1-o,p=((g?.46:.97)-t.gp+1)%1;p<.3&&(p+=1),l=Math.min(a?.56:.62,p/v),c=a?.6:.35,f=(a?.46+(1-t.dr)*.42:.38+(1-t.dr)*.1)+Math.min(.45,r*.04),h=g?-.1:.1;let _=Math.round(l/on);for(let S=0;S<_;S++)this.accel(u,t.wx||0,t.wz||0,on),u.x+=u.vx*on,u.z+=u.vz*on;u.h=k(u.vx,u.vz)>.5?Math.atan2(u.vx,u.vz):Math.atan2(t.wx,t.wz)}let d=Math.sin(u.h),m=Math.cos(u.h);t.tc={t:0,T:l,f:c,x0:e.x,z0:e.z,x1:u.x+d*f+m*h,z1:u.z+m*f-d*h,wx:t.wx||0,wz:t.wz||0,spr:a}}dribble(t,e){let n=this.b,s=t.tc;if(t.gp=((t.gp===void 0?.97:t.gp)+e*ya(k(t.vx,t.vz)))%1,!s||t.kick&&!s.k)if(t.kick){let a=Math.max(.05,t.kick.t),o=t.th===null||t.th===void 0?t.h:t.th,l=(1-Math.pow(.955,a*60))/2.76;s=t.tc={k:1,t:0,T:a,f:0,x0:n.x,z0:n.z,x1:t.kp?t.kp[2]:t.x+t.vx*l+Math.sin(o)*.46,z1:t.kp?t.kp[3]:t.z+t.vz*l+Math.cos(o)*.46}}else this.touch(t),s=t.tc;!t.kick&&s.k&&(this.touch(t),s=t.tc);let r=k(n.x-t.x,n.z-t.z);if(!s.k&&!t.sk&&s.t>.11&&r<.66){let a=t.wx||0,o=t.wz||0,l=k(s.wx,s.wz),c=k(a,o);(Math.abs(c-l)>1.8||c>.6&&l>.6&&Math.abs(Ke(Math.atan2(a,o)-Math.atan2(s.wx,s.wz)))>.4)&&(this.touch(t),s=t.tc)}if(!s.k&&s.t>=s.T&&r<.74&&(k(t.vx,t.vz)<.4&&k(t.wx||0,t.wz||0)<.3&&Math.abs(Ke(Math.atan2(n.x-t.x,n.z-t.z)-t.h))<.6?n.vx=n.vz=0:(this.touch(t),s=t.tc)),s.t<s.T){s.t+=e;let a=Math.min(1,s.t/s.T),o=(1+s.f)*a-s.f*a*a,l=s.x0+(s.x1-s.x0)*o,c=s.z0+(s.z1-s.z0)*o;n.vx=(l-n.x)/e,n.vz=(c-n.z)/e,n.x=l,n.z=c}else if(!s.k&&k(n.vx,n.vz)>.05){let a=n.y;n.vy=0,Rs(n,e),n.y=a}n.y>_n+.01?(n.vy-=9.81*e,n.y=Math.max(_n,n.y+n.vy*e),n.vy*=.9):(n.y=_n,n.vy=0),r>1.9&&(this.own=-1,t.tc=null)}ballTick(t,e){let n=this.b,s=n.x,r=this.own>=0?this.P[this.own]:null;if(r&&!e){if(this.hands){n.x=r.x+Math.sin(r.h)*.34,n.z=r.z+Math.cos(r.h)*.34,n.y=1.08,n.vx=r.vx,n.vz=r.vz,n.vy=0;return}if(this.dribble(r,t),this.own<0)return}else{let c=Rs(n,t);c>2&&this.ev("bounce",Math.round(c))}if(this.path.length&&this.own<0&&!e){let c=this.path[0]}let a=Math.abs(n.x),o=Math.abs(n.z),l=Math.sign(n.x);if(a>ut-.5&&a<ut+.4&&!this.inNet){let c=(h,u,d,m)=>{let v=n.vx*h+n.vy*u+n.vz*d;n.x+=h*m,n.y+=u*m,n.z+=d*m,v<0&&(n.vx-=1.62*v*h,n.vy-=1.62*v*u,n.vz-=1.62*v*d,v<-3&&this.ev("post",0),this.pathT=-1,this.shot&&this.ph==="play"&&(this.ev("ooh",1),this.shot.done=!0))},f=.06+_n;if(n.y<2.55){let h=n.x-l*(ut+.06),u=o-3.72,d=k(h,u);d<f&&d>1e-4&&c(h/d,0,u/d*Math.sign(n.z),f-d)}if(o<3.78){let h=n.x-l*(ut+.06),u=n.y-2.5,d=k(h,u);d<f&&d>1e-4&&c(h/d,u/d,0,f-d)}}if(this.inNet){let c=n.x*this.inNet;c>ut+1.72&&(n.x=this.inNet*(ut+1.72),n.vx*=-.12,n.vz*=.5),c<ut+.2&&(n.x=this.inNet*(ut+.2),n.vx=Math.abs(n.vx)*.2*this.inNet),Math.abs(n.z)>3.5&&(n.z=Math.sign(n.z)*3.5,n.vz*=-.15),n.y>2.3&&(n.y=2.3,n.vy*=-.1),n.vx*=.985,n.vz*=.985;return}if(!e&&this.ph==="play")if(a>ut+_n){if(o<ti&&n.y<yr){this.goal(l);return}let c=this.dir[0]===l?0:1;if(this.shot&&this.shot.team===c&&o<9&&n.y<6&&this.ev("ooh",0),this.pens){this.penEnd(!1);return}let f=Math.sign(n.z)||1;this.ev("out",0),this.shot&&this.shot.team===c&&this.human(this.shot.by)&&this.shot.why&&this.ev("why",this.shot.why),this.kind="x",this.last===c?this.dead("goalkick",1-c,l*(ut-5.5),f*5):(this.stats[c].corners++,this.dead("corner",c,l*(ut-.3),f*(Ne-.3)))}else o>Ne+_n&&(this.ev("out",0),this.dead("throw",1-this.last,At(n.x,-ut+1,ut-1),Math.sign(n.z)*(Ne+.1),.95))}goal(t){let e=this.dir[0]===t?0:1;if(this.inNet=t,this.ev("net",0),this.tr){this.tr.goal=!0,this.own=-1,this.ev("ooh",0);return}if(this.pens){this.penEnd(!0);return}this.score[e]++;let n=this.lastP;this.shot&&this.shot.team===e&&(n=this.shot.by),this.og=this.P[n].team!==e,this.scorer=this.og?e*11+9:n,this.scorT=e,this.assist=-1,!this.og&&this.asst&&this.asst[0]===n&&this.t-this.asst[2]<9&&(this.assist=this.asst[1]),this.goals.push([e,n,this.min(),this.og?1:0,this.assist,this.P[n].who]),this.stats[e].on<this.score[e]&&this.stats[e].on++,this.celK=this.r()<.5,this.ph="goal",this.pt=0,this.own=-1,this.ev("goal",e);for(let s of this.P)s.kick=null,s.buf=null}min(){return Math.min(90,Math.floor(Math.min(this.clock,this.cfg.half*(this.halfN+1))/this.cfg.half*45)+1)}gainBall(t,e){let n=this.b,s=this.lastK;if(this.off&&this.off.includes(t.i)){this.off=null,this.ev("offside",t.i),this.dead("free",1-t.team,At(t.x,-ut+1,ut-1),At(t.z,-Ne+1,Ne-1),1.7);return}if(this.off=null,s&&!s.done&&s.team===t.team&&s.by!==t.i){this.stats[t.team].ok++,this.asst=[t.i,s.by,this.t];let r=this.human(s.by)||this.H.find(o=>o.team===t.team&&o.last===s.by),a=this.human(t.i);if(this.H.length>1&&this.H[0].team===this.H[1].team&&this.passBy!==void 0){let o=this.H.find(l=>l.id===this.passBy);o&&a&&a!==o&&(this.duo=Math.min(1,this.duo+.25),this.duo>=1&&(this.duoOn=!0),this.ev("duo+",0))}}s&&(s.done=!0);{let r=k(n.vx-t.vx,n.vz-t.vz)+Math.max(0,n.y-.5)*5+(t.stam<.2?2:0),a=9.5+(t.dr*.6+t.pa*.4)*9.5-(t.act?2:0);if(t.k&&!e&&!this.tr&&r>a&&!(t.buf&&this.t-t.buf.at<.9)){let o=r-a,l=k(n.vx,n.vz)||1,c=Math.atan2(n.vx/l+(t.vx||0)*.2,n.vz/l+(t.vz||0)*.2),f=2.4+o*.45;n.vx=Math.sin(c)*f+t.vx*.4,n.vz=Math.cos(c)*f+t.vz*.4,n.vy=0,n.cur=0,this.own=-1,this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.rcv=t.i,t.noball=.16,this.pathT=-1,this.poss=t.team,t.buf=null,t.act||(t.act="trap",t.at=0),this.heavy=(this.heavy||0)+1;return}}if(this.own=t.i,this.hands=!1,this.last=t.team,this.lastP=t.i,this.shot=null,this.rcv=-1,t.gain=this.t,t.tc=null,t.nx=.16,t.k&&!t.act&&k(n.vx,n.vz)>5&&k(t.vx,t.vz)<5.5&&(t.act="trap",t.at=0),this.poss!==t.team&&(this.duo=Math.max(0,this.duo-(this.duo<1?.12:0))),this.poss=t.team,t.buf&&this.t-t.buf.at<.9&&t.buf.h.c===t.i){let r=t.buf,a=r.h;t.buf=null;let o=a.x,l=a.z;k(a.x,a.z)<.2&&(a.x=r.x,a.z=r.z),this.humanKick(a,t,r.t,r.pw),a.x=o,a.z=l}else t.buf=null}contacts(t){if(this.ph!=="play")return;let e=this.b,n=this.P;for(let o of n)if(o.act==="slide"&&o.at>.08&&o.at<.72){let l=o.x+Math.sin(o.h)*.85,c=o.z+Math.cos(o.h)*.85,f=this.own>=0?n[this.own]:null;if(!o.sl.hit&&e.y<.6&&!this.hands&&k(e.x-l,e.z-c)<.8){o.sl.hit=!0,this.stats[o.team].tackles++;let h=o.h+(this.r()-.5)*.9,u=5+this.r()*4;this.own=-1,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,e.vx=Math.sin(h)*u,e.vz=Math.cos(h)*u,e.vy=.8,this.pathT=-1,o.noball=.5,this.ev("tackle",o.i),f&&(f.noball=.6,k(f.x-o.x,f.z-o.z)<1.5&&this.r()<.7&&(f.act="fall",f.at=0,f.busy=1.7))}for(let h of n)if(h.team!==o.team&&h.act!=="fall"&&h.act!=="jump"&&!o.sl.foul&&k(h.x-l,h.z-c)<.55){if(o.sl.hit){this.r()<.3&&(h.act="fall",h.at=0,h.busy=1.6),o.sl.foul=!0;continue}o.sl.foul=!0;let u=Math.abs(Ke(Math.atan2(o.x-h.x,o.z-h.z)-h.h));h.act="fall",h.at=0,h.busy=1.7,this.foul(o,h,.34+(u>2.1?.34:0)+Math.max(0,k(o.vx,o.vz)-7)*.1+At(k(h.x-e.x,h.z-e.z)-1,0,1.5)*.2);return}}if(this.own>=0){let o=n[this.own];if(this.hands||this.bodies(o,t))return;for(let l of n){if(l.team===o.team||l.busy>0||l.cool>0||l.act==="fall"||l.act==="slide")continue;let c=k(l.x-e.x,l.z-e.z),f=k(o.x-e.x,o.z-e.z),h=this.human(l.i);if(!(l.want||h&&c<.75||l.k===0)||c>(l.k===0?1.3:.98))continue;let d=Math.abs(Ke(Math.atan2(l.x-o.x,l.z-o.z)-o.h)),m=this.aiTeam(l.team)?this.diff(l.team).tackle:.62,v=this.human(o.i),g=this.aiTeam(l.team),p=(f-c)*1.1-.26+(d<1.1?.24:d<2?.02:-.5)+At(l.tk-.62,-.5,.4)*.5-(o.dr-.65)*.35+(m-.5)*.75+(k(o.vx,o.vz)>6?.06:0)-(v&&g?(1-this.diff(l.team).steal)*.5:0)+(this.r()-.5)*.16-(o.sk?.12:0),_=p>0;if(l.k===0)_=this.r()<.5/(g?this.diff(l.team).gk:1);else if(!_){let S=k(l.x-o.x,l.z-o.z);if(d>1.75&&S<.95&&(l.lunge>0?p<-.15:this.r()<.1*(1.4-l.tk))){o.act="fall",o.at=0,o.busy=1.6,this.foul(l,o,.3+(d>2.4?.15:0));return}if(l.lunge>0)l.lunge=0;else{l.cool=d>1.75?.55:p<-.2&&m>.3?.16:.8;continue}}if(_){if(this.stats[l.team].tackles++,this.ev("tackle",l.i),l.k===0&&this.keepBox(l)){this.catchBall(l);return}if(o.noball=.75,o.busy=.22,o.kick=null,this.lastK=null,this.off=null,l.act=l.act||"trap",l.at=0,c<.62)this.gainBall(l,!0),l.nx=.4;else{let S=l.h+(this.r()-.5)*.5;this.own=-1,this.last=l.team,this.lastP=l.i,e.vx=Math.sin(S)*4,e.vz=Math.cos(S)*4,this.rcv=l.i,this.lastK=null,this.pathT=-1}l.cool=.5;return}l.cool=this.aiTeam(l.team)?1.15+(1-m)*.8:.8}return}let s=k(e.vx,e.vy,e.vz),r=null,a=9;for(let o of n){if(o.noball>0||o.act==="fall"||o.act==="slide"||this.ph!=="play")continue;let l=k(o.x-e.x,o.z-e.z);if(o.k===0){if(this.save(o,l,s))return;continue}if(o.busy>0)continue;let c=o.i===this.rcv?.74:this.lastK&&!this.lastK.done&&this.last!==o.team?.56:.66;if(!(l>c+.2)){if(e.y<1.25&&l<c){if(this.last===o.team&&l>.5&&(e.vx-o.vx)*(o.x-e.x)+(e.vz-o.vz)*(o.z-e.z)>l*1.2&&!this.P.some(f=>f.team!==o.team&&k(f.x-e.x,f.z-e.z)<1.5))continue;l<a&&(a=l,r=o)}else if(e.y>=1.25&&e.y<2.6*o.jm&&!o.act&&l<.95){let f=9;for(let d of n)d.team!==o.team&&d.act!=="fall"&&(f=Math.min(f,k(d.x-o.x,d.z-o.z)));let h=o.x*this.dir[o.team];if(h>36&&Math.abs(o.z)<11&&(!this.human(o.i)||o.buf)||f<1.9||o.buf||h<-36&&e.vx*this.dir[o.team]<0){this.header(o);return}if(e.y<1.75&&l<.7){e.vx*=.2,e.vz*=.2,e.vy=Math.min(e.vy,-.5),this.ev("touch",o.i),this.gainBall(o);return}}}}if(r){let o=r,l=this.shot,c=this.last===o.team;if(s>19&&!(o.i===this.rcv&&c)){a<.5&&(!l||this.r()<.8)&&(e.vx*=-.25+(this.r()-.5)*.3,e.vz=e.vz*.3+(this.r()-.5)*7,e.vy=1+this.r()*3,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,l&&(l.done=!0,this.shot=null),this.pathT=-1,o.noball=.3,this.ev("block",o.i));return}if(!c&&this.lastK&&!this.lastK.done&&s>16.5){a<.45&&(e.vx=e.vx*.22+o.vx*.6,e.vz=e.vz*.22+o.vz*.6,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,o.noball=.12,this.rcv=-1,this.pathT=-1,this.ev("block",o.i));return}this.ev("touch",o.i),this.gainBall(o)}}bodies(t,e){let n=this.b,s=this.P,r=!1;for(let a of s){if(a.team===t.team||a.k===0||a.act==="fall"||a.act==="slide"||a.act==="jump")continue;let o=a.x-t.x,l=a.z-t.z,c=k(o,l);if(c>.98||c<.01)continue;let f=o/c,h=l/c,u=Math.abs(Ke(Math.atan2(o,l)-t.h)),d=(t.vx-a.vx)*f+(t.vz-a.vz)*h,m=k(a.x-n.x,a.z-n.z),v=k(t.x-n.x,t.z-n.z),g=u>2.15,p=Math.max(0,-(a.vx*f+a.vz*h));if(t.k&&c<.8&&m>.62&&m>v-.1&&(g?d>3.3&&p>4.6:d>6&&p>4.4&&p>d*.5))return t.act="fall",t.at=0,t.busy=1.6,this.foul(a,t,Math.min(.95,g?.3+(d-3.3)*.13:.42+(d-6)*.14)),!0;if(u<.55||!t.k)continue;r=!0;let _=this.human(a.i),S=this.human(t.i),M=(A,I)=>A&&k(A.x,A.z)>.3?Math.max(0,(A.x*f+A.z*h)*I)*.35:0,R=a.ph+a.stam*.2+M(_,-1)+(g?-.25:0),w=t.ph+t.stam*.2+M(S,1),x=R-w;t.bal-=e*At(1.9+x*3+Math.max(0,d)*.35,.15,4.5);let b=e*7*At(.6+x,.1,1.3),P=e*7*At(.6-x,.1,1.3);if(t.vx-=f*b,t.vz-=h*b,a.vx+=f*P,a.vz+=h*P,t.bal<=0)return t.bal=.7,t.busy=Math.max(t.busy,.28),t.noball=.5,t.kick=null,t.tc=null,this.own=-1,this.lastK=null,this.off=null,n.vx=t.vx*.7+f*.6,n.vz=t.vz*.7+h*.6,this.last=t.team,this.lastP=t.i,this.rcv=-1,this.pathT=-1,this.stats[a.team].tackles++,this.ev("duel",a.i),a.cool=0,!0}return r||(t.bal=Math.min(1,t.bal+e*.7)),!1}keepBox(t){let e=-this.dir[t.team]*ut;return Math.abs(t.x-e)<16.5&&Math.abs(t.z)<20}catchBall(t){if(this.gainBall(t),this.ph!=="play")return;this.hands=!0,t.act||(t.act="gkcatch",t.at=.1),t.kick=null,t.gain=this.t;let e=this.H.filter(n=>n.team===t.team);e.length&&!this.human(t.i)&&(e[0].c=t.i),this.ev("catch",t.i)}save(t,e,n){let s=this.b,r=this.shot,a=this.keepBox(t);if(e>3.2)return!1;let o=this.lastK&&this.lastK.team===t.team&&this.lastK.to===t.i&&this.lastK.type==="pass";if(t.act.startsWith("dive")||t.act==="high"){let l=t.dz||1,c=!1;if(t.act==="high")c=e<.75&&s.y<2.75;else{let u=1.56*(t.rch||1)*At((t.at-.02)/.36,0,1)*At(1.35-(t.at-.42)*.55,.75,1),d=(s.z-t.z)*l;c=Math.abs(s.x-t.x)<.55&&d>-.45&&d<u+.22&&s.y<2.55&&!(s.y>1.95&&d>1.55*(t.rch||1))&&t.at<1.2}if(!c||t.done===r&&r)return!1;r&&this.stats[t.team].saves++;let f=n<11+t.rf*6&&Math.abs(s.z-t.z)<1.5||t.act==="high"&&n<18+t.rf*5;if(r&&(t.done=r),f&&a)return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0;let h=this.dir[t.team];return s.vx=h*(Math.abs(s.z)>2.1?-4:3.5),s.vz=(t.dz||Math.sign(s.z)||1)*(5+n*.14),s.vy=1.6+s.y*.9,s.cur=0,this.last=t.team,this.lastP=t.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,t.noball=.7,this.pathT=-1,this.ev("save",t.i),this.ev("ooh",1),this.pens&&this.penEnd(!1),!0}if(t.noball>0||t.act==="fall"||e>(r&&r.d0<12&&s.y<1.7?.85+.3*t.rf:n>14?.8:1.05)||s.y>2.5)return!1;if(o||!a)return s.y<1&&this.gainBall(t),!0;if(r&&this.stats[t.team].saves++,n>21+t.rf*7||n>14&&e>.75){t.act||(t.act="gkcatch",t.at=0);{let l=Math.sign(s.z-t.z)||1;s.vx=this.dir[t.team]*3.5,s.vz=l*7.5,s.vy=2.2}return this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.off=null,t.noball=.4,this.pathT=-1,this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}header(t){let e=this.b,n=this.P,s=t,r=-1;for(let p of n)if(p.k&&p.noball<=0&&p.busy<=0&&!p.act&&k(p.x-e.x,p.z-e.z)<1.15){let _=p.jm+this.r()*.7+(p.star?.15:0)-k(p.x-e.x,p.z-e.z)*.4;_>r&&(r=_,s=p)}t=s,t.act="jump",t.at=.42,t.nod=1;let a=this.dir[t.team],o=t.x*a,l=k(ut-o,t.z);this.ev("head",t.i);let c=this.human(t.i),f=t.buf?"SFH".includes(t.buf.t):!0;if(this.off&&this.off.includes(t.i)){this.gainBall(t);return}if(this.lastK&&!this.lastK.done&&this.lastK.team===t.team&&(this.stats[t.team].ok++,this.asst=[t.i,this.lastK.by,this.t]),l<15&&Math.abs(t.z)<12&&f){let p=c&&k(c.x,c.z)>.3?At(c.z*1.2,-1,1):null;this.shoot(t,p,.4,!0),t.buf=null;return}let h=null,u=1e9,d=c&&k(c.x,c.z)>.3?Math.atan2(c.x,c.z):o<-25?Math.atan2(a,Math.sign(t.z)*.5):null;for(let p of n)if(p.team===t.team&&p!==t&&p.k){let _=k(p.x-t.x,p.z-t.z);if(_<4||_>18)continue;let S=d===null?0:Math.abs(Ke(Math.atan2(p.x-t.x,p.z-t.z)-d)),M=_*.2+S*6-(p.x-t.x)*a*.1;M<u&&(u=M,h=p)}let m,v;if(h&&!(o<-34))m=h.x+h.vx*.5,v=h.z+h.vz*.5;else{let p=d===null?Math.atan2(a,0):d;m=t.x+Math.sin(p)*14,v=t.z+Math.cos(p)*14,h=null}let g=k(m-e.x,v-e.z);this.launch(t,Mi(e,m+this.err(t,3),.2,v+this.err(t,3),.45+g*.035),"head",h?h.i:-1),this.rx=m,this.rz=v,t.busy=.4,t.buf=null}foul(t,e,n=.4){let s=this.dir[e.team],r=e.x*s,a=r>ut-16.5&&Math.abs(e.z)<20.16;this.stats[t.team].fouls++,t.fc++,this.ev("foul",t.i);let o=0;for(let h of this.P)h.team===t.team&&h!==t&&h.k&&!h.out&&h.x*s>r+.5&&Math.abs(h.z-e.z*.6)<18&&o++;let l=!o&&r>20&&Math.abs(e.z)<16&&Math.abs(e.z)<20&&this.own===e.i,c=!l&&o<2&&r>10&&this.own===e.i,f=n>1.12||l&&!a&&t.k&&r>27?"red":n+(t.fc>3?.3:0)+(c?.15:0)+(l?.5:0)>.7?"yellow":"";f==="yellow"&&t.yel?f="red2":f==="yellow"&&(t.yel=1),t.k===0&&f!=="yellow"&&(f=""),f&&this.ev(f,t.i),f.startsWith("red")&&(this.gone=t.i,this.reds[t.team]++),a?(this.ev("pen",e.team),this.dead("penalty",e.team,s*(ut-11),0,f?3.4:2.4)):this.dead("free",e.team,At(e.x,-ut+2,ut-2),At(e.z,-Ne+1,Ne-1),f?3.2:2.1)}setTick(t){let e=this.P[this.taker],n=this.b,s=this.kind,r=this.dir[e.team];for(let l of this.H){for(let c of l.q)l.c===e.i?!"WLKG".includes(c[1])&&!e.kick&&this.takeSet(e,l,"FH".includes(c[1])?"S":"OU".includes(c[1])?"P":c[1],"OU".includes(c[1])?Math.max(.6,c[2]||0):c[2]||0):s==="penalty"&&l.c===(1-e.team)*11?this.keep=Math.sign(l.z)||(this.r()<.5?-1:1):c[1]==="W"&&l.team!==e.team&&(l.c=this.nextFree(l));l.q.length=0,s==="penalty"&&l.team!==e.team&&l.c===(1-e.team)*11&&(l.kz=l.z)}s==="throw"&&(n.x=e.x+Math.sin(e.h)*.1,n.z=e.z+Math.cos(e.h)*.1,n.y=2.05,e.act="throwin",e.kick||(e.at=0));let a=this.human(e.i);if(a&&s!=="kickoff"&&!e.kick&&k(a.x,a.z)>.3&&s!=="penalty"){let l=Math.atan2(a.x,a.z);if(s==="throw"){let c=n.z>0?Math.PI:0;l=c+At(Ke(l-c),-1.2,1.2)}this.face(e,l,t,4),(s==="free"||s==="goalkick")&&(e.x=n.x-Math.sin(e.h)*1.8,e.z=n.z-Math.cos(e.h)*1.8)}let o=a?s==="penalty"?12:9:s==="kickoff"?1:s==="penalty"?2.2:1.3;if(!e.kick&&this.kt>o&&this.takeSet(e,null,"P",.3),e.kick){if(e.at+=t,e.kick.t-=t,s!=="throw"&&e.kick.run){let l=e.kick.run,c=At(1-e.kick.t/l,0,1),f=e.kick.ox,h=e.kick.oz,u=e.kick.a,d=ql[e.kick.act]||[0,.45],m=e.foot<0?1:-1,v=n.x-Math.sin(u)*d[1]-Math.cos(u)*d[0]*m,g=n.z-Math.cos(u)*d[1]+Math.sin(u)*d[0]*m;e.vx=(v-f)/l,e.vz=(g-h)/l,e.x=f+(v-f)*c,e.z=h+(g-h)*c,e.h=u,e.kick.t<Mr[e.kick.act]&&!e.act&&(e.act=e.kick.act+(e.foot<0?"M":""),e.at=Mr[e.kick.act]-e.kick.t)}if(e.kick.t<=0){let l=e.kick.fn;e.kick=null,this.ph="play",this.pt=0,this.kind0=s,this.own=e.i,this.mk=0,e.busy=.3,e.wx=e.wz=0,l(),s!=="penalty"&&(this.kind="open")}}}nextFree(t){let e=this.b;return this.P.filter(s=>s.team===t.team&&s.k&&!this.human(s.i)).sort((s,r)=>k(s.x-e.x,s.z-e.z)-k(r.x-e.x,r.z-e.z))[0].i}takeSet(t,e,n,s){let r=this.kind,a=this.b,o=this.dir[t.team],l=e?k(e.x,e.z):0,c=l>.25?Math.atan2(e.x,e.z):t.h,f="pass",h,u=c,d=0;this.passBy=e?e.id:void 0;let m=(g,p)=>this.pick(t,c,g,p),v=()=>{let g=null,p=1e9;for(let _ of this.P)if(_.team===t.team&&_!==t&&_.k){let S=9;for(let w of this.P)w.team!==t.team&&(S=Math.min(S,k(w.x-_.x,w.z-_.z)));let M=k(_.x-t.x,_.z-t.z);if(M<4)continue;let R=M-S*2.2-(_.x-t.x)*o*.15+(this.human(_.i)?-2:0);R<p&&(p=R,g=_)}return g};if(r==="kickoff"){let g=this.P[t.team*11+(this.H.filter(_=>_.team===t.team).length>1?8:10)];g.out&&(g=v());let p=e&&l>.3&&m(12)||g;u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,5)}else if(r==="throw"){let g=(e&&l>.3?m(8+s*18):null)||v(),p=g?g.x+g.vx*.5:t.x+o*8,_=g?g.z+g.vz*.5:t.z*.7;t.h=Math.atan2(p-t.x,_-t.z),t.at=0,t.kick={t:Mr.throwin,fn:()=>{let S=Math.min(26,k(p-a.x,_-a.z));this.launch(t,Mi(a,p,.35,_,.45+S*.035),"throw",g?g.i:-1),this.rx=p,this.rz=_}},t.act="throwin";return}else if(r==="penalty"){let g=!e,p=g?(this.r()<.5?-1:1)*(.55+this.r()*.45):l>.2?At(e.z*1.25,-1,1):0,_=g?.3+this.r()*.4:s;f="shot",u=Math.atan2(o*11,p*2.4),h=()=>this.penShot(t,p,_,g)}else if(r==="corner"){f="drive";let p=e&&l>.3&&n==="P"&&s<.15?v():null;if(p)u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,5),f="pass";else{let _=e&&l>.3?At(-Math.sign(a.z)*0+e.z*6,-7,7):(this.r()-.5)*9,S=this.P.filter(x=>x.team===t.team&&x!==t&&x.x*o>33&&Math.abs(x.z)<12).sort((x,b)=>Math.abs(x.z-_)-Math.abs(b.z-_)),M=S[0],R=o*(ut-6.5-this.r()*3),w=M?M.z*.8:_;u=Math.atan2(R-a.x,w-a.z),h=()=>{let x=k(R-a.x,w-a.z),b=this.err(t,2);this.launch(t,Mi(a,R+b,1.8,w+b,.65+x*.028,Math.sign(a.z)*o*.12),"cross",M?M.i:-1),this.rx=R,this.rz=w,M&&(M.run=1)}}}else{let g=k(o*ut-a.x,a.z);if(e&&n==="S"&&g<36||!e&&r==="free"&&g<27&&this.r()<.75){f="shot",u=Math.atan2(o*ut-a.x,-a.z);let _=e&&l>.25?At(e.z*1.25,-1,1):null,S=e?s:.5+this.r()*.2;h=()=>{this.own=t.i,this.freeShot(t,_,S)}}else{let _=r==="goalkick"?e?s>.3:this.r()<.5:s>.5,S=(e&&l>.3?m(10+s*34,_):null)||_&&this.P.filter(M=>M.team===t.team&&[9,6,7,5].includes(M.k)&&!M.out)[Math.floor(this.r()*3)]||v();f=_?"drive":"pass",u=Math.atan2(S.x-a.x,S.z-a.z),h=()=>{if(_){let M=k(S.x-a.x,S.z-a.z);this.launch(t,Mi(a,S.x,.3,S.z,.62+M*.032),"loft",S.i)}else this.rollTo(t,S.x,S.z,S.i,6);this.rx=S.x,this.rz=S.z}}}d=r==="kickoff"?.32:r==="penalty"?.85:.62,t.act="",t.kick={t:d,run:d,act:f,fn:h,ox:t.x,oz:t.z,a:u}}freeShot(t,e,n){let s=this.b,r=this.dir[t.team],a=this.P[(1-t.team)*11];e===null&&(e=s.z>0?-.8:.8);let o=this.aiTeam(t.team),l=(o?this.diff(t.team).shot:.9)*(1.6-t.sh),c=()=>(this.r()+this.r()+this.r()-1.5)/1.5,f=k(r*ut-s.x,s.z),h=e*(ti-.55)+c()*1.1*l*f/22,u=1+n*1.35+c()*.55*l*f/22+Math.max(0,n-.85)*6,d=this.duoOn&&!o&&this.duo>=1,m=f/(20+n*5)+.12,v=Mi(s,r*ut,u,h,m,(h>0?1:-1)*r*.42);this.stats[t.team].shots++,this.launch(t,v,"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:h,y:u,on:Math.abs(h)<ti&&u<yr,duo:d,done:!1,d0:f,scr:1},this.shot.on&&this.stats[t.team].on++}penShot(t,e,n,s){let r=this.b,a=this.dir[t.team],o=this.P[(1-t.team)*11],l=()=>(this.r()+this.r()+this.r()-1.5)/1.5,c=(s?this.diff(t.team).shot:.85)*(1.6-t.sh),f=e*(ti-.5)+l()*.55*c*(1+n),h=.25+n*1.55+l()*.35*c+Math.max(0,n-.8)*7,u=19+n*9;this.launch(t,Mi(r,a*ut,Math.max(.12,h),f,k(a*ut-r.x,f-r.z)/u),"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:f,y:h,on:Math.abs(f)<ti&&h<yr,done:!1,react:9,e:0},this.pens||(this.stats[t.team].shots++,this.shot.on&&this.stats[t.team].on++);let d=this.human(o.i),m=this.keep;if(d&&!m&&(m=Math.abs(d.kz||0)>.3?Math.sign(d.kz):0),!d){let v=this.aiTeam(o.team)?this.diff(o.team).gk:1;m=this.r()<.52/v?Math.sign(f):this.r()<.2?0:-Math.sign(f)}if(o.dvx=o.dvz=0,m){let v=11/u,g=Math.sign(f)===m;this.dive(o,m*(g?Math.max(1.2,Math.min(2.6,Math.abs(f)+(this.r()-.5)*.8)):2.2),Math.max(.3,v),h),o.at=0}this.keep=null}penMove(t){for(let s of this.P)this.anim1(s,s.i===this.taker?0:t),s.i!==this.taker&&(s.vx=s.vz=0);let e=this.P[(1-this.setTeam)*11],n=this.human(e.i);e.z=At(e.z+(n?At(n.z,-1,1)*.9:Math.sin(this.t*2.2)*.5)*t,-1,1),e.vz=0}startPens(){this.pens={s:[[],[]],n:0,turn:this.r()<.5?0:1,order:[0,0],over:0},this.dir=[1,1],this.ev("pens",0),this.ph="wait",this.pt=0,this.nextPen()}nextPen(){let t=this.pens,e=t.turn,n=[9,8,10,6,7,5,4,1,3,2],r=this.H.filter(o=>o.team===e).map(o=>this.capOf(o)),a=[...r,...n.filter(o=>!r.includes(o))].filter(o=>!this.P[e*11+o].out);t.tk=e*11+a[t.order[e]%a.length],this.inNet=0,this.dir=e===0?[1,-1]:[-1,1],e===1&&(this.dir=[-1,1]);for(let o of this.P)o.done=null;this.setup("penalty",e,this.dir[e]*(ut-11),0)}penEnd(t){let e=this.pens;if(!e||e.wait)return;e.wait=2.6,e.res=t,e.s[e.turn].push(t),e.order[e.turn]++,this.ev(t?"pgoal":"pmiss",e.turn);let n=this.P[this.taker];t?(n.act="win",n.at=0):(n.act="sad",n.at=0),this.shot=null}penWatch(t){let e=this.pens;if(!e.wait&&this.pt>3.2&&this.penEnd(!1),e.wait&&(e.wait-=t,e.wait<=0)){e.wait=0;let n=e.s[0],s=e.s[1],r=n.filter(f=>f).length,a=s.filter(f=>f).length,o=Math.max(0,5-n.length),l=Math.max(0,5-s.length),c=r>a+l||a>r+o;if(n.length>=5&&s.length>=5&&(c=n.length===s.length&&r!==a),c){this.finish();return}e.turn=1-e.turn,this.nextPen()}}},wr=117;function nc(i){let t=new Float32Array(wr);for(let n=0;n<22;n++){let s=i.P[n],r=n*5;t[r]=s.x,t[r+1]=s.z,t[r+2]=s.h,t[r+3]=Sr.indexOf(s.act),t[r+4]=s.at}let e=110;return t[e]=i.b.x,t[e+1]=i.b.y,t[e+2]=i.b.z,t[e+3]=i.own,t[e+4]=i.hands?1:0,t[e+5]=i.t,t[e+6]=i.own>=0&&!i.hands&&i.P[i.own].gp||0,t}function Cs(i){return{t:i.t,ph:i.ph,pt:i.pt,k:i.kind,tk:i.taker,st:i.setTeam,sc:i.score,cl:i.clock,hn:i.halfN,dir:i.dir,po:i.poss,own:i.own,hands:i.hands,rcv:i.rcv,H:i.H.map(t=>[t.id,t.c,Math.round(i.P[t.c].stam*100),t.aim===void 0?-1:t.aim,t.gz===null||t.gz===void 0?-9:Math.round(t.gz*100)/100,Math.round((t.gs||0)*100)/100]),ev:i.evs,duo:i.duo,dOn:i.duoOn,dfx:i.duoFx>0,scr:i.scorer,sct:i.scorT,og:i.og,as:i.assist,G:i.goals,S:i.stats,L:{w:i.P.map(t=>t.who),f:i.P.map(t=>Math.round(t.fit*20)*5),y:i.P.map(t=>t.out?2:t.yel?1:0),n:i.subs,u:i.sq.map(t=>t.map(e=>e.used?1:0).join("")),p:i.pend,tac:i.tac,r:i.reds},pens:i.pens&&{s:i.pens.s,turn:i.pens.turn,wait:i.pens.wait>0},net:i.inNet||0,bv:[i.b.vx,i.b.vy,i.b.vz]}}var zu=0,Lc=1,Fu=2;var Xr=1,Ou=2,nr=3,Yi=0,cn=1,Ae=2,Ci=0,ir=1,Ki=2,Dc=3,Nc=4,Co=5;var _s=100,Bu=101,ku=102,Hu=103,Gu=104,Vu=200,qr=201,Wu=202,Xu=203,Uc=204,zc=205,qu=206,$u=207,Yu=208,Ku=209,Zu=210,Ju=211,ju=212,Qu=213,tf=214,Ja=0,ja=1,Qa=2,Xs=3,to=4,eo=5,no=6,io=7,Fc=0,ef=1,nf=2,fi=0,Oc=1,Bc=2,kc=3,Hc=4,Gc=5,Vc=6,Wc=7;var Xc=300,Pi=301,Zi=302,$r=303,Yr=304,us=1e3,ii=1001,so=1002,Ie=1003,Po=1004;var qc=1005;var je=1006,sf=1007;var Ii=1008;var Dn=1009,$c=1010,Yc=1011,sr=1012,Io=1013,Kn=1014,Tn=1015,Zn=1016,Lo=1017,Do=1018,ys=1020,Kc=35902,Zc=35899,Jc=1021,jc=1022,Nn=1023,ri=1026,di=1027,Qc=1028,No=1029,Ji=1030,Uo=1031;var zo=1033,Kr=33776,Zr=33777,Jr=33778,jr=33779,Fo=35840,Oo=35841,Bo=35842,ko=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,Qr=37490,qo=37491,$o=37808,Yo=37809,Ko=37810,Zo=37811,Jo=37812,jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,ta=36285,fl=36286;var Cr=2300,ro=2301,Ya=2302,Ec=2303,Ac=2400,Rc=2401,Cc=2402;var rf=3200;var th=0,af=1,Li="",sn="srgb",fs="srgb-linear",Pr="linear",Se="srgb";var Ka=7680;var of=519,lf=512,cf=513,hf=514,eh=515,uf=516,ff=517,nh=518,ih=519,sh=35044,dl=35048;var gn="300 es",Fn=2e3,Ir=2001;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ep.Float16Array=Float16Array);function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=qs("canvas");return i.style.display="block",i}var hu={},$s=null;function Lr(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=pf(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=pf(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in hu||(hu[t]=!0,qt(...i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gf={[Ja]:Ja,[Qa]:no,[to]:to,[Xs]:eo,[ja]:ja,[no]:Qa,[io]:io,[eo]:Xs},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,ao=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function ip(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var Yt=ch,oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||l!==u||c!==d||f!==m){let g=l*u+c*d+f*m+h*v;g<0&&(u=-u,d=-d,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);p=Math.sin(p*_)/S,o=Math.sin(o*_)/S,l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+v*o}else{l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+v*o;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*h+l*d-c*u,t[e+1]=l*m+f*u+c*h-o*d,t[e+2]=c*m+f*d+o*u-l*h,t[e+3]=f*m-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var G=hh,rc=new G,uu=new oi,uh=class uh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],S=s[4],M=s[7],R=s[2],w=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*g+o*S+l*w,r[6]=a*p+o*M+l*x,r[1]=c*v+f*_+h*R,r[4]=c*g+f*S+h*w,r[7]=c*p+f*M+h*x,r[2]=u*v+d*_+m*R,r[5]=u*g+d*S+m*w,r[8]=u*p+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,m=e*h+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(s*c-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var $t=uh,ac=new $t,fu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var fe=sp();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=qs("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rp=0,ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var ap=0,lc=new G,ln=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=je,a=Ii,o=Nn,l=Dn,c=i.DEFAULT_ANISOTROPY,f=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ms(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case so:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case so:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Xc;ln.DEFAULT_ANISOTROPY=1;var fh=class fh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,R=(p+1)/2,w=(f+u)/4,x=(h+v)/4,b=(m+g)/4;return S>M&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;var _e=fh,lo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ro=class Ro{constructor(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g)}set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=v-u*h,e[8]=m*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+m,e[10]=u-v*h}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,lp)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Oi.crossVectors(n,Rn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Oi.crossVectors(n,Rn)),Oi.normalize(),Sa.crossVectors(Rn,Oi),s[0]=Oi.x,s[4]=Sa.x,s[8]=Rn.x,s[1]=Oi.y,s[5]=Sa.y,s[9]=Rn.y,s[2]=Oi.z,s[6]=Sa.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],S=n[7],M=n[11],R=n[15],w=s[0],x=s[4],b=s[8],P=s[12],A=s[1],I=s[5],N=s[9],L=s[13],F=s[2],O=s[6],H=s[10],V=s[14],X=s[3],Y=s[7],tt=s[11],at=s[15];return r[0]=a*w+o*A+l*F+c*X,r[4]=a*x+o*I+l*O+c*Y,r[8]=a*b+o*N+l*H+c*tt,r[12]=a*P+o*L+l*V+c*at,r[1]=f*w+h*A+u*F+d*X,r[5]=f*x+h*I+u*O+d*Y,r[9]=f*b+h*N+u*H+d*tt,r[13]=f*P+h*L+u*V+d*at,r[2]=m*w+v*A+g*F+p*X,r[6]=m*x+v*I+g*O+p*Y,r[10]=m*b+v*N+g*H+p*tt,r[14]=m*P+v*L+g*V+p*at,r[3]=_*w+S*A+M*F+R*X,r[7]=_*x+S*I+M*O+R*Y,r[11]=_*b+S*N+M*H+R*tt,r[15]=_*P+S*L+M*V+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15],_=l*d-c*u,S=o*d-c*h,M=o*u-l*h,R=a*d-c*f,w=a*u-l*f,x=a*h-o*f;return e*(v*_-g*S+p*M)-n*(m*_-g*R+p*w)+s*(m*S-v*R+p*x)-r*(m*M-v*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=e*o-n*a,S=e*l-s*a,M=e*c-r*a,R=n*l-s*o,w=n*c-r*o,x=s*c-r*l,b=f*v-h*m,P=f*g-u*m,A=f*p-d*m,I=h*g-u*v,N=h*p-d*v,L=u*p-d*g,F=_*L-S*N+M*I+R*A-w*P+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(o*L-l*N+c*I)*O,t[1]=(s*N-n*L-r*I)*O,t[2]=(v*x-g*w+p*R)*O,t[3]=(u*w-h*x-d*R)*O,t[4]=(l*A-a*L-c*P)*O,t[5]=(e*L-s*A+r*P)*O,t[6]=(g*M-m*x-p*S)*O,t[7]=(f*x-u*M+d*S)*O,t[8]=(a*N-o*A+c*b)*O,t[9]=(n*A-e*N-r*b)*O,t[10]=(m*w-v*M+p*_)*O,t[11]=(h*M-f*w-d*_)*O,t[12]=(o*P-a*I-l*b)*O,t[13]=(e*I-n*P+s*b)*O,t[14]=(v*S-m*R-g*_)*O,t[15]=(f*R-h*S+u*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,m=r*h,v=a*f,g=a*h,p=o*h,_=l*c,S=l*f,M=l*h,R=n.x,w=n.y,x=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+M)*R,s[2]=(m-S)*R,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+p))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(m+S)*x,s[9]=(g-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,f=1/o,h=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=f,Vn.elements[5]*=f,Vn.elements[6]*=f,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Fn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ir)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Fn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ir)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ro.prototype.isMatrix4=!0;var Ve=Ro,Is=new G,Vn=new Ve,op=new G(0,0,0),lp=new G(1,1,1),Oi=new G,Sa=new G,Rn=new G,pu=new Ve,mu=new oi,Gi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,gu=new G,Ls=new oi,bi=new Ve,wa=new G,Tr=new G,hp=new G,up=new oi,xu=new G(1,0,0),vu=new G(0,1,0),_u=new G(0,0,1),yu={type:"added"},fp={type:"removed"},Ds={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0,li=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Gi,n=new oi,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new $t}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Tr,wa,this.up):bi.lookAt(wa,Tr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(bi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}};li.DEFAULT_UP=new G(0,1,0);var Yn=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},as={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=ip(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return fe.workingToColorSpace(pn.copy(this),t),Math.round(oe(pn.r*255,0,255))*65536+Math.round(oe(pn.g*255,0,255))*256+Math.round(oe(pn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=sn){fe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(as),Wn.s===0&&(Wn.h=as.h),as.s===0&&(as.h=Wn.h);let n=sc(Wn.h,as.h,e),s=sc(Wn.s,as.s,e),r=sc(Wn.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new le;le.NAMES=_f;var Vi=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new G,Si=new G,dc=new G,wi=new G,Ns=new G,Us=new G,Mu=new G,pc=new G,mc=new G,gc=new G,xc=new _e,vc=new _e,_c=new _e,Ur=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),Si.subVectors(n,e),dc.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(Si),l=Xn.dot(dc),c=Si.dot(Si),f=Si.dot(dc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),vc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),Si.subVectors(t,e),Xn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Xn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Us.subVectors(r,n),pc.subVectors(t,n);let l=Ns.dot(pc),c=Us.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,s);let f=Ns.dot(mc),h=Us.dot(mc);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ns,a);gc.subVectors(t,r);let d=Ns.dot(gc),m=Us.dot(gc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Us,o);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return Mu.subVectors(r,s),o=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(Mu,o);let p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Er),Ea.subVectors(this.max,Er),zs.subVectors(t.a,Er),Fs.subVectors(t.b,Er),Os.subVectors(t.c,Er),!yc(pp,zs,Fs,Os,Ea)))return!1;Bi.subVectors(Fs,zs),ki.subVectors(Os,Fs),os.subVectors(zs,Os);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-os.z,os.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,os.z,0,-os.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-os.y,os.x,0];return yc(e,zs,Fs,Os,Ea)?(Aa.crossVectors(Bi,ki),e=[Aa.x,Aa.y,Aa.z],yc(e,zs,Fs,Os,Ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new G,new G,new G,new G,new G,new G,new G,new G],qn=new G,Ta=new Wi,zs=new G,Fs=new G,Os=new G,Bi=new G,ki=new G,os=new G,Er=new G,Ea=new G,Aa=new G,ls=new G,pp=[1,0,0,0,1,0,0,0,1];function yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),f=n.dot(ls);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ze=new G,Ra=new Yt,mp=0,We=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vf(t,this.array)}};var zr=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},gp=new Wi,Ar=new G,Mc=new G,Ks=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Mc)),this.expandByPoint(Ar.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xp=0,zn=new Ve,bc=new li,Bs=new G,Cn=new Wi,Rr=new Wi,ei=new G,Ca=new G,Pa=new G,Xe=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?Fr:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,Cn.min),Pa.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ca.addVectors(Cn.min,Rr.min),Pa.addVectors(Cn.max,Rr.max),Cn.expandByPoint(Ca),Cn.expandByPoint(Pa)):(Cn.expandByPoint(Rr.min),Cn.expandByPoint(Rr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ei.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),ei.add(Bs)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new G,l[P]=new G;let f=new G,h=new G,u=new G,d=new Yt,m=new Yt,v=new Yt,g=new G,p=new G;function _(P,A,I){c[P]=c[A]=c[I]=1,f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),h.sub(f),u.sub(f),m.sub(d),v.sub(d);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(N),o[P].add(g),o[A].add(g),o[I].add(g),l[P].add(p),l[A].add(p),l[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,A=S.length;P<A;++P){let I=S[P],N=I.start,L=I.count;for(let F=N,O=Math.min(t.count,N+L);F<O;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new G,R=new G,w=new G,x=new G;function b(P){w.fromBufferAttribute(s,P),x.copy(w);let A=o[P];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),R.crossVectors(x,A);let N=R.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,A=n.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,h=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new We(u,f,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new G,Pn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ml(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vf(t,this.data.array)}},Sc=new G,vp=new G,_p=new $t,$n=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yp=0,ps=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=ir,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=zc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new G,wc=new G,Ia=new G,La=new G,ho=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),La.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ia),o=La.dot(this.direction),l=-La.dot(Ia),c=La.lengthSq(),f=Math.abs(1-a*a),h,u,d,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wc).addScaledVector(Ia,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,p=n.x-a.x,_=n.y-a.y,S=n.z-a.z,M=Math.abs(l),R=Math.abs(c),w=Math.abs(f),x,b,P,A,I,N,L,F,O,H,V,X;if(M>=R&&M>=w?(P=l,N=h,O=m,X=p,l>=0?(x=c,b=f,A=u,I=d,L=v,F=g,H=_,V=S):(x=f,b=c,A=d,I=u,L=g,F=v,H=S,V=_)):R>=w?(P=c,N=u,O=v,X=_,c>=0?(x=f,b=l,A=d,I=h,L=g,F=m,H=S,V=p):(x=l,b=f,A=h,I=d,L=m,F=g,H=p,V=S)):(P=f,N=d,O=g,X=S,f>=0?(x=l,b=c,A=h,I=u,L=m,F=v,H=p,V=_):(x=c,b=l,A=u,I=h,L=v,F=m,H=_,V=p)),P===0)return null;let Y=x/P,tt=b/P,at=1/P,dt=A-Y*N,Ft=I-tt*N,j=L-Y*O,pt=F-tt*O,Mt=H-Y*X,Rt=V-tt*X,xt=Mt*pt-Rt*j,Bt=dt*Rt-Ft*Mt,we=j*Ft-pt*dt;if(s){if(xt<0||Bt<0||we<0)return null}else if((xt<0||Bt<0||we<0)&&(xt>0||Bt>0||we>0))return null;let mt=xt+Bt+we;if(mt===0)return null;let Nt=at*(xt*N+Bt*O+we*X);return(mt>0?Nt<0:Nt>0)?null:this.at(Nt/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new Ve,cs=new ho,Da=new Ks,wu=new G,Na=new G,Ua=new G,za=new G,Tu=new G,Eu=new G,Au=new G,Fa=new Yt,Oa=new Yt,Ba=new Yt,Tc=new _e,ka=new _e,Ru=new G,Ha=new G,me=class extends li{constructor(t=new Xe,e=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ka.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Tc.fromBufferAttribute(a[c],e),o?ka.addScaledVector(Tc,h):ka.addScaledVector(Tc.sub(n),h))}n.add(ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Da.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Da,wu)===null||cs.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=S;M<R;M+=3){let w=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Ga(this,p,t,n,c,f,h,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);s=Ga(this,a,t,n,c,f,h,_,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=S;M<R;M+=3){let w=M,x=M+1,b=M+2;s=Ga(this,p,t,n,c,f,h,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,S=g+1,M=g+2;s=Ga(this,a,t,n,c,f,h,_,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mp(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ha);return c<e.near||c>e.far?null:{distance:c,point:Ha.clone(),object:i}}function Ga(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Na),i.getVertexAttribute("position",l,Ua),i.getVertexAttribute("position",c,za);let f=Mp(i,t,e,n,Na,Ua,za,Ru);if(f){let h=new G;Ur.getBarycoord(Ru,Na,Ua,za,h),s&&(i.getVertexAttribute("uv",o,Fa),i.getVertexAttribute("uv",l,Oa),i.getVertexAttribute("uv",c,Ba),f.uv=new Yt().addScaledVector(Fa,h.x).addScaledVector(Oa,h.y).addScaledVector(Ba,h.z)),r&&(i.getVertexAttribute("uv1",o,Fa),i.getVertexAttribute("uv1",l,Oa),i.getVertexAttribute("uv1",c,Ba),f.uv1=new Yt().addScaledVector(Fa,h.x).addScaledVector(Oa,h.y).addScaledVector(Ba,h.z)),a&&(i.getVertexAttribute("normal",o,Tu),i.getVertexAttribute("normal",l,Eu),i.getVertexAttribute("normal",c,Au),f.normal=new G().addScaledVector(Tu,h.x).addScaledVector(Eu,h.y).addScaledVector(Au,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Ur.getNormal(Na,Ua,za,u.normal),f.face=u,f.barycoord=h}return f}var Zs=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,f=Ie,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var hs=new Ks,bp=new Yt(.5,.5),Va=new G,gs=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],S=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,d-f,p-m,R-_).normalize(),s[1].setComponents(c+a,d+f,p+m,R+_).normalize(),s[2].setComponents(c+o,d+h,p+v,R+S).normalize(),s[3].setComponents(c-o,d-h,p-v,R-S).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,p-g,R-M).normalize();else if(s[4].setComponents(c-l,d-u,p-g,R-M).normalize(),e===Fn)s[5].setComponents(c+l,d+u,p+g,R+M).normalize();else if(e===Ir)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=bp.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new Ve,uo=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(Cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Or=class extends ln{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ie,this.minFilter=Ie,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this}};var Br=class extends ln{constructor(t=[],e=Pi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends ln{constructor(t,e,n=Kn,s,r,a,o=Ie,l=Ie,c,f=ri,h=1){if(f!==ri&&f!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},kr=class extends Ri{constructor(t,e=Kn,n=Pi,s,r,a=Ie,o=Ie,l,c=ri){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hr=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Js=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(h,2));function m(v,g,p,_,S,M,R,w,x,b,P){let A=M/x,I=R/b,N=M/2,L=R/2,F=w/2,O=x+1,H=b+1,V=0,X=0,Y=new G;for(let tt=0;tt<H;tt++){let at=tt*I-L;for(let dt=0;dt<O;dt++){let Ft=dt*A-N;Y[v]=Ft*_,Y[g]=at*S,Y[p]=F,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[p]=w>0?1:-1,f.push(Y.x,Y.y,Y.z),h.push(dt/x),h.push(1-tt/b),V+=1}}for(let tt=0;tt<b;tt++)for(let at=0;at<x;at++){let dt=u+at+O*tt,Ft=u+at+O*(tt+1),j=u+(at+1)+O*(tt+1),pt=u+(at+1)+O*tt;l.push(dt,Ft,pt),l.push(Ft,j,pt),X+=6}o.addGroup(d,X,P),d+=X,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var js=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,v=[],g=n/2,p=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function _(){let M=new G,R=new G,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let P=[],A=b/r,I=A*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,F=L*l+o,O=Math.sin(F),H=Math.cos(F);R.x=I*O,R.y=-A*n+g,R.z=I*H,h.push(R.x,R.y,R.z),M.set(O,x,H).normalize(),u.push(M.x,M.y,M.z),d.push(L,1-A),P.push(m++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let A=v[P][b],I=v[P+1][b],N=v[P+1][b+1],L=v[P][b+1];(t>0||P!==0)&&(f.push(A,I,L),w+=3),(e>0||P!==r-1)&&(f.push(I,N,L),w+=3)}c.addGroup(p,w,0),p+=w}function S(M){let R=m,w=new Yt,x=new G,b=0,P=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let F=N/s*l+o,O=Math.cos(F),H=Math.sin(F);x.x=P*H,x.y=g*A,x.z=P*O,h.push(x.x,x.y,x.z),u.push(0,A,0),w.x=O*.5+.5,w.y=H*.5*A+.5,d.push(w.x,w.y),m++}for(let N=0;N<s;N++){let L=R+N,F=I+N;M===!0?f.push(F,F+1,L):f.push(F+1,F,L),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gr=class i extends Xe{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,h=new G,u=new Yt,d=new G,m=new G,v=new G,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let S=n+_*f*s,M=Math.sin(S),R=Math.cos(S);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*M,h.y=t[w].y,h.z=t[w].x*R,a.push(h.x,h.y,h.z),u.x=_/e,u.y=w/(t.length-1),o.push(u.x,u.y);let x=l[3*w+0]*M,b=l[3*w+1],P=l[3*w+0]*R;c.push(x,b,P)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let M=S+_*t.length,R=M,w=M+t.length,x=M+t.length+1,b=M+1;r.push(R,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){let _=p*u-a;for(let S=0;S<c;S++){let M=S*h-r;m.push(M,-_,0),v.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let S=_+c*p,M=_+c*(p+1),R=_+1+c*(p+1),w=_+1+c*p;d.push(S,M,w),d.push(M,R,w)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qs=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new G,u=new G,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],S=p/n,M=a+S*o,R=t*Math.cos(M),w=Math.sqrt(t*t-R*R),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let P=b/e,A=s+P*r;h.x=-w*Math.cos(A),h.y=R,h.z=w*Math.sin(A),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(P+x,1-S),_.push(c++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let S=f[p][_+1],M=f[p][_],R=f[p+1][_],w=f[p+1][_+1];(p!==0||a>0)&&d.push(S,M,w),(p!==n-1||l<Math.PI)&&d.push(M,R,w)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var yf={clone:bs,merge:xn},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fo=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var po=class extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,o=2*e-n;break;case Cc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=t,l=2*n-e;break;case Cc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,S=(-1-d)*g+(1.5+d)*v+.5*m,M=d*g-d*v;for(let R=0;R!==o;++R)r[R]=p*a[f+R]+_*a[c+R]+S*a[l+R]+M*a[h+R];return r}},xo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},vo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_o=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],p=d*u+m*2,_=h[p],S=h[p+1],M=t*u+m*2,R=f[M],w=f[M+1],x=Ap(n,e,_,R,s);r[m]=Mf(x,v,S,w,g)}return r}};function Mf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ep(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ap(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Mf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ep(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wa(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case ro:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case Ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wa(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wa(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&np(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let v=e[h+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ro;var qi=class extends Ln{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Cr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="color";var Mo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="number";var bo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Ln{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Cr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="vector";var Za={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Du(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Du(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Du(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new wo,tr=class{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=new WeakMap,To=class extends tr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Hs.get(a);h===void 0&&(h=[],Hs.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=qs("img");function l(){f(),e&&e(this);let h=Hs.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Hs.delete(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),Za.remove(`image:${t}`);let u=Hs.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(h)}Hs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Za.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var vs=class extends tr{constructor(t){super(t)}load(t,e,n,s){let r=new ln,a=new To(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Xa=new G,qa=new oi,ni=new G,Wr=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xa,qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Xa,qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new G,Nu=new Yt,Uu=new Yt,Mn=class extends Wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Uu),e.subVectors(Uu,Nu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Eo=class extends Wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ui=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gs=-90,Vs=1,er=class extends li{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Gs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Gs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Gs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Gs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Gs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Gs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ao=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",Rp=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",Cp="[^"+ah.replace("\\.","")+"]",Pp=/((?:WC+[\/:])*)/.source.replace("WC",oh),Ip=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Np=new RegExp("^"+Pp+Ip+Lp+Dp+"$"),Up=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Pc=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(t){let e=Np.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(n)||$a.includes(e.objectIndex)||$a.includes(s)||$a.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Pc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var dh=class dh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dh.prototype.isMatrix2=!0;var Ic=dh;function lh(i,t,e,n){let s=zp(n);switch(e){case Jc:return i*t;case Qc:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Fo:case Bo:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Qr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ta:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case Dn:case $c:return{byteLength:1,components:1};case sr:case Yc:case Zn:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case Kn:case Io:case Tn:return{byteLength:4,components:1};case Kc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Op(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,h),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pm=`#ifdef USE_ANISOTROPY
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
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,Fm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,og=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,fg=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Bp,alphahash_pars_fragment:kp,alphamap_fragment:Hp,alphamap_pars_fragment:Gp,alphatest_fragment:Vp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:$p,batching_vertex:Yp,begin_vertex:Kp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:jp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:am,color_vertex:om,common:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:fm,emissivemap_pars_fragment:dm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:xm,envmap_pars_fragment:vm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Pm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:bm,fog_fragment:Sm,fog_pars_fragment:wm,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Em,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Im,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Nm,lights_physical_fragment:Um,lights_physical_pars_fragment:zm,lights_fragment_begin:Fm,lights_fragment_maps:Om,lights_fragment_end:Bm,lightprobes_pars_fragment:km,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:$m,map_particle_pars_fragment:Ym,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:t0,morphtarget_vertex:e0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:a0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:d0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:M0,shadowmap_vertex:b0,shadowmask_pars_fragment:S0,skinbase_vertex:w0,skinning_pars_vertex:T0,skinning_vertex:E0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:P0,tonemapping_pars_fragment:I0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:N0,uv_pars_vertex:U0,uv_vertex:z0,worldpos_vertex:F0,background_vert:O0,background_frag:B0,backgroundCube_vert:k0,backgroundCube_frag:H0,cube_vert:G0,cube_frag:V0,depth_vert:W0,depth_frag:X0,distance_vert:q0,distance_frag:$0,equirect_vert:Y0,equirect_frag:K0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:j0,meshbasic_frag:Q0,meshlambert_vert:tg,meshlambert_frag:eg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:ag,meshphong_frag:og,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:fg,points_frag:dg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:xg},ia=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ci});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=je),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new me(new Js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pi||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(i,t,e){return new ia(i,{minFilter:Ii,generateMipmaps:t,type:Zn,colorSpace:fs,depthBuffer:e})}function ar(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:cn,blending:Ci,depthTest:!1,depthWrite:!1})}function Sf(i){return ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(i){return ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vg=256,Tf=256,_g=512,gh=class{constructor(t){this._cubeMapGenerator=new vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),vg),o=Math.min(2*a,Tf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_l(a,!1,!1),n.texture.minFilter=je);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=yg());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),Tf),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function yg(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},mi={basic:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:xn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:xn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new le(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:xn([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:xn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:xn([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:xn([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:xn([wt.common,wt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:xn([wt.lights,wt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};mi.physical={uniforms:xn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var gl={r:0,b:0,g:0},Mg=new Ve,Xf=new $t;Xf.set(-1,0,0,0,1,0,0,0,1);function bg(i,t,e,n,s,r){let a=new le(0),o=s===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,m=null;function v(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Pi||x===Zi||x===$r||x===Yr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(R):w=t.get(w)}return w}function g(R){let w=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let b=R.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new gh(i)),x.renderTarget=m.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(R){let w=!1,x=v(R);x===null?S(a,o):x&&x.isColor&&(S(x,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new me(new Js(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:bs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=fe.getTransfer(x.colorSpace)!==Se,(f!==x||h!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new In(2,2),new Fe({name:"BackgroundMaterial",uniforms:bs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=fe.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,w){R.getRGB(gl,rh(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:p,addToRenderList:_,dispose:M}}function Sg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,N,L,F,O){let H=!1,V=h(I,F,L,N);r!==V&&(r=V,c(r.object)),H=d(I,F,L,O),H&&m(I,F,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(I,N,L,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function h(I,N,L,F){let O=F.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let V=I.isInstancedMesh===!0?I.id:0,X=H[V];X===void 0&&(X={},H[V]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let tt=Y[O];return tt===void 0&&(tt=u(l()),Y[O]=tt),tt}function u(I){let N=[],L=[],F=[];for(let O=0;O<e;O++)N[O]=0,L[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,N,L,F){let O=r.attributes,H=N.attributes,V=0,X=L.getAttributes();for(let Y in X)if(X[Y].location>=0){let at=O[Y],dt=H[Y];if(dt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(I,N,L,F){let O={},H=N.attributes,V=0,X=L.getAttributes();for(let Y in X)if(X[Y].location>=0){let at=H[Y];at===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),O[Y]=dt,V++}r.attributes=O,r.attributesNum=V,r.index=F}function v(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function g(I){p(I,0)}function p(I,N){let L=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;L[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),O[I]!==N&&(i.vertexAttribDivisor(I,N),O[I]=N)}function _(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,F=N.length;L<F;L++)N[L]!==I[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function S(I,N,L,F,O,H,V){V===!0?i.vertexAttribIPointer(I,N,L,O,H):i.vertexAttribPointer(I,N,L,F,O,H)}function M(I,N,L,F){v();let O=F.attributes,H=L.getAttributes(),V=N.defaultAttributeValues;for(let X in H){let Y=H[X];if(Y.location>=0){let tt=O[X];if(tt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let at=tt.normalized,dt=tt.itemSize,Ft=t.get(tt);if(Ft===void 0)continue;let j=Ft.buffer,pt=Ft.type,Mt=Ft.bytesPerElement,Rt=pt===i.INT||pt===i.UNSIGNED_INT||tt.gpuType===Io;if(tt.isInterleavedBufferAttribute){let xt=tt.data,Bt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,we=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let mt=0;mt<Y.locationSize;mt++)p(Y.location+mt,xt.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let mt=0;mt<Y.locationSize;mt++)g(Y.location+mt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let mt=0;mt<Y.locationSize;mt++)S(Y.location+mt,dt/Y.locationSize,pt,at,Bt*Mt,(we+dt/Y.locationSize*mt)*Mt,Rt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<Y.locationSize;xt++)p(Y.location+xt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<Y.locationSize;xt++)g(Y.location+xt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let xt=0;xt<Y.locationSize;xt++)S(Y.location+xt,dt/Y.locationSize,pt,at,dt*Mt,dt/Y.locationSize*xt*Mt,Rt)}}else if(V!==void 0){let at=V[X];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(Y.location,at);break;case 3:i.vertexAttrib3fv(Y.location,at);break;case 4:i.vertexAttrib4fv(Y.location,at);break;default:i.vertexAttrib1fv(Y.location,at)}}}}_()}function R(){P();for(let I in n){let N=n[I];for(let L in N){let F=N[L];for(let O in F){let H=F[O];for(let V in H)f(H[V].object),delete H[V];delete F[O]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let L in N){let F=N[L];for(let O in F){let H=F[O];for(let V in H)f(H[V].object),delete H[V];delete F[O]}}delete n[I.id]}function x(I){for(let N in n){let L=n[N];for(let F in L){let O=L[F];if(O[I.id]===void 0)continue;let H=O[I.id];for(let V in H)f(H[V].object),delete H[V];delete O[I.id]}}}function b(I){for(let N in n){let L=n[N],F=I.isInstancedMesh===!0?I.id:0,O=L[F];if(O!==void 0){for(let H in O){let V=O[H];for(let X in V)f(V[X].object),delete V[X];delete O[H]}delete L[F],Object.keys(L).length===0&&delete n[N]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function wg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Nn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==Tn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:w}}function Eg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $n,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,S=_*4,M=p.clippingState||null;l.value=M,M=f(m,u,S,d);for(let R=0;R!==S;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=d;S!==v;++S,M+=4)a.copy(h[S]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ef=256,Ag=3,Rg=20,qf=256,$f=16,Cg=3,Pg=new G,Ig=new le,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Ig));let g=new er(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ef,pl(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Zi?this._setSize(t.image.length===0?Ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_l(t,!1,!1),n=Math.log2(t)-Ag;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Dg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Cg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ng());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Lg(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Dg(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function Ng(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function Ug(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$r||d===Yr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ia(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===$r||d===Yr,v=d===Pi||d===Zi;if(m||v){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new yl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new yl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===$r?u.mapping=Pi:d===Yr&&(u.mapping=Zi),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,S=g.count>=65535?Fr:zr,M=new S(Math.ceil(_/3)*6,1),R=M.array;if(v!==null){let x=v.array;p=v.version;for(let b=0,P=0;b<_;b+=3){let A=x[b+0],I=x[b+1],N=x[b+2];R[P++]=A,R[P++]=I,R[P++]=I,R[P++]=N,R[P++]=N,R[P++]=A}}else{p=g.version;for(let x=0,b=0;x<_;x+=3){let P=x+0,A=x+1,I=x+2;R[b++]=P,R[b++]=A,R[b++]=A,R[b++]=I,R[b++]=I,R[b++]=P}}M.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,M)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function Og(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kg(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*R*4*h),x=new Dr(w,M,R,h);x.type=Tn,x.needsUpdate=!0;let b=S*4;for(let A=0;A<h;A++){let I=g[A],N=p[A],L=_[A],F=M*R*4*A;for(let O=0;O<I.count;O++){let H=O*b;d===!0&&(s.fromBufferAttribute(I,O),w[F+H+0]=s.x,w[F+H+1]=s.y,w[F+H+2]=s.z,w[F+H+3]=0),m===!0&&(s.fromBufferAttribute(N,O),w[F+H+4]=s.x,w[F+H+5]=s.y,w[F+H+6]=s.z,w[F+H+7]=0),v===!0&&(s.fromBufferAttribute(L,O),w[F+H+8]=s.x,w[F+H+9]=s.y,w[F+H+10]=s.z,w[F+H+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new Yt(M,R)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hg(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Gg={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function Vg(i,t,e,n,s,r){let a=new mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Xe;f.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ge([0,2,0,0,2,0],2));let h=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(f,h),d=new Eo(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,_=null,S=[],M=!1,R=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<S.length;b++){let P=S[b];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new mn(x,b,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(x,b,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ri(x,b),r===!0&&(c.format=di,c.type=ys)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<S.length;A++){let I=S[A];I.setSize&&I.setSize(x,b),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===fi&&S.length===0)return!1;if(_=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,g=!0;let x=performance.now(),b=(x-R)/1e3;R=x;let P=a,A=o;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(w,A,P,b),N.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,h.defines={},fe.getTransfer(m)===Se&&(h.defines.SRGB_TRANSFER="");let I=Gg[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(_),w.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var Yf=new ln,Kf=new Ri(1,1),Zf=new kr(1),Jf=new Dr,jf=new co,Qf=new Br,Af=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),If=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=Rf[t];e===void 0&&(e=new Int32Array(t),Rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),tn(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),tn(e,n)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Cf.set(n),i.uniformMatrix4fv(this.addr,!1,Cf),tn(e,n)}}function Jg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(Kf):r=Yf,e.setTexture2D(t||r,s)}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jf,s)}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(Zf):r=Qf,e.setTextureCube(t||r,s)}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jf,s)}function cx(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return $g;case 35674:return Yg;case 35675:return Kg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}function hx(i,t){i.uniform1fv(this.addr,t)}function ux(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function fx(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function dx(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function px(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mx(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gx(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xx(i,t){i.uniform1iv(this.addr,t)}function vx(i,t){i.uniform2iv(this.addr,t)}function _x(i,t){i.uniform3iv(this.addr,t)}function yx(i,t){i.uniform4iv(this.addr,t)}function Mx(i,t){i.uniform1uiv(this.addr,t)}function bx(i,t){i.uniform2uiv(this.addr,t)}function Sx(i,t){i.uniform3uiv(this.addr,t)}function wx(i,t){i.uniform4uiv(this.addr,t)}function Tx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(Kf):a=Yf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ex(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jf,r[a])}function Ax(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(Zf):a=Qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Rx(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jf,r[a])}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return _x;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cx(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cx(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Lf(i,t){i.seq.push(t),i.map[t.id]=t}function Px(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lf(e,c===void 0?new xh(o,i,t):new vh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new _h(o),Lf(e,h)),e=h}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Px(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ix=37297,Lx=0;function Dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nf=new $t;function Nx(i){fe._getMatrix(Nf,fe.workingColorSpace,i);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dx(i.getShaderSource(t),o)}else return r}function Ux(i,t){let e=Nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zx={[Oc]:"Linear",[Bc]:"Reinhard",[kc]:"Cineon",[Hc]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[Gc]:"Custom"};function Fx(i,t){let e=zx[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new G;function Ox(){fe.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function kx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function na(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(Gx,Vx)}function Vx(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(Wx,Xx)}function Xx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qx={[Xr]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function $x(i){return qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yx={[Zi]:"ENVMAP_MODE_REFRACTION"};function Kx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zx={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function Jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zx[i.combine]||"ENVMAP_BLENDING_NONE"}function jx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$x(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Kx(e),h=Jx(e),u=Bx(e),d=kx(r),m=s.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(na).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(na).join(`
`),g.length>0&&(g+=`
`)):(v=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),g=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?te.tonemapping_pars_fragment:"",e.toneMapping!==fi?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),Ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),a=yh(a),a=zf(a,e),a=Ff(a,e),o=yh(o),o=zf(o,e),o=Ff(o,e),a=Of(a),o=Of(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===gn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+v+a,S=p+g+o,M=Df(s,s.VERTEX_SHADER,_),R=Df(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(R)||"",F=I.trim(),O=N.trim(),H=L.trim(),V=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let Y=Uf(s,M,"vertex"),tt=Uf(s,R,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+Y+`
`+tt)}else F!==""?qt("WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(X=!1);X&&(A.diagnostics={runnable:V,programLog:F,vertexShader:{log:O,prefix:v},fragmentShader:{log:H,prefix:g}})}s.deleteShader(M),s.deleteShader(R),x=new rr(s,m),b=Hx(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Ix)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var Qx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=Qx++,this.code=t,this.usedTimes=0}};function tv(i){return i===Ji||i===Qr||i===ta}function ev(i,t,e,n,s,r){let a=new Nr,o=new Mh,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,P,A,I,N){let L=A.fog,F=I.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||O,H),X=u[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,at=tt!==void 0?tt.length:0,dt=0;F.morphAttributes.position!==void 0&&(dt=1),F.morphAttributes.normal!==void 0&&(dt=2),F.morphAttributes.color!==void 0&&(dt=3);let Ft,j,pt,Mt;if(X){let St=mi[X];Ft=St.vertexShader,j=St.fragmentShader}else{Ft=x.vertexShader,j=x.fragmentShader;let St=o.getVertexShaderStage(x),Qt=o.getFragmentShaderStage(x);o.update(x,St,Qt),pt=St.id,Mt=Qt.id}let Rt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,mt=!!x.map,Nt=!!x.matcap,zt=!!V,bt=zt&&V.isPMREMTexture===!0,Ht=!!x.aoMap,Vt=!!x.lightMap,se=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,He=!!x.displacementMap,ye=!!x.emissiveMap,re=!!x.metalnessMap,be=!!x.roughnessMap,Ee=x.anisotropy>0,z=x.clearcoat>0,$e=x.diffuseRoughness>0,ve=x.dispersion>0,Zt=x.retroreflectivity>0,ct=x.iridescence>0,Te=x.sheen>0,kt=x.transmission>0,It=Ee&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,y=z&&!!x.clearcoatNormalMap,B=z&&!!x.clearcoatRoughnessMap,et=$e&&!!x.diffuseRoughnessMap,Q=ct&&!!x.iridescenceMap,lt=ct&&!!x.iridescenceThicknessMap,ht=Te&&!!x.sheenColorMap,Z=Te&&!!x.sheenRoughnessMap,J=!!x.specularMap,ot=!!x.specularColorMap,Et=!!x.specularIntensityMap,D=kt&&!!x.transmissionMap,K=kt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,ft=x.alphaTest>0,vt=!!x.alphaHash,Gt=!!x.extensions,st=fi;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Kt=bt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Lt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:j,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:mt,matcap:Nt,envMap:zt,envMapMode:zt&&V.mapping,envMapPMREM:bt,envMapMaxLod:bt?Kt.length-1:null,envMapSize:bt?Kt[0].width:null,aoMap:Ht,lightMap:Vt,bumpMap:se,normalMap:pe,displacementMap:He,emissiveMap:ye,normalMapObjectSpace:pe&&x.normalMapType===af,normalMapTangentSpace:pe&&x.normalMapType===th,packedNormalMap:pe&&x.normalMapType===th&&tv(x.normalMap.format),metalnessMap:re,roughnessMap:be,anisotropy:Ee,anisotropyMap:It,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:$e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:Zt,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:Te,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ot,specularIntensityMap:Et,transmission:kt,transmissionMap:D,thicknessMap:K,gradientMap:nt,opaque:x.transparent===!1&&x.blending===ir&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:vt,combine:x.combine,mapUv:mt&&d(x.map.channel),aoMapUv:Ht&&d(x.aoMap.channel),lightMapUv:Vt&&d(x.lightMap.channel),bumpMapUv:se&&d(x.bumpMap.channel),normalMapUv:pe&&d(x.normalMap.channel),displacementMapUv:He&&d(x.displacementMap.channel),emissiveMapUv:ye&&d(x.emissiveMap.channel),metalnessMapUv:re&&d(x.metalnessMap.channel),roughnessMapUv:be&&d(x.roughnessMap.channel),anisotropyMapUv:It&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:ot&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pe||Ee),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(mt||rt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:mt&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:ye&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],P;if(b){let A=mi[b];P=yf.clone(A.uniforms)}else P=x.uniforms;return P}function S(x,b){let P=f.get(b);return P!==void 0?++P.usedTimes:(P=new jx(i,b,x,s),c.push(P),f.set(b,P)),P}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:w}}function nv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,v,g,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=p),t++,_}function l(u,d,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);let S=o(u,d,m,v,g,p);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(u,d,m,v,g,p){let _=o(u,d,m,v,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||iv),n.length>1&&n.sort(d||kf),s.length>1&&s.sort(d||kf)}function h(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hf,i.set(n,[a])):s>=r.length?(a=new Hf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new le};break;case"SpotLight":e={position:new G,direction:new G,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ov=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cv(i){let t=new rv,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ve,a=new Ve;function o(c){let f=0,h=0,u=0,d=0,m=0,v=0,g=0,p=0,_=0,S=0,M=0,R=0,w=0,x=0,b=0,P=0;c.sort(lv);for(let I=0,N=c.length;I<N;I++){let L=c[I],F=L.color,O=L.intensity,H=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ji?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=F.r*O,h+=F.g*O,u+=F.b*O;else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,tt=e.get(L);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=V;let at=Y.getViewportCount();for(let dt=0;dt<at;dt++)n.sunShadowMatrix[v+dt]=Y.getMatrix(dt),n.sunShadowCascade[v+dt]=Y._cascadeData[dt];v+=at,m++}n.sun[d]=X,d++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,tt=e.get(L);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=X,g++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(F).multiplyScalar(O),X.distance=H,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;let Y=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,Y.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[_]=Y.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=V,x++}_++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(F).multiplyScalar(O),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=X,S++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Y=L.shadow,tt=e.get(L);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=L.shadow.matrix,w++}n.point[p]=X,p++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(O),X.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[M]=X,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==R||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=g,A.pointLength=p,A.spotLength=_,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=R,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=b,n.version=ov++)}function l(c,f){let h=0,u=0,d=0,m=0,v=0,g=0,p=f.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Gf(i){let t=new cv(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gf(i),t.set(s,[o])):r>=a.length?(o=new Gf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,dv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],pv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Vf=new Ve,ea=new G,mh=new G;function mv(i,t,e){let n=new gs,s=new Yt,r=new Yt,a=new _e,o=new po,l=new mo,c={},f=e.maxTextureSize,h={[Yi]:cn,[cn]:Yi,[Ae]:Ae},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Xe;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let p=this.type;this.render=function(w,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ou&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ci),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==this.type;L&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=w.length;F<O;F++){let H=w[F],V=H.shadow;if(V===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===nr){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new mn(s.x,s.y,{format:Ji,type:Zn,minFilter:je,magFilter:je,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new Ri(s.x,s.y,Tn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=ri,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ie,V.map.depthTexture.magFilter=Ie}else H.isPointLight?(V.map=new ia(s.x),V.map.depthTexture=new kr(s.x,Kn)):(V.map=new mn(s.x,s.y),V.map.depthTexture=new Ri(s.x,s.y,Kn)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=ri,this.type===Xr?(V.map.depthTexture.compareFunction=Y?nh:eh,V.map.depthTexture.minFilter=je,V.map.depthTexture.magFilter=je):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ie,V.map.depthTexture.magFilter=Ie);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,b);let at=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let dt=0;dt<tt;dt++){let Ft=V.getCamera(dt);if(H.isPointLight){let j=V.camera,pt=V.matrix,Mt=H.distance||j.far;Mt!==j.far&&(j.far=Mt,j.updateProjectionMatrix()),ea.setFromMatrixPosition(H.matrixWorld),j.position.copy(ea),mh.copy(j.position),mh.add(dv[dt]),j.up.copy(pv[dt]),j.lookAt(mh),j.updateMatrixWorld(),pt.makeTranslation(-ea.x,-ea.y,-ea.z),Vf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Vf,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(dt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}n=V.getFrustum(dt),M(x,b,Ft,H,at,this.type)}V.isPointLightShadow!==!0&&this.type===nr&&_(V,b),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,I)};function _(w,x){let b=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:Ji,type:Zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,v,null)}function S(w,x,b,P){let A=null,I=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,L=x.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let O=F[L];O===void 0&&(O=A.clone(),F[L]=O,x.addEventListener("dispose",R)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,P===nr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=b}return A}function M(w,x,b,P,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===nr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=t.update(w),O=w.material;if(Array.isArray(O)){let H=F.groups;for(let V=0,X=H.length;V<X;V++){let Y=H[V],tt=O[Y.materialIndex];if(tt&&tt.visible){let at=S(w,tt,P,I);w.onBeforeShadow(i,w,x,b,F,at,Y),i.renderBufferDirect(b,null,F,at,w,Y),w.onAfterShadow(i,w,x,b,F,at,Y)}}}else if(O.visible){let H=S(w,O,P,I);w.onBeforeShadow(i,w,x,b,F,H,null),i.renderBufferDirect(b,null,F,H,w,null),w.onAfterShadow(i,w,x,b,F,H,null)}}let L=w.children;for(let F=0,O=L.length;F<O;F++)M(L[F],x,b,P,A,I)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let P=c[b],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function gv(i,t){function e(){let D=!1,K=new _e,nt=null,rt=new _e(0,0,0,0);return{setMask:function(ft){nt!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){D=ft},setClear:function(ft,vt,Gt,st,Kt){Kt===!0&&(ft*=st,vt*=st,Gt*=st),K.set(ft,vt,Gt,st),rt.equals(K)===!1&&(i.clearColor(ft,vt,Gt,st),rt.copy(K))},reset:function(){D=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,nt=null,rt=null,ft=null;return{setReversed:function(vt){if(K!==vt){let Gt=t.get("EXT_clip_control");vt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let st=ft;ft=null,this.setClear(st)}},getReversed:function(){return K},setTest:function(vt){vt?xt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!D&&(i.depthMask(vt),nt=vt)},setFunc:function(vt){if(K&&(vt=gf[vt]),rt!==vt){switch(vt){case Ja:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=vt}},setLocked:function(vt){D=vt},setClear:function(vt){ft!==vt&&(ft=vt,K&&(vt=1-vt),i.clearDepth(vt))},reset:function(){D=!1,nt=null,rt=null,ft=null,K=!1}}}function s(){let D=!1,K=null,nt=null,rt=null,ft=null,vt=null,Gt=null,st=null,Kt=null;return{setTest:function(Lt){D||(Lt?xt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Lt){K!==Lt&&!D&&(i.stencilMask(Lt),K=Lt)},setFunc:function(Lt,St,Qt){(nt!==Lt||rt!==St||ft!==Qt)&&(i.stencilFunc(Lt,St,Qt),nt=Lt,rt=St,ft=Qt)},setOp:function(Lt,St,Qt){(vt!==Lt||Gt!==St||st!==Qt)&&(i.stencilOp(Lt,St,Qt),vt=Lt,Gt=St,st=Qt)},setLocked:function(Lt){D=Lt},setClear:function(Lt){Kt!==Lt&&(i.clearStencil(Lt),Kt=Lt)},reset:function(){D=!1,K=null,nt=null,rt=null,ft=null,vt=null,Gt=null,st=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,S=null,M=null,R=null,w=null,x=null,b=new le(0,0,0),P=0,A=!1,I=null,N=null,L=null,F=null,O=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=X>=2);let tt=null,at={},dt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),j=new _e().fromArray(dt),pt=new _e().fromArray(Ft);function Mt(D,K,nt,rt){let ft=new Uint8Array(4),vt=i.createTexture();i.bindTexture(D,vt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(K+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return vt}let Rt={};Rt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Xs),pe(!1),He(Lc),xt(i.CULL_FACE),Vt(Ci);function xt(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Bt(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function we(D,K){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(i.bindFramebuffer(D,K),u[D]=K,!0)}function mt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Nt(D,K){let nt=m,rt=!1;if(D){nt=d.get(K),nt===void 0&&(nt=[],d.set(K,nt));let ft=D.textures;if(nt.length!==ft.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Gt=ft.length;vt<Gt;vt++)nt[vt]=i.COLOR_ATTACHMENT0+vt;nt.length=ft.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function zt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let bt={[_s]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};bt[Hu]=i.MIN,bt[Gu]=i.MAX;let Ht={[Vu]:i.ZERO,[qr]:i.ONE,[Wu]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(D,K,nt,rt,ft,vt,Gt,st,Kt,Lt){if(D===Ci){g===!0&&(Bt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),D!==Co){if(D!==p||Lt!==A){if((_!==_s||R!==_s)&&(i.blendEquation(i.FUNC_ADD),_=_s,R=_s),Lt)switch(D){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}S=null,M=null,w=null,x=null,b.set(0,0,0),P=0,p=D,A=Lt}return}ft=ft||K,vt=vt||nt,Gt=Gt||rt,(K!==_||ft!==R)&&(i.blendEquationSeparate(bt[K],bt[ft]),_=K,R=ft),(nt!==S||rt!==M||vt!==w||Gt!==x)&&(i.blendFuncSeparate(Ht[nt],Ht[rt],Ht[vt],Ht[Gt]),S=nt,M=rt,w=vt,x=Gt),(st.equals(b)===!1||Kt!==P)&&(i.blendColor(st.r,st.g,st.b,Kt),b.copy(st),P=Kt),p=D,A=!1}function se(D,K){D.side===Ae?Bt(i.CULL_FACE):xt(i.CULL_FACE);let nt=D.side===cn;K&&(nt=!nt),pe(nt),D.blending===ir&&D.transparent===!1?Vt(Ci):Vt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function He(D){D!==zu?(xt(i.CULL_FACE),D!==N&&(D===Lc?i.cullFace(i.BACK):D===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),N=D}function ye(D){D!==L&&(V&&i.lineWidth(D),L=D)}function re(D,K,nt){D?(xt(i.POLYGON_OFFSET_FILL),(F!==K||O!==nt)&&(F=K,O=nt,a.getReversed()&&(K=-K,nt=-nt),i.polygonOffset(K,nt))):Bt(i.POLYGON_OFFSET_FILL)}function be(D){D?xt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Ee(D){D===void 0&&(D=i.TEXTURE0+H-1),tt!==D&&(i.activeTexture(D),tt=D)}function z(D,K,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+H-1:nt=tt);let rt=at[nt];rt===void 0&&(rt={type:void 0,texture:void 0},at[nt]=rt),(rt.type!==D||rt.texture!==K)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(D,K||Rt[D]),rt.type=D,rt.texture=K)}function $e(){let D=at[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ct(){try{i.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Te(){try{i.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function y(){try{i.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function B(){try{i.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Q(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function lt(D,K){h[D]!==K&&(i.pixelStorei(D,K),h[D]=K)}function ht(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function Z(D){pt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function J(D,K){let nt=c.get(K);nt===void 0&&(nt=new WeakMap,c.set(K,nt));let rt=nt.get(D);rt===void 0&&(rt=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,rt,rt),nt.set(D,rt))}function ot(D,K,nt){let ft=c.get(K).get(D);l[ft]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},tt=null,at={},u={},l={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,S=null,M=null,R=null,w=null,x=null,b=new le(0,0,0),P=0,A=!1,I=null,N=null,L=null,F=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Bt,bindFramebuffer:we,getBoundFramebuffer:mt,drawBuffers:Nt,useProgram:zt,setBlending:Vt,setMaterial:se,setFlipSided:pe,setCullFace:He,setLineWidth:ye,setPolygonOffset:re,setScissorTest:be,activeTexture:Ee,bindTexture:z,unbindTexture:$e,compressedTexImage2D:ve,compressedTexImage3D:Zt,texImage2D:B,texImage3D:et,pixelStorei:lt,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:C,texStorage3D:y,texSubImage2D:ct,texSubImage3D:Te,compressedTexSubImage2D:kt,compressedTexSubImage3D:It,scissor:ht,viewport:Z,reset:Et}}function xv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,f=new WeakMap,h=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,y){return g?new OffscreenCanvas(C,y):qs("canvas")}function _(C,y,B){let et=1,Q=It(C);if((Q.width>B||Q.height>B)&&(et=B/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(et*Q.width),ht=Math.floor(et*Q.height);u===void 0&&(u=p(lt,ht));let Z=y?p(lt,ht):u;return Z.width=lt,Z.height=ht,Z.getContext("2d").drawImage(C,0,0,lt,ht),qt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+ht+")."),Z}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function S(C){return C.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,y,B,et,Q,lt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),B===i.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),y===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),B===i.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),B===i.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),y===i.RGBA){let J=lt?Pr:fe.getTransfer(Q);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=J===Se?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),B===i.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,y){let B;return C?y===null||y===Kn||y===ys?B=i.DEPTH24_STENCIL8:y===Tn?B=i.DEPTH32F_STENCIL8:y===sr&&(B=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Kn||y===ys?B=i.DEPTH_COMPONENT24:y===Tn?B=i.DEPTH_COMPONENT32F:y===sr&&(B=i.DEPTH_COMPONENT16),B}function b(C,y){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ie&&C.minFilter!==je?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function P(C){let y=new WeakRef(C);n.get(C).__ref=y,m.add(y),v.register(C,y,y)}function A(C){let y=n.get(C).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function I(C){L(C.target)}function N(C){F(C.target)}function L(C){C.removeEventListener("dispose",I),A(C),H(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&h.delete(C)}function F(C){C.removeEventListener("dispose",N),A(C),X(C)}function O(){for(let C of m){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):L(y))}m.clear(),h.clear()}function H(C){let y=n.get(C);if(y.__webglInit===void 0)return;let B=C.source,et=d.get(B);if(et){let Q=et[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(C),Object.keys(et).length===0&&d.delete(B)}n.remove(C)}function V(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let B=C.source,et=d.get(B);delete et[y.__cacheKey],a.memory.textures--}function X(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&L(B),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let lt=0;lt<y.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let et=C.textures;for(let Q=0,lt=et.length;Q<lt;Q++){let ht=n.get(et[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(C)}let Y=0;function tt(){Y=0}function at(){return Y}function dt(C){Y=C}function Ft(){let C=Y;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function j(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function pt(C,y){let B=n.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let et=C.image;if(et===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(B,C,y);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Mt(C,y){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Vt(B,C,y);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Rt(C,y){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Vt(B,C,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function xt(C,y){let B=n.get(C);if(C.version>0&&B.__version!==C.version){se(B,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let Bt={[us]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},we={[Ie]:i.NEAREST,[Po]:i.NEAREST_MIPMAP_NEAREST,[qc]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},mt={[lf]:i.NEVER,[ih]:i.ALWAYS,[cf]:i.LESS,[eh]:i.LEQUAL,[hf]:i.EQUAL,[nh]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function Nt(C,y){let B=y.magFilter,et=y.minFilter;if(y.type===Tn&&y.format!==ri&&y.format!==di&&t.has("OES_texture_float_linear")===!1&&((B!==Ie||et!==Ie&&et!==Po)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ie,et=et!==Ie&&et!==je&&y.mipmaps.length>0?Po:Ie),i.texParameteri(C,i.TEXTURE_WRAP_S,Bt[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Bt[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Bt[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,we[B]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,we[et]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ie||y.minFilter!==qc&&y.minFilter!==Ii||y.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function zt(C,y){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",I),P(y));let et=y.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let lt=j(y);if(lt!==C.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[lt].usedTimes++;let ht=Q[C.__cacheKey];ht!==void 0&&(Q[C.__cacheKey].usedTimes--,ht.usedTimes===0&&V(y)),C.__cacheKey=lt,C.__webglTexture=Q[lt].texture}return B}function bt(C,y,B){return Math.floor(Math.floor(C/B)/y)}function Ht(C,y,B,et){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,et,y.data);else{lt.sort((Et,D)=>Et.start-D.start);let ht=0;for(let Et=1;Et<lt.length;Et++){let D=lt[ht],K=lt[Et],nt=D.start+D.count,rt=bt(K.start,y.width,4),ft=bt(D.start,y.width,4);K.start<=nt+1&&rt===ft&&bt(K.start+K.count-1,y.width,4)===rt?D.count=Math.max(D.count,K.start+K.count-D.start):(++ht,lt[ht]=K)}lt.length=ht+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Et=0,D=lt.length;Et<D;Et++){let K=lt[Et],nt=Math.floor(K.start/4),rt=Math.ceil(K.count/4),ft=nt%y.width,vt=Math.floor(nt/y.width),Gt=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,ft,vt,Gt,st,B,et,y.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Vt(C,y,B){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);let Q=zt(C,y),lt=y.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+B);let ht=n.get(lt);if(lt.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=fe.getPrimaries(fe.workingColorSpace),Kt=y.colorSpace===Li?null:fe.getPrimaries(y.colorSpace),Lt=y.colorSpace===Li||st===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=_(y.image,!1,s.maxTextureSize);J=kt(y,J);let ot=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),D=w(y.internalFormat,ot,Et,y.normalized,y.colorSpace,y.isVideoTexture);Nt(et,y);let K,nt=y.mipmaps,rt=y.isVideoTexture!==!0,ft=ht.__version===void 0||Q===!0,vt=lt.dataReady,Gt=b(y,J);if(y.isDepthTexture)D=x(y.format===di,y.type),ft&&(rt?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ot,Et,null));else if(y.isDataTexture)if(nt.length>0){rt&&ft&&e.texStorage2D(i.TEXTURE_2D,Gt,D,nt[0].width,nt[0].height);for(let st=0,Kt=nt.length;st<Kt;st++)K=nt[st],rt?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,K.width,K.height,ot,Et,K.data):e.texImage2D(i.TEXTURE_2D,st,D,K.width,K.height,0,ot,Et,K.data);y.generateMipmaps=!1}else rt?(ft&&e.texStorage2D(i.TEXTURE_2D,Gt,D,J.width,J.height),vt&&Ht(y,J,ot,Et)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ot,Et,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,nt[0].width,nt[0].height,J.depth);for(let st=0,Kt=nt.length;st<Kt;st++)if(K=nt[st],y.format!==Nn)if(ot!==null)if(rt){if(vt)if(y.layerUpdates.size>0){let Lt=lh(K.width,K.height,y.format,y.type);for(let St of y.layerUpdates){let Qt=K.data.subarray(St*Lt/K.data.BYTES_PER_ELEMENT,(St+1)*Lt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,St,K.width,K.height,1,ot,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,J.depth,ot,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,D,K.width,K.height,J.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,J.depth,ot,Et,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,D,K.width,K.height,J.depth,0,ot,Et,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&ft&&e.texStorage2D(i.TEXTURE_2D,Gt,D,nt[0].width,nt[0].height);for(let st=0,Kt=nt.length;st<Kt;st++)K=nt[st],y.format!==Nn?ot!==null?rt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,K.width,K.height,ot,K.data):e.compressedTexImage2D(i.TEXTURE_2D,st,D,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,K.width,K.height,ot,Et,K.data):e.texImage2D(i.TEXTURE_2D,st,D,K.width,K.height,0,ot,Et,K.data)}else if(y.isDataArrayTexture)if(rt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,J.width,J.height,J.depth),vt)if(y.layerUpdates.size>0){let st=lh(J.width,J.height,y.format,y.type);for(let Kt of y.layerUpdates){let Lt=J.data.subarray(Kt*st/J.data.BYTES_PER_ELEMENT,(Kt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,J.width,J.height,1,ot,Et,Lt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,Et,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ot,Et,J.data);else if(y.isData3DTexture)rt?(ft&&e.texStorage3D(i.TEXTURE_3D,Gt,D,J.width,J.height,J.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,Et,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ot,Et,J.data);else if(y.isFramebufferTexture){if(ft)if(rt)e.texStorage2D(i.TEXTURE_2D,Gt,D,J.width,J.height);else{let st=J.width,Kt=J.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,D,st,Kt,0,ot,Et,null),st>>=1,Kt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),h.add(y),st.onpaint=Qt=>{let Ye=Qt.changedElements;for(let kn of h)Ye.includes(kn.image)&&(kn.needsUpdate=!0)},st.requestPaint();return}let Kt;try{Kt=st.getElementImageDefaultSize(J)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;st.requestPaint();return}let Lt=Math.ceil(Kt.width),St=Math.ceil(Kt.height);if(Lt===0||St===0)return;(ft||C.__width!==Lt||C.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Lt,C.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Lt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ft){let st=It(nt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,D,st.width,st.height)}for(let st=0,Kt=nt.length;st<Kt;st++)K=nt[st],rt?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ot,Et,K):e.texImage2D(i.TEXTURE_2D,st,D,ot,Et,K);y.generateMipmaps=!1}else if(rt){if(ft){let st=It(J);e.texStorage2D(i.TEXTURE_2D,Gt,D,st.width,st.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Et,J)}else e.texImage2D(i.TEXTURE_2D,0,D,ot,Et,J);S(y)&&y.mipmapsAutoUpdate===!0&&M(et),ht.__version=lt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function se(C,y,B){if(y.image.length!==6)return;let et=zt(C,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let lt=n.get(Q);if(Q.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+B);let ht=fe.getPrimaries(fe.workingColorSpace),Z=y.colorSpace===Li?null:fe.getPrimaries(y.colorSpace),J=y.colorSpace===Li||ht===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=y.isCompressedTexture||y.image[0].isCompressedTexture,Et=y.image[0]&&y.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!ot&&!Et?D[St]=_(y.image[St],!0,s.maxCubemapSize):D[St]=Et?y.image[St].image:y.image[St],D[St]=kt(y,D[St]);let K=D[0],nt=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),ft=w(y.internalFormat,nt,rt,y.normalized,y.colorSpace),vt=y.isVideoTexture!==!0,Gt=lt.__version===void 0||et===!0,st=Q.dataReady,Kt=b(y,K);Nt(i.TEXTURE_CUBE_MAP,y);let Lt;if(y.isDepthTexture){if(ft=x(y.format===di,y.type),Gt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,K.width,K.height,0,nt,rt,null)}else if(ot){vt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,ft,K.width,K.height);for(let St=0;St<6;St++){Lt=D[St].mipmaps;for(let Qt=0;Qt<Lt.length;Qt++){let Ye=Lt[Qt];y.format!==Nn?nt!==null?vt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,Ye.width,Ye.height,nt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,ft,Ye.width,Ye.height,0,Ye.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,Ye.width,Ye.height,nt,rt,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,ft,Ye.width,Ye.height,0,nt,rt,Ye.data)}}}else{if(Lt=y.mipmaps,vt&&Gt){Lt.length>0&&Kt++;let St=It(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,ft,St.width,St.height)}for(let St=0;St<6;St++)if(Et){vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,nt,rt,D[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,D[St].width,D[St].height,0,nt,rt,D[St].data);for(let Qt=0;Qt<Lt.length;Qt++){let kn=Lt[Qt].image[St].image;vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,kn.width,kn.height,nt,rt,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,ft,kn.width,kn.height,0,nt,rt,kn.data)}}else{vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,rt,D[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,nt,rt,D[St]);for(let Qt=0;Qt<Lt.length;Qt++){let Ye=Lt[Qt];vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,nt,rt,Ye.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,ft,nt,rt,Ye.image[St])}}}S(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function pe(C,y,B,et,Q,lt){let ht=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=w(B.internalFormat,ht,Z,B.normalized,B.colorSpace),ot=n.get(y),Et=n.get(B);if(Et.__renderTarget=y,!ot.__hasExternalTextures){let D=Math.max(1,y.width>>lt),K=Math.max(1,y.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,J,D,K,y.depth,0,ht,Z,null):e.texImage2D(Q,lt,J,D,K,0,ht,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Et.__webglTexture,0,Zt(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Et.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(C,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let et=y.depthTexture,Q=et&&et.isDepthTexture?et.type:null,lt=x(y.stencilBuffer,Q),ht=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(y),lt,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(y),lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,lt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,C)}else{let et=y.textures;for(let Q=0;Q<et.length;Q++){let lt=et[Q],ht=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),J=w(lt.internalFormat,ht,Z,lt.normalized,lt.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(y),J,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(C,y,B){let et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let lt=et?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||lt.width!==y.width||lt.height!==y.height)&&(lt.width=y.width,lt.height=y.height,y.depthTexture.needsUpdate=!0),et?xt(y.depthTexture,0):pt(y.depthTexture,0);let ht=Q.__webglTexture,Z=Zt(y),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ot=y.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ri)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ht,0);else if(y.depthTexture.format===di)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){let y=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=et}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)ye(y.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?ye(y.__webglFramebuffer[0],C,0):ye(y.__webglFramebuffer,C,0);else if(B){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=i.createRenderbuffer(),He(y.__webglDepthbuffer[et],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),He(y.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(C,y,B){let et=n.get(C);y!==void 0&&pe(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&re(C)}function Ee(C){let y=C.texture,B=n.get(C),et=n.get(y);C.addEventListener("dispose",N),P(C);let Q=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<y.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Z=0,J=Q.length;Z<J;Z++){let ot=n.get(Q[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ot=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),D=w(J.internalFormat,ot,Et,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),K=Zt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),He(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)pe(B.__webglFramebuffer[Z][J],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pe(B.__webglFramebuffer[Z],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,J=Q.length;Z<J;Z++){let ot=Q[Z],Et=n.get(ot),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Et.__webglTexture),Nt(D,ot),pe(B.__webglFramebuffer,C,ot,i.COLOR_ATTACHMENT0+Z,D,0),S(ot)&&M(D)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Nt(Z,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)pe(B.__webglFramebuffer[J],C,y,i.COLOR_ATTACHMENT0,Z,J);else pe(B.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,Z,0);S(y)?M(Z):y.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&re(C)}function z(C){let y=C.textures;for(let B=0,et=y.length;B<et;B++){let Q=y[B];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let lt=R(C),ht=n.get(Q).__webglTexture;e.bindTexture(lt,ht),M(lt),e.unbindTexture()}}}let $e=[];function ve(C){if(C.samples>0){if(ct(C)===!1){let y=C.textures,B=C.width,et=C.height,Q=i.COLOR_BUFFER_BIT,lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(C),Z=y.length>1;if(Z)for(let ot=0;ot<y.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ot=0;ot<y.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let Et=n.get(y[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,B,et,0,0,B,et,Q,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&$e.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<y.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let Et=n.get(y[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Zt(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(C){let y=a.render.frame;f.get(C)!==y&&(f.set(C,y),C.update())}function kt(C,y){let B=C.colorSpace,et=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==fs&&B!==Li&&(fe.getTransfer(B)===Se?(et!==Nn||Q!==Dn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",B)),y}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=tt,this.getTextureUnits=at,this.setTextureUnits=dt,this.setTexture2D=pt,this.setTexture2DArray=Mt,this.setTexture3D=Rt,this.setTextureCube=xt,this.rebindTextures=be,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ct,this.dispose=O}function vv(i,t){function e(n,s=Li){let r,a=fe.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Yc)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Nn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===Kr||n===Zr||n===Jr||n===jr)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===Bo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===Qr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===Yo||n===Ko||n===Zo||n===Jo||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===ta||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:_v,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Sh,p={},_=e.getContextAttributes(),S=null,M=null,R=[],w=[],x=new Yt,b=null,P=null,A=new Mn;A.viewport=new _e;let I=new Mn;I.viewport=new _e;let N=[A,I],L=new Ao,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=R[j];return pt===void 0&&(pt=new Ys,R[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=R[j];return pt===void 0&&(pt=new Ys,R[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=R[j];return pt===void 0&&(pt=new Ys,R[j]=pt),pt.getHandSpace()};function H(j){let pt=w.indexOf(j.inputSource);if(pt===-1)return;let Mt=R[pt];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||a),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let j=0;j<R.length;j++){let pt=w[j];pt!==null&&(w[j]=null,R[j].disconnect(pt))}F=null,O=null,g.reset();for(let j in p)delete p[j];if(t.setRenderTarget(S),d=null,u=null,h=null,s=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?di:ri,Rt=_.stencil?ys:Kn);let Bt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new mn(u.textureWidth,u.textureHeight,{format:Nn,type:Dn,depthTexture:new Ri(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new mn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(j){for(let pt=0;pt<j.removed.length;pt++){let Mt=j.removed[pt],Rt=w.indexOf(Mt);Rt>=0&&(w[Rt]=null,R[Rt].disconnect(Mt))}for(let pt=0;pt<j.added.length;pt++){let Mt=j.added[pt],Rt=w.indexOf(Mt);if(Rt===-1){for(let Bt=0;Bt<R.length;Bt++)if(Bt>=w.length){w.push(Mt),Rt=Bt;break}else if(w[Bt]===null){w[Bt]=Mt,Rt=Bt;break}if(Rt===-1)break}let xt=R[Rt];xt&&xt.connect(Mt)}}function Y(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pt=j.near,Mt=j.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),L.near=I.near=A.near=pt,L.far=I.far=A.far=Mt,(F!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,O=L.far),L.layers.mask=j.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Rt=j.parent,xt=L.cameras;Y(L,Rt);for(let Bt=0;Bt<xt.length;Bt++)Y(xt[Bt],Rt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),tt(j,L,Rt)};function tt(j,pt,Mt){Mt===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ao*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(j){return p[j]};let at=null;function dt(j,pt){if(f=pt.getViewerPose(c||a),m=pt,f!==null){let Mt=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Rt=!1;Mt.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let mt=0;mt<Mt.length;mt++){let Nt=Mt[mt],zt=null;if(d!==null)zt=d.getViewport(Nt);else{let Ht=h.getViewSubImage(u,Nt);zt=Ht.viewport,mt===0&&(t.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(M))}let bt=N[mt];bt===void 0&&(bt=new Mn,bt.layers.enable(mt),bt.viewport=new _e,N[mt]=bt),bt.matrix.fromArray(Nt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Nt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(zt.x,zt.y,zt.width,zt.height),mt===0&&(L.matrix.copy(bt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(bt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let mt=h.getDepthInformation(Mt[0]);mt&&mt.isValid&&mt.texture&&g.init(mt,s.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let mt=0;mt<Mt.length;mt++){let Nt=Mt[mt].camera;if(Nt){let zt=p[Nt];zt||(zt=new Hr,p[Nt]=zt);let bt=h.getCameraImage(Nt);zt.sourceTexture=bt}}}}for(let Mt=0;Mt<R.length;Mt++){let Rt=w[Mt],xt=R[Mt];Rt!==null&&xt!==void 0&&xt.update(Rt,pt,c||a)}at&&at(j,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),m=null}let Ft=new Wf;Ft.setAnimationLoop(dt),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}},Mv=new Ve,td=new $t;td.set(-1,0,0,0,1,0,0,0,1);function bv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),S=_.envMap,M=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(td),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={};function a(_,S){let M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,S){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let R=S.program;n.updateUBOMapping(_,R);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let S=i.createBuffer(),M=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=M.length;w<x;w++){let b=M[w];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)f(b[P],w,P,R);else f(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,M,R){if(u(_,S,M,R)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let A=x[P],I=v(A,!0);h(A,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function h(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function u(_,S,M,R){let w=_.value,x=S+"_"+M;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let b=R[x],P=!1;for(let A=0;A<w.length;A++)d(w[A],b,A)===!0&&(P=!0);return P}return d(w,R,x)}function d(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let R=S[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let S=_.uniforms,M=0,R=16;for(let x=0,b=S.length;x<b;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,I=P.length;A<I;A++){let N=P[A],L=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(S[x])||Array.isArray(N.value),O=M;for(let V=0,X=L.length;V<X;V++){let Y=L[V],tt=v(Y,F),at=M%R,dt=at%tt.boundary,Ft=at+dt;M+=dt,Ft!==0&&R-Ft<tt.storage&&(M+=R-Ft),V===0&&(O=M),M+=tt.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((M-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let w=M%R;return w>0&&(M+=R-w),_.__size=M,_.__cache={},this}function v(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let S=_.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Tv(){return pi===null&&(pi=new Zs(wv,16,16,Ji,Zn),pi.name="DFG_LUT",pi.minFilter=je,pi.magFilter=je,pi.wrapS=ii,pi.wrapT=ii,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Ml=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,g=new Set([zo,Uo,No]),p=new Set([Dn,Kn,sr,ys,Lo,Do]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,x=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,L=null,F=null,O=null;this._outputColorSpace=sn;let H=0,V=0,X=null,Y=-1,tt=null,at=new _e,dt=new _e,Ft=null,j=new le(0),pt=0,Mt=e.width,Rt=e.height,xt=1,Bt=null,we=null,mt=new _e(0,0,Mt,Rt),Nt=new _e(0,0,Mt,Rt),zt=!1,bt=new gs,Ht=new uo,Vt=!1,se=!1,pe=new Ve,He=new G,ye=new _e,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ee(){return X===null?xt:1}let z=n;function $e(T,U){return e.getContext(T,U)}let ve,Zt,ct,Te,kt,It,C,y,B,et,Q,lt,ht,Z,J,ot,Et,D,K,nt,rt,ft,vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let U="webgl2";if(z=$e(U,T),z===null)throw $e(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+T.message),T}function Gt(){ve=new zg(z),ve.init(),rt=new vv(z,ve),Zt=new Tg(z,ve,t,rt),ct=new gv(z,ve),Zt.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),L=z.createFramebuffer(),F=z.createFramebuffer(),O=z.createFramebuffer(),Te=new Bg(z),kt=new nv,It=new xv(z,ve,ct,kt,Zt,rt,Te),C=new Ug(A),y=new Op(z),ft=new Sg(z,y),B=new Fg(z,y,Te,ft),et=new Hg(z,B,y,ft,Te),D=new kg(z,Zt,It),J=new Eg(kt),Q=new ev(A,C,ve,Zt,ft,J),lt=new bv(A,kt),ht=new sv,Z=new hv(ve),Et=new bg(A,C,ct,et,m,l),ot=new mv(A,et,Zt),vt=new Sv(z,Te,Zt,ct),K=new wg(z,ve,Te),nt=new Og(z,ve,Te),Te.programs=Q.programs,A.capabilities=Zt,A.extensions=ve,A.properties=kt,A.renderLists=ht,A.shadowMap=ot,A.state=ct,A.info=Te}v!==Dn&&(P=new Vg(v,e.width,e.height,o,s,r));let st=new wh(A,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=ve.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ve.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(Mt,Rt,!1))},this.getSize=function(T){return T.set(Mt,Rt)},this.setSize=function(T,U,$=!0){if(st.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=T,Rt=U,e.width=Math.floor(T*xt),e.height=Math.floor(U*xt),$===!0&&(e.style.width=T+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Mt*xt,Rt*xt).floor()},this.setDrawingBufferSize=function(T,U,$){Mt=T,Rt=U,xt=$,e.width=Math.floor(T*$),e.height=Math.floor(U*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===Dn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(at)},this.getViewport=function(T){return T.copy(mt)},this.setViewport=function(T,U,$,W){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,U,$,W),ct.viewport(at.copy(mt).multiplyScalar(Ee()).round())},this.getScissor=function(T){return T.copy(Nt)},this.setScissor=function(T,U,$,W){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,U,$,W),ct.scissor(dt.copy(Nt).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){ct.setScissorTest(zt=T)},this.setOpaqueSort=function(T){Bt=T},this.setTransparentSort=function(T){we=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let W=0;if(T){let q=!1;if(X!==null){let _t=X.texture.format;q=g.has(_t)}if(q){let _t=X.texture.type,Ct=p.has(_t),yt=Et.getClearColor(),Tt=Et.getClearAlpha(),Ot=yt.r,Xt=yt.g,ue=yt.b;Ct?(_[0]=Ot,_[1]=Xt,_[2]=ue,_[3]=Tt,z.clearBufferuiv(z.COLOR,0,_)):(S[0]=Ot,S[1]=Xt,S[2]=ue,S[3]=Tt,z.clearBufferiv(z.COLOR,0,S))}else W|=z.COLOR_BUFFER_BIT}U&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Et.dispose(),ht.dispose(),Z.dispose(),It.dispose(),kt.dispose(),C.dispose(),et.dispose(),B.dispose(),ft.dispose(),vt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",jh),st.removeEventListener("sessionend",Qh),is.stop()};function Kt(T){T.preventDefault(),Lr("WebGLRenderer: Context Lost."),I=!0}function Lt(){Lr("WebGLRenderer: Context Restored."),I=!1;let T=Te.autoReset,U=ot.enabled,$=ot.autoUpdate,W=ot.needsUpdate,q=ot.type;Gt(),Te.autoReset=T,ot.enabled=U,ot.autoUpdate=$,ot.needsUpdate=W,ot.type=q}function St(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qt(T){let U=T.target;U.removeEventListener("dispose",Qt),Ye(U)}function Ye(T){kn(T),kt.remove(T)}function kn(T){let U=kt.get(T).programs;U!==void 0&&(U.forEach(function($){Q.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,W,q,_t){U===null&&(U=re);let Ct=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=qd(T,U,$,W,q);ct.setMaterial(W,Ct);let Tt=$.index,Ot=1;if(W.wireframe===!0){if(Tt=B.getWireframeAttribute($),Tt===void 0)return;Ot=2}let Xt=$.drawRange,ue=$.attributes.position,Dt=Xt.start*Ot,ae=(Xt.start+Xt.count)*Ot;_t!==null&&(Dt=Math.max(Dt,_t.start*Ot),ae=Math.min(ae,(_t.start+_t.count)*Ot)),Tt!==null?(Dt=Math.max(Dt,0),ae=Math.min(ae,Tt.count)):ue!=null&&(Dt=Math.max(Dt,0),ae=Math.min(ae,ue.count));let Ge=ae-Dt;if(Ge<0||Ge===1/0)return;ft.setup(q,W,yt,$,Tt);let Le,Pe=K;if(Tt!==null&&(Le=y.get(Tt),Pe=nt,Pe.setIndex(Le)),q.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*Ee()),Pe.setMode(z.LINES)):Pe.setMode(z.TRIANGLES);else if(q.isLine){let un=W.linewidth;un===void 0&&(un=1),ct.setLineWidth(un*Ee()),q.isLineSegments?Pe.setMode(z.LINES):q.isLineLoop?Pe.setMode(z.LINE_LOOP):Pe.setMode(z.LINE_STRIP)}else q.isPoints?Pe.setMode(z.POINTS):q.isSprite&&Pe.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let un=q._multiDrawStarts,Pt=q._multiDrawCounts,vn=q._multiDrawCount,Me=Tt?y.get(Tt).bytesPerElement:1,ss=kt.get(W).currentProgram.getUniforms();for(let fn=0;fn<vn;fn++)ss.setValue(z,"_gl_DrawID",fn),Pe.render(un[fn]/Me,Pt[fn])}else if(q.isInstancedMesh)Pe.renderInstances(Dt,Ge,q.count);else if($.isInstancedBufferGeometry){let un=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,un);Pe.renderInstances(Dt,Ge,Pt)}else Pe.render(Dt,Ge)};function Jh(T,U,$,W){N!==null&&T.isNodeMaterial&&N.setObject(W,T),Vt===!0&&J.setState(T,$,!1),T.transparent===!0&&T.side===Ae&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,_r(T,U,W),T.side=Yi,T.needsUpdate=!0,_r(T,U,W),T.side=Ae):_r(T,U,W)}this.compile=function(T,U,$=null){$===null&&($=T),N!==null&&N.renderStart(T,U,$),w=Z.get($),w.init(U),b.push(w),$.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),T!==$&&T.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),se=this.localClippingEnabled,Vt=J.init(this.clippingPlanes,se),Vt===!0&&J.setGlobalState(this.clippingPlanes,U),N!==null&&ot.render(w.state.shadowsArray,$,U);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let Ct=0;Ct<_t.length;Ct++){let yt=_t[Ct];Jh(yt,$,U,q),W.add(yt)}else Jh(_t,$,U,q),W.add(_t)}),w=b.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(T,U,$=null){let W=this.compile(T,U,$);return new Promise(q=>{function _t(){if(W.forEach(function(Ct){let Tt=kt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&W.delete(Ct)}),W.size===0){q(T);return}setTimeout(_t,10)}ve.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Wl=null;function Wd(T){Wl&&Wl(T)}function jh(){is.stop()}function Qh(){is.start()}let is=new Wf;is.setAnimationLoop(Wd),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(T){Wl=T,st.setAnimationLoop(T),T===null?is.stop():is.start()},st.addEventListener("sessionstart",jh),st.addEventListener("sessionend",Qh),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,U);let $=st.enabled===!0&&st.isPresenting===!0,W=P!==null&&(X===null||$)&&P.begin(A,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,U,X),w=Z.get(T,b.length),w.init(U),w.state.textureUnits=It.getTextureUnits(),b.push(w),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ht.setFromArrayCamera(U):bt.setFromProjectionMatrix(pe,Fn,U.reversedDepth),se=this.localClippingEnabled,Vt=J.init(this.clippingPlanes,se),R=ht.get(T,x.length),R.init(),x.push(R),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Xl(Ct,U,-1/0,A.sortObjects)}Xl(T,U,0,A.sortObjects),R.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&R.sort(Bt,we),be=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,be&&Et.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&J.beginShadows();let q=w.state.shadowsArray;if(ot.render(q,T,U),Vt===!0&&J.endShadows(),(W&&P.hasRenderPass())===!1){let Ct=R.opaque,yt=R.transmissive;if(w.setupLights(),U.isArrayCamera){let Tt=U.cameras;if(yt.length>0)for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let ue=Tt[Ot];eu(Ct,yt,T,ue)}be&&Et.render(T);for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let ue=Tt[Ot];tu(R,T,ue,ue.viewport)}}else yt.length>0&&eu(Ct,yt,T,U),be&&Et.render(T),tu(R,T,U)}X!==null&&V===0&&(It.updateMultisampleRenderTarget(X),It.updateRenderTargetMipmap(X)),W&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,U),ft.resetDefaultState(),Y=-1,tt=null,b.pop(),b.length>0?(w=b[b.length-1],It.setTextureUnits(w.state.textureUnits),Vt===!0&&J.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function Xl(T,U,$,W){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ct=U.isArrayCamera?Ht:bt;if(!T.frustumCulled||T.intersectsFrustum(Ct)){W&&ye.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let yt=et.update(T),Tt=T.material;Tt.visible&&R.push(T,yt,Tt,$,ye.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=U.isArrayCamera?Ht:bt;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let yt=et.update(T),Tt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ye.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ye.copy(yt.boundingSphere.center)),ye.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Tt)){let Ot=yt.groups;for(let Xt=0,ue=Ot.length;Xt<ue;Xt++){let Dt=Ot[Xt],ae=Tt[Dt.materialIndex];ae&&ae.visible&&R.push(T,yt,ae,$,ye.z,Dt,U)}}else Tt.visible&&R.push(T,yt,Tt,$,ye.z,null,U)}}}let _t=T.children;for(let Ct=0,yt=_t.length;Ct<yt;Ct++)Xl(_t[Ct],U,$,W)}function tu(T,U,$,W){let{opaque:q,transmissive:_t,transparent:Ct}=T;w.setupLightsView($),Vt===!0&&J.setGlobalState(A.clippingPlanes,$),W&&ct.viewport(at.copy(W)),q.length>0&&va(q,U,$),_t.length>0&&va(_t,U,$),Ct.length>0&&va(Ct,U,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function eu(T,U,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Dt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new mn(1,1,{generateMipmaps:!0,type:Dt?Zn:Dn,minFilter:Ii,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let _t=w.state.transmissionRenderTarget[W.id],Ct=W.viewport||at;_t.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(_t),A.getClearColor(j),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),be&&Et.render($);let Xt=A.toneMapping;A.toneMapping=fi;let ue=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Vt===!0&&J.setGlobalState(A.clippingPlanes,W),va(T,$,W),It.updateMultisampleRenderTarget(_t),It.updateRenderTargetMipmap(_t),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ae=0,Ge=U.length;ae<Ge;ae++){let Le=U[ae],{object:Pe,geometry:un,material:Pt,group:vn}=Le;if(Pt.side===Ae&&Pe.layers.test(W.layers)){let Me=Pt.side;Pt.side=cn,Pt.needsUpdate=!0,nu(Pe,$,W,un,Pt,vn),Pt.side=Me,Pt.needsUpdate=!0,Dt=!0}}Dt===!0&&(It.updateMultisampleRenderTarget(_t),It.updateRenderTargetMipmap(_t))}A.setRenderTarget(yt,Tt,Ot),A.setClearColor(j,pt),ue!==void 0&&(W.viewport=ue),A.toneMapping=Xt}function va(T,U,$){let W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,_t=T.length;q<_t;q++){let Ct=T[q],{object:yt,geometry:Tt,group:Ot}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),yt.layers.test($.layers)&&nu(yt,U,$,Tt,Xt,Ot)}}function nu(T,U,$,W,q,_t){N!==null&&q.isNodeMaterial&&N.setObject(T,q),T.onBeforeRender(A,U,$,W,q,_t),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,U,$,W,T,_t),q.transparent===!0&&q.side===Ae&&q.forceSinglePass===!1?(q.side=cn,q.needsUpdate=!0,A.renderBufferDirect($,U,W,q,T,_t),q.side=Yi,q.needsUpdate=!0,A.renderBufferDirect($,U,W,q,T,_t),q.side=Ae):A.renderBufferDirect($,U,W,q,T,_t),T.onAfterRender(A,U,$,W,q,_t)}function iu(T){let U=0;for(let $ of T)$.texture!==null&&U++;return U}function _r(T,U,$){U.isScene!==!0&&(U=re);let W=kt.get(T),q=w.state.lights,_t=w.state.shadowsArray,Ct=q.state.version,yt=Q.getParameters(T,q.state,_t,U,$,w.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(yt),Ot=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=C.get(T.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",Qt),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let ue=Ot.get(Tt);if(ue!==void 0){if(W.currentProgram===ue&&W.lightsStateVersion===Ct)return ru(T,yt),ue}else yt.uniforms=Q.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,$,yt),T.onBeforeCompile(yt,A),ue=Q.acquireProgram(yt,Tt),Ot.set(Tt,ue),W.uniforms=yt.uniforms;let Dt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=J.uniform),ru(T,yt),W.needsLights=Yd(T),W.lightsStateVersion=Ct,W.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.sunLights.value=q.state.sun,Dt.sunLightShadows.value=q.state.sunShadow,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.sunShadowMatrix.value=q.state.sunShadowMatrix,Dt.sunShadowCascade.value=q.state.sunShadowCascade,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=iu(w.state.lightProbeGridArray),W.currentProgram=ue,W.uniformsList=null,ue}function Xd(T,U,$,W,q){let _t=kt.get(T),Ct=_t.currentProgram.id+","+W+","+q,yt=_t.programVariants.get(Ct);return yt===void 0?(yt=_r(T,U,$),_t.programVariants.set(Ct,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=q),yt}function su(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=rr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function ru(T,U){let $=kt.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function qd(T,U,$,W,q){U.isScene!==!0&&(U=re),It.resetTextureUnits();let _t=U.fog,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,yt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:fe.workingColorSpace,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=C.get(W.envMap||Ct,Tt),Xt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ue=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!$.morphAttributes.position,ae=!!$.morphAttributes.normal,Ge=!!$.morphAttributes.color,Le=fi;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Le=A.toneMapping);let Pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,un=Pe!==void 0?Pe.length:0,Pt=kt.get(W),vn=w.state.lights;if(Vt===!0&&(se===!0||T!==tt)){let De=T===tt&&W.id===Y;J.setState(W,T,De)}let Me=!1,ss=!1;W.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==vn.state.version||q.isBatchedMesh&&Pt.batching===!1||!q.isBatchedMesh&&Pt.batching===!0||q.isBatchedMesh&&Pt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pt.instancing===!1||!q.isInstancedMesh&&Pt.instancing===!0||q.isSkinnedMesh&&Pt.skinning===!1||!q.isSkinnedMesh&&Pt.skinning===!0||q.isInstancedMesh&&Pt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pt.instancingMorph===!1&&q.morphTexture!==null||Pt.envMap!==Ot||W.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==J.numPlanes||Pt.numIntersection!==J.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==ue||Pt.morphTargets!==Dt||Pt.morphNormals!==ae||Pt.morphColors!==Ge||Pt.morphTargetsCount!==un||Pt.numLightProbeGrids!==iu(w.state.lightProbeGridArray)?Me=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==Le)&&(ss=!0):(Me=!0,Pt.__version=W.version);let fn=Pt.currentProgram;(Me===!0||ss===!0)&&(fn=ss===!0?Xd(W,U,q,yt,Le):_r(W,U,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,fn,Pt));let _a=!1,Fi=!1,rs=!1,xe=fn.getUniforms(),nn=Pt.uniforms;if(ct.useProgram(fn.program)&&(_a=!0,Fi=!0,rs=!0),W.id!==Y&&(Y=W.id,Fi=!0),_a||tt!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",T.projectionMatrix),xe.setValue(z,"viewMatrix",T.matrixWorldInverse);let Je=xe.map.cameraPosition;Je!==void 0&&Je.setValue(z,He.setFromMatrixPosition(T.matrixWorld)),Zt.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,Fi=!0,rs=!0)}if(Pt.needsLights&&(vn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",vn.state.sunShadowMap,It),vn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,It),vn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",vn.state.spotShadowMap,It),vn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",vn.state.pointShadowMap,It)),q.isSkinnedMesh){xe.setOptional(z,q,"bindMatrix"),xe.setOptional(z,q,"bindMatrixInverse");let De=q.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),xe.setValue(z,"boneTexture",De.boneTexture,It))}q.isBatchedMesh&&(xe.setOptional(z,q,"batchingTexture"),xe.setValue(z,"batchingTexture",q._matricesTexture,It),xe.setOptional(z,q,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",q._indirectTexture,It),xe.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",q._colorsTexture,It));let Hn=$.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&D.update(q,$,fn),(Fi||Pt.receiveShadow!==q.receiveShadow)&&(Pt.receiveShadow=q.receiveShadow,xe.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(nn.envMapIntensity.value=U.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Tv()),Fi){if(xe.setValue(z,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&$d(nn,rs),_t&&W.fog===!0&&lt.refreshFogUniforms(nn,_t),lt.refreshMaterialUniforms(nn,W,xt,Rt,w.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let De=M,Je=0;for(let Qn of w.state.lightProbeGridArray)Qn.texture!==null&&(De.textures[Je]=Qn.texture,De.min[Je]=Qn.boundingBox.min,De.max[Je]=Qn.boundingBox.max,De.resolution[Je]=Qn.resolution,De.intensity[Je]=Qn.intensity,Je++);for(let Qn in De)De[Qn].length=Je;nn.probesSH.value=De.textures,nn.probesMin.value=De.min,nn.probesMax.value=De.max,nn.probesResolution.value=De.resolution,nn.probesIntensity.value=De.intensity}rr.upload(z,su(Pt),nn,It)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(rr.upload(z,su(Pt),nn,It),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(z,"center",q.center),xe.setValue(z,"modelViewMatrix",q.modelViewMatrix),xe.setValue(z,"normalMatrix",q.normalMatrix),xe.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let De=W.uniformsGroups;for(let Je=0,Qn=De.length;Je<Qn;Je++){let ou=De[Je];vt.update(ou,fn),vt.bind(ou,fn)}}return fn}function $d(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Yd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,U,$){let W=kt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=U,kt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let $=kt.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){X=T,H=U,V=$;let W=null,q=!1,_t=!1;if(T){let yt=kt.get(T);if(yt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(z.FRAMEBUFFER,yt.__webglFramebuffer),at.copy(T.viewport),dt.copy(T.scissor),Ft=T.scissorTest,ct.viewport(at),ct.scissor(dt),ct.setScissorTest(Ft),Y=-1;return}else if(yt.__webglFramebuffer===void 0)It.setupRenderTarget(T);else if(yt.__hasExternalTextures)It.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&kt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let Ot=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?W=Ot[U][$]:W=Ot[U],q=!0):T.samples>0&&It.useMultisampledRTT(T)===!1?W=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[$]:W=Ot,at.copy(T.viewport),dt.copy(T.scissor),Ft=T.scissorTest}else at.copy(mt).multiplyScalar(xt).round(),dt.copy(Nt).multiplyScalar(xt).round(),Ft=zt;if($!==0&&(W=L),ct.bindFramebuffer(z.FRAMEBUFFER,W)&&ct.drawBuffers(T,W),ct.viewport(at),ct.scissor(dt),ct.setScissorTest(Ft),q){let yt=kt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,$)}else if(_t){let yt=U;for(let Tt=0;Tt<T.textures.length;Tt++){let Ot=kt.get(T.textures[Tt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,$,yt)}}else if(T!==null&&$!==0){let yt=kt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,$)}Y=-1};function au(T){let U=kt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Zt.textureFormatReadable(T.format),U.__typeReadable=Zt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,W,q,_t,Ct,yt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ot=ct.getBoundFramebuffer(z.READ_FRAMEBUFFER);ct.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);try{let Xt=T.textures[yt],ue=Xt.format,Dt=Xt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let ae=au(Xt);if(ae.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-W&&$>=0&&$<=T.height-q&&z.readPixels(U,$,W,q,rt.convert(ue),rt.convert(Dt),_t)}finally{ct.bindFramebuffer(z.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,W,q,_t,Ct,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(U>=0&&U<=T.width-W&&$>=0&&$<=T.height-q){let Ot=ct.getBoundFramebuffer(z.READ_FRAMEBUFFER);ct.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);let Xt=T.textures[yt],ue=Xt.format,Dt=Xt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let ae=au(Xt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ge),z.bufferData(z.PIXEL_PACK_BUFFER,_t.byteLength,z.STREAM_READ),z.readPixels(U,$,W,q,rt.convert(ue),rt.convert(Dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);let Le=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await mf(z,Le,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ge),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_t),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ge),z.deleteSync(Le),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){let W=Math.pow(2,-$),q=Math.floor(T.image.width*W),_t=Math.floor(T.image.height*W),Ct=U!==null?U.x:0,yt=U!==null?U.y:0;It.setTexture2D(T,0),ct.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ct,yt,q,_t),ct.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,W=null,q=0,_t=0){let Ct,yt,Tt,Ot,Xt,ue,Dt,ae,Ge,Le=T.isCompressedTexture?T.mipmaps[_t]:T.image;if($!==null)Ct=$.max.x-$.min.x,yt=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,Xt=$.min.y,ue=$.isBox3?$.min.z:0;else{let xe=Math.pow(2,-q);Ct=Math.floor(T.width*xe),yt=Math.floor(T.height*xe),T.isDataArrayTexture?Tt=Le.depth:T.isData3DTexture?Tt=Math.floor(Le.depth*xe):Tt=1,Ot=0,Xt=0,ue=0}W!==null?(Dt=W.x,ae=W.y,Ge=W.z):(Dt=0,ae=0,Ge=0);let Pe=rt.convert(U.format),un=rt.convert(U.type),Pt;U.isData3DTexture?(It.setTexture3D(U,0),Pt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(It.setTexture2DArray(U,0),Pt=z.TEXTURE_2D_ARRAY):(It.setTexture2D(U,0),Pt=z.TEXTURE_2D),ct.activeTexture(z.TEXTURE0),ct.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),ct.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ct.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let vn=ct.getParameter(z.UNPACK_ROW_LENGTH),Me=ct.getParameter(z.UNPACK_IMAGE_HEIGHT),ss=ct.getParameter(z.UNPACK_SKIP_PIXELS),fn=ct.getParameter(z.UNPACK_SKIP_ROWS),_a=ct.getParameter(z.UNPACK_SKIP_IMAGES);ct.pixelStorei(z.UNPACK_ROW_LENGTH,Le.width),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le.height),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,Ot),ct.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,ue);let Fi=T.isDataArrayTexture||T.isData3DTexture,rs=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let xe=kt.get(T),nn=kt.get(U),Hn=kt.get(xe.__renderTarget),De=kt.get(nn.__renderTarget);ct.bindFramebuffer(z.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Je=0;Je<Tt;Je++)Fi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,q,ue+Je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(U).__webglTexture,_t,Ge+Je)),z.blitFramebuffer(Ot,Xt,Ot+Ct,Xt+yt,Dt,ae,Dt+Ct,ae+yt,z.DEPTH_BUFFER_BIT,z.NEAREST);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||kt.has(T)){let xe=kt.get(T),nn=kt.get(U);ct.bindFramebuffer(z.READ_FRAMEBUFFER,F),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let Hn=0;Hn<Tt;Hn++)Fi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,q,ue+Hn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,q),rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,_t,Ge+Hn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,_t),q!==0?z.blitFramebuffer(Ot,Xt,Ot+Ct,Xt+yt,Dt,ae,Dt+Ct,ae+yt,z.COLOR_BUFFER_BIT,z.NEAREST):rs?z.copyTexSubImage3D(Pt,_t,Dt,ae,Ge+Hn,Ot,Xt,Ct,yt):z.copyTexSubImage2D(Pt,_t,Dt,ae,Ot,Xt,Ct,yt);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rs?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Pt,_t,Dt,ae,Ge,Ct,yt,Tt,Pe,un,Le.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,_t,Dt,ae,Ge,Le.width,Le.height,Tt,Pe,Le.data):z.texSubImage3D(Pt,_t,Dt,ae,Ge,Ct,yt,Tt,Pe,un,Le):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_t,Dt,ae,Ct,yt,Pe,un,Le.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_t,Dt,ae,Le.width,Le.height,Pe,Le.data):z.texSubImage2D(z.TEXTURE_2D,_t,Dt,ae,Ct,yt,Pe,un,Le);ct.pixelStorei(z.UNPACK_ROW_LENGTH,vn),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,ss),ct.pixelStorei(z.UNPACK_SKIP_ROWS,fn),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,_a),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Pt),ct.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&It.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?It.setTextureCube(T,0):T.isData3DTexture?It.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?It.setTexture2DArray(T,0):It.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){H=0,V=0,X=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var wl=[-.6603,.5002,-.5602],Bn=`
precision highp float;
uniform float uExp;
const vec3 SD=vec3(-0.6603,0.5002,-0.5602),SC=vec3(3.15,2.22,1.28),SK=vec3(.47,.50,.62);
float sunAt(vec3 p){vec2 q=abs(p.xz+SD.xz*(32.8-p.y)*.62)-vec2(56.,37.5);float d=length(max(q,0.))+min(max(q.x,q.y),0.);return smoothstep(9.9,9.1,d);} // ظل السقف
// هوا الملعب: غبار ناعم بيضوّي جهة الشمس، وأشعة بتبيّن من تحت السقف
vec3 air(vec3 c,vec3 p){vec3 r=p-cameraPosition;float d=length(r);r/=d;float g=pow(.5+.5*dot(r,normalize(vec3(SD.x,.12,SD.z))),3.5);float a=(1.-exp(-max(d-20.,0.)*mix(.0022,.0052,g)))*mix(.85,.22,smoothstep(5.,18.,cameraPosition.y)); if(a<.004)return c; // من فوق طبقة الغبار أخفّ
 float L=.75; if(cameraPosition.y<14.){L=0.;for(int i=0;i<3;i++)L+=sunAt(cameraPosition+r*d*(.42+.24*float(i)));L/=3.;}
 return mix(c,mix(vec3(.30,.31,.38),vec3(1.55,.98,.50),g)*(.40+.75*L),a);}
vec3 tone(vec3 c){c*=uExp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(c,0.,1.);float l_=dot(c,vec3(.3,.6,.1));c=mix(vec3(l_),c,1.10);c*=mix(vec3(.90,.97,1.12),vec3(1.05,1.,.93),smoothstep(.0,.45,l_));c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
`,ws={uExp:{value:1},uTime:{value:0}},Tl=82,Qi=22,en,Eh,cr,ed,On={},ce={},nd={};async function sd(i,t=()=>{}){let e=async a=>{let o=await fetch(i+a+"?v="+(window.__v||""));if(!o.ok)throw new Error(a);return t(),o},n=new vs,s=a=>new Promise((o,l)=>n.load(i+a+"?v="+(window.__v||""),c=>{c.colorSpace=sn,c.flipY=!1,c.anisotropy=4,t(),o(c)},void 0,l)),r;[en,cr,Eh,ed,...r]=await Promise.all([e("people.json").then(a=>a.json()),e("people.bin").then(a=>a.arrayBuffer()),e("anim.json").then(a=>a.json()),e("anim.bin").then(a=>a.arrayBuffer()),s("m.webp"),s("f.webp"),s("mh.webp"),s("fh.webp")]),en.tex={m:r[0],f:r[1],mh:r[2],fh:r[3]},en.bones.forEach((a,o)=>ce[a]=o),en.bones.forEach((a,o)=>nd[o]=ce[a.endsWith("_l")?a.slice(0,-1)+"r":a.endsWith("_r")?a.slice(0,-1)+"l":a]);for(let a in Eh){let[o,l,c,f]=Eh[a],h=new Int16Array(ed,o,l*91),u=new Float32Array(l*91);for(let m=0;m<u.length;m++)u[m]=m%91<3?h[m]/8e3:h[m]/32767;On[a]={n:a,f:l,loop:!!c,ev:f,d:u,dur:(c?l:l-1)/30};let d=new Float32Array(u.length);for(let m=0;m<l;m++){let v=m*91;d[v]=-u[v],d[v+1]=u[v+1],d[v+2]=u[v+2];for(let g=0;g<Qi;g++){let p=v+3+nd[g]*4,_=v+3+g*4;d[_]=u[p],d[_+1]=-u[p+1],d[_+2]=-u[p+2],d[_+3]=u[p+3]}}On[a+"M"]={n:a+"M",f:l,loop:!!c,ev:f,d,dur:On[a].dur}}for(let a of"mf"){let o=en[a].heads;en[a].off=en.parents.map((l,c)=>l<0?o[c]:[o[c][0]-o[l][0],o[c][1]-o[l][1],o[c][2]-o[l][2]]),en[a].leg=o[ce.pelvis][1]/.94234}return en}var Un=ce;var Ev=new Set(["spine_02","spine_03","neck_01","head","clavicle_l","upperarm_l","lowerarm_l","hand_l","clavicle_r","upperarm_r","lowerarm_r","hand_r"]),Di=new Float32Array(91),ji=new Float32Array(Qi*4),lr=new Float32Array(Qi*3);function El(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Math.max(0,Math.min(i.f-1,n));let s=Math.floor(n),r=n-s,a=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),o=s*91,l=a*91,c=i.d;for(let f=0;f<91;f++)e[f]=c[o+f]+(c[l+f]-c[o+f])*r}function Al(i,t,e,n){if(!(e<=0)){if(!n)for(let s=0;s<3;s++)i[s]+=(t[s]-i[s])*e;for(let s=0;s<Qi;s++){if(n&&!n[s])continue;let r=3+s*4,a=i[r]*t[r]+i[r+1]*t[r+1]+i[r+2]*t[r+2]+i[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)i[r+l]=i[r+l]*(1-e)+t[r+l]*o}}}function Av(i){for(let t=0;t<Qi;t++){let e=3+t*4,n=1/(Math.hypot(i[e],i[e+1],i[e+2],i[e+3])||1);i[e]*=n,i[e+1]*=n,i[e+2]*=n,i[e+3]*=n}}function Oe(i,t,e,n){let s=3+t*4,r=Math.sin(n/2),a=Math.cos(n/2),o=e===0?r:0,l=e===1?r:0,c=e===2?r:0,f=i[s],h=i[s+1],u=i[s+2],d=i[s+3];i[s]=a*f+o*d+l*u-c*h,i[s+1]=a*h-o*u+l*d+c*f,i[s+2]=a*u+o*h-l*f+c*d,i[s+3]=a*d-o*f-l*h-c*u}var Ah=null,Ss=null,Rv=[0,.18,0,.8,0,0],sa=class{constructor(t,e=1){if(this.k=t,this.scale=e,this.o=new Float32Array(91),this.ph=Math.random(),this.idt=Math.random()*3,this.w=[1,0,0,0,0,0],this.act=null,this.aw=0,this.at=0,this.old=null,this.ow=0,this.lean=0,this.pitch=0,this.look=0,this.up=0,this.upc=null,this.bones=new Float32Array(Qi*12),this.joint=new Float32Array(Qi*3),this.lv=0,!Ss){Ss=en.bones.map(()=>-1);for(let n of["_l","_r"])Ss[ce["upperarm"+n]]=ce["lowerarm"+n],Ss[ce["lowerarm"+n]]=ce["hand"+n]}Ah||(Ah=en.bones.map(n=>Ev.has(n)))}update(t,e){let n=this.o,s=Math.hypot(t.vx,t.vz),r=Math.sin(t.h),a=Math.cos(t.h),o=t.vx*r+t.vz*a,l=t.vx*a-t.vz*r,c=1-Math.exp(-e*11),f=this.w,h=[0,0,0,0,0,0],u=s>.5?Math.abs(l)/s:0,d=o<-.35*s&&s>.5;if(s<.35)h[0]=1;else if(u>.72&&s<5.2)h[l>0?4:5]=Math.min(1,s/1.6),h[0]=1-Math.min(1,s/1.6);else if(s<1.7){let x=(s-.35)/1.35;h[0]=1-x,h[1]=x}else if(s<3.6){let x=(s-1.7)/1.9;h[1]=1-x,h[2]=x}else{let x=Math.min(1,(s-3.6)/2.6);h[2]=1-x,h[3]=x}let m=0;for(let x=0;x<6;x++)f[x]+=(h[x]-f[x])*c,m+=f[x];if(this.ph+=(d?-1:1)*e*ya(s)*(s>.2?1:0),t.gp>=0&&s>.6){let x=t.gp-this.ph;x-=Math.round(x),this.ph+=x*Math.min(1,e*15)}this.ph-=Math.floor(this.ph),this.idt+=e;let v=!0,g=0,p=[On.idle,On.walk,On.jog,On.run,On.side,On.sideM];for(let x=0;x<6;x++){let b=f[x]/m;b<.01||(El(t.idle&&x===0?On[t.idle]:p[x],x?(this.ph+Rv[x])%1*p[x].dur:this.idt,Di),g+=b,v?(n.set(Di),v=!1):Al(n,Di,b/g))}if(t.act!==(this.act&&this.act.n)&&(this.act&&this.aw>.05&&(this.old=this.act,this.ot=this.at,this.ow=this.aw),this.act=t.act?On[t.act]:null,this.act?this.aw=0:this.aw=0),this.old&&(this.ow-=e*5,this.ow<=0?this.old=null:(El(this.old,this.ot+=e,Di),Al(n,Di,Math.min(1,this.ow)))),this.act){this.at=t.at||0;let x=this.act,b=x.loop?1:Math.min(1,Math.max(0,(x.dur+.02-this.at)/.2));this.aw=Math.min(1,this.aw+e*(t.snap?60:13)),El(x,this.at,Di),Al(n,Di,this.aw*(x.n[0]==="f"?1:b)),!x.loop&&x.n[0]!=="f"&&(this.aw=Math.min(this.aw,Math.max(b,.001)))}t.up&&(this.upc=On[t.up]),this.up+=((t.up?1:0)-this.up)*(1-Math.exp(-e*9)),this.up>.02&&this.upc&&(El(this.upc,this.idt,Di),Al(n,Di,this.up*.92,Ah)),Av(n);let _=e>0?(s-this.lv)/e:0;this.lv=s;let S=1-this.aw*(this.act?1:0),M=this.ph0===void 0?0:Math.atan2(Math.sin(t.h-this.ph0),Math.cos(t.h-this.ph0))/Math.max(e,.004);this.ph0=t.h;let R=1-Math.exp(-e*7);this.lean+=(Math.max(-.38,Math.min(.38,-M*s*.012))-this.lean)*R,this.pitch+=(Math.max(-.16,Math.min(.2,_*.016+s*.009))-this.pitch)*R;let w=Math.max(-1.15,Math.min(1.15,t.look||0));if(this.look+=(w-this.look)*(1-Math.exp(-e*8)),(S>.1||t.lookAlways)&&(Oe(n,ce.head,1,this.look*.55),Oe(n,ce.neck_01,1,this.look*.3),Oe(n,ce.spine_03,1,this.look*.15)),t.nod&&(Oe(n,ce.head,0,t.nod*.5),Oe(n,ce.spine_02,0,t.nod*.5),Oe(n,ce.spine_01,0,t.nod*.3)),t.idle==="stand"||t.calm){let x=S*this.w[0];Oe(n,ce.thigh_l,2,-.16*x),Oe(n,ce.thigh_r,2,.16*x)}if(t.sk==="trap"){let x=Math.sin(t.sku*Math.PI);Oe(n,ce.thigh_r,0,-.5*x),Oe(n,ce.calf_r,0,.42*x),Oe(n,ce.spine_01,0,.12*x),Oe(n,ce.upperarm_l,2,.3*x),Oe(n,ce.upperarm_r,2,-.3*x)}else if(t.sk){let x=t.sku,b=Math.sin(Math.min(1,x*1.15)*Math.PI),P=t.sk==="stepM"?-1:1,A=P>0?"_l":"_r",I=P>0?"_r":"_l";if(t.sk==="spin")Oe(n,ce.thigh_r,0,-.55*b),Oe(n,ce.calf_r,0,.8*b);else if(t.sk==="drag")Oe(n,ce.thigh_r,0,-.7*b),Oe(n,ce.calf_r,0,.5*b);else{let N=Math.sin(Math.min(1,x*1.8)*Math.PI);Oe(n,ce["thigh"+A],0,-.6*N),Oe(n,ce["thigh"+A],2,.5*P*Math.sin(Math.min(1,x*1.8)*6.283)),Oe(n,ce.spine_02,2,-.22*P*N)}Oe(n,ce.upperarm_l,2,.5*b),Oe(n,ce.upperarm_r,2,-.5*b),Oe(n,ce.spine_01,0,.16*b)}t.ik&&(this.ik=t.ik);{let x=t.ik?1:0;this.ikw=t.snap?x:(this.ikw||0)+(x-(this.ikw||0))*(1-Math.exp(-e*(x?22:7)))}if(t.lw=0,t.tap>0&&!t.sk&&t.bl){t.lw=t.tap;let x=t.tapS;t.lt=ce["thigh"+x],t.lc=ce["calf"+x],t.lf=ce["foot"+x]}if(t.sk&&t.bl){let x=t.sku,b=(A,I)=>x<=A||x>=I?0:Math.min(1,Math.sin((x-A)/(I-A)*Math.PI)*1.8),P="_r";if(t.sk==="trap")t.lw=b(-.35,.8);else if(t.sk==="drag")t.lw=b(.02,.75);else if(t.sk==="spin"){t.lw=b(0,.48);let A=b(.46,.95);A>t.lw&&(t.lw=A,P="_l")}t.lt=ce["thigh"+P],t.lc=ce["calf"+P],t.lf=ce["foot"+P]}if(t.roll=0,t.dv){let x=(A,I,N)=>(N=Math.max(0,Math.min(1,(N-A)/(I-A))),N*N*(3-2*N)),b=x(.08,.3,t.at)*(1-x(.62,.95,t.at)),P=n[1]*en[this.k].leg*this.scale;t.dv<0?t.y=-Math.max(0,P-.26)*.85*b:(t.y=.3*b,t.roll=.55*b*t.ds)}this.solve(t,S)}solve(t,e=1){let n=this.ikw>.01?this.ik:null,s=this.ikw,r=this.o,a=en[this.k].off,o=en[this.k].heads,l=this.scale,c=en.parents,f=this.bones,h=this.joint,u=this.lean*e+(t.roll||0),d=this.pitch*e,m=Math.sin(t.h/2),v=Math.cos(t.h/2),g=Math.sin(u/2),p=Math.cos(u/2),_=Math.sin(d/2),S=Math.cos(d/2),M=_*p,R=_*-g*0,w=S*g,x=S*p,b=1/Math.hypot(M,R,w,x);M*=b,w*=b,x*=b;let P=v*M+m*w,A=v*R+m*x,I=v*w-m*M,N=v*x-m*R;for(let L=0;L<Qi;L++){let F=3+L*4,O=r[F],H=r[F+1],V=r[F+2],X=r[F+3],Y=c[L],tt=L*4,at,dt,Ft,j,pt,Mt,Rt,xt,Bt,we;if(Y<0)at=P,dt=A,Ft=I,j=N,pt=t.x,Mt=t.y||0,Rt=t.z,xt=r[0]*l,Bt=r[1]*en[this.k].leg*l,we=r[2]*l;else{let It=Y*4;at=ji[It],dt=ji[It+1],Ft=ji[It+2],j=ji[It+3],pt=lr[Y*3],Mt=lr[Y*3+1],Rt=lr[Y*3+2];let C=a[L];xt=C[0]*l,Bt=C[1]*l,we=C[2]*l}let mt=2*(dt*we-Ft*Bt),Nt=2*(Ft*xt-at*we),zt=2*(at*Bt-dt*xt);pt+=xt+j*mt+dt*zt-Ft*Nt,Mt+=Bt+j*Nt+Ft*mt-at*zt,Rt+=we+j*zt+at*Nt-dt*mt,lr[L*3]=h[L*3]=pt,lr[L*3+1]=h[L*3+1]=Mt,lr[L*3+2]=h[L*3+2]=Rt;let bt=j*O+at*X+dt*V-Ft*H,Ht=j*H-at*V+dt*X+Ft*O,Vt=j*V+at*H-dt*O+Ft*X,se=j*X-at*O-dt*H-Ft*V,pe=n&&Ss[L]>0?n:null,He=s;if(t.lw>.02&&(L===t.lt||L===t.lc)){let It=t.lc,C=t.lf,y=Math.hypot(...a[It])*l,B=Math.hypot(...a[C])*l,et=[t.bl[0],t.bl[1]+.2,t.bl[2]];if(He=t.lw,L===t.lt){let Q=et[0]-pt,lt=et[1]-Mt,ht=et[2]-Rt,Z=Math.hypot(Q,lt,ht)||1,J=Math.min(Z,(y+B)*.985);t.lk=Math.max(0,Math.min(1,(y+B+.22-Z)/.2)),Q/=Z,lt/=Z,ht/=Z;let ot=Math.max(-1,Math.min(1,(y*y+J*J-B*B)/(2*y*J))),Et=Math.sqrt(1-ot*ot),D=Math.sin(t.h),K=Math.cos(t.h),nt=0,rt=D*Q+K*ht;D-=Q*rt,nt-=lt*rt,K-=ht*rt;let ft=Math.hypot(D,nt,K)||1;pe=[pt+(Q*ot+D/ft*Et)*y,Mt+(lt*ot+nt/ft*Et)*y,Rt+(ht*ot+K/ft*Et)*y]}else pe=et;He*=t.lk}if(pe){let It=a[Ss[L]>0?Ss[L]:L===t.lt?t.lc:t.lf],C=2*(Ht*It[2]-Vt*It[1]),y=2*(Vt*It[0]-bt*It[2]),B=2*(bt*It[1]-Ht*It[0]),et=It[0]+se*C+Ht*B-Vt*y,Q=It[1]+se*y+Vt*C-bt*B,lt=It[2]+se*B+bt*y-Ht*C,ht=Math.hypot(et,Q,lt)||1;et/=ht,Q/=ht,lt/=ht;let Z=pe[0]-pt,J=pe[1]-Mt,ot=pe[2]-Rt,Et=Math.hypot(Z,J,ot)||1;Z=et+(Z/Et-et)*He,J=Q+(J/Et-Q)*He,ot=lt+(ot/Et-lt)*He;let D=Math.hypot(Z,J,ot)||1;Z/=D,J/=D,ot/=D;let K=Q*ot-lt*J,nt=lt*Z-et*ot,rt=et*J-Q*Z,ft=1+et*Z+Q*J+lt*ot,vt=Math.hypot(K,nt,rt,ft);if(vt>1e-4){K/=vt,nt/=vt,rt/=vt,ft/=vt;let Gt=ft*bt+K*se+nt*Vt-rt*Ht,st=ft*Ht-K*Vt+nt*se+rt*bt,Kt=ft*Vt+K*Ht-nt*bt+rt*se,Lt=ft*se-K*bt-nt*Ht-rt*Vt;bt=Gt,Ht=st,Vt=Kt,se=Lt}}ji[tt]=bt,ji[tt+1]=Ht,ji[tt+2]=Vt,ji[tt+3]=se;let ye=o[L],re=L*12,be=(1-2*(Ht*Ht+Vt*Vt))*l,Ee=2*(bt*Ht-Vt*se)*l,z=2*(bt*Vt+Ht*se)*l,$e=2*(bt*Ht+Vt*se)*l,ve=(1-2*(bt*bt+Vt*Vt))*l,Zt=2*(Ht*Vt-bt*se)*l,ct=2*(bt*Vt-Ht*se)*l,Te=2*(Ht*Vt+bt*se)*l,kt=(1-2*(bt*bt+Ht*Ht))*l;f[re]=be,f[re+1]=Ee,f[re+2]=z,f[re+3]=pt-(be*ye[0]+Ee*ye[1]+z*ye[2]),f[re+4]=$e,f[re+5]=ve,f[re+6]=Zt,f[re+7]=Mt-($e*ye[0]+ve*ye[1]+Zt*ye[2]),f[re+8]=ct,f[re+9]=Te,f[re+10]=kt,f[re+11]=Rt-(ct*ye[0]+Te*ye[1]+kt*ye[2])}}},id=`
precision highp sampler2D;
uniform sampler2D uB; in float row; in float part; in vec4 bj; in vec4 bw;
vec4 B(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(out vec3 wp,out vec3 wn){
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<.0005)continue; int j=int(bj[i]+.5)*3; a+=B(j)*w; b+=B(j+1)*w; c+=B(j+2)*w;}
  vec4 p=vec4(position*2.0479375,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
}`,Cv=`
vec3 lit(vec3 n,float sun,vec3 wrap){ // شمس + سما + ارتداد من العشب
  vec3 r=mix(vec3(.20,.25,.10),SK,smoothstep(-1.,.9,n.y))*(1.+.55*(1.-sun));
  return r+SC*sun*max(vec3(0.),(dot(n,SD)+wrap)/(1.+wrap));
}`,Rl=class{constructor(t,e,n=2){this.max=e,this.data=new Float32Array(Tl*e*4);let s=this.tex=new Zs(this.data,Tl,e,Nn,Tn);s.minFilter=s.magFilter=Ie,s.needsUpdate=!0,this.kit=document.createElement("canvas"),this.kit.width=1024,this.kit.height=1024,this.kt=new xs(this.kit),this.kt.flipY=!1,this.kt.anisotropy=4,this.people=[],this.group=new Yn,t.add(this.group),this.batches={},this.shScene=new Vi,this.shU={uR:{value:new _e(0,0,40,24)}},this.feet(e),this.uni={uB:{value:s},uKit:{value:this.kt},uExp:ws.uExp,uM:{value:new _e}}}batch(t,e,n,s){let r=t+e+n+(s?"S":"");if(this.batches[r])return this.batches[r];let[a,o,l,c]=en[t].meshes[e+"_"+n],f=new ci(new Int16Array(cr,a,o*12),12),h=new ui,u=new ci(new Uint8Array(cr,a,o*24),24),d=new ci(new Int8Array(cr,a,o*24),24),m=new ci(new Uint16Array(cr,a,o*12),12);h.setAttribute("position",new Pn(f,3,0,!0)),h.setAttribute("part",new Pn(u,1,6,!1)),h.setAttribute("normal",new Pn(d,3,8,!0)),h.setAttribute("uv",new Pn(m,2,6,!0)),h.setAttribute("bj",new Pn(u,4,16,!1)),h.setAttribute("bw",new Pn(u,4,20,!0)),h.setIndex(new We(new Uint16Array(cr,l,c),1));let v=new hi(new Float32Array(this.max),1);v.setUsage(dl),h.setAttribute("row",v),h.instanceCount=0;let g=e!=="body",p=new me(h,this.mat(t,g));p.frustumCulled=!1,p.renderOrder=5,this.group.add(p);let _={g:h,row:v,m:p,n:0,only:s};return s&&(this.group.remove(p),p.material=this.smat(),this.shScene.add(p)),this.batches[r]=_}smat(){return this.sm||(this.sm=new Fe({glslVersion:gn,uniforms:{...this.uni,...this.shU},depthTest:!1,depthWrite:!1,side:Ae,vertexShader:"uniform vec4 uR;"+id+`void main(){vec3 p,n;skin(p,n);p.xz-=vec2(${(wl[0]/wl[1]*1).toFixed(4)},${(wl[2]/wl[1]*1).toFixed(4)})*max(p.y,0.);gl_Position=vec4((p.xz-uR.xy)/uR.zw,0.,1.);}`,fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(1.,0.,0.,1.);}"}))}feet(t){let e=new ui;e.setAttribute("position",new ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.fa=new hi(new Float32Array(t*12),4),this.fa.setUsage(dl),e.setAttribute("f",this.fa),e.instanceCount=0,this.fm=new me(e,new Fe({glslVersion:gn,uniforms:this.shU,depthTest:!1,depthWrite:!1,transparent:!0,side:Ae,blending:Co,blendSrc:qr,blendDst:qr,vertexShader:"uniform vec4 uR;in vec4 f;out vec3 v;void main(){v=vec3(position.xy,f.w);gl_Position=vec4((f.xy+position.xy*f.z-uR.xy)/uR.zw,0.,1.);}",fragmentShader:"precision mediump float;in vec3 v;out vec4 o;void main(){float a=max(0.,1.-dot(v.xy,v.xy));o=vec4(0.,a*a*v.z,0.,0.);}"})),this.fm.frustumCulled=!1,this.fm.renderOrder=9,this.shScene.add(this.fm)}mat(t,e){let n=en[t];return new Fe({glslVersion:gn,side:Ae,uniforms:{...this.uni,uT:{value:en.tex[t+(e?"h":"")]},uD:{value:new _e(n.knee,n.short,n.top,n.sleeve)},uE:{value:new _e(n.wrist,n.ankle,n.hem,n.height)}},vertexShader:id+"out vec2 vU;out vec3 vN;out vec3 vR;out vec3 vP;out vec3 vRn;flat out int vPart;flat out int vRow;void main(){vec3 p,n;skin(p,n);vU=uv;vN=n;vP=p;vR=position*2.0479375;vRn=normal;vPart=int(part+.5);vRow=int(row+.5);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Bn+Cv+`precision highp sampler2D;uniform sampler2D uB,uT,uKit;uniform vec4 uD,uE;in vec2 vU;in vec3 vN,vR,vP,vRn;flat in int vPart,vRow;out vec4 o;
vec4 I(int i){return texelFetch(uB,ivec2(66+i,vRow),0);}
float st(float x){float w=fwidth(x)*.75+1e-4;return smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.);}
float ed(float a,float x){float w=fwidth(x)+1e-4;return smoothstep(a-w,a+w,x);}
void main(){
  vec4 t=texture(uT,vU,-.9); vec3 c; float sp=.04,gl=18.,wrap=.25,skin=0.; vec4 A=I(0),Bc=I(1); // A: لون أول+نقشة، B: لون تاني+رقم
  int pat=int(A.w+.5); bool gk=I(2).w>.5;
  ${e?"if(t.a<.42)discard; c=I(6).rgb*(.35+1.5*t.r*t.r); sp=.035;gl=14.;wrap=.35;":`
  if(vPart==0){ vec4 S=I(5); c=t.rgb*S.rgb; c=mix(c,I(6).rgb*.6,(1.-t.a)*S.w); float leg=step(abs(vR.x),.45)*step(vR.y,uD.x-.035);
    if(leg>.5){ c=I(3).rgb*(.90+.10*sin(vR.y*900.)); float b=ed(uD.x-.075,vR.y); c=mix(c,Bc.rgb,b*.9); } else if(gk&&abs(vR.x)>uD.w-.06){ c=abs(vR.x)>uE.x-.05?vec3(.9,.92,.95):A.rgb*.92; } else {sp=.055;gl=26.;skin=1.;c=mix(c,vec3(dot(c,vec3(.3,.6,.1))),.24);} }
  else if(vPart==1){ vec3 a=A.rgb,b=Bc.rgb; float m=0.; vec2 q=vR.xy; float body=1.-ed(uD.w-.16,abs(q.x));
    if(pat==1)m=st(q.x*7.2+.0); else if(pat==2)m=st(q.y*6.)*body; else if(pat==3){float s=q.y-uD.z+.33-q.x*1.05;m=ed(-.062,s)*(1.-ed(.062,s))*body;} else if(pat==4)m=ed(0.,q.x); else if(pat==5)m=st(q.x*24.)*.55*body; else if(pat==6){ vec2 g=vec2(q.x,q.y-uD.z+.27)*92.; vec2 cc=abs(mod(floor(g)+vec2(7.,0.),14.)-7.); float yy=abs(floor(g.y)); float d=cc.x+yy; float on=(d<2.||(d>3.&&d<5.)||(d>6.&&d<8.))?1.:0.; float fw=smoothstep(.35,1.1,fwidth(g.y)+fwidth(g.x)); float yf=abs(g.y),wy=fwidth(g.y); m=mix(on,.46,fw)*(1.-smoothstep(6.6-wy,6.6+wy,yf))*body*.62*step(-.15,vRn.z); } else if(pat==7)m=ed(uD.z-.20,q.y);
    float slv=ed(uD.w-.028,abs(q.x)); c=mix(a,b,clamp(m+slv,0.,1.)); 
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
  else if(vPart==3){ c=I(7).rgb*clamp(.25+dot(t.rgb,vec3(.33))*3.2,0.,1.05); if(vR.y>uE.y-.02)c=I(3).rgb*(.90+.10*sin(vR.y*900.)); else {sp=.3;gl=40.;} }
  else { if(vPart==5&&t.a<.4)discard; c=t.rgb; if(vPart==5)c*=I(6).rgb*2.; else {sp=.5;gl=90.;} }`}
  vec3 n=normalize(vN); ${e?"":"if(vPart==1||vPart==2){float fr_=float(vRow)*1.7,ff=1.-smoothstep(.003,.014,fwidth(vR.y));vec2 q=vR.xy;float sg=q.x<0.?-1.:1.;float a1=q.y*19.+q.x*sg*24.+1.4*sin(q.x*13.+fr_)+.8*sin(q.y*11.+fr_*2.),a2=q.y*31.-q.x*sg*15.+1.7*sin(q.x*9.-fr_)+vR.z*8.;float r1=pow(1.-abs(sin(a1)),4.),r2=pow(1.-abs(sin(a2)),5.);float lo=vPart==1?1.-smoothstep(-.02,.20,abs(q.y-uE.z-.05)-.02):.6;float mk=smoothstep(.35,.95,.5+.5*sin(q.x*17.+q.y*13.+fr_)*sin(q.y*21.-q.x*7.+fr_));float k1=r1*(.35+.65*lo)*mk*.7,k2=r2*.45*(1.-mk);n=normalize(n+ff*vec3(sg*cos(a1)*k1*.30,cos(a1)*k1*.55+cos(a2)*k2*.45,0.));c*=1.-ff*(k1*.20+k2*.14);}"} vec3 v=normalize(cameraPosition-vP); if(dot(n,v)<0.&&${e})n=-n;
  float sun=sunAt(vP); vec3 l=lit(n,sun,skin>0.?vec3(.40,.28,.23):vec3(wrap)*.5); if(skin>0.)l+=vec3(.42,.40,.36)*max(0.,dot(n,v))*(.4+.6*sun); float ao=smoothstep(-.05,.5,vP.y)*.25+.75; float s=pow(max(0.,dot(n,normalize(v+SD))),gl)*sp*2.*sun; float fr=pow(1.-max(0.,dot(n,v)),3.),rim=fr*.30*max(0.,n.y*.5+.5),bk=fr*pow(max(0.,dot(-v,SD)*.5+.5),2.)*max(0.,dot(n,SD)*.7+.45)*sun; // ضو الأطراف
  if(!gl_FrontFacing&&${!e})c*=.55; c=c*l*ao+s*SC*.5+rim*SK*(c+.10)+bk*SC*(c*.9+.16); if(skin>0.)c+=vec3(.34,.07,.03)*pow(max(0.,1.-abs(dot(n,SD))),3.)*sun*.35; c=mix(c,I(8).rgb,I(8).w); o=vec4(tone(air(c,vP)),1.); }`})}add(t){return t.row=this.people.length,t.an=new sa(t.k,t.scale||1),this.people.push(t),this.paint(t),t}clear(){this.people.length=0}paint(t){let e=a=>{let o=new le(a);return[o.r,o.g,o.b]},n=(t.row*Tl+66)*4,s=(a,o,l)=>{this.data.set(typeof o=="string"?e(o):o,n+a*4),this.data[n+a*4+3]=l},r=t.kit;s(0,r.a,r.p),s(1,r.b,t.row%32),s(2,r.s,t.gk?1:0),s(3,r.o,0),s(4,r.n,0),s(5,t.skin,t.beard||0),s(6,t.hc,0),s(7,r.shoe||"#ffffff",0),s(8,[0,0,0],0)}names(t){let e=this.kit.getContext("2d");e.clearRect(0,0,1024,1024),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let n of this.people){let s=n.row%32,r=s%8*128,a=(s>>3)*128;e.font=`700 ${n.num>9?104:118}px ${t}`,e.save(),e.translate(r+64,a+70),e.scale(n.num>9?.92:1,1),e.fillText(n.num,0,0),e.restore();let o=s%4*256,l=512+(s>>2)*64;e.font=`700 46px ${t}`,e.fillText(n.name,o+128,l+33,240)}this.kt.needsUpdate=!0}draw(t,e=16,n=90){let s=this.fa.array,r=0,a=0;for(let l in this.batches)this.batches[l].n=0;let o=(l,c,f,h,u)=>{let d=this.batch(l,c,f,u);d.row.array[d.n++]=h};for(let l of this.people){if(l.hide)continue;this.data.set(l.an.bones,l.row*Tl*4);let c=l.an.joint,f=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),h=f<e?"hi":f<n?"mid":"low";o(l.k,"body",h,l.row),l.hair&&o(l.k,l.hair,h,l.row),l.lod=h,o(l.k,"body",f<e?"mid":"low",l.row,!0),l.hair&&o(l.k,l.hair,"low",l.row,!0);for(let u of[Un.foot_l,Un.foot_r,Un.pelvis]){let d=u*3,m=Math.max(0,c[d+1]-(u===Un.pelvis?.9:.09)),v=u===Un.pelvis?.62:.3;s.set([c[d],c[d+2],v*(1+m),(u===Un.pelvis?.42:.85)/(1+m*5)],a++*4)}}for(let l in this.batches){let c=this.batches[l];c.g.instanceCount=c.n,c.m.visible=c.n>0,c.row.needsUpdate=c.n>0}this.fa.needsUpdate=!0,this.fm.geometry.instanceCount=a,this.tex.needsUpdate=!0}};var Rh="out vec3 vP;out vec2 vU;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}",Jn=i=>new Fe({glslVersion:gn,...i,uniforms:{uExp:ws.uExp,uTime:ws.uTime,...i.uniforms||{}}}),rn=i=>{let t=new le(i);return new G(t.r,t.g,t.b)};async function rd(i,t,e,n=()=>{}){let s=new vs,r=(mt,Nt)=>new Promise((zt,bt)=>s.load(t+mt,Ht=>{Ht.flipY=!1,Nt&&(Ht.colorSpace=sn),n(),zt(Ht)},void 0,bt)),a={uS:{value:null},uR:{value:null},uAd:{value:null}},[o,l,c,f]=await Promise.all([fetch(t+"stadium.json").then(mt=>mt.json()),fetch(t+"stadium.bin").then(mt=>(n(),mt.arrayBuffer())),r("grass.webp"),r("crowd.webp",!0)]),h={meta:o,SH:a};c.wrapS=c.wrapT=us,c.anisotropy=e>0?8:4;let u=new me(new In(150,118).rotateX(-Math.PI/2),Jn({uniforms:{uG:{value:c},uAd:a.uAd,uS:a.uS,uR:a.uR},vertexShader:Rh,fragmentShader:Bn+`uniform sampler2D uG,uS,uAd;uniform float uTime;uniform vec4 uR;in vec3 vP;out vec4 o;
float bx(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return abs(length(max(d,0.))+min(max(d.x,d.y),0.));}
void main(){ vec2 p=vP.xz,a=abs(p); vec3 v=cameraPosition-vP; float dist=length(v); v/=dist;
  float ln=bx(p,vec2(0.),vec2(52.5,34.)); if(a.x<52.6&&a.y<34.1){ ln=min(ln,a.x>0.?a.x:9.); ln=min(ln,abs(length(p)-9.15)); ln=min(ln,length(p)-.10);
    ln=min(ln,bx(a,vec2(52.5-8.25,0.),vec2(8.25,20.16))); ln=min(ln,bx(a,vec2(52.5-2.75,0.),vec2(2.75,9.16))); ln=min(ln,length(a-vec2(41.5,0.))-.10);
    if(a.x<36.)ln=min(ln,abs(length(a-vec2(41.5,0.))-9.15)); ln=min(ln,abs(length(a-vec2(52.5,34.))-1.)); }
  float w=.062,fw=max(fwidth(vP.x),fwidth(vP.z)*.8)*.7; float L=1.-smoothstep(w-fw*.4,w+fw,ln); L*=min(1.,w*2.4/max(fw,.06)); if(a.x>52.63||a.y>34.13)L=0.;
  vec3 g=texture(uG,p*.42).rgb; vec2 e_=vec2(.012,0.); float nk=clamp(1.-dist/34.,0.,1.); vec2 nb=vec2(0.); if(nk>0.)nb=vec2(texture(uG,p*.42+e_).r-g.r,texture(uG,p*.42+e_.yx).r-g.r)*nk; // نتوء العشب من فرق الارتفاع
  vec3 gb=texture(uG,p*.021).rgb; vec3 gc=texture(uG,p*.09+.3).rgb; float near=clamp(1.-dist/70.,0.,1.);
  float st=step(.5,fract(p.x/10.5+.25)); float dir=st*2.-1.; float sh=dir*(.10+.12*v.z*sign(1.)+.05*v.x);
  float inp=smoothstep(56.2,56.,a.x)*smoothstep(37.4,37.2,a.y); float s2=(step(.5,fract(p.y/11.334+.5))*2.-1.)*.05; vec3 c=mix(vec3(.030,.058,.019),vec3(.050,.085,.029),.5+(sh+s2)*1.55*inp);
  c*=.78+.44*gb.g; c=mix(c,c*vec3(1.18,1.04,.85),smoothstep(.45,.85,gb.r)*.55); c*=mix(1.,.30+1.4*g.r,.40+.60*near); c*=1.+clamp(dot(nb,SD.xz)*-3.2,-.45,.6); c*=.84+.32*gc.g; float wear=smoothstep(7.,0.,length((a-vec2(50.,0.))*vec2(1.,.75)))*.45+smoothstep(3.5,0.,length(p))*.2; c=mix(c,vec3(.15,.145,.055)*(.5+.8*g.r),wear*gb.b*1.15);
  c=mix(c,vec3(.62,.64,.60)*(.70+.5*g.r),L*.90);
  float sun=sunAt(vP),shd=0.,ao=0.; vec2 su=(p-uR.xy)/uR.zw; if(max(abs(su.x),abs(su.y))<.98){ su=su*.5+.5; vec2 r=vec2(.5)/uR.zw; const vec2 K[8]=vec2[8](vec2(.06,.0),vec2(-.06,.01),vec2(.0,.065),vec2(.01,-.06),vec2(.032,.034),vec2(-.034,.03),vec2(.03,-.033),vec2(-.03,-.034)); for(int i=0;i<8;i++)shd+=texture(uS,su+K[i]*r*1.5).r; shd*=.125; ao=texture(uS,su).g; }
  float gl=pow(1.-max(v.y,0.),4.); vec3 lt=SK*(.86+.62*(1.-sun))*(1.-ao*.75)+SC*.94*sun*(1.-shd*.97)*(1.-ao*.35); vec3 r=reflect(-v,vec3(0.,1.,0.)); float hs=pow(max(0.,dot(normalize(r+vec3((g.r-.5)*.30,0.,(gc.g-.5)*.30)),SD)),7.),bl=max(0.,dot(-v,SD));
  vec3 thru=c*vec3(1.45,1.55,.55)*bl*bl*1.5*sun*(1.-shd)*(.4+1.2*g.g)*(1.-L); // الشمس بتنوّر ورق العشب من ورا
  c=c*lt+thru+SC*hs*.060*(.35+1.3*g.r)*sun*(1.-shd)*(1.-L*.5)+vec3(.10,.15,.12)*gl*.32*(.3+.7*sun);
  if(p.y<-20.&&r.z<-.1){ float t=(-38.6-p.y)/r.z,h=t*r.y; if(h<1.05&&t<14.&&a.x<56.){ vec2 q=vec2(((p.x+r.x*t)+56.)/32.*2.,0.); float k=(1.-smoothstep(.4,1.05,h))*(1.-t/14.); float pg=floor(uTime/9.); vec3 rc=textureLod(uAd,vec2(q.x+(g.r-.5)*.25,1.-(mod(pg,6.)+.5)/6.),4.5).rgb; c+=rc*k*(.05+.55*gl)*(.6+.8*g.r); } } // انعكاس الشاشات عالعشب المبلول
  float edge=smoothstep(57.6,60.,a.x)+smoothstep(39.2,41.5,a.y); c=mix(c,vec3(.050,.052,.056)*lt,clamp(edge,0.,1.)); o=vec4(tone(air(c,vP)),1.); }`}));u.renderOrder=0,i.add(u);let[d,m]=o.stand,v=0,g=new Xe;g.setAttribute("position",new We(new Float32Array(l,0,d*3),3)),v+=d*12,g.setAttribute("col",new We(new Uint8Array(l,v,d*4),4,!0)),v+=d*4,g.setIndex(new We(new Uint32Array(l,v,m),1)),v+=m*4;let p=new me(g,Jn({side:Ae,vertexShader:"in vec4 col;out vec3 vC,vP;void main(){vC=col.rgb*col.rgb;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Bn+"in vec3 vC,vP;out vec4 o;void main(){o=vec4(tone(air(vC*vec3(.95,.80,.62)*mix(vec3(.33,.36,.45),vec3(1.05,.80,.55),sunAt(vP))+vec3(.006,.008,.011),vP)),1.);}"}));p.frustumCulled=!1,i.add(p);let[_,S]=o.crowd,M=new ci(new Float32Array(l,v,_*7),7);v+=_*28;let R=new Xe;R.setAttribute("position",new Pn(M,3,0)),R.setAttribute("d",new Pn(M,4,3)),R.setIndex(new We(new Uint32Array(l,v,S),1));let w=h.crowdU={uC:{value:f},uA:{value:rn("#0f4fc4")},uB2:{value:rn("#e8357f")},uA2:{value:rn("#ffffff")},uB3:{value:rn("#ffffff")},uMood:{value:new Yt(.15,.15)}};f.anisotropy=2,f.generateMipmaps=!0;let x=new me(R,Jn({side:Ae,alphaToCoverage:!0,uniforms:w,vertexShader:"in vec4 d;out vec4 vD;out vec3 vP;void main(){vD=d;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Bn+`uniform sampler2D uC;uniform vec3 uA,uB2,uA2,uB3;uniform vec2 uMood;uniform float uTime;in vec4 vD;in vec3 vP;out vec4 o;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){ float W=.52; float u=vD.x/W+mod(vD.z,2.)*.5,id=floor(u),f=fract(u); vec2 k=vec2(id,vD.z); float r=h(k),r2=h(k+7.7),r3=h(k+19.1); if(r3<.025)discard; float al=abs(fract(vD.x/19.)-.5)*19.; if(al<.62)discard;
  float side=smoothstep(-16.,16.,vP.x+(r-.5)*26.); float mood=mix(uMood.x,uMood.y,step(.5,side)); float wave=sin(uTime*(3.4+r*2.6)+r2*40.);
  float up=step(1.-mood,r2*.75+.25*(wave*.5+.5)); float y=vD.y*1.95+.50*(1.-up)-abs(wave)*.20*mood*up-(r-.5)*.12-.10; if(y>2.25||y<0.)discard;
  float cell=floor(r*15.99); vec2 cs=vec2(mod(cell,8.),floor(cell/8.)*2.+up); vec2 q=vec2(.5+(f-.5)*.50,1.-y/2.28); vec2 uv=(cs+q)/vec2(8.,4.); vec2 dx=vec2(dFdx(vD.x)/W*.50/8.,-dFdx(vD.y)*1.95/2.28/4.),dy=vec2(dFdy(vD.x)/W*.50/8.,-dFdy(vD.y)*1.95/2.28/4.);
  vec4 t=textureGrad(uC,uv,dx*.8,dy*.8); float cv=clamp((t.a-.30)*2.6,0.,1.); if(cv<.08)discard; vec3 c=t.rgb; if(t.a<.86){ vec3 tc=side<.5?(r2<.62?uA:uA2):(r2<.62?uB2:uB3); vec3 nt=r3<.4?vec3(.55):r3<.6?vec3(.05,.06,.09):r3<.8?vec3(.30,.06,.05):vec3(.05,.12,.25); c=t.r*mix(nt,tc,step(.36,fract(r3*7.3))*.86+.02); }
  float b=clamp(vD.w,.25,1.6)*.52; b*=.45+.55*smoothstep(.05,1.0,vD.y*1.95); c*=b*mix(vec3(.60,.64,.78),vec3(2.35,1.75,1.10),sunAt(vP)); float fl=step(.99935,h(k+floor(uTime*7.)))*step(.35,vD.y)*step(vD.y,.6); c=air(c,vP)+fl*vec3(1.6); o=vec4(tone(c),cv); }`}));x.frustumCulled=!1,i.add(x),h.crowd=x;let b=document.createElement("canvas");b.width=1024,b.height=768;let P=new xs(b);P.wrapS=us,P.flipY=!0,P.colorSpace=sn,P.anisotropy=4,h.ads={cv:b,at:P};let A=h.adM=Jn({side:Ae,uniforms:{uT:{value:P},uF:{value:0},uFc:{value:new G(1,.8,.2)}},vertexShader:Rh,fragmentShader:Bn+"uniform sampler2D uT;uniform float uTime,uF;uniform vec3 uFc;in vec2 vU;in vec3 vP;out vec4 o;void main(){float pg=floor(uTime/9.),k=fract(uTime/9.)*9.;float s=(dFdx(vU.x)<0.?-vU.x:vU.x)*2.;float y=1.-vU.y;float sl=smoothstep(8.4,9.,k);float yy=y+sl,row=mod(pg+floor(yy),6.);vec2 uv=vec2(s,1.-(row+clamp(fract(yy),.03,.97))/6.);vec3 c=textureGrad(uT,uv,dFdx(vec2(s,-y/6.)),dFdy(vec2(s,-y/6.))).rgb;float w=smoothstep(.55,0.,abs(fract(vU.x*.5)-fract(uTime*.9)));c=mix(c,uFc*(.35+1.2*w),uF);vec2 px=abs(fract(vec2(vU.x*1024.,vU.y*32.))-.5);o=vec4(tone(air(c*1.15+.012,vP)),1.);}"});a.uAd.value=P,P.generateMipmaps=!0,P.minFilter=Ii;let I=[],N=[],L=[],F=(mt,Nt,zt,bt,Ht,Vt)=>{let se=I.length/3;I.push(mt[0],zt,mt[1],Nt[0],zt,Nt[1],Nt[0],bt,Nt[1],mt[0],bt,mt[1]),N.push(Ht,0,Vt,0,Vt,1,Ht,1),L.push(se,se+1,se+2,se,se+2,se+3)};F([-56,-38.6],[56,-38.6],.05,.98,0,3.5),F([56,38.6],[-56,38.6],.05,.98,0,3.5),F([-57.4,37],[-57.4,5.4],.05,.98,0,1),F([-57.4,-5.4],[-57.4,-37],.05,.98,.5,1.5),F([-57.4,5.4],[-57.4,-5.4],.05,.98,0,.34),F([57.4,-37],[57.4,37],.05,.98,0,2.3);let O=0,H=o.led;for(let mt=0;mt<H.p.length;mt++){let Nt=H.p[mt],zt=H.p[(mt+1)%H.p.length],bt=Math.hypot(Nt[0]-zt[0],Nt[1]-zt[1])/44;F(zt,Nt,H.y0,H.y1,40+O+bt,40+O),O+=bt}let V=new Xe;V.setAttribute("position",new ge(I,3)),V.setAttribute("uv",new ge(N,2)),V.setIndex(L);let X=new me(V,A);X.frustumCulled=!1,i.add(X);let Y=[],tt=[],at=[];o.lamps.forEach((mt,Nt)=>{let zt=Y.length/3;for(let[bt,Ht]of[[-1,-1],[1,-1],[1,1],[-1,1]])Y.push(mt[0],mt[1],mt[2]),tt.push(bt,Ht);at.push(zt,zt+1,zt+2,zt,zt+2,zt+3)});let dt=new Xe;dt.setAttribute("position",new ge(Y,3)),dt.setAttribute("uv",new ge(tt,2)),dt.setIndex(at);let Ft=new me(dt,Jn({transparent:!0,depthWrite:!1,blending:Ki,vertexShader:"out vec2 vU;void main(){vU=uv;vec4 p=viewMatrix*vec4(position,1.);p.xy+=uv*3.4;gl_Position=projectionMatrix*p;}",fragmentShader:"precision mediump float;in vec2 vU;out vec4 o;void main(){float d=length(vU*vec2(.75,1.));float c=smoothstep(.17,.10,abs(vU.x)*.8)*smoothstep(.12,.06,abs(vU.y));float g=pow(max(0.,1.-d),3.2);float s=pow(max(0.,1.-abs(vU.y)*7.),2.)*pow(max(0.,1.-abs(vU.x)),2.)*.35;o=vec4(vec3(.92,.96,1.)*(c*.7+g*.07+s*.1),1.);}"}));Ft.frustumCulled=!1,Ft.renderOrder=8,i.add(Ft),h.lamps=Ft;let j=new me(new Qs(300,24,12),Jn({side:cn,depthWrite:!1,vertexShader:Rh,fragmentShader:Bn+"in vec3 vP;out vec4 o;void main(){float y=normalize(vP).y;vec3 d=normalize(vP);float sd=max(0.,dot(d,SD)); vec3 c=mix(vec3(1.05,.72,.46),vec3(.20,.29,.52),smoothstep(0.,.62,y)); c+=vec3(1.5,.75,.25)*pow(sd,6.)*.6+vec3(3.,2.2,1.2)*pow(sd,90.)+vec3(9.)*smoothstep(.9985,.9992,sd);vec2 q=d.xz/(y+.12)*1.4;float f=0.,a=.5;for(int i=0;i<4;i++){f+=a*(sin(q.x*1.7+sin(q.y*1.3+float(i)))*sin(q.y*1.9+sin(q.x*1.1)));q=q*2.03+3.1;a*=.5;}c=mix(c,mix(vec3(.62,.50,.52),vec3(1.8,1.2,.72),pow(sd,2.)),smoothstep(.05,.5,f)*.55);o=vec4(tone(c),1.);}"}));j.renderOrder=-1,j.frustumCulled=!1,i.add(j);let pt=Jn({vertexShader:"out vec3 vN;void main(){vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Bn+"in vec3 vN;out vec4 o;void main(){vec3 n=normalize(vN);o=vec4(tone(vec3(.72)*(SK+SC*.8*max(0.,dot(n,SD)))),1.);}"});h.nets=[];for(let mt of[-1,1]){let Nt=new Yn;Nt.position.x=mt*52.56,Nt.scale.x=mt;let zt=(re,be,Ee,z,$e,ve)=>{let Zt=new me(new js($e,$e,z,10),pt);Zt.position.set(re,be,Ee),ve==="z"&&(Zt.rotation.x=Math.PI/2),ve==="x"&&(Zt.rotation.z=Math.PI/2),Nt.add(Zt)};zt(0,1.25,3.72,2.5,.06),zt(0,1.25,-3.72,2.5,.06),zt(0,2.5,0,7.56,.06,"z");for(let re of[-1,1])zt(.95,2.46,re*3.72,1.9,.025,"x"),zt(1.9,.02,0,7.4,.025,"z");let bt={uHit:{value:new _e(0,0,0,0)}},Ht=[],Vt=[],se=[],pe=(re,be,Ee,z,$e)=>{let ve=Ht.length/3;for(let Zt=0;Zt<=be;Zt++)for(let ct=0;ct<=Ee;ct++)Ht.push(...re(Zt/be,ct/Ee)),Vt.push(Zt/be*z,ct/Ee*$e);for(let Zt=0;Zt<be;Zt++)for(let ct=0;ct<Ee;ct++){let Te=ve+Zt*(Ee+1)+ct;se.push(Te,Te+1,Te+Ee+2,Te,Te+Ee+2,Te+Ee+1)}};pe((re,be)=>[1.9+.22*Math.sin(be*Math.PI)*.6+0,(1-be)*2.44,(re-.5)*7.4],24,9,7.4,2.44),pe((re,be)=>[be*1.9,2.46-.12*Math.sin(be*Math.PI),(re-.5)*7.4],24,6,7.4,1.9);for(let re of[-1,1])pe((be,Ee)=>[be*1.9,(1-Ee)*2.44,re*3.7],6,8,1.9,2.44);let He=new Xe;He.setAttribute("position",new ge(Ht,3)),He.setAttribute("uv",new ge(Vt,2)),He.setIndex(se);let ye=new me(He,Jn({side:Ae,transparent:!0,depthWrite:!1,uniforms:bt,vertexShader:"uniform vec4 uHit;uniform float uTime;out vec2 vU;void main(){vU=uv;vec3 p=position;float d=length((p-uHit.xyz)*vec3(.6,1.,1.));float k=uHit.w*exp(-d*d*1.1);float e=smoothstep(0.,.5,p.x)*smoothstep(0.,.25,p.y);p.x+=k*e*1.0;p.y+=sin(d*5.-uTime*18.)*abs(uHit.w)*.05*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Bn+"in vec2 vU;out vec4 o;void main(){vec2 q=vU/.125;q=vec2(q.x+q.y,q.x-q.y)*.5;vec2 w=fwidth(q);vec2 d=abs(fract(q)-.5);vec2 l=smoothstep(vec2(.43)-w*.8,vec2(.47),d);float a=max(l.x,l.y)*min(1.,.16/max(w.x,w.y)+.12);o=vec4(tone(vec3(.75)),a*.85);}"}));ye.renderOrder=6,ye.frustumCulled=!1,Nt.add(ye),i.add(Nt),h.nets.push(bt.uHit.value)}for(let mt of[-1,1])for(let Nt of[-1,1]){let zt=new me(new js(.02,.02,1.5,6),pt);zt.position.set(mt*52.5,.75,Nt*34),i.add(zt);let bt=new me(new In(.45,.3,6,1),Jn({side:Ae,uniforms:{uC:{value:rn("#ffc42e")}},vertexShader:"uniform float uTime;void main(){vec3 p=position;p.z+=sin(p.x*9.-uTime*7.)*.05*(p.x+.22);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Bn+"uniform vec3 uC;out vec4 o;void main(){o=vec4(tone(uC*.9),1.);}"}));bt.position.set(mt*52.5+.23,1.33,Nt*34),i.add(bt)}let Mt=new ui,Rt=new In(1,1,8,3);Mt.index=Rt.index,Mt.attributes.position=Rt.attributes.position,Mt.attributes.uv=Rt.attributes.uv;let xt=[],Bt=new Float32Array(l,d*16+m*4,_*7);for(let mt=0;mt<46;mt++){let Nt,zt,bt=0;do Nt=Math.floor(_/2*((mt*.6180339+bt*.137)%1))*2,zt=Bt[Nt*7],bt++;while(Math.abs(zt)<22&&bt<9);xt.push(zt,Bt[Nt*7+1]+2.1,Bt[Nt*7+2],mt*1.7)}Mt.setAttribute("ins",new hi(new Float32Array(xt),4)),Mt.instanceCount=46;let we=new me(Mt,Jn({side:Ae,uniforms:{uA:w.uA,uB2:w.uB2,uA2:w.uA2,uB3:w.uB3,uMood:w.uMood},vertexShader:"in vec4 ins;uniform float uTime;uniform vec2 uMood;out vec2 vU;out float vS;out float vL;void main(){vU=uv;vS=ins.x;float m=ins.x<0.?uMood.x:uMood.y;float a=sin(uTime*(1.1+m*2.)+ins.w)*.75;vec2 p=vec2((position.x+.5)*2.6,position.y*1.7+1.2);float r=sin(p.x*3.-uTime*6.+ins.w)*.16*p.x;vL=.8+r*.9;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vec3 t=normalize(vec3(-ins.z,0.,ins.x));vec3 w=ins.xyz+t*p.x+vec3(0.,p.y+.4,0.)+vec3(0.,0.,r);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Bn+"uniform vec3 uA,uB2,uA2,uB3;in vec2 vU;in float vS,vL;out vec4 o;void main(){vec3 a=vS<0.?uA:uB2,b=vS<0.?uA2:uB3;vec3 c=abs(vU.y-.5)<.17?b:a;o=vec4(tone(c*c*vec3(1.5,1.2,.9)*vL+c*.42*vL),1.);}"}));return we.frustumCulled=!1,i.add(we),h}function ad(i,t,e,n,s){let{cv:r,at:a}=i.ads,o=r.getContext("2d"),l=s.length,c=r.width;o.textAlign="center",o.textBaseline="middle",s.forEach((f,h)=>{let[u,d,m]=f;o.fillStyle=d,o.fillRect(0,h*128,c,128),o.fillStyle=m,o.font=`700 74px ${t}`,o.direction="rtl";for(let v of[.25,.75])o.fillText(u,c*v,h*128+66,c*.42)}),a.needsUpdate=!0}function od(i){let t=(1+Math.sqrt(5))/2,e=[];for(let a of[-1,1])for(let o of[-t,t])e.push([0,a,o],[a,o,0],[o,0,a]);let n=e.map(a=>new G(...a).normalize()),s=new me(new Qs(.125,28,18),Jn({uniforms:{uV:{value:n},uK:{value:rn("#101426")},uK2:{value:rn("#ff9d1e")}},vertexShader:"out vec3 vO,vN,vP;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Bn+"uniform vec3 uV[12],uK,uK2;in vec3 vO,vN,vP;out vec4 o;void main(){vec3 q=normalize(vO);float a=-1.,b=-1.;for(int i=0;i<12;i++){float d=dot(q,uV[i]);if(d>a){b=a;a=d;}else if(d>b)b=d;}float w=fwidth(a)+.002;float pn=smoothstep(.925-w,.925+w,a-.35*(b-.45)*(1.));float rg=smoothstep(.895-w,.895+w,a-.35*(b-.45))-pn;float sm=1.-smoothstep(.004,.012+w,abs(a-b));vec3 c=mix(vec3(.93),uK,pn);c=mix(c,uK2,rg*.9);c*=1.-sm*.35;vec3 n=normalize(vN),v=normalize(cameraPosition-vP);vec3 l=mix(vec3(.24,.29,.14),SK,n.y*.5+.5)+SC*sunAt(vP)*max(0.,(dot(n,SD)+.1)/1.1);float s=pow(max(0.,dot(n,normalize(v+SD))),50.)*.5;float rm=pow(1.-max(0.,dot(n,v)),3.)*max(0.,dot(n,SD)*.7+.4)*sunAt(vP);o=vec4(tone(air(c*.82*l+s*SC*.5+rm*SC*.5,vP)),1.);}"}));return s.renderOrder=5,i.add(s),s.frustumCulled=!1,{m:s,sh:[]}}var ts=(i,t,e)=>i<t?t:i>e?e:i,Pv=i=>Math.atan2(Math.sin(i),Math.cos(i));var Cl=class{constructor(t,e){this.level=e;let n=this.r=new Ml({canvas:t,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=fs,n.setClearColor(329487),this.scene=new Vi,this.cam=new Mn(28,2,.4,700),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.7,2,2.5][e]||1),this.cp=new G(0,20,50),this.cl=new G,this.cf=28,this.mode="menu",this.t=0,this.prev=null,this.vel=new Float32Array(44),this.shake=0,this.fr=0,this.ft=0,this.goalN=0}async load(t,e){await sd(t,e),this.S=await rd(this.scene,t,this.level,e),this.squad=new Rl(this.scene,32);{let n=[1536,2048,2048][this.level]||1536;this.srt=new mn(n,n*.625,{depthBuffer:!1,magFilter:je,minFilter:je}),this.S.SH.uS.value=this.srt.texture,this.S.SH.uR.value=this.squad.shU.uR.value}this.ball=od(this.scene),this.marks(),this.confetti()}size(t,e){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}marks(){let t=(l,c)=>{let f=new me(new In(c,c).rotateX(-Math.PI/2),new Fe({glslVersion:gn,transparent:!0,depthWrite:!1,uniforms:{uC:{value:new G(1,1,1)},uA:{value:1},uTime:ws.uTime},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform vec3 uC;uniform float uA,uTime;out vec4 o;void main(){"+l+"}"}));return f.renderOrder=3,f.frustumCulled=!1,this.scene.add(f),f},e="float d=length(v);float w=fwidth(d);float a=smoothstep(.98,.98-w*1.5,d)*smoothstep(.72-w,.72+w,d);float an=atan(v.x,v.y);a+=smoothstep(.72,.3,d)*.16;o=vec4(uC,a*uA*(.8+.2*sin(uTime*6.)));";this.rings=[t(e,1.75),t(e,1.75)],this.rings.forEach(l=>l.visible=!1);{let l=new Xe;l.setAttribute("position",new ge([-.24,.36,0,.24,.36,0,0,0,0,-.13,.3,0,.13,.3,0,0,.1,0],3)),l.setIndex([0,3,5,0,5,2,1,5,4,1,2,5,0,1,4,0,4,3]),this.tgt=new me(l,new ms({color:"#fff",depthTest:!1,transparent:!0,opacity:.9,side:Ae})),this.tgt.renderOrder=9,this.tgt.frustumCulled=!1,this.scene.add(this.tgt)}this.tgt.visible=!1,this.ret=new me(new In(1,1),new Fe({glslVersion:gn,transparent:!0,depthWrite:!1,depthTest:!1,side:Ae,uniforms:{uA:{value:1},uC:{value:new G(1,.78,.1)}},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform float uA;uniform vec3 uC;out vec4 o;void main(){float d=length(v),w=fwidth(d);float a=smoothstep(1.,1.-w*1.5,d)*smoothstep(.72-w,.72+w,d)+smoothstep(.24+w,.24,d);o=vec4(uC,a*uA);}"})),this.ret.rotation.y=Math.PI/2,this.ret.renderOrder=9,this.ret.frustumCulled=!1,this.ret.visible=!1,this.scene.add(this.ret),this.bsh=t("float d=length(v);o=vec4(0.,.02,.01,smoothstep(1.,.35,d)*uA);",.42),this.land=t("float d=length(v);float w=fwidth(d);float a=smoothstep(1.,1.-w*2.,d)*smoothstep(.8-w,.8+w,d);o=vec4(uC,a*uA);",1.6),this.land.visible=!1,this.aim=t("o=vec4(uC,smoothstep(1.,.2,abs(v.x))*smoothstep(1.,-.6,-v.y)*uA);",1),this.aim.visible=!1;let n=new Xe;n.setAttribute("position",new ge([-.24,.36,0,.24,.36,0,0,0,0],3)),this.arrows=[0,1].map(()=>{let l=new me(n,new ms({color:"#fff",depthTest:!1,transparent:!0,side:Ae}));return l.renderOrder=9,l.visible=!1,l.frustumCulled=!1,this.scene.add(l),l});let s=18;this.trN=s,this.trP=new Float32Array(s*6);let r=new Xe;r.setAttribute("position",new We(this.trP,3)),r.setAttribute("a",new We(new Float32Array(Array.from({length:s*2},(l,c)=>1-(c>>1)/(s-1))),1));let a=[];for(let l=0;l<s-1;l++)a.push(l*2,l*2+1,l*2+3,l*2,l*2+3,l*2+2);r.setIndex(a),this.trail=new me(r,new Fe({glslVersion:gn,transparent:!0,depthWrite:!1,blending:Ki,side:Ae,uniforms:{uC:{value:new G(1,1,1)},uA:{value:0}},vertexShader:"in float a;out float vA;void main(){vA=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in float vA;uniform vec3 uC;uniform float uA;out vec4 o;void main(){o=vec4(uC,vA*vA*uA);}"})),this.trail.frustumCulled=!1,this.trail.renderOrder=7,this.scene.add(this.trail),this.hist=[];let o=[[0,0],[.16,0],[.17,.03],[.07,.07],[.04,.16],[.06,.22],[.17,.32],[.2,.46],[.18,.5],[.16,.46],[0,.36]].map(l=>new Yt(...l));this.cup=new me(new Gr(o,28),new Fe({glslVersion:gn,side:Ae,vertexShader:"out vec3 n;out vec3 p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision mediump float;in vec3 n;in vec3 p;out vec4 o;void main(){vec3 v=normalize(cameraPosition-p),m=normalize(n);if(dot(m,v)<0.)m=-m;vec3 r=reflect(-v,m);float s=pow(max(0.,r.y),2.)*.7+pow(max(0.,dot(r,normalize(vec3(.5,.6,.6)))),24.)*1.3+.22+.18*sin(r.x*9.);o=vec4(vec3(1.,.76,.28)*s+vec3(.12,.06,.0),1.);}"})),this.cup.visible=!1,this.cup.renderOrder=5,this.scene.add(this.cup)}confetti(){let e=new ui;e.setAttribute("position",new ge([-.06,-.035,0,.06,-.035,0,.06,.035,0,-.06,.035,0],3)),e.setIndex([0,1,2,0,2,3]);let n=new Float32Array(420*4);for(let s=0;s<420*4;s++)n[s]=Math.random();e.setAttribute("s",new hi(n,4)),e.instanceCount=420,this.conf=new me(e,new Fe({glslVersion:gn,side:Ae,uniforms:{uT:{value:0},uO:{value:new G},uA:{value:new G(1,.8,.2)},uB:{value:new G(1,1,1)}},vertexShader:"in vec4 s;uniform float uT;uniform vec3 uO;out float vK;void main(){vK=s.w;float t=mod(uT*(.22+s.z*.12)+s.y,1.);vec3 c=uO+vec3((s.x-.5)*16.+sin(uT*2.+s.w*30.)*.5,9.*(1.-t),(s.z*7.13-floor(s.z*7.13)-.5)*13.);float a=uT*(3.+s.x*5.)+s.y*20.;vec3 p=position;p=vec3(p.x*cos(a),p.y,p.x*sin(a));p=vec3(p.x,p.y*cos(a*1.3)-p.z*sin(a*1.3),p.y*sin(a*1.3)+p.z*cos(a*1.3));gl_Position=projectionMatrix*viewMatrix*vec4(c+p,1.);}",fragmentShader:"precision mediump float;in float vK;uniform vec3 uA,uB;out vec4 o;void main(){o=vec4(vK<.45?uA:vK<.8?uB:vec3(1.,.8,.25),1.);}"})),this.conf.frustumCulled=!1,this.conf.visible=!1,this.conf.renderOrder=7,this.scene.add(this.conf)}swap(t,e,n){let s=this.squad,r=s.people[t];this.squad.people[t]={...e,row:t,an:new sa(e.k,e.scale||1)},s.paint(s.people[t]),s.names(n)}teams(t,e,n,s,r,a){let o=this.squad;o.clear(),[...n.slice(0,11),...s.slice(0,11)].forEach(c=>o.add({...c})),o.names(r);let l=this.S.crowdU;l.uA.value.copy(rn(t.fan[0])),l.uA2.value.copy(rn(t.fan[1])),l.uB2.value.copy(rn(e.fan[0])),l.uB3.value.copy(rn(e.fan[1])),ad(this.S,r,t,e,a),this.fans=[t.fan,e.fan],this.prev=null,this.hist.length=0}flip(t){let e=this.S.crowdU,[n,s]=t>0?this.fans:[this.fans[1],this.fans[0]];e.uA.value.copy(rn(n[0])),e.uA2.value.copy(rn(n[1])),e.uB2.value.copy(rn(s[0])),e.uB3.value.copy(rn(s[1])),this.fside=t}frame(t,e,n){this.t+=n,ws.uTime.value=this.t;let s=this.squad.people,r=this.prev,a=t[113],o=t[110],l=t[111],c=t[112],f=t[115]-(this.pt===void 0?t[115]:this.pt);this.pt=t[115];let h=e.dt===void 0?n:e.dt;for(let A=0;A<s.length;A++){let I=s[A],N=A*5,L=A*2,F=t[N],O=t[N+1];if(r&&!e.cut&&h>0){let at=(F-r[N])/h,dt=(O-r[N+1])/h;Math.hypot(at,dt)>14&&(at=dt=0);let Ft=1-Math.exp(-h*16);this.vel[L]+=(at-this.vel[L])*Ft,this.vel[L+1]+=(dt-this.vel[L+1])*Ft}else e.cut&&(this.vel[L]=this.vel[L+1]=0);let H=Sr[t[N+3]]||"",V=t[N+2],X=I.st||(I.st={});if(X.x=F,X.z=O,X.y=0,X.h=V,X.vx=this.vel[L],X.vz=this.vel[L+1],X.sk=ba[H]?H:null,X.bl=a===A||H==="trap"&&Math.hypot(o-F,c-O)<1.1?[o,l,c]:null,X.tap=0,a===A&&!t[114]){if(this.tapI!==A&&(this.tapI=A,this.tapT=0),h>0){let at=(o-(this.bx0??o))/h,dt=(c-(this.bz0??c))/h;Math.hypot(at-(this.bvx||0),dt-(this.bvz||0))>1.6&&this.tapT<=0&&!e.cut&&(this.tapT=.2,this.tapS=(o-F)*Math.cos(V)-(c-O)*Math.sin(V)>0?"_l":"_r"),this.bvx=at,this.bvz=dt,this.tapT-=h}this.tapT>0&&!H&&(X.tap=Math.min(1,Math.sin(Math.min(1,(.2-this.tapT)/.2+.15)*Math.PI)*1.4),X.tapS=this.tapS)}X.sku=X.sk?Math.min(1,t[N+4]/ba[H]):0,X.sk&&(H="");{let at=/^dive([LH])/.exec(H);X.dv=at?at[1]==="L"?-1:1:0,at&&(X.ds=H.endsWith("M")?1:-1,H=H.replace(/^dive[LH]/,"dive"))}X.ik=null,I.gk&&!t[114]&&(H.startsWith("dive")||H==="high"||H==="gkcatch")&&t[N+4]<1.1&&Math.hypot(o-F,l-1.1,c-O)<3.4&&(X.ik=[o,l,c]),X.act=H===""?null:H,X.at=t[N+4],X.snap=e.cut,X.gp=a===A&&!t[114]&&H===""?t[116]:-1,X.up=null,X.idle=null,X.nod=0;let Y=Math.hypot(X.vx,X.vz)<.5;(e.calm&&Y||Y&&(Math.hypot(o-F,c-O)>7||a===A))&&(X.idle="stand"),I.gk&&!e.calm&&!H&&Math.hypot(X.vx,X.vz)<1.4&&(X.idle="gkset"),a===A&&t[114]&&(X.up="hold",X.idle=null),H==="jump"&&(X.nod=Math.max(0,1-Math.abs(X.at-.55)*5)),e.wide===A&&!H&&(X.up="wide");let tt=Pv(Math.atan2(o-F,c-O)-V);X.look=Math.abs(tt)<2?tt:0,(H==="arms"||H==="win"||H==="lift")&&(X.look=0),I.hide=e.hide&&e.hide(A),I.hide||I.an.update(X,Math.max(h,0))}this.bx0=o,this.bz0=c,this.prev=this.prev||new Float32Array(t.length),this.prev.set(t);let u=this.ball.m,d=o,m=l,v=c;if(a>=0&&t[114]){let A=s[a].an.joint,I=0,N=this.hl||(this.hl=Un.hand_l),L=this.hr||(this.hr=Un.hand_r);d=(A[N*3]+A[L*3])/2,m=(A[N*3+1]+A[L*3+1])/2+.04,v=(A[N*3+2]+A[L*3+2])/2;let F=Math.sin(t[a*5+2])*.1,O=Math.cos(t[a*5+2])*.1;d+=F,v+=O}if(e.throwin>=0){let A=s[e.throwin].an.joint,I=this.hl||(this.hl=Un.hand_l),N=this.hr||(this.hr=Un.hand_r);d=(A[I*3]+A[N*3])/2,m=(A[I*3+1]+A[N*3+1])/2,v=(A[I*3+2]+A[N*3+2])/2}let g=d-u.position.x,p=v-u.position.z,_=Math.hypot(g,p);_>1e-4&&_<2&&u.rotateOnWorldAxis(new G(p/_,0,-g/_),_/.115),u.position.set(d,Math.max(.115,m),v),u.visible=!e.noball;{let A=e.cam&&e.cam.m==="tele"&&!t[114]&&!(e.throwin>=0)?1.32:1;u.scale.setScalar(A),A>1&&(u.position.y=Math.max(.125*A,m))}this.bsh.position.set(d+1.32*(m-.1),.017,v+1.12*(m-.1)),this.bsh.visible=!e.noball;let S=1+m*.12;this.bsh.scale.set(S,1,S),this.bsh.material.uniforms.uA.value=.72/S;let M=h>0?Math.hypot(g,p)/h:0;this.hist.unshift([d,m,v]),this.hist.length>this.trN&&this.hist.pop(),(e.cut||_>4)&&(this.hist=[[d,m,v]]);let R=this.trail.material.uniforms;R.uA.value+=((M>17||e.duo?e.duo?.75:.3:0)-R.uA.value)*Math.min(1,n*7),e.duo?R.uC.value.set(1,.72,.2):R.uC.value.set(.9,.95,1);let w=this.hist;for(let A=0;A<this.trN;A++){let I=w[Math.min(A,w.length-1)],N=.1*(1-A/this.trN);this.trP.set([I[0],Math.max(.03,I[1]-N),I[2],I[0],I[1]+N,I[2]],A*6)}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.visible=R.uA.value>.02;for(let A=0;A<2;A++){let I=e.ctl&&e.ctl[A],N=this.rings[A],L=this.arrows[A];if(N.visible=!1,L.visible=!!I,!I)continue;let F=s[I[0]],O=F.an.joint;N.position.set(O[0],.02,O[2]),N.material.uniforms.uC.value.copy(rn(I[1])),N.material.uniforms.uA.value=I[2]?.95:.55,L.position.set(O[0],t[I[0]*5+3]?2.15:2.12,O[2]),L.quaternion.copy(this.cam.quaternion);let H=(I[2]?1.25:.9)*ts(this.cam.position.distanceTo(L.position)/34,.4,1.5);L.scale.setScalar(H),L.material.color.set(I[1]).convertLinearToSRGB(),L.material.color.set(I[1])}if(this.land.visible=!!e.spot,e.spot){this.land.position.set(e.spot[0],.02,e.spot[1]);let A=1.7+Math.sin(this.t*5)*.15;this.land.scale.set(A,1,A),this.land.material.uniforms.uC.value.set(1,.75,.1)}if(this.ret.visible=!!e.shoot,e.shoot){let[A,I,N,L,F]=e.shoot,O=this.ret,H=Math.min(1,n*16);O.position.set(A,O.position.y+(I-O.position.y)*H,O.position.z+(N-O.position.z)*H);{let V=ts(e.shoot[5]||1,.55,3.4);O.scale.setScalar(O.scale.x+(V-O.scale.x)*H)}O.quaternion.copy(this.cam.quaternion),O.material.uniforms.uA.value=L?1:.45,F?O.material.uniforms.uC.value.set(1,.15,.08):O.material.uniforms.uC.value.set(1,.72,.08)}let x=this.tgt,b=e.aim>=0&&s[e.aim];if(x.visible=!!b,b){let A=s[e.aim].an.joint;x.position.set(A[0],2.12,A[2]),x.quaternion.copy(this.cam.quaternion),x.scale.setScalar(.95*ts(this.cam.position.distanceTo(x.position)/34,.4,1.5))}let P=e.ctl&&e.ctl.find(A=>A[2]);if(P){this.lastMe!==P[0]&&(this.lastMe=P[0],this.pulse=1),this.pulse=Math.max(0,(this.pulse||0)-n*1.8);let A=1+this.pulse*1.6;this.rings[e.ctl.indexOf(P)].scale.set(A,1,A)}for(let A=0;A<2;A++){let I=this.S.nets[A];e.net===(A?1:-1)?Math.abs(d)-52.56>.9&&(I.x=1.9,I.y=m,I.z=v,I.w+=(.55-I.w)*Math.min(1,n*14)):I.w*=Math.exp(-n*3)}this.camera(t,e,n),this.squad.draw(this.cam.position,this.level>0?22:13,95),this.conf.visible=!!e.conf,e.conf&&(this.conf.material.uniforms.uT.value=this.t,this.conf.material.uniforms.uO.value.set(...e.conf)),this.render(n)}camera(t,e,n){let s=e.cam||{m:"tele"},r=t[110],a=t[111],o=t[112],l,c,f,h,u,d,m=28,v=3.2;if(s.m==="tele"){let _=ts((s.vx||0)*.55,-7,7),S=ts(r+_,-43,43),M=o*.72;s.p&&(S=S*.72+ts(s.p[0],S-16,S+16)*.28,M=M*.8+s.p[1]*.72*.2),M+=Math.max(0,o-14)*.36,s.shot&&(S=S*.4+s.shot*43*.6,M*=.6),s.goal&&(S=ts(S+s.goal,-46,46));let R=(s.zoom||1)*(1+Math.abs(s.goal||0)*.006);l=S*.93,c=15.5*R,f=M+31*R,f>50&&(c+=(f-50)*.62,f=50),s.low&&(M+=2.5),h=S,u=0,d=M-.5,m=29,v=2.3}else s.m==="fixed"&&([l,c,f]=s.p,[h,u,d]=s.l,m=s.f||30,v=s.k||99);(e.cut||s.cut)&&(v=1e3);let g=1-Math.exp(-n*v);this.cp.x+=(l-this.cp.x)*g,this.cp.y+=(c-this.cp.y)*g,this.cp.z+=(f-this.cp.z)*g,this.cl.x+=(h-this.cl.x)*g,this.cl.y+=(u-this.cl.y)*g,this.cl.z+=(d-this.cl.z)*g,this.cf+=(m-this.cf)*g,this.shake*=Math.exp(-n*5);let p=this.cam;p.position.copy(this.cp),this.shake>.01&&(p.position.x+=Math.sin(this.t*61)*this.shake*.22,p.position.y+=Math.sin(this.t*53)*this.shake*.16),p.lookAt(this.cl);{let _=s.m==="tele"&&!s.cut?Math.max(.4,this.cp.y*.9):.4;Math.abs(_-p.near)>.3&&(p.near=_,this.asp=0)}(Math.abs(p.fov-this.cf)>.01||this.asp!==p.aspect)&&(p.fov=this.cf,this.asp=p.aspect,p.updateProjectionMatrix()),this.yaw=Math.atan2(this.cl.x-this.cp.x,this.cl.z-this.cp.z)}shadows(){let t=this.cp,e=this.cl,n=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),s=ts(n*1.15,9,62),r=this.squad.shU.uR.value,a=e.x-t.x,o=e.z-t.z,l=Math.hypot(a,o)||1,c=s*.18;r.set(e.x+a/l*c,e.z+o/l*c,s,s*.625);let f=this.r,h=this.squad.shScene;f.setRenderTarget(this.srt),f.setClearColor(0,0),f.clear(!0,!1,!1),f.render(h,this.cam),f.setRenderTarget(null),f.setClearColor(329487,1)}glow(){let t=this.r,e=t.domElement.width,n=t.domElement.height,s=this.gl;if(!s){let o=(c,f)=>new Fe({glslVersion:gn,depthTest:!1,depthWrite:!1,transparent:!!f,blending:f?Ki:Ci,uniforms:{t:{value:null},d:{value:new Yt}},vertexShader:"out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision mediump float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){"+c+"}"}),l=()=>new mn(4,4,{depthBuffer:!1});s=this.gl={a:l(),b:l(),q:new me(new In(2,2)),s:new Vi,pick:o("vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=texture(t,v+d*(vec2(i&1,i>>1)*2.-1.)).rgb;c*=.25;float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b));o=vec4(c*smoothstep(.80,1.,m)*smoothstep(.25,.8,n+.1),1.);"),blur:o("vec3 c=texture(t,v).rgb*.2;for(int i=1;i<5;i++){float w=.4*exp(-float(i*i)*.11)*.62;c+=(texture(t,v+d*float(i)*1.5).rgb+texture(t,v-d*float(i)*1.5).rgb)*w*.55;}o=vec4(c,1.);"),put:o("o=vec4(texture(t,v).rgb*vec3(.42,.36,.28),1.);",1)},s.q.frustumCulled=!1,s.s.add(s.q)}(s.w!==e||s.h!==n)&&(s.w=e,s.h=n,s.f&&s.f.dispose(),s.f=new Or(e,n),s.f.minFilter=s.f.magFilter=je,s.a.setSize(e>>3,n>>3),s.b.setSize(e>>3,n>>3));let r=(o,l,c,f,h)=>{o.uniforms.t.value=l,o.uniforms.d.value.set(c,f),s.q.material=o,t.setRenderTarget(h),t.render(s.s,this.cam)},a=t.autoClear;t.copyFramebufferToTexture(s.f),t.autoClear=!1,r(s.pick,s.f,2/e,2/n,s.a);for(let o of[1,2])r(s.blur,s.a.texture,o*8/e,0,s.b),r(s.blur,s.b.texture,0,o*8/n,s.a);r(s.put,s.a.texture,0,0,null),t.autoClear=a}render(t){if(this.shadows(),this.r.render(this.scene,this.cam),this.level>0&&!this.noglow&&this.glow(),!(this.fixed||!(t>0)||t>.25)&&(this.ft+=t,this.fr++,this.ft>1.6)){let e=this.fps=this.fr/this.ft;this.ft=this.fr=0;let n=this.pr;e<40&&n<=this.want*.75&&(this.noglow=1),e<40&&n>.8?n=Math.max(.8,n*.86):e>57&&n<this.want&&(n=Math.min(this.want,n*1.07)),Math.abs(n-this.pr)>.02&&(this.pr=n,this.size(this.w,this.h))}}color(t){return rn(t)}project(t,e,n){let s=new G(t,e,n).project(this.cam);return[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,s.z<1]}};var Iv="https://uitwqjlrogdzrbtygcaa.supabase.co",Lv="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",Pl=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(Iv,Lv,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("koora-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&this.send("ping",performance.now())},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",e);return}if(t==="pong"){this.rtt=this.rtt*.6+(performance.now()-e)/1e3*.4;return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};function ld(i){let e=new Uint8Array(189),n=new DataView(e.buffer);for(let r=0;r<22;r++){let a=r*5,o=r*8;n.setInt16(o,Math.round(i[a]*500)),n.setInt16(o+2,Math.round(i[a+1]*500)),n.setInt16(o+4,Math.round(i[a+2]*1e4)),n.setUint8(o+6,i[a+3]),n.setUint8(o+7,Math.min(255,Math.round(i[a+4]%4*60)))}n.setInt16(176,Math.round(i[110]*500)),n.setInt16(178,Math.round(i[111]*500)),n.setInt16(180,Math.round(i[112]*500)),n.setInt8(182,i[113]),n.setUint8(183,i[114]),n.setFloat32(184,i[115]),n.setUint8(188,Math.round(i[116]*255));let s="";for(let r=0;r<189;r++)s+=String.fromCharCode(e[r]);return btoa(s)}function cd(i){let t=atob(i),e=new Uint8Array(t.length);for(let r=0;r<e.length;r++)e[r]=t.charCodeAt(r);let n=new DataView(e.buffer),s=new Float32Array(117);for(let r=0;r<22;r++){let a=r*5,o=r*8;s[a]=n.getInt16(o)/500,s[a+1]=n.getInt16(o+2)/500,s[a+2]=n.getInt16(o+4)/1e4,s[a+3]=n.getUint8(o+6),s[a+4]=n.getUint8(o+7)/60}return s[110]=n.getInt16(176)/500,s[111]=n.getInt16(178)/500,s[112]=n.getInt16(180)/500,s[113]=n.getInt8(182),s[114]=n.getUint8(183),s[115]=n.getFloat32(184),s[116]=e.length>188?e[188]/255:0,s}var Re,Ni,ra,aa,hr={},Ch=!1,oa=null,Dv=["crowd","goal","ooh","chant","kick","net","post","w1","w2"],Jt={async prep(i){oa={},await Promise.all(Dv.map(async t=>{try{oa[t]=await(await fetch(i+t+".mp3")).arrayBuffer()}catch{}})),Re&&this.decode()},unlock(){if(Re){Re.state==="suspended"&&Re.resume();return}try{Re=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ni=Re.createGain(),Ni.gain.value=Ch?0:.8;let i=Re.createDynamicsCompressor();i.threshold.value=-14,Ni.connect(i).connect(Re.destination),ra=Re.createGain(),ra.gain.value=0,ra.connect(Ni),aa=Re.createGain(),aa.gain.value=0,aa.connect(Ni),this.decode()},async decode(){if(!oa||!Re)return;let i=oa;oa=null;for(let t in i)try{hr[t]=await Re.decodeAudioData(i[t])}catch{}for(let[t,e]of[["crowd",ra],["chant",aa]])if(hr[t]){let n=Re.createBufferSource();n.buffer=hr[t],n.loop=!0,n.loopStart=.03,n.loopEnd=hr[t].duration-.06,n.connect(e),n.start()}},play(i,t=1,e=1,n=0){if(!Re||!hr[i])return;let s=Re.createBufferSource(),r=Re.createGain();s.buffer=hr[i],s.playbackRate.value=e,r.gain.value=t;let a=s.connect(r);if(n&&Re.createStereoPanner){let o=Re.createStereoPanner();o.pan.value=Math.max(-.8,Math.min(.8,n)),a=a.connect(o)}a.connect(Ni),s.start()},mood(i,t){Re&&(ra.gain.setTargetAtTime(i,Re.currentTime,.5),aa.gain.setTargetAtTime(t,Re.currentTime,1.2))},tick(i,t=.1){if(!Re)return;let e=Re.createOscillator(),n=Re.createGain();e.type="triangle",e.frequency.value=i;let s=Re.currentTime;n.gain.setValueAtTime(t,s),n.gain.exponentialRampToValueAtTime(.001,s+.12),e.connect(n).connect(Ni),e.start(s),e.stop(s+.13)},mute(i){Ch=i,Ni&&(Ni.gain.value=i?0:.8)},get muted(){return Ch}};document.addEventListener("visibilitychange",()=>{Re&&(document.hidden?Re.suspend():Re.resume())});var an=[{id:"gaza",name:"غزة",k:{a:"#1450c8",b:"#ffffff",p:6,s:"#0c2f82",o:"#1450c8",n:"#ffffff"},fan:["#1450c8","#f4f6ff"],say:"موج البحر"},{id:"jericho",name:"أريحا",k:{a:"#e8357f",b:"#ffffff",p:1,s:"#ffffff",o:"#e8357f",n:"#1b1033"},fan:["#e8357f","#fff0f6"],say:"مدينة القمر"},{id:"jaffa",name:"يافا",k:{a:"#f4700f",b:"#fff6e6",p:7,s:"#1b1b26",o:"#f4700f",n:"#1b1b26"},fan:["#f4700f","#fff3dd"],say:"البرتقالة"},{id:"quds",name:"القدس",k:{a:"#f2b81c",b:"#15151d",p:3,s:"#15151d",o:"#f2b81c",n:"#15151d"},fan:["#f2b81c","#1a1a22"],say:"القبة الذهبية"},{id:"nablus",name:"نابلس",k:{a:"#c4172a",b:"#ffffff",p:2,s:"#ffffff",o:"#c4172a",n:"#10121c"},fan:["#c4172a","#ffffff"],say:"جبل النار"},{id:"amman",name:"عمّان",k:{a:"#f5f5f2",b:"#0e6b46",p:5,s:"#0e6b46",o:"#f5f5f2",n:"#0e6b46"},fan:["#0e8a58","#f5f5f2"],say:"السبع جبال"},{id:"beirut",name:"بيروت",k:{a:"#0f8f8a",b:"#0b1f3f",p:4,s:"#0b1f3f",o:"#0f8f8a",n:"#ffffff"},fan:["#12a39d","#0b1f3f"],say:"ست الدنيا"},{id:"sham",name:"الشام",k:{a:"#5a1836",b:"#ecd9a8",p:6,s:"#ecd9a8",o:"#5a1836",n:"#ecd9a8"},fan:["#7a2048","#ecd9a8"],say:"الياسمين"}],Nv=[{a:"#c8f02c",b:"#12240a",p:0,s:"#12240a",o:"#c8f02c",n:"#12240a"},{a:"#22d3ee",b:"#06222b",p:0,s:"#06222b",o:"#22d3ee",n:"#06222b"}],Uv=["سامي","خالد","عمر","يزن","كرم","آدم","رامي","زيد","مجد","وسيم","فارس","نور","إياد","تامر","باسل","ليث","هادي","طارق","مالك","جاد","أنس","براء"],zv=["سلمى","ريم","دانا","يارا","هلا","جنى","ميار","تالا","رنا","لين","مايا","سما","نادين","جود","شهد","رغد","سارة","ليان","بيسان","حلا","فرح","نغم"],Fv=[1,2,4,5,3,6,8,14,11,9,17,12,15,13,16,18,19,20],Ph={G:"حارس",FB:"ظهير",CB:"قلب دفاع",DM:"ارتكاز",CM:"وسط",W:"جناح",ST:"مهاجم"},fd=["سرعة","تسديد","تمرير","مراوغة","دفاع","بدن","ردة فعل"],hd=["#fff4ea","#f2cfae","#dcb08a","#c08d66","#8f5f40","#6b4329"],ud=["#120b08","#1d120c","#2c1a10","#3d2616","#0c0908","#5a3a20"];function ur(i,t,e,n,s){let r=s*7919+13;for(let f=0;f<3;f++)r=r*48271%2147483647;let a=()=>(r=r*48271%2147483647)/2147483647,o=[],l=[...Uv].sort(()=>a()-.5),c=[...zv].sort(()=>a()-.5);for(let f=0;f<18;f++){let h=n[f],u=h?h==="h"?"m":"f":e==="x"?f%2?"f":"m":e,d={k:u,num:Fv[f],name:u==="m"?l.pop():c.pop(),skin:hd[Math.floor(a()*hd.length)],hc:ud[Math.floor(a()*ud.length)],hair:u==="m"?["short02","short01","short03"][Math.floor(a()*3)]:["ponytail01","braid01","ponytail01","afro01"][Math.floor(a()*4)],beard:u==="m"&&a()<.45?.35+a()*.5:0,scale:(u==="m"?.97:.985)+a()*.05,kit:f&&f!==11?t.k:Nv[i],gk:f===0||f===11,pos:f<11?Gn[f]:jl[f-11]};d.a=h?tc[h]:Ql(d.pos,a,f>10?-4:0),d.shoe=["#ffffff","#ffe14a","#ff5a7a","#8affd0","#1b1b22"][Math.floor(a()*5)],h==="h"&&Object.assign(d,{name:"حمود",num:7,skin:"#f0cdb0",hc:"#1c110b",hair:"short02",beard:.5,scale:1,shoe:"#ffd23e"}),h==="l"&&Object.assign(d,{name:"لولو",num:10,skin:"#ffeee2",hc:"#4a2a18",hair:"ponytail01",beard:0,scale:1,shoe:"#ff7ab0"}),o.push(d)}return o}var Ih=[["حمود ❤ لولو","#f4f5f2","#16213a"],["قهوة الدار","#1d1613","#e9d3b0"],["كلاسيكو","#12214a","#ffffff"],["شاي بالنعنع","#0d3d2b","#eef4e6"],["سوا للنهاية","#f4f5f2","#b3224f"],["كنافة نابلسية","#a3410f","#fff1da"]],Il=["سهل","وسط","صعب","أسطوري"],la=["ربع النهائي","نصف النهائي","النهائي"];var Ov=i=>Un[i],gt=i=>document.querySelector(i),ua=new URLSearchParams(location.search),de={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}},wn=(i,t,e)=>i<t?t:i>e?e:i,vd=i=>Math.atan2(Math.sin(i),Math.cos(i)),jn=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kh="Plex",Hl=ua.has("test"),ee=(i,t)=>gt(i).classList.toggle("hide",!t),ie=de.get("mk_me")==="l"?"l":"h",xi=de.get("mk_room"),Bv=!!de.get("mk_me"),zi={h:"حمود",l:"لولو"},En=()=>ie==="h"?"l":"h",bn=(i,t)=>ie==="h"?i:t,Es=(i,t)=>ie==="h"?t:i,Hh=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches,yi=ua.has("q")?+ua.get("q"):de.get("koora_g")!==null?+de.get("koora_g"):Hh?0:1;de.get("koora_try")!==null&&!ua.has("q")&&(yi=Math.max(0,+de.get("koora_try")-1),de.set("koora_g",yi));var Ll=12;ua.has("q")||de.set("koora_try",yi);var xr=()=>de.set("koora_try",null);addEventListener("pagehide",xr);document.addEventListener("visibilitychange",()=>{document.hidden&&xr()});var Ut=new Cl(gt("#c"),yi),ca=!1,Dl=0,Nl=0;gt("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),de.set("koora_g",Math.max(0,yi-1)),xr(),window.__diag("koora","context lost lvl "+yi),location.reload()});function _d(){let i=innerWidth,t=innerHeight;ca=t>i*1.05;let e=gt("#app").style;Dl=ca?t:i,Nl=ca?i:t,e.width=Dl+"px",e.height=Nl+"px",e.transformOrigin="0 0",e.transform=ca?`translateX(${i}px) rotate(90deg)`:"",Ut.size(Dl,Nl)}addEventListener("resize",_d);var zl=i=>ca?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY],it={mode:"solo",t:{h:0,l:1},ai:3,diff:1,half:180,bet:"",ready:{h:0,l:0},v:0,ln:{}};try{let i=JSON.parse(de.get("koora_cfg")||"{}");an[i.a]&&(it.t[ie]=i.a),i.diff>=0&&(it.diff=i.diff),i.hv&&i.half&&(it.half=i.half)}catch{}var E=null,ne=null,Sn="load",_i=!1,ns={h:0,l:0,d:0},jt=null;try{jt=JSON.parse(de.get("koora_cup")||"null")}catch{}var hn=()=>it.mode==="vs"||it.mode==="coop"||it.mode==="cup2",Gh=()=>it.mode==="cup"||it.mode==="cup2",Gl=()=>{let i=[{},{}];return it.mode==="vs"?(i[0][9]="h",i[1][9]="l"):it.mode==="coop"||it.mode==="cup2"?(i[0][9]="h",i[0][8]="l"):(i[0][9]=ie,i[0][8]=En()),i},kv=()=>de.set("koora_cfg",JSON.stringify({a:it.t[ie],diff:it.diff,half:it.half,hv:1})),ha={};try{ha=JSON.parse(de.get("koora_ln")||"{}")||{}}catch{}var Uh=i=>100+i*17,yd=(i,t)=>Array.isArray(i)&&i.length===11&&new Set(i).size===11&&i.every((e,n)=>e>=0&&e<18&&n===0==(e===0||e===11))&&Object.keys(t).every(e=>i[e]===+e),Md=()=>ha[an[it.t[ie]].id]||{o:null,t:0};function ma(){let i={mode:it.mode,diff:it.diff,half:it.half,bet:it.bet,seed:Math.floor(Math.random()*1e6)+1,id:Date.now()};if(it.mode==="vs")i.a=it.t.h,i.b=it.t.l;else if(i.a=hn()?it.t.h:it.t[ie],Gh())i.a=jt.team,i.b=jt.opp[jt.round],i.diff=wn(jt.round+(jt.hard?1:0),0,3),i.round=jt.round;else{do i.b=it.ai;while(!1);i.b===i.a&&(i.b=(i.a+1)%an.length)}i.a===i.b&&(i.b=(i.b+1)%an.length);let t=it.mode==="vs";return it.ln[ie]=Md(),i.la=(t||hn()?it.ln.h:it.ln[ie])||{},i.lb=t?it.ln.l||{}:{},i}function vr(i,t){let e=an[i.a],n=an[i.b],s=Gl(),r=i.mode==="vs",a=ur(0,e,r?"m":"x",s[0],Uh(i.a)),o=ur(1,n,r?"f":"x",s[1],Uh(i.b));Ut.teams(e,n,a,o,kh,Ih);let l=[...a.slice(0,11),...o.slice(0,11)],c=(h,u,d)=>({diff:i.diff,sq:h.map(m=>({pos:m.pos,a:m.a})),ord:yd(u&&u.o,d)?u.o:null,tac:u&&u.t||0});if(E={n:0,c:i,host:t,A:e,B:n,R:l,SQ:[a,o],w:l.map((h,u)=>u%11),sim:null,t:0,acc:0,cur:null,prv:null,buf:[],ring:[],seen:0,m:null,slow:{},off:null,intro:0,camCut:!0,cid:ne&&ne.partner?ne.partner.cid:null,begun:!1,tips:+(de.get("koora_n")||0)<1,rep:null,lastPh:"",inp:{ev:[],id:0},pred:null,over:!1,snt:0,myTeam:r&&ie==="l"?1:0,lag:.1,res:!1},t){let h=r?[{id:"h",team:0,cap:9},{id:"l",team:1,cap:9}]:i.mode==="coop"||i.mode==="cup2"?[{id:"h",team:0,cap:9},{id:"l",team:0,cap:8}]:[{id:ie,team:0,cap:9}];E.sim=new Ma({half:i.half,teams:[c(a,i.la,s[0]),c(o,i.lb,s[1])],humans:h,cup:i.mode.startsWith("cup")}),E.cur=nc(E.sim),E.prv=E.cur,bd(Cs(E.sim))}let f=document.documentElement.style;f.setProperty("--A",e.k.a),f.setProperty("--A2",e.k.b),f.setProperty("--B",n.k.a),f.setProperty("--B2",n.k.b),gt("#tA").textContent=e.name,gt("#tB").textContent=n.name,gt("#intro .v").innerHTML=`<div>${e.name}<small>${r?"فريق حمود":e.say}</small></div><span>${i.round!==void 0?la[i.round]:"ضد"}</span><div>${n.name}<small>${r?"فريق لولو":Il[i.diff]}</small></div>`,An("match"),ee("#hud",!1),ee("#intro",!0),_i=!1,Hv(),Ut.cp.set(-70,34,60),window.__diag("koora","start "+i.mode+" lvl "+yi)}function bd(i){if(!i.L)return;for(let e=0;e<22;e++){let n=i.L.w[e];n!==E.w[e]&&(E.w[e]=n,E.R[e]=E.SQ[e>10?1:0][n],Ut.swap(e,E.R[e],kh))}let t=i.L.r.join();if(t!==E.rd){E.rd=t;for(let e of[0,1])gt(e?"#tB":"#tA").innerHTML=jn((e?E.B:E.A).name)+'<i class="rc"></i>'.repeat(i.L.r[e])}}function Hv(){if(!(!Hh||Hl))try{let i=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var he={x:0,z:0,s:!1,down:{},keys:{}},fr=null,Ui=[0,0],dr=()=>{let i=E&&E.m;return i?i.po===E.myTeam:!0},pr=(i,t=0)=>{if(!E)return;let e=E.inp.ev;e.push([++E.inp.id,i,Math.round(t*100)/100]),e.length>6&&e.shift()},ga=()=>{let i=E&&E.m&&E.m.H.find(t=>t[0]===ie);return i?i[1]:-1};function Vh(i){if(he.down[i]||!E)return;Jt.unlock();let t=E.m,e=dr()||t&&t.ph==="set"&&t.tk===ga();he.down[i]={t:performance.now(),a:e,sw:""},i!=="C"&&!e&&performance.now()-(E.flip||0)>380&&(i==="A"&&pr("W"),i==="D"&&pr("L"))}function Gv(i,t,e){let n=he.down[i];if(!(!n||n.sw||Math.hypot(t,e)<26))if(n.ts=performance.now(),n.sw=Math.abs(e)>Math.abs(t)?e<0?"up":"dn":"sd",i==="C"){if(dr()){let s=Rd(t,e);pr("K",Math.atan2(s[0],s[1]))}}else navigator.vibrate&&navigator.vibrate(12)}function Wh(i){let t=he.down[i];if(t){if(delete he.down[i],i==="C"){!t.sw&&performance.now()-t.t<210&&pr(dr()?"K":"G",9);return}t.a&&pr(i==="A"?t.sw==="up"?"O":"P":i==="B"?t.sw==="up"?"U":"T":t.sw==="up"?"H":t.sw==="dn"?"F":"S",Xh(t))}}var Xh=i=>wn((performance.now()-i.t-60)/640,0,1);for(let i of"ABCD"){let t=gt("#b"+i);t.addEventListener("pointerdown",n=>{n.preventDefault();try{t.setPointerCapture(n.pointerId)}catch{}t.classList.add("dn"),Vh(i),t.p0=zl(n),t.t0=performance.now()}),t.addEventListener("pointermove",n=>{if(he.down[i]&&t.p0){let s=zl(n),r=performance.now(),a=he.down[i];if(i==="C"&&r-t.t0>150){t.t0=r,a.sw&&r-a.ts>450&&(a.sw=""),a.sw||(t.p0=s);return}Gv(i,s[0]-t.p0[0],s[1]-t.p0[1])}});let e=n=>{t.classList.remove("dn"),Wh(i)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}var fa=gt("#lz"),Ts=gt("#joy"),Sd=gt("#joy i");fa.addEventListener("pointerdown",i=>{if(fr!==null)return;Jt.unlock(),fr=i.pointerId;try{fa.setPointerCapture(fr)}catch{}let[t,e]=zl(i);Ui=[wn(t,70,Dl*.44),wn(e,90,Nl-66)],Ts.style.left=Ui[0]-64+"px",Ts.style.top=Ui[1]-64+"px",Ts.style.bottom="auto",Ts.classList.add("on"),wd(t,e)});function wd(i,t){let e=i-Ui[0],n=t-Ui[1],s=Math.hypot(e,n),r=50;s>r&&(s>r*1.5&&(Ui[0]+=e/s*(s-r*1.5),Ui[1]+=n/s*(s-r*1.5),Ts.style.left=Ui[0]-64+"px",Ts.style.top=Ui[1]-64+"px"),e*=r/s,n*=r/s),Sd.style.transform=`translate(${e}px,${n}px)`,he.x=e/r,he.z=n/r,Math.hypot(he.x,he.z)<.16&&(he.x=he.z=0)}fa.addEventListener("pointermove",i=>{i.pointerId===fr&&wd(...zl(i))});var Td=i=>{i.pointerId===fr&&(fr=null,he.x=he.z=0,Sd.style.transform="",Ts.classList.remove("on"))};fa.addEventListener("pointerup",Td);fa.addEventListener("pointercancel",Td);var Fl={KeyJ:"A",KeyK:"B",KeyL:"D",ShiftLeft:"C",ShiftRight:"C",Space:"D"},Ol={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};addEventListener("keydown",i=>{i.target.tagName==="INPUT"||i.repeat||(Fl[i.code]&&(Vh(Fl[i.code]),E&&i.preventDefault()),Ol[i.code]&&(he.keys[i.code]=1,Ed()),i.code==="Escape"&&E&&Kh(),i.code==="Enter"&&E&&qh())});addEventListener("keyup",i=>{Fl[i.code]&&Wh(Fl[i.code]),Ol[i.code]&&(delete he.keys[i.code],Ed())});var Ed=()=>{let i=0,t=0;for(let n in he.keys)i+=Ol[n][0],t+=Ol[n][1];let e=Math.hypot(i,t)||1;he.x=i/e,he.z=t/e};addEventListener("contextmenu",i=>i.preventDefault());var Ad=()=>Rd(he.x,he.z);function Rd(i,t){let e=Ut.yaw||Math.PI,n=Math.sin(e),s=Math.cos(e);return E&&E.camK?[-s*i-n*t,n*i-s*t]:[i,t]}function Cd(){let i=Ad();return{x:Math.round(i[0]*100)/100,z:Math.round(i[1]*100)/100,s:he.down.C?1:0,p:he.down.B&&!he.down.B.a?he.down.B.sw==="up"?2:1:0,e:E.inp.ev}}function qh(){if(!E)return;if(E.intro<90&&E.intro>.4){E.host?E.intro=99:ne.send("skip",1);return}let i=E.m;i&&(i.ph==="replay"||i.ph==="goal")&&(E.host?E.sim.skip():ne.send("skip",1))}gt("#app").addEventListener("pointerdown",i=>{Jt.unlock(),E&&!i.target.closest("button,.sc,.pop")&&qh()});var gi=bn("","ي"),As=[{t:`حرّك${gi} العصا، ووصّل${gi} الكورة للدايرة`,s:"العصا عالشمال، حط إصبعك واسحب",on:{9:[-14,4,1.57]},b:[-13.4,4,9],spot:[-2,-5]},{t:`ضل${gi} كابس${bn("","ة")} جري وروح${gi} للدايرة`,s:"بالركض بتدفش الكورة أبعد، وبدون سرعة بتضل قريبة من رجلك",on:{9:[-4,-4,1.57]},b:[-3.4,-4,9],spot:[22,6],tip:"C"},{t:`اسحب${gi} زر الجري لفوق أو لتحت`,s:"هاي مهارة بتغيّر اتجاهك فجأة. وكبسة سريعة عليه بتلفّ حوالين الكورة",on:{9:[-6,0,1.57],16:[4,0,-1.57]},b:[-5.4,0,9],tip:"C",sk:1},{t:`وجّه${gi} العصا على زميلك واكبس${gi} تمرير`,s:"السهم الأبيض بيبيّن لمين رايحة. وبعدها بتصير إنت اللي استلم",on:{9:[0,9,1.57],10:[13,-5,-1.57]},b:[.6,9,9],tip:"A",n:2},{t:`سدّد${gi} عالمرمى`,s:"العصا لفوق أو لتحت بتختار الزاوية، والعلامة عالمرمى بتبيّن وين رايحة",on:{9:[33,5,1.57],11:[51,0,-1.57]},b:[33.6,5,9],tip:"D",sh:1},{t:`ضل${gi} كابس${bn("","ة")} ضغط لتاخد${gi} الكورة`,s:"لما الكورة مع الخصم، ضغط بيلاحقه وبيفتك لحاله",on:{9:[-9,3,1.57],20:[6,-2,-1.57]},b:[5.4,-2,20],tip:"B",tk:1}];function zh(){it.mode="solo";let i=ma();i.diff=0,vr(i,!0),E.tr={i:0,w:0,n:0},Ld(),ee("#sb",!1),ee("#tr",!0),Fh()}function Fh(){let i=E.tr,t=As[i.i],e=E.sim;e.train(t.on,...t.b),i.n=0,i.w=0,i.e0=e.evn,i.l=e.own,i.shot=0,i.ok=!1,E.pred=null,E.camCut=!0,gt("#tr").innerHTML=`<b>${t.t}</b><span>${t.s}</span><i>${As.map((n,s)=>`<u class="${s<=i.i?"y":""}"></u>`).join("")}</i>`;for(let n of"ABCD")gt("#b"+n).classList.toggle("tip",t.tip===n)}function Vv(i){let t=E.tr,e=As[t.i],n=E.sim,s=n.P[n.H[0].c];if(t.ok){if((t.w+=i)>1.3){if(++t.i>=As.length){Wv();return}Fh()}return}let r=!1;if(e.spot?r=n.own===s.i&&Math.hypot(s.x-e.spot[0],s.z-e.spot[1])<2.2:e.sk?r=n.evs.some(o=>o[1]==="skill"&&o[2]===s.i&&o[0]>t.e0)&&!s.sk:e.n?(n.own>=0&&n.own!==t.l&&(t.l=n.own,t.n++),r=t.n>=e.n):e.sh?r=n.tr.goal:r=n.own===9,r){t.ok=!0,t.w=0,Be(bn("ممتاز!","ممتازة!"),"",1e3,"#5fe08a"),Jt.tick(880);return}let a=n.tr.out||e.sh&&n.hands||e.tk&&n.b.x<-44||!e.tk&&n.own>10||!e.tk&&n.own<0&&Math.hypot(n.b.vx,n.b.vz)<.3;t.w=a?t.w+i:0,t.w>1.1&&(Be("كمان مرة","",800),Fh())}function Wv(){de.set("koora_tr",1),Pd(),An("menu"),gr(`<h2>${bn("صرت جاهز","صرتي جاهزة")}</h2><p class="sub">باقي زرين: بينية بتمرّر بالمساحة قدام زميلك، وزحلقة للحظة الأخيرة بس. واسحب تمرير أو بينية لفوق للكورة العالية.</p><button class="b p" id="x1"><span>${bn("العب","العبي")} ماتش سهل</span></button><button class="b" id="x"><span>القائمة</span></button>`),gt("#x").onclick=Vl(),gt("#x1").onclick=()=>{ee("#pop",!1),it.mode="solo",it.diff=0,vr(ma(),!0)}}function Pd(){ee("#tr",!1),ee("#sb",!0);for(let i of"ABCD")gt("#b"+i).classList.remove("tip")}function $h(i,t,e,n){for(let r=0;r<22;r++){let a=r*5,o=t[a]-i[a],l=t[a+1]-i[a+1],c=Math.abs(o)+Math.abs(l)>3;n[a]=c?t[a]:i[a]+o*e,n[a+1]=c?t[a+1]:i[a+1]+l*e,n[a+2]=c?t[a+2]:i[a+2]+vd(t[a+2]-i[a+2])*e,n[a+3]=t[a+3],n[a+4]=i[a+3]===t[a+3]&&t[a+4]>=i[a+4]?i[a+4]+(t[a+4]-i[a+4])*e:t[a+4]}let s=Math.abs(t[110]-i[110])+Math.abs(t[112]-i[112])>7;for(let r=110;r<113;r++)n[r]=s?t[r]:i[r]+(t[r]-i[r])*e;n[113]=t[113],n[114]=t[114],n[115]=i[115]+(t[115]-i[115])*e;{let r=t[116]-i[116];r<-.5?r+=1:r>.5&&(r-=1),n[116]=i[113]===t[113]?(i[116]+r*e+1)%1:t[116]}return n}var qe=new Float32Array(wr),Xv=i=>({ph:i.ph,pt:+i.pt.toFixed(2),k:i.k,tk:i.tk,st:i.st,sc:i.sc,cl:+i.cl.toFixed(2),hn:i.hn,dir:i.dir,po:i.po,own:i.own,rcv:i.rcv,H:i.H,ev:i.ev.slice(-8),duo:i.duo,dOn:i.dOn,dfx:i.dfx,net:i.net,bv:i.bv.map(t=>+t.toFixed(1))}),qv=i=>({G:i.G,S:i.S,pens:i.pens,scr:i.scr,sct:i.sct,og:i.og,as:i.as,L:i.L});function $v(i){let t=E.sim;for(t.input(ie,Cd()),E.acc=Math.min(.12,E.acc+i);E.acc>=on;)E.acc-=on,t.step(),E.prv=E.cur,E.cur=nc(t),++E.n%2===0&&Id(E.cur);if(E.m=Cs(t),$h(E.prv,E.cur,E.acc/on,qe),t.ph==="half"&&t.pt>6.5&&t.second(),ne&&hn()){E.snt+=i;let e=ne.direct()?1/30:1/16;if(E.snt>=e){E.snt=Math.min(e,E.snt-e);let n=qv(E.m),s=JSON.stringify(n);E.fc=(E.fc||0)+1;let r={a:ld(E.cur),m:Xv(E.m)};(s!==E.sj||E.fc%12===0)&&(r.s=n,E.sj=s),ne.send("f",r,!0)}}}function Id(i){E.ring.push(i.slice()),E.ring.length>420&&E.ring.shift()}function Yv(i){if(!E||E.host)return;let t=cd(i.a);i.s&&Object.assign(E.slow,i.s);let e=performance.now()/1e3,n=E.buf;if(n.length&&t[115]<=n[n.length-1].a[115])return;let s=t[115]-e;E.off===null||Math.abs(s-E.off)>1.5?E.off=s:s>E.off?E.off+=(s-E.off)*.3:E.off+=(s-E.off)*.015,E.lag+=(wn(E.off-s+.055,.05,.3)-E.lag)*(E.off-s+.055>E.lag?.25:.02),E.intro<90&&i.m.ph!=="intro"&&(E.intro=99),n.push({a:t,m:i.m}),n.length>40&&n.shift(),E.got=e}function Kv(i){let t=performance.now()/1e3;E.snt+=i,E.snt>1/22&&(E.snt=0,ne.send("i",Cd(),!0));let e=E.buf;if(!e.length)return!1;let n=t+E.off-E.lag,s=e.length-1;for(;s>0&&e[s].a[115]>n;)s--;let r=e[s],a=e[Math.min(s+1,e.length-1)],o=a.a[115]-r.a[115];$h(r.a,a.a,o>0?wn((n-r.a[115])/o,0,1):1,qe),E.m={...E.slow,...e[e.length-1].m,hands:qe[114]>0,duo:a.m.duo,ph:a.m.ph,pt:a.m.pt,own:a.m.own},(E.rt=(E.rt||0)+i)>1/30&&(E.rt=0,Id(qe));let l=ga(),c=E.m;if(l>=0&&c.ph==="play"){let f=l*5,h=e[e.length-1],u=e[Math.max(0,e.length-3)],d=h.a[115]-u.a[115]||1,m=(h.a[f]-u.a[f])/d,v=(h.a[f+1]-u.a[f+1])/d,g=Math.min(.25,ne.rtt*.5+.03),p=E.pred;(!p||p.c!==l)&&(p=E.pred={c:l,x:qe[f],z:qe[f+1],vx:m,vz:v,k:0}),p.k=Math.min(1,p.k+i*3);let _=Ad(),S=Math.hypot(..._),M=h.a[f+3],R=m,w=v;if(S>.2&&!M){let F=he.down.C?7.9:5.1;R=_[0]/S*F*.75+m*.25,w=_[1]/S*F*.75+v*.25}let x=1-Math.exp(-i*9);p.vx+=(R-p.vx)*x,p.vz+=(w-p.vz)*x,p.x+=p.vx*i,p.z+=p.vz*i;let b=h.a[f]+m*g,P=h.a[f+1]+v*g,A=Math.hypot(b-p.x,P-p.z),I=1-Math.exp(-i*(A>1.6||M?9:3.2));A>5&&(p.x=b,p.z=P),p.x+=(b-p.x)*I,p.z+=(P-p.z)*I;let N=(p.x-qe[f])*p.k,L=(p.z-qe[f+1])*p.k;qe[f]+=N,qe[f+1]+=L,S>.2&&!M&&Math.hypot(p.vx,p.vz)>1&&(qe[f+2]+=vd(Math.atan2(p.vx,p.vz)-qe[f+2])*.7),qe[113]===l&&!qe[114]&&(qe[110]+=N,qe[112]+=L)}else E.pred=null;return!0}var ke=new Float32Array(wr),vi=(i,t,e,n,s="",r=0)=>{let a=i*5;ke[a]=t,ke[a+1]=e,ke[a+2]=n,ke[a+3]=Sr.indexOf(s),ke[a+4]=r};function Zv(i){let t=E.intro+=i,e=[3.4,7.4];gt("#intro .v").style.opacity=t<7.2?1:0;let n;ke.fill(0),ke[113]=-1,ke[111]=.11,ke[115]=Ut.t;for(let l=0;l<22;l++){let c=l>10;vi(l,(c?1:-1)*(1.4+l%11*1.15),-3,0,"stand",l*.37)}let s=Gl(),r=9,a=E.c.mode==="vs"?20:8;if(vi(r,-.62,1,.12,"arms",t),vi(a,.62,1,-.12,"arms",t+.7),E.c.mode!=="vs"&&vi(10,-11.7,-3,0,"stand"),ke[110]=0,ke[112]=6,t<e[0]){let l=t/e[0],c=-2.3+l*.55;n={m:"fixed",p:[Math.sin(c)*60,21-l*5,Math.cos(c)*-42],l:[0,4,0],f:58}}else if(t<e[1]){let l=(t-e[0])/(e[1]-e[0]);n={m:"fixed",p:[1.3-l*2.6,1.55,5.6-l*.5],l:[0,1.22,0],f:34}}else t<90&&(E.intro=99);let o=Math.abs(t-e[0])<i||t<=i;return E.intro<90?(Ut.frame(ke,{cam:{...n,k:99},cut:o,dt:i,noball:!0},i),!0):!1}function Ld(){E.intro=99,E.begun=!0,mr(),ee("#intro",!1),ee("#hud",!0),E.host&&E.sim.start(),E.camCut=!0}function Jv(i){let t=Ut.t;ke.fill(0),ke[113]=-1,ke[111]=.11,ke[110]=-2.55,ke[112]=1.35,ke[115]=t,vi(9,-1.75,0,.34,"stand",t%3),vi(8,-.62,.15,.12,"stand",(t+1.2)%3);let e=Math.sin(t*.12)*.5;Ut.frame(ke,{cam:{m:"fixed",p:[1.1+e,1.45,5.9],l:[.72,1.08,0],f:31,k:3},hide:n=>n!==9&&n!==8,dt:i,cut:Ut.first!==!1},i),Ut.first=!1}var dd="";function Oh(){let i=an[it.t[ie]],t=an[it.mode==="vs"?it.t[En()]:it.t[ie]],e=[it.t[ie],it.t[En()],it.mode].join();if(e===dd)return;dd=e;let n=it.mode==="vs",s=n?an[it.t.h]:i,r=ur(0,s,"x",{9:"h",8:"l"},5);n&&(r[8].kit=an[it.t.l].k);let a=n?an[it.t.l]:an[(it.t[ie]+1)%8];Ut.teams(s,a,r,ur(1,a,"x",{},9),kh,Ih)}function pd(i){if(E.tr&&(Vv(i),!E))return;if(E.intro<90&&Zv(i)){E.host&&ne&&hn()&&(E.snt+=i,E.snt>.5&&(E.snt=0,ne.send("go",{...E.c,r:1}))),E.host||(E.m=null);return}if(E.begun||Ld(),E.host)$v(i);else if(!Kv(i)){Ut.frame(ke,{cam:{m:"tele"},dt:i,noball:!0},i);return}if(E.m.ph==="goal"&&E.m.scr===void 0){Ut.frame(qe,{cam:{m:"tele",zoom:de.zoom},dt:i},i);return}let t=E.m,e=qe;bd(t),e_(t);let n={hide:f=>e[f*5+1]>60,dt:i,ctl:[],net:t.net,duo:t.dfx,calm:t.ph==="dead"||t.ph==="half"||t.ph==="set"&&t.k!=="penalty"},s=t.ph!==E.lastPh&&(t.ph==="set"||t.ph==="full"||t.ph==="half");if(t.ph!==E.lastPh&&t_(t,E.lastPh),t.pens&&t.ph==="set"&&E.lastTk!==t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length&&(E.lastTk=t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length,n.cut=!0),(s||E.camCut)&&(n.cut=!0,E.camCut=!1),E.lastPh=t.ph,Ut.fside!==t.dir[0]&&!t.pens&&Ut.flip(t.dir[0]),t.ph==="replay"&&E.goalT!==void 0&&E.ring.length>1){Qv(i,t);return}let r={[ie]:"#ffe14a",[En()]:ie==="h"?"#ff6fae":"#4da3ff"};for(let f of t.H)["play","set","dead"].includes(t.ph)&&!(t.k==="penalty"||E.camK)&&n.ctl.push([f[1],r[f[0]],f[0]===ie]);let a=ga();E.camK=!1;let o=e[110],l=e[112],c={m:"tele",vx:t.bv?t.bv[0]:0,p:a>=0&&t.ph==="play"?[e[a*5],e[a*5+1]]:null,zoom:de.zoom||1,low:t.ph==="set"&&l>20};{let f=Math.abs(o),h=t.bv?t.bv[0]*Math.sign(o):0,u=t.ph==="play"&&f>28&&h>13&&t.own<0;E.hot=u?.7:Math.max(0,(E.hot||0)-i),E.hot>0&&(c.zoom*=.8,c.shot=Math.sign(o))}n.cam=c,E.tr&&(n.spot=As[E.tr.i].spot,n.hide=f=>!As[E.tr.i].on[f]),t.k==="throw"&&t.ph==="set"&&(n.throwin=t.tk);{let f=t.H.find(h=>h[0]===ie);if(E.wasA!==dr()&&(E.wasA=dr(),E.flip=performance.now()),f&&t.ph==="play"&&t.own===a&&!t.hands&&!E.camK){let h=t.dir[E.myTeam],u=e[a*5]*h;if(u>10&&(c.goal=h*wn((u-10)*.75,0,14)),f[4]>-5){let d=he.down.D&&he.down.D.a,m=d?Xh(he.down.D):.25,v=Math.hypot(ut-u,e[a*5+1]);n.shoot=[h*ut,Math.max(.35,.25+Math.pow(m,1.4)*1.5+Math.max(0,m-.85)*v*.11),f[4]*3.04,!!d,m>.85,(f[5]||.4)*2.3*(1+Math.max(0,m-.8)*2.6)]}}n.aim=f&&t.ph==="play"&&!E.camK&&f[3]!==a?f[3]:-1}if(t.k==="penalty"&&(t.ph==="set"||t.ph==="play"||t.pens&&t.ph!=="full")){let f=t.dir[t.st];n.cam={m:"fixed",p:[f*31.5,3,1.9],l:[f*52.5,1.15,0],f:31,k:6},E.camK=!0}else if(t.k==="free"&&t.ph==="set"&&Math.hypot(t.dir[t.st]*ut-o,l)<34){let f=t.dir[t.st],h=f*ut-o,u=-l,d=Math.hypot(h,u);n.cam={m:"fixed",p:[o-h/d*8.5,3.3,l-u/d*8.5],l:[o+h/d*14,.9,l+u/d*14],f:40,k:9},E.camK=!0,E.fkc=.7}else if(t.k==="corner"&&t.ph==="set"&&l>0){let f=Math.sign(o);n.cam={m:"fixed",p:[o+f*3.5,6.2,l+10.5],l:[o-f*5,.2,l-14],f:42,k:9},E.camK=!0,E.fkc=.5}else E.fkc>0&&t.ph==="play"&&(E.fkc-=i,n.cam={m:"fixed",p:[Ut.cp.x,Ut.cp.y,Ut.cp.z],l:[o,1.2,l],f:36,k:6});if(t.ph==="goal"){let f=t.scr*5,h=Math.sign(e[f])||1,u=Math.sign(e[f+1])||1;t.pt>1.1&&(n.cam={m:"fixed",p:[e[f]-h*3.2,1.75,wn(e[f+1]+u*5.2,-36,36)],l:[e[f],.85,e[f+1]],f:38,k:5,cut:!E.gc},E.gc=!0),n.wide=t.scr}else E.gc=!1;if(t.ph==="half"){let f=t.pt;n.cam={m:"fixed",p:[-40+f*4,17,46],l:[0,2,0],f:48}}t.ph==="full"&&jv(e,n,t,i),n.cam.m==="tele"&&n.cut&&(n.cam.cut=!0),Ut.frame(e,n,i),n_(t,e,i);{let f=gt("#tag"),h=a>=0&&["play","set"].includes(t.ph)&&!E.camK;if(h){let u=Ut.squad.people[a].an.joint,d=Ut.project(u[0],2.75,u[2]);f.style.transform=`translate(${d[0].toFixed(1)}px,${d[1].toFixed(1)}px) translate(-50%,-100%)`}ze.tg!==h&&(ze.tg=h,ee("#tag",h)),Ul("tgn",f,a>=0?E.R[a].name:"")}}function jv(i,t,e,n){let s=Yh(e);if(E.ft=(E.ft||0)+n,t.noball=!0,s<0){t.cam={m:"fixed",p:[Math.sin(E.ft*.12)*14,5,22],l:[0,1,0],f:34,k:3};return}let r=E.c.round===2&&s===0;ke.set(i),ke[115]=Ut.t;let a=s*11+9,o=E.c.mode==="vs",l=0;for(let h=0;h<22;h++){if(Math.floor(h/11)!==s){vi(h,(h%11-5)*2+1,-13,0,"sad",(E.ft+h*.37)%2.1);continue}if(h===a||!o&&h===8)continue;let u=l%2?1:-1;vi(h,u*(1.5+(l>>1)*.95),-1.6-l%3*.8,-u*.15,"win",(E.ft+h*.21)%1.3),l++}vi(a,o?0:-.55,.4,.05,r||o?"lift":"win",E.ft%1),o||vi(8,.55,.4,-.05,r?"lift":"win",(E.ft+.4)%1),i.set(ke),(r||o)&&(Ut.cup.visible=!0,Ut.cup.position.set(0,(o?1.98:1.95)+Math.sin(E.ft*6.28)*.02,.52)),t.conf=[0,0,0];let c=E.ft;t.cam={m:"fixed",p:[2.2-Math.min(c,9)*.42,1.7+Math.min(c,6)*.06,6.8],l:[0,1.45,0],f:36,k:4,cut:E.ft<=n};let f=s?E.B.fan:E.A.fan;Ut.conf.material.uniforms.uA.value.copy(Ut.color(f[0])),Ut.conf.material.uniforms.uB.value.copy(Ut.color(f[1]))}function Qv(i,t){let e=E.ring;if(!E.rep){let u=(E.goalIdx===void 0,e.length-1),d=E.goalT;for(;u>0&&e[u][115]>d+1;)u--;let m=u;for(;m>0&&e[m][115]>d-3.7&&!(Math.abs(e[m][110]-e[m-1][110])+Math.abs(e[m][112]-e[m-1][112])>6);)m--;E.rep={t:e[m][115],i:m,e:u,s:m,c:Math.floor(E.goalT*7)%3,sg:Math.sign(e[u][110]),first:!0},mr(),ee("#rep",!0),ee("#hud",!1)}let n=E.rep;if(n.t+=i*(n.t>E.goalT-.7&&n.t<E.goalT+.3?.35:.72),n.t>e[n.e][115]&&(n.t=e[n.e][115],E.host&&!n.done)){n.done=!0;let u=E.sim;setTimeout(()=>u===(E&&E.sim)&&u.skip(),250)}for(;n.i<n.e-1&&e[n.i+1][115]<n.t;)n.i++;let s=e[n.i],r=e[Math.min(n.e,n.i+1)],a=r[115]-s[115],o=new Float32Array(wr);$h(s,r,a>0?wn((n.t-s[115])/a,0,1):1,o);let l=o[110],c=o[112],f=n.sg,h=[{p:[f*58.6,5.2,7],l:[l,.9,c],f:40},{p:[l-f*9,2,wn(c+11,-30,34)],l:[l+f*1.5,1,c],f:34},{p:[wn(l-f*13,-50,50),6.5,c*.5],l:[l+f*3,.8,c],f:38}];Ut.frame(o,{cam:{m:"fixed",...h[n.c],k:5},cut:n.first,dt:i*.7,net:n.t>E.goalT-.02?f:0},i),n.first=!1}var Yh=i=>{let[t,e]=i.sc;return i.pens&&(t=i.pens.s[0].filter(n=>n).length,e=i.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1};function mr(){let i=gt("#wipe");i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),clearTimeout(mr.t),mr.t=setTimeout(()=>i.classList.remove("on"),800)}function Be(i,t="",e=1500,n="",s=""){let r=gt("#cap");r.innerHTML=(s?`<i class="cd ${s}"></i>`:"")+jn(i)+(t?`<small>${jn(t)}</small>`:""),r.style.color=n,r.classList.add("on"),clearTimeout(Be.t),Be.t=setTimeout(()=>r.classList.remove("on"),e)}function t_(i,t){if(i.ph==="set"&&t&&t!=="intro"&&mr(),i.ph!=="replay"&&ee("#rep",!1),(t==="replay"||i.ph==="set")&&ee("#hud",!0),gt("#goal").classList.remove("on"),Ut.cup.visible=!1,i.ph==="goal"){E.goalT=qe[115];let e=i.sct,n=E.R[i.scr],s=(e?E.B:E.A).k,r=gt("#goal");r.style.setProperty("--gc",s.a),r.style.setProperty("--gt",Bh(s.a)>.5?"#0e1210":"#fff");let a=i.G&&i.G[i.G.length-1];gt("#goal .n").innerHTML=(i.og?"هدف عكسي":jn(n.name))+`<small>${(e?E.B:E.A).name} · الدقيقة ${a?a[2]:""}${i.as>=0&&!i.og?" · صناعة "+jn(E.R[i.as].name):""}</small>`,r.classList.add("on"),ee("#hud",!1),Ut.shake=.8,Ut.S.adM.uniforms.uFc.value.copy(Ut.color(Bh(s.a)<.12?s.b:s.a)),navigator.vibrate&&e===E.myTeam&&navigator.vibrate([60,40,160])}i.ph==="half"&&Be("نهاية الشوط الأول",i.sc.join(" - "),5200),i.ph==="set"&&i.k==="kickoff"&&i.hn===1&&t==="half"&&Be("الشوط الثاني","",1500),i.ph==="full"&&(mr(),E.ft=0,ee("#hud",!1),setTimeout(()=>E&&E.m&&E.m.ph==="full"&&kd(),Hl?300:4200))}var Bh=i=>{let t=parseInt(i.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255};function e_(i){for(let[t,e,n]of i.ev){if(t<=E.seen)continue;E.seen=t;let s=E.R[n]||{},r=(qe[110]-Ut.cl.x)/24,a=n>=0&&Math.floor(n/11)===E.myTeam;if(e==="pass")Jt.play("kick",.35,1.15,r);else if(e==="kick")Jt.play("kick",.6,.95,r);else if(e==="touch"||e==="bounce")Jt.play("kick",.13,1.5,r);else if(e==="head"||e==="block")Jt.play("kick",.4,1.35,r);else if(e==="tackle")Jt.play("kick",.5,.8,r);else if(e==="shot"||e==="duo")Jt.play("kick",1,.82,r),Ut.shake=e==="duo"?.5:.15,E.exc=1,e==="duo"&&Be("تسديدة الثنائي","حمود ولولو",1300,"#f6e04a");else if(e==="post")Jt.play("post",.8,1,r),Be("بالقائم!","",1200);else if(e==="net")Jt.play("net",.9,1,r);else if(e==="goal")Jt.play("goal",1),E.exc=3;else if(e==="ooh")Jt.play("ooh",.7),E.exc=1.4;else if(e==="save")Jt.play("kick",.6,.7,r),(i.ph==="play"||i.pens)&&Be("تصدّي!",s.name||"",1100);else if(e==="whistle")Jt.play(n?"w2":"w1",.5);else if(e==="foul")Jt.play("w1",.55),Be("خطأ",s.name||"",1300),navigator.vibrate&&n===ga()&&navigator.vibrate(50);else if(e==="yellow")setTimeout(()=>Be("إنذار",s.name||"",1900,"","y"),750);else if(e==="red"||e==="red2")Jt.play("ooh",.8),setTimeout(()=>Be("طرد",(s.name||"")+(e==="red2"?"، إنذار تاني":""),2300,"","r"),750);else if(e==="why")setTimeout(()=>Be(["","المسافة بعيدة","قوية زيادة","سدّد تحت الضغط","جسمه مش باتجاه المرمى","التسديد مش قوته"][n]||"","",1300),250);else if(e==="duel")Jt.play("kick",.3,.55,r);else if(e==="sub"){let o=Math.floor(n/1e4),l=E.SQ[o>10?1:0],c=l[Math.floor(n/100)%100],f=l[n%100];E.sbq=(E.sbq||0)+1,setTimeout(()=>Be("تبديل "+(o>10?E.B:E.A).name,"دخل "+f.name+"، طلع "+c.name,1700),(E.sbq-1)*1700),clearTimeout(E.sbt),E.sbt=setTimeout(()=>E&&(E.sbq=0),2500)}else e==="pen"?setTimeout(()=>Be("ضربة جزاء","",1500,"#f6e04a"),900):e==="offside"?(Jt.play("w1",.5),Be("تسلل",s.name||"",1400)):e==="out"?i.k!=="penalty"&&(E.exc=Math.max(E.exc||0,.3)):e==="full"?(Jt.play("w2",.55),Jt.play("goal",.7)):e==="pgoal"?(Jt.play("goal",.8),Be("دخلت!","",1500,"#5fe08a")):e==="pmiss"?(Jt.play("ooh",.8),Be("ضاعت!","",1500,"#ff6a5a")):e==="pens"?Be("ركلات الترجيح","",2200,"#f6e04a"):e==="duo+"&&(i.duo>=1&&Be("التفاهم كامل","سدّدوا هلأ!",1300,"#f6e04a"),Jt.tick(520+i.duo*500))}}var es=i=>`<svg viewBox="0 0 32 32">${i}</svg>`,Bl={تمرير:es('<circle class="f" cx="7" cy="22" r="3.6"/><path d="M12.5 19.5L26 11M18.5 10H26.5V17.5"/>'),بينية:es('<circle class="f" cx="6.5" cy="24" r="3.4"/><path d="M8 17C10 9 17 6 25.5 8.5M20 4.5L26 8.7L21 14M17 25V18M22.5 25V18" />'),تسديد:es('<path d="M4 25V6H28V25M4 12H28M10 6V25M16 6V14M22 6V25" stroke-width="1.2" opacity=".75"/><circle class="f" cx="16" cy="22" r="5"/>'),جري:es('<path d="M7 7L16 16L7 25M16 7L25 16L16 25"/>'),بدّل:es('<path d="M6 12H25M20 7L25.5 12L20 17M26 21H7M12 16L6.5 21L12 26"/>'),ضغط:es('<circle class="f" cx="16" cy="16" r="3.6"/><path d="M16 3V9M16 23V29M3 16H9M23 16H29M13.5 6.8L16 9.3L18.500 6.8M13.5 25.2L16 22.7L18.5 25.2M6.8 13.5L9.3 16L6.8 18.5M25.2 13.5L22.7 16L25.2 18.5"/>'),زحلقة:es('<circle class="f" cx="8" cy="9" r="3.2"/><path d="M10 14L15 20L27 22M15 20L8 25M11 14.500L19 13M4 28H28"/>'),غطسة:es('<path d="M9 27V17L6.500 12.5a1.800 1.800 0 0 1 3-1.800L11.500 13V6.5a1.700 1.700 0 0 1 3.400 0V12V5a1.700 1.700 0 0 1 3.400 0V12V6.5a1.700 1.700 0 0 1 3.400 0V13.500V10a1.700 1.700 0 0 1 3.400 0V19C25 23 23 25 22.500 27ZM9 23.500H22.800"/>')};Bl["ضغط ٢"]=Bl.ضغط;var ze={},Lh=(i,t,e)=>{ze[i]!==e&&(ze[i]=e,t.innerHTML=Bl[e]+`<span>${e}</span>`)},Ul=(i,t,e)=>{ze[i]!==e&&(ze[i]=e,t.textContent=e)},Ce=gt("#radar").getContext("2d"),Dh=0;function n_(i,t,e){Ul("sc",gt("#sc"),i.sc[0]+" - "+i.sc[1]);let n=i.cl/E.c.half*2700,s=2700*(i.hn+1),r=`${String(Math.floor(Math.min(n,s)/60)).padStart(2,"0")}:${String(Math.floor(Math.min(n,s)%60)).padStart(2,"0")}`;n>s&&(r=(i.hn+1)*45+"+"+Math.ceil((n-s)/60)),Ul("ck",gt("#ck"),r);let a=ga(),o=dr()||i.ph==="set"&&i.tk===a,l=i.k==="penalty"&&i.ph==="set",c=l&&i.tk!==a;Lh("bA",gt("#bA"),c?"غطسة":o?"تمرير":"بدّل"),Lh("bB",gt("#bB"),o?"بينية":he.down.B&&he.down.B.sw==="up"?"ضغط ٢":"ضغط"),Lh("bD",gt("#bD"),c?"غطسة":o?"تسديد":"زحلقة");{let _=o?"مهارة":"افتكاك";ze.bC!==_&&(ze.bC=_,gt("#bC").innerHTML=Bl.جري+`<span>جري</span><small>${_}</small>`)}if(ze.sw!==!o&&(ze.sw=!o,gt("#bB").classList.toggle("up",!o)),a>=0){Ul("nm",gt("#me span"),E.R[a].num+" "+E.R[a].name);let _=i.H.find(M=>M[0]===ie),S=_?_[2]:100;if(ze.st!==S){ze.st=S;let M=gt("#me b").style;M.width=S+"%",M.background=S>45?"#6be38a":S>20?"#ffd23d":"#ff5a4d"}}let f=null;for(let _ of"ABD")he.down[_]&&he.down[_].a&&(f=he.down[_]);!!f!==ze.pw&&(ze.pw=!!f,ee("#pw",!!f)),f&&(gt("#pw b").style.width=Xh(f)*100+"%");let h=E.c.mode==="coop"||E.c.mode==="cup2";ze.co!==h&&(ze.co=h,ee("#duo",h)),h&&ze.du!==i.duo&&(ze.du=i.duo,gt("#duo b").style.width=i.duo*100+"%",gt("#duo").classList.toggle("on",i.duo>=1),gt("#duot").textContent=i.duo>=1?"سدّدوا!":"التفاهم");let u="";if(i.ph==="set"){let _=i.tk===a,S=Math.floor(i.tk/11)===E.myTeam;u=i.k==="penalty"?_?"حدّد الزاوية بالعصا، واكبس تسديد":a===(1-i.st)*11?"العصا لجهة الغطسة":"":_?{kickoff:"مرّر لتبدأ",throw:"حدّد الاتجاه ومرّر",corner:"اكبس تمرير لترفعها",free:"سدّد أو مرّر",goalkick:"مرّر، وطوّل الكبسة للبعيد"}[i.k]:S?"":{corner:"ركنية عليكم",free:"ركلة حرة عليكم"}[i.k]||"",ie==="l"&&(u=u.replace("حدّد","حدّدي").replace("اكبس","اكبسي").replace("مرّر","مرّري").replace("سدّد أو مرّر","سدّدي أو مرّري").replace("وطوّل","وطوّلي").replace("سدّد أو","سدّدي أو"))}if(i.ph==="play"&&!E.tr&&E.tips&&a>=0){let _=i.dir[E.myTeam]*t[a*5],S=99;for(let M=0;M<22;M++)Math.floor(M/11)!==E.myTeam&&(S=Math.min(S,Math.hypot(t[M*5]-t[a*5],t[M*5+1]-t[a*5+1])));i.own===a&&!i.hands?u=Math.hypot(ut-_,t[a*5+1])<21?bn("سدّد","سدّدي")+"، المرمى قريب":S<2.6?bn("مرّر","مرّري")+"، الخصم لازق فيك":"":i.own>=0&&Math.floor(i.own/11)!==E.myTeam&&!he.down.B&&(u=bn("ضل كابس","ضلي كابسة")+" ضغط، واسحب"+bn("","ي")+"ه لفوق ليضغطوا اتنين"),u!==E.hiN&&(E.hiN=u,E.hiT=0),E.hiT+=e,E.hiT<.35&&(u=ze.hi||"")}ze.hi!==u&&(ze.hi=u,ee("#hint",!!u),gt("#hint").textContent=u);let d=i.pens?JSON.stringify(i.pens.s)+i.pens.turn:"";if(ze.ps!==d&&(ze.ps=d,ee("#pens",!!d),d&&(gt("#pens").innerHTML=[0,1].map(_=>{let S=i.pens.s[_],M=Math.max(5,i.pens.s[0].length,i.pens.s[1].length);return`<div><b>${(_?E.B:E.A).name}</b>${Array.from({length:M},(R,w)=>`<i class="${S[w]===void 0?"":S[w]?"y":"n"}"></i>`).join("")}</div>`}).join(""))),ne&&hn()){let _=Math.round(ne.rtt*1e3);(E.pgt===void 0||(E.pgt+=e)>1)&&(E.pgt=0,gt("#ping").textContent=_+" ms")}if(ze.ck!==E.camK&&(ze.ck=E.camK,ee("#radar",!E.camK),ee("#me",!E.camK)),Dh+=e,Dh<.05)return;Dh=0;let m=300,v=194,g=_=>(_/105+.5)*(m-24)+12,p=_=>(_/68+.5)*(v-20)+10;Ce.clearRect(0,0,m,v),Ce.fillStyle="#0e12108c",Ce.fillRect(0,0,m,v),Ce.strokeStyle="#ffffff50",Ce.lineWidth=1.5,Ce.strokeRect(12,10,m-24,v-20),Ce.beginPath(),Ce.moveTo(m/2,10),Ce.lineTo(m/2,v-10),Ce.stroke(),Ce.beginPath(),Ce.arc(m/2,v/2,25,0,7),Ce.stroke();for(let _ of[0,1])Ce.strokeRect(_?m-55:12,v/2-50,43,100);for(let _=0;_<22;_++){if(E.tr&&!As[E.tr.i].on[_]||t[_*5+1]>60)continue;let S=_>10,M=(S?E.B:E.A).k;Ce.fillStyle=M.a,Ce.strokeStyle=_===a?"#ffffff":Bh(M.a)>.5?"#0009":"#fff9",Ce.lineWidth=_===a?4:1.5,Ce.beginPath(),Ce.arc(g(t[_*5]),p(t[_*5+1]),_===a?8:6,0,7),Ce.fill(),Ce.stroke()}Ce.fillStyle="#fff",Ce.strokeStyle="#000",Ce.lineWidth=2,Ce.beginPath(),Ce.arc(g(t[110]),p(t[112]),4.5,0,7),Ce.fill(),Ce.stroke()}var i_=i=>{let t="s"+Math.random().toString(36).slice(2,7),e={0:"",1:[6,16,26].map(n=>`<rect x="${n+2}" y="0" width="5" height="40" fill="${i.b}"/>`).join(""),2:[8,18,28].map(n=>`<rect y="${n}" width="40" height="5" fill="${i.b}"/>`).join(""),3:`<path d="M6 4L34 36h-9L-3 4z" fill="${i.b}"/>`,4:`<rect x="20" width="20" height="40" fill="${i.b}"/>`,5:[11,15,19,23,27].map(n=>`<rect x="${n}" width="1.4" height="40" fill="${i.b}"/>`).join(""),6:`<path d="M8 19h24M8 27h24" stroke="${i.b}" stroke-width="1.3" stroke-dasharray="1.6 1.2"/><path d="M9 23l3-3 3 3-3 3zM17 23l3-3 3 3-3 3zM25 23l3-3 3 3-3 3z" fill="${i.b}"/>`,7:`<rect width="40" height="13" fill="${i.b}"/>`}[i.p];return`<svg viewBox="0 0 40 36"><clipPath id="${t}"><path d="M13 3q7 5 14 0l10 6-4 8-4-2v19H11V15l-4 2-4-8z"/></clipPath><g clip-path="url(#${t})"><rect width="40" height="40" fill="${i.a}"/>${e}</g></svg>`};function An(i){Sn=i;for(let t of["menu","set","end"])ee("#"+t,i===t);ee("#top",i!=="load"),ee("#ps",i==="match"),ee("#lu",i==="match"),i!=="match"&&(ee("#hud",!1),ee("#intro",!1),ee("#rep",!1),gt("#goal").classList.remove("on"),Ut.cup.visible=!1,gt("#ping").textContent=""),i!=="match"&&Pd(),i==="menu"&&kl(),i==="set"&&da(),(i==="menu"||i==="set")&&(E=null,Ut.first=!0)}function kl(){Oh();let i=ne&&ne.online(),t=zi[En()];gt("#menu").innerHTML=`<div><h1>كلاسيكو</h1><p class="sub">${xi?`<span class="dot ${i?"on":""}"></span>${i?t+Es(" فاتح اللعبة هلأ"," فاتحة اللعبة هلأ"):t+Es(" مش فاتح اللعبة هلأ"," مش فاتحة اللعبة هلأ")}`:"لتلعبوا سوا، كل واحد يفتح رابطه الخاص مرة وحدة."}</p>
  <button class="b ${xi?"p":""}" data-m="vs" ${xi?"":"disabled"}><span>حمود ضد لولو</span><small>${ns.h+ns.l+ns.d?`حمود ${ns.h} · لولو ${ns.l}`:"كل واحد بفريقه"}</small></button><button class="b" data-m="coop" ${xi?"":"disabled"}><span>سوا بنفس الفريق</span><small>ضد الكمبيوتر</small></button><button class="b" data-m="${xi&&i?"cup2":"cup"}"><span>الكاس</span><small>${jt&&jt.round<3&&jt.team>=0?"وصلت "+la[jt.round]:"ثلاث أدوار للكاس"}${xi&&i?" · سوا":""}</small></button><button class="b ${xi?"":"p"}" data-m="solo"><span>العب ${bn("لحالك","لحالك")}</span><small>تدريب وماتش</small></button><div class="ft" style="margin-top:8px"><button class="b" id="trn"><span>تدريب دقيقة</span></button><button class="b" id="opt"><span>الإعدادات</span></button></div><div class="ft" style="margin-top:8px"><button class="b" id="how"><span>طريقة اللعب</span></button><button class="b" id="all"><span>كل الألعاب</span></button></div></div>`,document.querySelectorAll("#menu [data-m]").forEach(e=>e.onclick=()=>{Jt.unlock(),Jt.tick(620),Dd(e.dataset.m),pa()}),gt("#how").onclick=Bd,gt("#trn").onclick=()=>{Jt.unlock(),zh()},gt("#all").onclick=()=>{xr(),location.href="../"},gt("#opt").onclick=Zh}function Dd(i){it.mode=i,it.ready={h:0,l:0},i.startsWith("cup")&&(!jt||jt.round>2)&&(jt={team:-1,round:0,opp:[],hard:!!(jt&&jt.won),won:jt&&jt.won}),An("set")}function da(){Oh();let i=hn(),t=it.mode,e=t==="vs",n=Gh(),s=En(),r=n&&jt.team>=0,a=n&&r?jt.team:i&&!e?it.t.h:it.t[ie];n&&r&&(it.t[ie]=jt.team,Oh());let o=(h,u,d)=>h.map(([m,v])=>`<button class="ch ${m===u?"me":""}" data-${d}="${m}">${v}</button>`).join(""),l=e?it.t[s]:t==="solo"||t==="coop"?it.ai:-1;gt("#set").innerHTML=`<div class="w"><h2>${{vs:"حمود ضد لولو",coop:"سوا بنفس الفريق",cup:"الكاس",cup2:"الكاس، سوا",solo:bn("العب لحالك","العبي لحالك")}[t]}</h2>${r?`<p class="sub" style="margin:0">${la[jt.round]} ضد <b style="color:#fff">${an[jt.opp[jt.round]].name}</b> · ${Il[wn(jt.round+(jt.hard?1:0),0,3)]}</p>`:""}
  <div class="tg">${an.map((h,u)=>`<button class="tm ${u===a?"me":""} ${u===l&&u!==a?"ot":""} ${r&&u!==a?"no":""} ${e&&u===l?"no":""}" data-o="${e?zi[s]:"الخصم"}" data-t="${u}">${i_(h.k)}${h.name}</button>`).join("")}</div>
  ${t==="solo"||t==="coop"?`<div class="ln"><span>الصعوبة</span>${o(Il.map((h,u)=>[u,h]),it.diff,"d")}</div>`:""}<div class="ln"><span>الشوط</span>${o([[120,"دقيقتين"],[180,"3 دقايق"],[300,"5 دقايق"]],it.half,"h")}${t==="solo"||t==="coop"?'<button class="ch" id="rnd">غيّر الخصم</button>':""}</div>
  ${i&&!e&&ie==="l"?"":'<div class="ln"><span>الفريق</span><button class="ch" id="sq">التشكيلة وقدرات اللاعبين</button></div>'}${e?`<div class="ln"><span>الرهان</span><input type="text" id="bet" maxlength="60" placeholder="شو على الخسران؟" value="${jn(it.bet)}">${["عزومة كنافة","أغنية بالصوت"].map(h=>`<button class="ch" data-b="${h}">${h}</button>`).join("")}</div>`:""}
  <div class="ft"><button class="b bk" id="bk">رجوع</button><button class="b p" id="go" ${i&&!ne.online()?"disabled":""}><span>${i?it.ready[ie]?"جاهز، بنستنى "+zi[s]:bn("أنا جاهز","أنا جاهزة"):"ابدأ الماتش"}</span><small>${i?ne.online()?zi[s]+(it.ready[s]?Es(" جاهز"," جاهزة"):Es(" عم يختار"," عم تختار")):Es("لازم يفتح "+zi[s]+" اللعبة","لازم تفتح "+zi[s]+" اللعبة"):""}</small></button></div></div>`;let c=(h,u)=>document.querySelectorAll("#set "+h).forEach(d=>d.onclick=()=>{Jt.tick(560),u(d)}),f=()=>{it.ready={h:0,l:0},kv(),da(),pa()};c("[data-t]",h=>{let u=+h.dataset.t;r||e&&u===it.t[s]||(i&&!e?it.t.h=it.t.l=u:it.t[ie]=u,it.ai===u&&(it.ai=(u+1)%8),f())}),c("[data-d]",h=>{it.diff=+h.dataset.d,f()}),c("[data-h]",h=>{it.half=+h.dataset.h,f()}),c("[data-b]",h=>{it.bet=h.dataset.b,f()}),c("#rnd",()=>{do it.ai=(it.ai+1)%8;while(it.ai===a);f()}),gt("#bet")&&(gt("#bet").onchange=h=>{it.bet=h.target.value.trim(),f()}),gt("#sq")&&(gt("#sq").onclick=s_),gt("#bk").onclick=()=>{it.ready={h:0,l:0},it.v++,i&&ne.send("lb",{...it,leave:1}),An("menu")},gt("#go").onclick=()=>{if(Jt.unlock(),gt("#bet")&&(it.bet=gt("#bet").value.trim()),n&&!r){let h=i?it.t.h:it.t[ie];jt.team=h,jt.round=0,jt.opp=an.map((u,d)=>d).filter(u=>u!==h).sort(()=>Math.random()-.5).slice(0,3),Nd()}if(!i){vr(ma(),!0);return}it.ready[ie]=it.ready[ie]?0:1,da(),pa(),Ud()}}var Nd=()=>{de.set("koora_cup",JSON.stringify(jt))};function pa(){ne&&hn()&&ne.online()&&(it.v++,ne.send("lb",{mode:it.mode,t:it.t,ai:it.ai,diff:it.diff,half:it.half,bet:it.bet,ln:(it.ln[ie]=Md(),it.ln),ready:it.ready,v:it.v,cup:Gh()?jt:null}))}function Ud(){if(ie==="h"&&!E&&hn()&&it.ready.h&&it.ready.l){let i=ma();vr(i,!0),ne.send("go",i)}}function md(i,t){if(i==="f"){Yv(t);return}if(i==="i"){E&&E.host&&E.sim.input(En(),t);return}if(i==="lb"){if(Sn==="match")return;if(t.leave){Sn==="set"&&hn()&&(it.ready={h:0,l:0},da());return}it.v=Math.max(it.v,t.v),it.mode=t.mode;let e=it.t[ie];Object.assign(it,{t:t.t,ai:t.ai,diff:t.diff,half:t.half,bet:t.bet,ready:t.ready}),t.ln&&t.ln[En()]&&(it.ln[En()]=t.ln[En()]),t.cup&&(jt=t.cup),document.activeElement===gt("#bet")&&gt("#bet").blur(),An("set"),Ud();return}if(i==="go"){if(ie==="h"||E&&E.c.id===t.id)return;it.mode=t.mode,vr(t,!1);return}if(i==="skip"){qh();return}if(i==="sb"){E&&E.host&&zd(E.c.mode==="vs"?1:0,t);return}if(i==="pz"){xa(t,!0);return}if(i==="quit"){E&&(Be(zi[En()]+Es(" طلع من الماتش"," طلعت من الماتش"),"",2500),ee("#pop",!1),An("menu"));return}if(i==="again"){E&&E.over&&(it.ready={h:0,l:0},An("set"));return}i==="st"&&(ns=t,Sn==="menu"&&kl())}function xa(i,t){E&&(_i=i,i?(gr(`<h2>${t?zi[En()]+Es(" وقّف اللعب"," وقّفت اللعب"):"توقيف"}</h2><button class="b p" id="res"><span>كمّل</span></button><button class="b" id="ln2"><span>التشكيلة والتبديلات</span></button><button class="b" id="how2"><span>طريقة اللعب</span></button><button class="b" id="opt2"><span>الإعدادات</span></button><button class="b" id="out"><span>اطلع من الماتش</span></button>`),gt("#res").onclick=()=>{xa(!1),hn()&&ne.send("pz",!1)},gt("#ln2").onclick=Fd,gt("#how2").onclick=()=>Bd(!0),gt("#opt2").onclick=()=>Zh(!0),gt("#out").onclick=()=>{hn()&&ne.send("quit",1),ee("#pop",!1),_i=!1,An("menu")}):ee("#pop",!1))}function Kh(){!E||E.over||Sn!=="match"||(xa(!_i),hn()&&ne.send("pz",_i))}gt("#ps").onclick=Kh;gt("#lu").onclick=()=>{!E||E.over||E.tr||Sn!=="match"||E.intro<90||(_i||Kh(),Fd())};gt("#mu").onclick=()=>{Jt.unlock(),Jt.mute(!Jt.muted),gt("#muw").style.display=Jt.muted?"none":"",de.set("koora_mute",Jt.muted?1:null)};function gr(i){gt("#pop").innerHTML=`<div>${i}</div>`,ee("#pop",!0)}var Vl=i=>()=>{i?xa(!0):ee("#pop",!1)};function zd(i,t){t[0]==="t"?E.sim.tac[i]=wn(+t[1]||0,-1,1):E.sim.order(i,+t[0],+t[1]),E.m=Cs(E.sim)}function Fd(){let i=E.myTeam,t=E.SQ[i],e=-1,n=Gl()[i],s=a=>{if(E.host)zd(i,a);else{ne.send("sb",a);let o=E.slow.L;o&&(a[0]==="t"?o.tac[i]=a[1]:o.p[i].push(a))}},r=()=>{let a=(E.host?Cs(E.sim):E.slow).L;if(!a)return;let o=a.w.slice(i*11,i*11+11),l=a.p[i],c=l.filter(u=>u[1]>=100),f=a.n[i]+c.length,h={};for(let[u,d]of l)d>=100?(o[u]=d-100,h[d-100]=1):[o[u],o[d]]=[o[d],o[u]];Od({sq:t,w:o,C:n,sel:e,fit:u=>a.w[i*11+u]===o[u]?a.f[i*11+u]:100,y:u=>a.w[i*11+u]===o[u]?a.y[i*11+u]:0,used:u=>a.u[i][u]==="1"||h[u],note:`تبديلات ${f} من 5${l.length?"، بتتنفّذ أول ما اللعب يوقف":""}`,tac:a.tac[i],onTac:u=>{s(["t",u]),r()},pick:u=>{e>=0&&e!==u&&u&&e&&!n[u]&&!n[e]&&a.y[i*11+u]!==2&&a.y[i*11+e]!==2?(s([e,u]),e=-1):e=e===u?-1:u,r()},sub:u=>{e<0||n[e]||f>=5||a.y[i*11+e]===2||(s([e,100+u]),e=-1,r())},close:()=>xa(!0)})};r()}function s_(){let i=it.t[ie],t=it.mode==="vs",e=t&&ie==="l"?1:0,n=Gl()[e],s=ur(e,an[i],t?e?"f":"m":"x",n,Uh(i)),r=an[i].id,a=ha[r]||{o:null,t:0},o=yd(a.o,n)?a.o.slice():[0,1,2,3,4,5,6,7,8,9,10],l=a.t||0,c=-1,f=()=>{ha[r]={o,t:l},de.set("koora_ln",JSON.stringify(ha)),pa()},h=()=>Od({sq:s,w:o,C:n,sel:c,fit:()=>100,y:()=>0,used:u=>o.includes(u),all:!0,note:"اضغط لاعب بالملعب وبعده بديل",tac:l,onTac:u=>{l=u,f(),h()},pick:u=>{c>=0&&c!==u&&u&&c&&!n[u]&&!n[c]?([o[u],o[c]]=[o[c],o[u]],f(),c=-1):c=c===u?-1:u,h()},sub:u=>{c<0||n[c]||c===0!=(s[u].pos==="G")||(o[c]=u,f(),c=-1,h())},close:()=>ee("#pop",!1)});h()}function Od(i){let t=i.sq,e={0:[50,88],1:[13,64],2:[37,68],3:[63,68],4:[87,64],5:[50,48],6:[26,38],7:[74,38],8:[15,14],9:[50,10],10:[85,14]},n=i.sel>=0?t[i.w[i.sel]]:null,s=n&&i.C[i.sel],r=c=>{let f=t[i.w[c]],h=i.y(c),u=i.fit(c),d=ec(f.a,Gn[c]);return`<button class="pl ${c===i.sel?"me":""} ${h===2?"out":""}" data-k="${c}" style="left:${e[c][0]}%;top:${e[c][1]}%"><b class="${f.pos!==Gn[c]?"bad":""}">${d}</b><span>${jn(f.name)}${h?`<i class="cd ${h===2?"r":"y"}"></i>`:""}</span><u><i style="width:${u}%;background:${u>75?"#6be38a":u>58?"#ffd23d":"#ff5a4d"}"></i></u></button>`},a=n?`<div class="ab"><h3>${jn(n.name)} <small>${Ph[n.pos]}${i.C[i.sel]?"، الكابتن":""}</small></h3>${n.a.map((c,f)=>c&&(n.pos!=="G"?f<6:f>4||f===2)?`<div><span>${fd[f]}</span><u><i style="width:${c}%"></i></u><b>${c}</b></div>`:"").join("")}</div>`:`<div class="ab"><h3>البدلاء</h3><p class="sub">${i.note}</p></div>`,o=t.map((c,f)=>[c,f]).filter(([,c])=>!i.w.includes(c)).map(([c,f])=>{let h=!i.all&&i.used(f),u=n&&!s&&!h&&i.sel===0==(c.pos==="G");return`<button class="bn ${u?"ok":""}" data-i="${f}" ${h?"disabled":""}><b>${ec(c.a,u?Gn[i.sel]:c.pos)}</b>${jn(c.name)}<small>${h?"طلع":Ph[c.pos]}</small></button>`}).join("");gt("#pop").innerHTML=`<div class="lu"><div class="pt">${Gn.map((c,f)=>r(f)).join("")}</div><div class="sd">${a}<div class="bs">${o}</div><div class="ln"><span>الخطة</span>${[[-1,"دفاعية"],[0,"متوازنة"],[1,"هجومية"]].map(([c,f])=>`<button class="ch ${c===i.tac?"me":""}" data-v="${c}">${f}</button>`).join("")}</div><button class="b p" id="x"><span>تمام</span></button></div></div>`,ee("#pop",!0);let l=(c,f)=>document.querySelectorAll("#pop "+c).forEach(h=>h.onclick=()=>{Jt.tick(560),f(h)});l(".pl",c=>i.pick(+c.dataset.k)),l(".bn",c=>i.sub(+c.dataset.i)),l("[data-v]",c=>i.onTac(+c.dataset.v)),gt("#x").onclick=i.close}function Bd(i){gr(`<h2>طريقة اللعب</h2><div class="how"><b>جري</b><span>ضل كابس للركض. كبسة سريعة: لفّة حوالين الكورة. سحبة لجنب اللاعب: تمويه وقطع. لقدامه: دفشة طويلة. لوراه: سحب الكورة ولفّة</span><b>تسديد</b><span>العصا بتختار الزاوية، وطول الكبسة القوة. اسحبه لتحت للمقوّسة، ولفوق للساقطة فوق الحارس</span><b>بينية</b><span>تمريرة بالمساحة. اسحبها لفوق لتطلع عالية</span><b>تمرير</b><span>طوّل الكبسة للأبعد. اسحبه لفوق للكورة العالية، وعالجناح بترفعها قدام المرمى</span><b>بدون كورة</b><span>ضغط: بيلاحق حامل الكورة، واسحبه لفوق ليضغطوا اتنين. بدّل: لاعب تاني. كبسة على جري: افتكاك. زحلقة: بس إذا متأكد</span><b>الالتحام</b><span>كتف بكتف مسموح، والأقوى بدنياً بيكسب. دفش من ورا أو دخلة على الرجل خطأ، والقوية عليها كرت</span><b>سوا</b><span>كل تمريرة بين حمود ولولو بتعبّي "التفاهم"، ولما يكمل بتطلع تسديدة الثنائي</span></div>${Hh?"":'<p class="sub">كيبورد: الأسهم، J تمرير، K بينية وضغط، L تسديد وزحلقة، Shift جري</p>'}<button class="b p" id="x"><span>تمام</span></button>`),gt("#x").onclick=Vl(i===!0)}function Zh(i){gr(`<h2>الإعدادات</h2><div class="ln" style="margin:10px 0"><span>الرسم</span>${["خفيف","متوسط","عالي"].map((t,e)=>`<button class="ch ${e===yi?"me":""}" data-g="${e}">${t}</button>`).join("")}</div><div class="ln" style="margin:10px 0"><span>الكاميرا</span>${[[1.05,"قريبة"],[1.26,"عادية"],[1.5,"بعيدة"]].map(([t,e])=>`<button class="ch ${t===de.zoom?"me":""}" data-z="${t}">${e}</button>`).join("")}</div><p class="sub">تغيير الرسم بيعيد فتح اللعبة.${Ut.fps?" السرعة هلأ "+Math.round(Ut.fps)+" صورة بالثانية.":""}</p><button class="b p" id="x"><span>تمام</span></button>`),gt("#x").onclick=Vl(i===!0),document.querySelectorAll("[data-g]").forEach(t=>t.onclick=()=>{+t.dataset.g!==yi&&(E&&hn()&&ne.send("quit",1),de.set("koora_g",t.dataset.g),xr(),location.reload())}),document.querySelectorAll("[data-z]").forEach(t=>t.onclick=()=>{de.zoom=+t.dataset.z,de.set("koora_z7",de.zoom),Zh(i)})}de.zoom=+(de.get("koora_z7")||1.26);function kd(){let i=E.m,t=Yh(i),e=i.S,n=E.c,s=n.mode==="vs",r=n.round!==void 0;E.over=!0,E.res||de.set("koora_n",+(de.get("koora_n")||0)+1);let a=e[0].poss+e[1].poss||1,o="",l=t===E.myTeam;s?o=t<0?"تعادل!":t?"لولو كسبت":"حمود كسب":r?o=t===0?n.round===2?"الكاس إلكم!":"تأهلتوا على "+la[n.round+1]:"خسرتوا هالمرة":o=t<0?"تعادل":l?"فوز!":"خسارة",E.res||(E.res=!0,s&&E.host&&(async()=>{let h=await ne.load("koora/stats")||{h:0,l:0,d:0};t<0?h.d++:h[t?"l":"h"]++,h.last={sc:i.sc,bet:n.bet,at:Date.now()},ns=h,ne.save("koora/stats",h),ne.send("st",h)})(),r&&t===0&&(jt.round++,jt.round>2&&(jt.won=(jt.won||0)+1),Nd()));let c=(h,u,d,m=v=>v)=>{let v=u+d||1;return`<div class="st"><b>${m(u)}</b><u class="l"><i style="width:${u/v*100}%;background:var(--A)"></i></u><span>${h}</span><u><i style="width:${d/v*100}%;background:var(--B)"></i></u><b>${m(d)}</b></div>`},f=h=>(i.G||[]).filter(u=>u[0]===h).map(u=>`${jn((E.SQ[u[1]>10?1:0][u[5]]||E.R[u[1]]).name)} ${u[2]}'${u[3]?" (عكسي)":""}`).join("، ");gt("#end").innerHTML=`<div><h2>${o}</h2><div class="r"><span>${E.A.name}</span><b>${i.sc[0]} - ${i.sc[1]}</b><span>${E.B.name}</span></div>${i.pens?`<p class="sub" style="margin:0">بركلات الترجيح ${i.pens.s[0].filter(h=>h).length} - ${i.pens.s[1].filter(h=>h).length}</p>`:""}<div class="gl"><span dir="rtl">${f(0)}</span><span dir="rtl">${f(1)}</span></div>${s&&n.bet&&t>=0?`<div id="bet2">${t?"على حمود":"على لولو"}: ${jn(n.bet)}</div>`:""}
  ${c("الاستحواذ",Math.round(e[0].poss/a*100),Math.round(e[1].poss/a*100),h=>h+"%")}${c("تسديدات",e[0].shots,e[1].shots)}${c("عالمرمى",e[0].on,e[1].on)}${c("تمريرات صح",e[0].ok,e[1].ok)}${c("تصدّيات",e[0].saves,e[1].saves)}${c("أخطاء",e[0].fouls,e[1].fouls)}<div class="ft" style="max-width:460px;margin:10px auto 0"><button class="b" id="hm">القائمة</button><button class="b p" id="ag"><span>${r?t===0?n.round===2?"كاس جديد":"الدور الجاي":bn("جرّب","جرّبي")+" كمان مرة":"كمان ماتش"}</span></button></div></div>`,Sn="end",ee("#end",!0),gt("#hm").onclick=()=>{hn()&&ne.send("again",1),An("menu")},gt("#ag").onclick=()=>{hn()&&ne.send("again",1),r&&jt.round>2&&(jt={team:-1,round:0,opp:[],hard:!0,won:jt.won}),it.ready={h:0,l:0},An("set")}}var gd=0,Hd=Hl;function Gd(i){Ll>0&&(Ll-=i,Ll<=0&&xr());let t=.12,e=.12,n=.12,s=.1;if(E&&(Sn==="match"||Sn==="end")){let a=hn()&&Sn==="match"&&E.intro>90&&(!ne.online()||!E.host&&E.got&&performance.now()/1e3-E.got>3&&!_i);a!==E.wt&&(E.wt=a,a?Be("النت مقطوع","بنستنى "+zi[En()],9e5):gt("#cap").classList.remove("on")),!_i&&!(a&&E.host)||!E.host&&!_i?pd(i):Ut.render(0);let o=E&&E.m;if(o&&o.bv){E.exc=Math.max(0,(E.exc||0)-i*.45);let l=Math.abs(qe[110]);t=.16+wn((l-22)/40,0,.3)+wn(E.exc,0,1)*.4;let c=o.dir[0]>0?0:1,f=o.ph==="goal"||o.ph==="replay"?o.sct:o.ph==="full"?Yh(o):-1;e=f===c?.95:f>=0?.03:t,n=f===1-c?.95:f>=0?.03:t,s=o.ph==="play"?.13:.2}}else Sn!=="load"&&Jv(i);let r=Ut.S.crowdU.uMood.value;r.x+=(e-r.x)*Math.min(1,i*3),r.y+=(n-r.y)*Math.min(1,i*3),Ut.S.adM.uniforms.uF.value+=((E&&E.m&&E.m.ph==="goal"?1:0)-Ut.S.adM.uniforms.uF.value)*Math.min(1,i*5),Jt.mood(E?.28+t*.5:.14,E?s:.05)}function Vd(i){if(requestAnimationFrame(Vd),Hd)return;let t=Math.min(.1,(i-gd)/1e3||.016);gd=i,Gd(t)}var xd=0,Nh=0;setInterval(()=>{if(Ut.fps&&E&&Ll<=0){if(Ut.fps<26&&Ut.pr<=.75&&Ut.squad.shadowN>0){if(++Nh>3){Nh=0,Ut.squad.shadowN=0;for(let i in Ut.squad.batches)i.endsWith("S")&&Ut.squad.batches[i].sh.forEach(t=>t.removeFromParent());Ut.squad.batches=Object.fromEntries(Object.entries(Ut.squad.batches).filter(([i])=>!i.endsWith("S")))}}else Nh=0;xd||(xd=1,window.__diag("koora","fps "+Math.round(Ut.fps)+" pr "+Ut.pr.toFixed(2)+" lvl "+yi+(ne&&ne.direct()?" p2p":"")))}},3e3);async function r_(){_d();let i=0,t=()=>{gt("#ld b").style.width=Math.min(100,++i/13*100)+"%"};de.get("koora_mute")&&(Jt.mute(!0),gt("#muw").style.display="none");try{await Promise.all([Ut.load("assets/",t),Promise.all(["500","700"].flatMap(e=>[document.fonts.load(e+" 40px Plex","حمود"),document.fonts.load(e+" 40px Plex","10")])).then(t)])}catch(e){throw gt("#ldm").textContent="ما قدرنا نحمّل ملفات اللعبة. تأكد من النت وافتحها من جديد.",window.__diag("koora-err","load "+e.message),e}Jt.prep("assets/"),xi&&window.supabase&&(ne=new Pl(xi,ie,{msg:md,online:(e,n,s)=>{E&&e&&hn()&&s.cid!==E.cid&&(E.cid?(E.cid=s.cid,E.host&&!E.over?ne.send("go",{...E.c,r:1}):!E.host&&!E.over&&(Be("انقطع الماتش","",2500),ee("#pop",!1),_i=!1,An("menu"))):E.cid=s.cid),Sn==="menu"?kl():Sn==="set"&&(e||(it.ready[En()]=0),document.activeElement!==gt("#bet")&&da(),e&&!n&&pa())}}),ne.load("koora/stats").then(e=>{e&&(ns=e,Sn==="menu"&&kl())})),ee("#ld",!1),xi&&!Bv?(An("menu"),gr('<h2>مين معنا؟</h2><button class="b" data-w="h"><span>حمود</span></button><button class="b" data-w="l"><span>لولو</span></button>'),document.querySelectorAll("[data-w]").forEach(e=>e.onclick=()=>{de.set("mk_me",e.dataset.w),location.reload()})):(An("menu"),!de.get("koora_tr")&&!Hl&&(de.set("koora_tr",1),gr(`<h2>أول مرة؟</h2><p class="sub">ست خطوات قصيرة بتعلّمك الأزرار.</p><button class="b p" id="x1"><span>${bn("ابدأ","ابدئي")} التدريب</span></button><button class="b" id="x"><span>بعدين</span></button>`),gt("#x").onclick=Vl(),gt("#x1").onclick=()=>{ee("#pop",!1),Jt.unlock(),zh()})),requestAnimationFrame(Vd),window.__k={LS:de,bones:Ut.squad&&Object.fromEntries(["ball_l","ball_r"].map(e=>[e,Ov(e)])),view:Ut,get M(){return E},cfg:it,begin:vr,plan:ma,tick:Gd,screen:An,setMode:Dd,got:md,get net(){return ne},out:qe,inp:he,emit:pr,press:Vh,rel:Wh,get scr(){return Sn},endScreen:kd,train:zh,run:e=>{Hd=!e},meta:Cs,set cup(e){jt=e},get cup(){return jt}},window.__ready=1}r_();})();
