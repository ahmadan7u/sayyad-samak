(()=>{var bp=Object.defineProperty;var Sp=(i,t,e)=>t in i?bp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var wu=(i,t,e)=>Sp(i,typeof t!="symbol"?t+"":t,e);var un=.016666666666666666,dt=52.5,ze=34,si=3.66,Rr=2.44,En=.11,Ir=["","shot","shotM","pass","passM","drive","driveM","jump","fall","slide","dive","diveM","high","gkcatch","throwin","win","knees","sad","lift","arms","stand","spin","step","stepM","drag","diveL","diveLM","diveH","diveHM","trap"];var wp={shot:.93,pass:.9,drive:.86,jump:1.1,fall:1.85,slide:1.6,dive:1.9,diveL:1.9,diveH:1.9,high:.75,gkcatch:.5,throwin:.85,spin:.56,step:.42,drag:.46,trap:.32},Da={spin:.56,step:.42,stepM:.42,drag:.46,trap:.32},Cr={shot:.345,pass:.3,drive:.3,throwin:.64},oc={shot:[.58,.5],pass:[.62,.48],drive:[.58,.56]},Pa=[[-50,-46,0,"G"],[-37,14,-24,"D"],[-41,2,-8,"D"],[-41,2,8,"D"],[-37,14,24,"D"],[-30,17,0,"M"],[-26,30,-13,"M"],[-26,30,13,"M"],[-12,42,-25,"F"],[-6,44,0,"F"],[-12,42,25,"F"]],Fs=["G","FB","CB","CB","FB","DM","CM","CM","W","ST","W"],Na=["G","CB","FB","DM","CM","W","ST"],Rn=[{n:"4-3-3",s:"جناحين عالخط ومهاجم واحد. قوية بالهجوم من الأطراف.",o:{}},{n:"4-4-2",s:"مهاجمين اتنين وأربع لاعبين بالوسط. بسيطة وبتسكّر الأطراف، بس الوسط بيضل ناقص لاعب.",o:{5:{p:"CM",r:"M",a:["x",-5,7,.2],d:[13,6],k:[-22,7],y:[60,41]},6:{p:"CM",r:"M",a:["x",1,-8,.2],d:[13,-6],k:[-22,-7],y:[40,41]},7:{p:"ST",r:"F",a:["x",21,8,.15],d:[29,6],k:[-8,6],y:[62,12]},8:{p:"W",r:"M",a:["x",9,-26,0],d:[14,-19],k:[-16,-24],y:[15,35]},9:{p:"ST",r:"F",a:["x",23,-7,.15],d:[30,-5],k:[-6,-5],y:[38,12]},10:{p:"W",r:"M",a:["x",9,26,0],d:[14,19],k:[-16,24],y:[85,35]}}},{n:"4-2-3-1",s:"لاعبين بيحموا الدفاع وصانع لعب ورا المهاجم. متوازنة وأصعب ينفتح وسطها.",o:{5:{p:"DM",r:"M",a:["b",11,7,.15],d:[11,6],k:[-28,7],y:[62,50]},6:{p:"CM",r:"M",a:["b",14,-7,.15],d:[11,-6],k:[-28,-7],y:[38,50]},7:{p:"CM",r:"M",a:["x",11,0,.5],d:[20,0],k:[-16,0],y:[50,30]},8:{p:"W",r:"F",a:["x",15,-26,0],d:[17,-19],k:[-16,-23],y:[15,25]},10:{p:"W",r:"F",a:["x",15,26,0],d:[17,19],k:[-16,23],y:[85,25]}}},{n:"3-5-2",s:"خمسة بالوسط ومهاجمين. بتسيطر عالكورة، بس الأطراف ورا بتضل مفتوحة.",o:{1:{p:"FB",r:"M",a:["x",7,-28,0],d:[6,-21],k:[-22,-25],y:[12,44]},2:{p:"CB",r:"D",a:["b",0,-13,.12],d:[0,-9],k:[-37,-12],y:[27,68]},3:{p:"CB",r:"D",a:["b",0,13,.12],d:[0,9],k:[-37,12],y:[73,68]},4:{p:"FB",r:"M",a:["x",7,28,0],d:[6,21],k:[-22,25],y:[88,44]},5:{p:"CB",r:"D",a:["b",-1.5,0,.14],d:[-1,0],k:[-40,0],y:[50,70]},6:{p:"CM",r:"M",a:["x",5,-11,.15],d:[15,-9],k:[-20,-11],y:[33,36]},7:{p:"CM",r:"M",a:["x",5,11,.15],d:[15,9],k:[-20,11],y:[67,36]},8:{p:"ST",r:"F",a:["x",21,-8,.15],d:[28,-6],k:[-8,-6],y:[37,11]},9:{p:"ST",r:"F",a:["x",23,7,.15],d:[30,5],k:[-6,5],y:[63,11]},10:{p:"DM",r:"M",a:["b",12,0,.22],d:[10,0],k:[-28,0],y:[50,50]}}},{n:"5-4-1",s:"خمسة بالدفاع وأربعة قدامهم. لتحافظ عالنتيجة وتضرب بالمرتدة.",o:{1:{p:"FB",r:"D",a:["b",8,-25,0],d:[1,-20],k:[-36,-23],y:[11,62]},2:{p:"CB",r:"D",a:["b",0,-12,.12],d:[0,-9.5],k:[-39,-11],y:[30,68]},3:{p:"CB",r:"D",a:["b",0,12,.12],d:[0,9.5],k:[-39,11],y:[70,68]},4:{p:"FB",r:"D",a:["b",8,25,0],d:[1,20],k:[-36,23],y:[89,62]},5:{p:"CB",r:"D",a:["b",-1.5,0,.14],d:[-1,0],k:[-41,0],y:[50,70]},6:{p:"CM",r:"M",a:["x",-5,-8,.2],d:[12,-6],k:[-26,-8],y:[38,42]},7:{p:"CM",r:"M",a:["x",1,8,.2],d:[12,6],k:[-26,8],y:[62,42]},8:{p:"W",r:"M",a:["x",12,-26,0],d:[13,-18],k:[-20,-23],y:[14,34]},10:{p:"W",r:"M",a:["x",12,26,0],d:[13,18],k:[-20,23],y:[86,34]}}}],Hn=(i,t)=>(Rn[i]&&Rn[i].o[t]||{p:Fs[t]}).p,Tp={G:[48,30,58,45,32,74,81],CB:[63,42,64,57,83,83,0],FB:[82,52,72,72,75,70,0],DM:[68,62,78,72,78,79,0],CM:[72,74,84,80,62,68,0],W:[89,76,75,85,40,60,0],ST:[81,86,67,78,36,79,0]};function Ua(i,t,e=0){return Tp[i].map((n,s)=>n?Math.round(Math.max(30,Math.min(95,n+e+(t()-.5)*13))):0)}var dc={h:[90,91,84,90,52,80,0],l:[92,88,90,92,50,74,0]},Ep={G:[0,0,1,0,0,2,9],CB:[2,0,1.5,.5,6,4,0],FB:[3,.3,2,2,4,2,0],DM:[1,.7,3,2,4,3,0],CM:[1.5,2,4,3,1.5,1.5,0],W:[3,2.5,2,4,.2,.8,0],ST:[2.5,5,1,2.5,.2,2,0]},Nn=(i,t)=>{let e=Ep[t],n=0,s=0;return e.forEach((r,a)=>{n+=r*i[a],s+=r}),Math.round(n/s)},lc=[{think:.5,pass:1.1,shot:1.4,tackle:.24,press:1,gk:2,run:.9,bold:.45,react:.34,dive:.78,mark:.16,steal:.5},{think:.4,pass:.85,shot:1.2,tackle:.4,press:1,gk:1.6,run:.96,bold:.86,react:.26,dive:.94,mark:.26,steal:.62},{think:.32,pass:.72,shot:1.02,tackle:.38,press:2,gk:1.45,run:1,bold:.92,react:.235,dive:.97,mark:.38,steal:.74},{think:.2,pass:.42,shot:.6,tackle:.6,press:2,gk:1.05,run:1.04,bold:1,react:.215,dive:1,mark:.5,steal:.82}],Ia=i=>Math.max(.62,Math.min(1.45,i<1.7?.85+(i-.35)*.2:1.1+(i-1.7)*.085))/.95,V=Math.hypot,At=(i,t,e)=>i<t?t:i>e?e:i,Ze=i=>Math.atan2(Math.sin(i),Math.cos(i));function zs(i,t){let e=V(i.vx,i.vy,i.vz);if(i.y>En+.02||i.vy>.6){let s=.0095*e;if(i.vx-=i.vx*s*t,i.vz-=i.vz*s*t,i.vy-=(i.vy*s+9.81)*t,i.cur){let r=V(i.vx,i.vz)||1,a=i.cur*r*t,o=i.vx;i.vx+=-i.vz/r*a,i.vz+=o/r*a}}else{let s=V(i.vx,i.vz);if(s>0){let r=Math.max(0,s-(1+.22*s)*t)/s;i.vx*=r,i.vz*=r}i.cur=0,i.y=En,i.vy=0}i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let n=0;return i.y<En&&(i.y=En,i.vy<-1.1?(n=-i.vy,i.vy*=-.56,i.vx*=.8,i.vz*=.8,i.cur*=.4):i.vy=0),n}var uc=9.6,Tu=i=>i/.22-Math.log(1+.22*i)/.0484;function fc(i,t){let e=t,n=40,s=i+Tu(t);for(let r=0;r<18;r++){let a=(e+n)/2;Tu(a)<s?e=a:n=a}return e}var cc=[],Pr=[0];for(let i=0;i<=70;i++)cc.push(fc(i,uc)),i&&Pr.push(Pr[i-1]+2/(cc[i]+cc[i-1]));var hc=i=>{i=At(i,0,69.9);let t=Math.floor(i);return Pr[t]+(Pr[t+1]-Pr[t])*(i-t)};function Ai(i,t,e,n,s,r=0){let a=(t-i.x)/s,o=(e-i.y)/s+4.905*s,l=(n-i.z)/s;for(let c=0;c<5;c++){let f={x:i.x,y:i.y+50,z:i.z,vx:a,vy:o,vz:l,cur:r},h=Math.max(4,Math.round(s/.025)),u=s/h;for(let d=0;d<h;d++)zs(f,u);a+=(t-f.x)/s,o+=(e+50-f.y)/s,l+=(n-f.z)/s}return{vx:a,vy:o,vz:l,cur:r}}var La=class{constructor(t){wu(this,"chase",[-1,-1]);this.cfg=t,this.r=t.rng||Math.random,this.t=0,this.clock=0,this.halfN=0,this.score=[0,0],this.dir=[1,-1],this.ph="intro",this.pt=0,this.kind="kickoff",this.kt=0,this.taker=-1,this.evs=[],this.evn=0,this.poss=0,this.duo=0,this.duoOn=!1,this.pens=null,this.scorer=-1,this.scorT=0,this.assist=-1,this.extra=0,this.b={x:0,y:En,z:0,vx:0,vy:0,vz:0,cur:0},this.own=-1,this.hands=!1,this.last=0,this.lastK=null,this.shot=null,this.path=[],this.pathT=-1,this.off=null,this.goals=[],this.stats=[0,1].map(()=>({poss:0,shots:0,on:0,pass:0,ok:0,corners:0,fouls:0,saves:0,tackles:0})),this.subs=[0,0],this.pend=[[],[]],this.tac=[t.teams[0].tac||0,t.teams[1].tac||0],this.frm=[Rn[t.teams[0].f]?t.teams[0].f:0,Rn[t.teams[1].f]?t.teams[1].f:0],this.reds=[0,0],this.sq=t.teams.map((e,n)=>(e.sq||[...Fs,...Na].map((s,r)=>{let a=t.humans.find(o=>o.team===n&&(o.cap===void 0?9:o.cap)===r);return{pos:s,a:a?dc[a.id==="l"?"l":"h"]:Ua(s,this.r)}})).map(s=>({pos:s.pos,a:s.a,used:!1,fit:1,yel:0}))),this.ord=t.teams.map(e=>e.ord&&e.ord.length===11?e.ord.slice():[0,1,2,3,4,5,6,7,8,9,10]),this.P=[];for(let e=0;e<22;e++){let n=e<11?0:1,s=e%11,r=Pa[s][3];this.P.push({i:e,team:n,k:s,role:r,x:0,z:0,vx:0,vz:0,h:0,act:"",at:0,stam:1,busy:0,cool:0,noball:0,tx:0,tz:0,ts:1,th:null,nx:this.r()*.4,run:0,kick:null,buf:null,yel:0,fc:0,bal:1,tkc:0,foot:this.r()<.2?-1:1}),this.wear(this.P[e],this.ord[n][s])}this.form(0,this.frm[0]),this.form(1,this.frm[1]),this.H=t.humans.map(e=>({id:e.id,team:e.team,cap:e.cap===void 0?9:e.cap,c:e.team*11+(e.cap===void 0?9:e.cap),x:0,z:0,s:!1,pr:!1,seen:0,q:[],idle:0,sw:0}));for(let e of this.H){let n=this.P[e.c];n.star=!0}this.setup("kickoff",this.first=this.r()<.5?0:1,0,0),this.ph="intro",this.pt=0}ev(t,e){this.evs.push([++this.evn,t,e]),this.evs.length>14&&this.evs.shift()}input(t,e){let n=this.H.find(r=>r.id===t);if(!n)return;n.x=At(+e.x||0,-1,1),n.z=At(+e.z||0,-1,1);let s=V(n.x,n.z);if(s>1&&(n.x/=s,n.z/=s),n.s=!!e.s,n.pr=+e.p||0,e.e)for(let r of e.e)r[0]>n.seen&&(n.seen=r[0],n.q.push(r))}human(t){for(let e of this.H)if(e.c===t)return e;return null}diff(t){return lc[this.cfg.teams[t].diff]}form(t,e,n){if(Rn[e]){this.frm[t]=e;for(let s of this.P)if(s.team===t){let r=Rn[e].o[s.k];s.role=r?r.r:Pa[s.k][3],s.sx=void 0}if(n){let s=this.P.filter(o=>o.team===t),r=s.map(o=>this.sq[t][o.who].pos),a=o=>o&&o!==8&&o!==9&&!s[o].out&&!this.H.some(l=>l.team===t&&l.cap===o);this.pend[t]=this.pend[t].filter(o=>o[1]>=100);for(let o=1;o<11;o++){let l=Hn(e,o);if(!a(o)||r[o]===l)continue;let c=r.findIndex((f,h)=>a(h)&&f===l&&Hn(e,h)!==l);c>0&&this.order(t,o,c)&&([r[o],r[c]]=[r[c],r[o]])}}}}aiTeam(t){return!this.H.some(e=>e.team===t)}top(t){let e=this.aiTeam(t.team)?this.diff(t.team).run:1;return(6.4+t.pace*1.6)*e*(.85+.15*t.stam)*(.9+.1*t.fit)}wear(t,e){let n=this.sq[t.team][e],s=a=>At((a-48)/45,.02,1),r=n.a;t.who=e,n.used=!0,t.pace=s(r[0]),t.sh=s(r[1]),t.pa=s(r[2]),t.dr=s(r[3]),t.tk=s(r[4]),t.ph=s(r[5]),t.rf=s(r[6]),t.jm=.9+t.ph*.2,t.fit=n.fit,t.stam=Math.min(1,.5+n.fit*.5),t.yel=n.yel,t.fc=n.fc||0}order(t,e,n){let s=this.P,r=s[t*11+e];if(!r||r.out)return!1;let a=this.pend[t],o=l=>this.H.some(c=>c.team===t&&c.cap===l);if(n>=100){let l=n-100,c=this.sq[t][l];if(!c||c.used||o(e)||Fs[e]==="G"!=(c.pos==="G"))return!1;let f=a.findIndex(h=>h[1]===n||h[0]===e&&h[1]>=100);if(f>=0&&a.splice(f,1),this.subs[t]+a.filter(h=>h[1]>=100).length>=5)return!1;a.push([e,n])}else{if(e===n||!e||!n||o(e)||o(n)||s[t*11+n].out)return!1;a.push([e,n])}return!0}swapIn(){for(let t of[0,1])for(let[e,n]of this.pend[t].splice(0)){let s=this.P[t*11+e];if(s.out)continue;let r=a=>{let o=this.sq[t][a.who];o.fit=a.fit,o.yel=a.yel,o.fc=a.fc};if(n>=100){if(this.sq[t][n-100].used||this.subs[t]>=5)continue;r(s);let a=s.who;this.wear(s,n-100),this.subs[t]++,this.ev("sub",s.i*1e4+a*100+s.who)}else{let a=this.P[t*11+n];if(a.out)continue;r(s),r(a);let o=s.who;this.wear(s,a.who),this.wear(a,o)}}}coach(){let t=this.min();if(!(t<55||this.pens))for(let e of[0,1]){if(!this.aiTeam(e)||this.subs[e]>(t<65?0:t<75?2:4))continue;let n=this.P.filter(r=>r.team===e&&r.k&&!r.out).map(r=>[r.fit-(r.yel?.12:0),r]).sort((r,a)=>r[0]-a[0]),s=0;for(let[r,a]of n){if(s>=2||r>.74)break;let o=this.sq[e].findIndex(l=>!l.used&&(l.pos===Hn(this.frm[e],a.k)||l.pos==={DM:"CM",CM:"DM",W:"ST",ST:"W",CB:"FB",FB:"CB"}[Hn(this.frm[e],a.k)]));o>=0&&this.order(e,a.k,100+o)&&s++}}}bench(){for(let t of this.P)t.out&&(t.x=0,t.z=72+t.k,t.vx=t.vz=t.wx=t.wz=0,t.act="fall",t.at=0,t.kick=null,t.press=0,t.run=0,t.busy=1)}capOf(t){let e=this.P,n=t.team*11;if(e[n+t.cap].out){let s=this.H.filter(r=>r!==t&&r.team===t.team).map(r=>r.cap);for(let r of[9,8,10,6,7,5,4,1,2,3])if(!e[n+r].out&&!s.includes(r)){t.cap=r;break}}return t.cap}setup(t,e,n,s){this.kind=t,this.kt=0,this.ph="set",this.inNet=0,this.pt=0;let r=this.b;Object.assign(r,{x:n,y:En,z:s,vx:0,vy:0,vz:0,cur:0}),this.own=-1,this.hands=!1,this.shot=null,this.off=null,this.poss=e,this.last=e,this.setTeam=e,this.rcv=-1,this.lastK=null,t!=="penalty"&&(this.coach(),this.swapIn());for(let h of this.H)this.capOf(h);let a=this.dir[e],o=this.P;for(let h of o){h.act="",h.at=0,h.kick=null,h.bal=1,h.buf=null,h.tc=null,h.sk=null,h.lunge=0,h.busy=0,h.noball=0,h.vx=h.vz=0,h.run=0,h.cool=0;let u=this.anchor(h,n,s,h.team===e);h.x=u[0],h.z=u[1],h.h=Math.atan2(n-h.x,s-h.z)}let l=-1,c=h=>{let u=-1,d=1e9;for(let p of o)if(p.team===e&&!p.out&&h(p)){let v=V(p.x-n,p.z-s);v<d&&(d=v,u=p.i)}return u},f=this.H.filter(h=>h.team===e);if(t==="kickoff"){for(let u of o){let d=Pa[u.k],p=this.dir[u.team],v=Rn[this.frm[u.team]].o[u.k];if(u.x=p*(u.k===0?-48:v?Math.min(-1.2,v.k[0]*.72):Math.min(-1.2,d[0]*.62-(u.role==="F"?3:0))),u.z=v?v.k[1]:d[2]*.95,u.team!==e&&V(u.x,u.z)<10){let g=V(u.x,u.z)||1;u.x=-Math.sqrt(Math.max(0,100-Math.min(99,u.z*u.z)))*p*-1*-1,Math.abs(u.z)<1&&(u.x=-p*10.2)}u.h=Math.atan2(-u.x,-u.z)}l=e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out),o[l].x=-a*.55,o[l].z=.3,o[l].h=Math.atan2(a,0);let h=o[e*11+(f.length>1?8:10)];h.x=-a*3.5,h.z=f.length>1?-6:6}else if(t==="throw"){l=c(u=>u.k!==0),o[l].x=n,o[l].z=Math.sign(s)*(ze+.35),o[l].h=s>0?Math.PI:0,o[l].act="throwin",o[l].at=0;let h=o.filter(u=>u.team===e&&u.k&&!u.out&&u.i!==l).sort((u,d)=>V(u.x-n,u.z-s)-V(d.x-n,d.z-s));[[7,6],[-6,8],[2,13]].forEach((u,d)=>{h[d]&&(h[d].x=At(n+a*u[0],-50,50),h[d].z=s-Math.sign(s)*u[1])})}else if(t==="goalkick"){l=e*11,o[l].x=n-a*1.6,o[l].z=s,o[l].h=Math.atan2(a,0);for(let h of o)h.team!==e&&h.x*-a>34&&(h.x=-a*(32-this.r()*5)),h.team===e&&(h.k===2||h.k===3)&&(h.x=-a*42,h.z=h.k===2?-15:15)}else if(t==="corner"){l=c(m=>m.k!==0&&m.role!=="D"&&(f.length<2||!m.star));let h=Math.sign(s);o[l].x=n+a*.5,o[l].z=s+h*.7,o[l].h=Math.atan2(-a*.4,-h);let u=[[8,-3],[10.5,1.5],[6.5,3.5],[12,5],[15,-5],[19,2]],d=0;for(let m of[9,8,10,2,3,6,7]){let _=o[e*11+m];_.i===l||_.out||d>=u.length||(_.x=a*(dt-u[d][0]),_.z=u[d][1]*h,_.h=Math.atan2(0,h),d++)}let p=[[5,3.4],[5.5,0],[7,-3],[9.4,1.9],[6,4.4],[11,5],[14,-4],[17,3],[22,0],[32,-6]],v=0;for(let m=1;m<11;m++){let _=o[(1-e)*11+m];_.x=a*(dt-p[v][0]),_.z=p[v][1]*h,_.h=Math.atan2(0,h),v++}let g=o[(1-e)*11];g.x=a*(dt-1),g.z=-h*.4,g.h=Math.atan2(-a,h)}else if(t==="free"){l=c(p=>p.k!==0);let h=a*dt,u=V(h-n,s),d=Math.atan2(h-n,-s);if(f.length&&u<32){let p=f[Math.floor(this.r()*f.length)];l=e*11+p.cap}if(o[l].x=n-Math.sin(d)*2,o[l].z=s-Math.cos(d)*2+.4,o[l].h=d,u<31){let p=0;for(let v of[5,6,7,2]){let g=o[(1-e)*11+v],m=(p-1.5)*.62;g.x=n+Math.sin(d)*9.2+Math.cos(d)*m,g.z=s+Math.cos(d)*9.2-Math.sin(d)*m,g.h=d+Math.PI,g.wall=1.6,p++}}for(let p of o)if(p.team!==e&&!p.wall){let v=V(p.x-n,p.z-s);v<9.2&&(p.x=n+(p.x-n)/(v||1)*9.3,p.z=s+(p.z-s)/(v||1)*9.3)}}else if(t==="penalty"){l=this.pens?this.pens.tk:f.length?e*11+f[Math.floor(this.r()*f.length)].cap:e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out);let h=0;for(let u of o)if(u.i!==l){if(u.k===0&&u.team!==e){u.x=a*(dt-.35),u.z=0,u.h=Math.atan2(-a,0);continue}this.pens?(u.x=u.team===e?-4*a:4*a,u.z=-10+u.k*1.5,u.k===0&&(u.x=a*44,u.z=26),u.x=u.k===0?u.x:u.team?3:-3,u.z=-9+u.k*1.4,u.h=Math.atan2(a,0)):(u.x=a*(dt-17.5-h%4*1.7),u.z=-16+h++*1.65,V(u.x-n,u.z)<9.6&&(u.x=n-a*10),u.h=Math.atan2(a,0))}o[l].x=n-a*3.4,o[l].z=s+1.1,o[l].h=Math.atan2(a,-.3),this.keep=null,this.shot=null}for(let h of o)h.x=At(h.x,-dt-1,dt+1),h.z=At(h.z,-ze-.8,ze+.8);if(this.taker=l,f.length){let h=f.find(u=>u.c===l||u.team*11+u.cap===l)||f[Math.floor(this.r()*f.length)];h.c=l;for(let u of f)u!==h&&((u.c===l||o[u.c].k===0)&&(u.c=e*11+u.cap),u.c===l&&(u.c=this.free(u,n,s)))}for(let h of this.H)h.q.length=0,h.team!==e&&(h.c=t==="penalty"?h.team*11:this.free(h,n,s));if(t==="penalty"){let h=!1;for(let u of this.H)u.team!==e&&(h&&(u.c=u.team*11+u.cap),h=!0)}this.setX=n,this.setZ=s,this.bench()}free(t,e,n){let s=t.c,r=1e9;for(let a of this.P){if(a.team!==t.team||a.k===0||a.act==="fall"||this.H.some(l=>l!==t&&l.c===a.i))continue;let o=V(a.x-e,a.z-n);o<r&&(r=o,s=a.i)}return s}anchor(t,e,n,s){let r=Pa[t.k],a=this.dir[t.team],o=e*a,l=At((o+dt)/(2*dt),0,1);if(t.k===0)return this.gkPos(t,e,n);let c=t.k,f=Math.sign(r[2]),h=Rn[this.frm[t.team]].o[c],u=t.role==="D",d,p;if(s){let v=At(o-19,-40,6),g=f*n>4;if(h){let[m,_,y,M]=h.a,R=Math.abs(y)>20&&y*n>0;d=m==="b"?Math.max(v+_,u?-99:o-12)+(R&&u?5:0):o+_+(R?3:0),p=y+n*M,h.r==="M"&&m==="x"&&Math.abs(p-n)<6&&Math.abs(d-o)<7&&(d+=7)}else c===2||c===3?(d=v,p=f*9.5+n*.14):c===1||c===4?(d=v+(g?13:5),p=f*(g?25:21)+n*.06):c===5?(d=Math.max(v+10,o-9),p=n*.22):t.role==="M"?(d=o+(g?6:3),p=f*13+n*.15,Math.abs(p-n)<6&&Math.abs(d-o)<7&&(d+=7)):c===9?(d=o+22,p=At(n*.22,-7,7)):(d=o+(g?17:19),p=f*(g?28.5:24));d=At(d+this.tac[t.team]*(u?3:2),-44,u?20:47)}else{let v=At(o-18-At(o,0,30)*.35+this.tac[t.team]*4,-40,-3+this.tac[t.team]*3),g=At(n*.5,-14,14);h?(d=v+h.d[0],h.r==="F"&&h.d[0]>25?d=Math.max(v+h.d[0]*.85,o-8):u||(d=v+h.d[0]*.88),p=g*(h.r==="F"?.8:1)+h.d[1]*.84):t.role==="D"?(d=v,p=g+(c===2||c===3?f*4.8:f*14.5)):t.role==="M"?(d=v+(c===5?9.5:13),p=g*1.05+f*10):c===9?(d=Math.max(v+25,o-8),p=n*.3):(d=v+17,p=g*.85+f*18),t.role!=="F"&&(d=Math.min(d,Math.max(o+3,-44+(t.role==="M"?6:0)))),t.role==="D"&&(d=Math.max(d,-46))}return[At(d,-47,49)*a,At(p,-31,31)]}gkPos(t,e,n){let s=this.dir[t.team],r=-s*dt,a=e-r,o=V(a,n)||1,l=o>36?Math.min(6,2.4+(o-36)*.13):At(.7+o*.055,.9,2.4);return[r+a/o*l,At(n/o*l,-2.9,2.9)]}train(t,e,n,s){this.dir=[1,-1],this.setup("kickoff",0,0,0),this.ph="play",this.kind="open",this.taker=-1,this.tr={on:t,out:!1,goal:!1},this.off=null;for(let r of this.P){let a=t[r.i];r.vx=r.vz=0,a&&(r.x=a[0],r.z=a[1],r.h=a[2]||0,r.act="")}Object.assign(this.b,{x:e,z:n,y:En,vx:0,vy:0,vz:0,cur:0}),this.own=s,this.poss=s>10?1:0,s>=0&&(this.P[s].gain=this.t),this.H[0].c=9,this.park()}park(){for(let t of this.P)this.tr.on[t.i]||(t.x=t.team?60:-60,t.z=0,t.vx=t.vz=0,t.act="fall",t.at=0,t.kick=null)}step(){if(this.tr&&(this.clock=0,this.park(),this.tr.out||this.tr.goal)){this.t+=un,this.move(un,!0),this.ballTick(un,!0);return}let t=un;this.t+=t,this.pt+=t,this.duoFx>0&&(this.duoFx-=t);let e=this.ph;if(e==="intro"){this.anims(t);return}if(e==="half"||e==="full"||e==="wait"){this.anims(t);return}if(e==="goal"){this.celebrate(t),this.ballTick(t,!0),this.pt>5.2&&(this.ph="replay",this.pt=0);return}if(e==="replay"){this.pt>13&&this.afterGoal();return}if(e==="dead"){this.move(t,!0),this.ballTick(t,!0),this.pt>this.deadT&&this.nextSet();return}if(e==="set"){this.kt+=t,this.setTick(t),this.kind!=="penalty"?(this.brains(t),this.move(t,!1,!0)):this.penMove(t);return}this.bench(),this.clock+=t;let n=this.stats;if(n[this.own>=0?this.P[this.own].team:this.poss].poss+=t,this.humans(t),this.brains(t),this.move(t),this.kicks(t),this.ballTick(t),this.contacts(t),this.ph==="play"&&this.kind!=="penalty"){let s=this.cfg.half;if(this.clock>=s*(this.halfN+1)){let r=this.dir[this.poss];(this.b.x*r<22&&!this.shot||this.clock>s*(this.halfN+1)+9)&&this.whistleHalf()}}else this.ph==="play"&&this.kind==="penalty"&&this.pens&&this.penWatch(t)}whistleHalf(){this.ev("whistle",2),this.halfN===0?(this.ph="half",this.pt=0):this.finish()}finish(){if(this.cfg.cup&&this.score[0]===this.score[1]&&!this.pens){this.startPens();return}this.ph="full",this.pt=0;let t=this.winner();for(let e of this.P)e.kick=null,e.vx=e.vz=0,e.act=t<0?"":e.team===t?"win":"sad",e.at=this.r();this.ev("full",t)}winner(){let[t,e]=this.score;return this.pens&&(t=this.pens.s[0].filter(n=>n).length,e=this.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1}second(){if(this.ph==="half"){for(let t of this.P)t.fit=Math.min(1,t.fit+.06);this.halfN=1,this.clock=this.cfg.half,this.dir=[-1,1],this.setup("kickoff",1-this.first,0,0)}}start(){this.ph==="intro"&&(this.setup("kickoff",this.first,0,0),this.ev("whistle",0))}skip(){(this.ph==="replay"||this.ph==="goal"&&this.pt>1.5)&&this.afterGoal()}afterGoal(){this.pens||(this.setup("kickoff",1-this.scorT,0,0),this.clock>=this.cfg.half*(this.halfN+1)&&this.whistleHalf())}dead(t,e,n,s,r=1.25){if(this.ph==="play"){if(this.tr){this.tr.out=!0;return}this.ph="dead",this.pt=0,this.deadT=r,this.next=[t,e,n,s],this.shot=null;for(let a of this.P)a.kick=null,a.buf=null;this.own>=0&&t!=="penalty"&&(this.own=-1),this.hands=!1}}nextSet(){if(this.gone>=0){let r=this.P[this.gone];this.gone=-1,r.out=!0,r.yel=2;for(let a of this.H)this.capOf(a),a.c===r.i&&(a.c=a.team*11+a.cap);this.bench()}let[t,e,n,s]=this.next;if(this.clock>=this.cfg.half*(this.halfN+1)&&t!=="penalty"&&t!=="free"&&t!=="corner"){this.whistleHalf();return}this.setup(t,e,n,s)}celebrate(t){let e=this.P[this.scorer],n=this.scorT;for(let s of this.P){if(s.act==="fall"||s.act.startsWith("dive")||s.act==="slide"||s.act==="high"){this.anim1(s,t),s.vx*=.92,s.vz*=.92,this.integ(s,t);continue}if(s.team===n&&e&&s.k)if(s===e){this.pt<.5&&(s.act="");let r=this.b.x>0?47:-47,a=(s.z>=0?1:-1)*30,o=V(r-s.x,a-s.z);if(this.pt<2.6&&o>3&&s.act!=="knees")this.steer(s,r,a,6.6,t);else{s.act!=="knees"&&s.act!=="win"&&(s.act=this.celK?"knees":"win",s.at=0,this.celK&&(s.h=Math.atan2(r-s.x,a-s.z)));let l=s.act==="knees"?.955:.85;s.vx*=l,s.vz*=l}}else V(e.x-s.x,e.z-s.z)>2.6+s.k*.22?this.steer(s,e.x,e.z,6,t):(s.vx*=.85,s.vz*=.85,s.act||(s.act="win",s.at=this.r()),s.h=Math.atan2(e.x-s.x,e.z-s.z));else this.pt>.4&&s.act!=="sad"&&(s.act="sad",s.at=this.r()*2),s.vx*=.9,s.vz*=.9;this.integ(s,t),this.anim1(s,t)}this.apart()}anims(t){for(let e of this.P)e.vx*=.9,e.vz*=.9,this.anim1(e,t)}anim1(t,e){if(!t.act)return;t.at+=e;let n=t.act.replace(/M$/,""),s=wp[n];if(s&&t.at>=s){if(n.startsWith("dive")){let r=(t.act.endsWith("M")?-1:1)*1.05;t.x+=Math.cos(t.h)*r,t.z-=Math.sin(t.h)*r}t.act="",t.at=0}}steer(t,e,n,s,r){let a=e-t.x,o=n-t.z,l=V(a,o)||1,c=Math.min(s,l*3);this.accel(t,a/l*c,o/l*c,r)}accel(t,e,n,s){let r=V(t.vx,t.vz),a=V(e,n),o=t.ctl,l=r>1&&a>.3?1-(t.vx*e+t.vz*n)/(r*a):0,c=(a<.3?o?17:12:o?(a<5.5?17:12-r*.5)+Math.min(1,l)*(a<5.5?4:13):10.5-r*.4+Math.min(1,l)*5)*s,f=e-t.vx,h=n-t.vz,u=V(f,h),d=Math.min(c,u*(o?16:8)*s);u>d&&(f*=d/u,h*=d/u),t.vx+=f,t.vz+=h}integ(t,e){t.x+=t.vx*e,t.z+=t.vz*e,t.x=At(t.x,-dt-4,dt+4),t.z=At(t.z,-ze-3.6,ze+3.6)}face(t,e,n,s=11){let r=Ze(e-t.h);t.h=Ze(t.h+At(r,-s*n,s*n))}humans(t){let e=this.b,n=this.own>=0?this.P[this.own]:null;for(let s of this.H){s.sw-=t;let r=this.P[s.c],a=n&&n.team===s.team;if(a&&n.i!==s.c&&!this.human(n.i)&&!(n.k===0&&this.hands&&this.H.some(p=>p!==s&&p.team===s.team&&p.c===n.i))){let p=this.H.find(v=>v!==s&&v.team===s.team);(!p||V(r.x-n.x,r.z-n.z)<=V(this.P[p.c].x-n.x,this.P[p.c].z-n.z))&&(s.c=n.i,r=n)}if(!a&&r.k===0&&this.own!==r.i&&(s.c=this.free(s,e.x,e.z),r=this.P[s.c]),!a&&s.sw<0&&!this.shot){let p=V(r.x-e.x,r.z-e.z),v=this.P[this.free(s,e.x,e.z)],g=V(v.x-e.x,v.z-e.z);v!==r&&this.rcv!==r.i&&p>g+7&&!s.pr&&(s.c=v.i,s.sw=1.2,r=v)}let o=V(s.x,s.z);s.idle=o<.15&&!s.pr&&!s.s&&!s.q.length&&!r.kick?s.idle+t:0,s.auto=s.idle>.7&&this.ph==="play"&&!this.tr&&!this.hands;for(let p of s.q)this.command(s,this.P[s.c],p);if(s.q.length=0,r=this.P[s.c],r.busy>0||r.act==="slide"||r.act==="fall")continue;let l=s.auto,c=this.top(r),f=this.own===r.i,h=o<.15?0:(s.s?c:4.9)*Math.min(1,o+.1)*(f?s.s?.96:.97:1),u=0,d=0;if(o>.15&&(u=s.x/o,d=s.z/o),this.hands&&f&&(h=0),r.th=null,!f&&this.own<0&&(this.rcv===r.i||this.chase[r.team]===r.i)){let p=this.rcv===r.i?this.recv(r,u*h,d*h):this.meet(r);if(p){let v=p[0]-r.x,g=p[1]-r.z,m=V(v,g),_=m>.1?(v*u+g*d)/m:1,y=this.rcv===r.i&&p[2]<2;if(o<.15||y||_>.3&&m>.5&&m<11){let M=o<.15||y?1:.5*Math.min(1,(12-m)/6),R=Math.min(c,m<.4?0:Math.max(p[2]<.5?2.4:0,m/Math.max(.15,p[2])*1.12));u=u*(1-M)+(m>.1?v/m:0)*M,d=d*(1-M)+(m>.1?g/m:0)*M;let S=V(u,d)||1;u/=S,d/=S,h=o<.15?R:Math.max(R,h),m<1&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}}}if(r.lunge>0&&(r.lunge-=t),!a&&n&&r.lunge>0&&V(e.x-r.x,e.z-r.z)<2.4){let p=e.x+n.vx*.12-r.x,v=e.z+n.vz*.12-r.z,g=V(p,v)||1;u=p/g,d=v/g,h=Math.min(c,3+g*4),r.want=1,r.th=Math.atan2(p,v)}else if(!a&&s.pr&&n){let p=-this.dir[r.team]*dt,v=p-n.x,g=-n.z,m=V(v,g)||1,_=V(n.x-r.x,n.z-r.z),y=_>3.5?1.5:.6,M=e.x+n.vx*.22+v/m*y,R=e.z+n.vz*.22+g/m*y,S=M-r.x,x=R-r.z,b=V(S,x)||1,L=o<.15?1:.75;s.pr>1&&(r.stam=Math.max(0,r.stam-t*.02)),u=u*(1-L)+S/b*L,d=d*(1-L)+x/b*L,h=Math.min(c,Math.max(b*4,_>2.5?c:4)),r.want=1,_<3&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}else if(r.want=0,s.idle>.3&&this.ph==="play"&&!f&&this.rcv!==r.i&&this.chase[r.team]!==r.i&&r.gx!==void 0){let p=r.gx,v=r.gz,g=5.4;if(!a&&n&&n.k&&V(n.x-r.x,n.z-r.z)<14){let M=-this.dir[r.team]*dt,R=M-n.x,S=-n.z,x=V(R,S)||1;p=n.x+n.vx*.3+R/x*2.6,v=n.z+n.vz*.3+S/x*2.6,g=Math.min(c,6.6),r.th=Math.atan2(e.x-r.x,e.z-r.z)}let m=p-r.x,_=v-r.z,y=V(m,_)||1;u=m/y,d=_/y,h=y<.5?0:Math.min(g,.8+y*1.1)}if(f&&!this.hands){if((s.at=(s.at||0)-t)<=0){s.at=.1;let p=this.pick(r,o>.2?Math.atan2(s.x,s.z):r.h,10,!1);s.aim=p?p.i:-1;let v=V(this.dir[r.team]*dt-r.x,r.z);s.gz=v<34?this.aimShot(r,s.x,s.z):null,s.gs=v<34?this.spread(r,.5).s:0}}else s.gz=null,s.aim=this.rcv>=0&&this.P[this.rcv].team===s.team?this.rcv:-1;if(l){r.ctl=0;continue}s.s&&h>6&&(r.stam=Math.max(0,r.stam-t*.035)),r.wx=u*h,r.wz=d*h,r.ctl=1}}command(t,e,n){let[,s,r=0]=n,a=this.b,o=this.own===e.i,l=o||this.own>=0&&this.P[this.own].team===t.team||this.own<0&&(this.rcv>=0?this.P[this.rcv].team===t.team:this.poss===t.team);if(s==="W"){if(this.own===e.i)return;let c=null,f=1e9;for(let h of this.P){if(h.team!==t.team||h.k===0||h.i===t.c||this.human(h.i)||h.act==="fall")continue;let u=-this.dir[h.team]*dt,d=V(h.x-a.x,h.z-a.z)-(Math.abs(h.x-u)<Math.abs(a.x-u)?3:0)+(h.i===t.prev&&t.sw>0?8:0);d<f&&(f=d,c=h)}c&&(t.prev=t.c,t.c=c.i,t.sw=1.6);return}if(s==="L"){e.busy<=0&&!e.act&&!o&&this.slide(e,t);return}if(s==="K"){o&&!this.hands&&e.busy<=0&&!e.kick&&this.skill(e,r>8?null:r);return}if(s==="G"){!o&&e.busy<=0&&!e.act&&(e.lunge=.38);return}if(o){if(e.kick||e.busy>0)return;this.humanKick(t,e,s,r);return}(l||V(e.x-a.x,e.z-a.z)<7)&&(e.buf={t:s,pw:r,x:t.x,z:t.z,at:this.t,h:t})}skill(t,e){if(this.t<(t.skT||0)||t.stam<.06)return!1;let n=this.b,s=e===null?0:Ze(e-t.h),r=V(t.vx,t.vz);if(t.skT=this.t+1.6,t.stam=Math.max(0,t.stam-.07),e!==null&&Math.abs(s)<.6)return n.vx=Math.sin(e)*12.5,n.vz=Math.cos(e)*12.5,this.own=-1,t.noball=.28,this.rcv=t.i,t.boost=.9,t.tc=null,this.pathT=-1,this.ev("touch",t.i),!0;let a=e===null?"spin":Math.abs(s)>2.3?"drag":s>0?"step":"stepM",o=Da[a],l=a==="spin"?t.h:a==="drag"?e:t.h+Math.sign(s)*Math.min(1.25,Math.abs(s)),c=a==="spin"?At(r,3.6,5.4):a==="drag"?3.2:At(r,4.2,6.2),f=a==="spin"?(this.r()<.5?-1:1)*.55:0;t.sk={k:a,t:0,T:o,h0:t.h,a:l,vx:t.vx,vz:t.vz,ex:Math.sin(l)*c,ez:Math.cos(l)*c,px:Math.cos(t.h)*f,pz:-Math.sin(t.h)*f},t.busy=o,t.act=a,t.at=0,t.th=null;let h=t.sk,u=t.x+(h.vx+h.ex)/2*o+h.px,d=t.z+(h.vz+h.ez)/2*o+h.pz;t.tc={sk:1,t:0,T:o,f:0,x0:n.x,z0:n.z,x1:u+Math.sin(l)*.5,z1:d+Math.cos(l)*.5,wx:h.ex,wz:h.ez};for(let p of this.P)if(p.team!==t.team&&p.k&&!p.act){let v=V(p.x-t.x,p.z-t.z);if(v<2.7&&v>.7&&Math.abs(Ze(Math.atan2(p.x-t.x,p.z-t.z)-h.h0))<1.2){let g=this.aiTeam(p.team)?this.diff(p.team).tackle:.5;this.r()>g*(v<1.1||v>2.3?1.5:.95)&&(p.cool=Math.max(p.cool,.7),p.busy=Math.max(p.busy,.3))}}return this.ev("skill",t.i),!0}humanKick(t,e,n,s){let r=t.x,a=t.z,o=V(r,a),l=o>.2?Math.atan2(r,a):e.h,c=this.dir[e.team];if(this.hands&&"SFHOU".includes(n)){this.loft(e,e.x+Math.sin(l)*1+c*48,At(e.z+Math.cos(l)*18,-28,28),-1);return}if(n==="S"||n==="F"||n==="H"){if(V(c*dt-e.x,e.z)>48||e.x*c<0){let p=e.x*c<0&&Math.sin(l)*c<.25?Math.atan2(c,At(a,-.7,.7)):l,v=e.x*c<0?32+s*24:24+s*26;this.loft(e,e.x+Math.sin(p)*v,At(e.z+Math.cos(p)*v,-30,30),-1);return}this.shoot(e,this.aimShot(e,r,a),s,!1,n);return}let f=e.x*c,h=f>30&&Math.abs(e.z)>14;if(n==="O"||n==="P"&&h&&s>.45){if(n==="O"&&(s=Math.max(s,.15)),h){this.cross(e,s);return}let d=this.pick(e,l,20+s*28,!0);d?this.loft(e,d.x+d.vx*1,d.z+d.vz*1,d.i):this.loft(e,e.x+Math.sin(l)*(18+s*26),e.z+Math.cos(l)*(18+s*26),-1);return}if(n==="T"||n==="U"){this.through(e,l,s,n==="U");return}let u=this.pick(e,l,10+s*26,!1);if(u)this.pass(e,u,0);else{let d=10+s*18;this.ground(e,e.x+Math.sin(l)*d,e.z+Math.cos(l)*d,-1,3)}}aimShot(t,e,n){if(Math.abs(n)>.3)return Math.sign(n)*(.62+.38*At((Math.abs(n)-.3)/.45,0,1));let s=this.P[(1-t.team)*11],r=this.dir[t.team]*dt,a=(s.x-t.x)/(r-t.x||1);return t.z+(s.z-t.z)/(a||1)>0?-.9:.9}safe(t,e,n,s,r){let a=s-e,o=r-n,l=V(a,o)||1,c=hc(l),f=3;for(let h of this.P){if(h.team===t||h.act==="fall")continue;let u=h.x+h.vx*.2,d=h.z+h.vz*.2;if(V(u-e-a*.5,d-n-o*.5)>l*.5+14)continue;let p=Math.max(4,Math.min(9,Math.ceil(l/3)));for(let v=1;v<=p;v++){let g=v/p,m=Math.max(0,V(e+a*g-u,n+o*g-d)-.6)/6.4+.13-(c-hc(l*(1-g)));m<f&&(f=m)}}return f}pick(t,e,n,s){let r=null,a=1e9;for(let o of this.P){if(o.team!==t.team||o===t||o.act==="fall"||o.k===0&&Math.abs(o.x-t.x)>25)continue;let l=o.x+o.vx*.35-t.x,c=o.z+o.vz*.35-t.z,f=V(l,c);if(f<2.5||f>62)continue;let h=Math.abs(Ze(Math.atan2(l,c)-e));if(h>(f<9?1:.75))continue;let u=9;for(let v of this.P)v.team!==t.team&&v.act!=="fall"&&(u=Math.min(u,V(v.x-o.x,v.z-o.z)));let d=s?1:this.safe(t.team,t.x,t.z,o.x+o.vx*.4,o.z+o.vz*.4),p=h*22+Math.abs(f-n)*(s?.8:.3)-(this.human(o.i)?3:0)+(this.isOff(o)?16:0)+(o.k===0?14:0)+(s?0:At(.3-d,0,.8)*20)+Math.max(0,3-u)*1.5;p<a&&(a=p,r=o)}return r}begin(t,e,n,s){let r=t.foot<0?"M":"";if(this.hands&&(this.hands=!1),t.act=e+r,t.at=Math.max(0,Cr[e]-n),t.kp=null,oc[e]&&this.own===t.i){let a=this.b,o=t.th===null||t.th===void 0?t.h:t.th,l=Math.min(.45,V(a.vx,a.vz)*n*.5),c=V(a.vx,a.vz)||1,f=a.x+a.vx/c*l,h=a.z+a.vz/c*l,u=t.foot<0?1:-1,d=Math.sin(o),p=Math.cos(o),[v,g]=oc[e],m=f-d*g-p*v*u,_=h-p*g+d*v*u,y=V(m-t.x,_-t.z);y/n>6.2&&(n+=Math.min(.16,y/6.2-n),t.at=Math.max(0,Cr[e]-n)),t.kp=[m,_,f,h]}t.kick={t:n,fn:s},t.busy=n+(e==="shot"?.34:.16),t.buf=null}err(t,e){let n=0;for(let a of this.P)if(a.team!==t.team){let o=V(a.x-t.x,a.z-t.z);o<2.6&&(n+=(2.6-o)/2.6)}let s=this.aiTeam(t.team)?this.diff(t.team).pass*1.75:.36;return(this.r()+this.r()+this.r()-1.5)/1.5*e*s*(1.35-t.pa)*(1+Math.min(1.5,n)*.7)}pass(t,e,n=0){this.faceTo(t,e.x,e.z),this.begin(t,"pass",.11,()=>{let s=e.x,r=e.z,a=0;for(let o=0;o<3;o++){let l=V(s-this.b.x,r-this.b.z);a=l/(fc(l,uc)*.84),s=At(e.x+e.vx*a*.8,-dt+1,dt-1),r=At(e.z+e.vz*a*.8,-ze+1,ze-1)}this.rollTo(t,s,r,e.i,uc)})}ground(t,e,n,s,r){this.faceTo(t,e,n),this.begin(t,"pass",.11,()=>this.rollTo(t,e,n,s,r))}rollTo(t,e,n,s,r){let a=this.b,o=e-a.x,l=n-a.z,c=V(o,l)||1,f=fc(c,r),h=Math.atan2(o,l)+this.err(t,.11);this.launch(t,{vx:Math.sin(h)*f,vy:c>16?.9:.2,vz:Math.cos(h)*f,cur:0},"pass",s),this.rx=a.x+Math.sin(h)*c,this.rz=a.z+Math.cos(h)*c}space(t,e,n){let s=this.dir[t.team],r=null;for(let a of[5,8,11,15,19]){let o=e.x+s*a,l=e.z+e.vz*.4-Math.sign(e.z)*(Math.abs(e.z)>12?a*.18:0);if(o*s>dt-6||Math.abs(l)>ze-2)continue;let c=V(o-t.x,l-t.z);if(c>46)break;let f=.11+Math.max(0,hc(c)*.92),h=Math.max(f,V(o-e.x,l-e.z)/7.1+.1),u=9;for(let g of this.P)g.team!==t.team&&g.act!=="fall"&&(u=Math.min(u,Math.max(0,V(o-g.x-g.vx*.3,l-g.z-g.vz*.3)-.8)/6.7+.3-h));let d=this.safe(t.team,t.x,t.z,o,l),p=Math.min(u,d+.15),v=Math.min(p,.5)-Math.abs(a-n)*.02;(!r||v>r.w)&&(r={x:o,z:l,v:p,w:v,L:a})}return r}through(t,e,n,s){let r=null,a=1e9,o=this.dir[t.team];for(let p of this.P){if(p.team!==t.team||p===t||p.k===0||p.act==="fall")continue;let v=8+n*10,g=p.x+o*v,m=p.z,_=g-t.x,y=m-t.z,M=V(_,y),R=Math.abs(Ze(Math.atan2(_,y)-e));if(R>.8||M>50)continue;let S=R*24+M*.15-p.x*o*.12+(this.isOff(p)?10:0);S<a&&(a=S,r=p)}if(!r){let p=14+n*16;this.ground(t,t.x+Math.sin(e)*p,t.z+Math.cos(e)*p,-1,2);return}let l=r,c=6.5+n*11,f=this.space(t,l,c),h=f?f.x:At(l.x+o*c+l.vx*.3,-dt+3,Math.abs(l.z)<14?dt-11.5:dt-5),u=f?f.z:At(l.z+l.vz*.5,-ze+2,ze-2),d=0;for(let p of this.P)p.team!==t.team&&this.lane(t.x,t.z,h,u,p.x,p.z)<1.4&&d++;l.run=2.2,s||d>0&&V(h-t.x,u-t.z)>20?this.loft(t,h,u,l.i):this.ground(t,h,u,l.i,2.6)}loft(t,e,n,s){this.faceTo(t,e,n),e=At(e,-dt+1.5,dt-1.5),n=At(n,-ze+1.5,ze-1.5),this.begin(t,"drive",.2,()=>{let r=this.b,a=V(e-r.x,n-r.z),o=this.err(t,.1),l=.62+a*.031,c=Math.cos(o),f=Math.sin(o),h=e-r.x,u=n-r.z,d=r.x+h*c+u*f,p=r.z+u*c-h*f;this.launch(t,Ai(r,d,.3,p,l),"loft",s),this.rx=d,this.rz=p})}cross(t,e){let n=this.dir[t.team],s=null,r=-1e9;for(let l of this.P){if(l.team!==t.team||l===t||l.k===0)continue;let c=l.x*n;if(c<32||Math.abs(l.z)>13)continue;let f=9;for(let u of this.P)u.team!==t.team&&u.k&&(f=Math.min(f,V(u.x-l.x,u.z-l.z)));let h=f+(c-34)*.25+(this.human(l.i)?4:0);h>r&&(r=h,s=l)}let a=s?At((s.x+s.vx*1)*n,36,dt-5.6)*n:n*(dt-9),o=s?At(s.z+s.vz*.8,-8,8):-Math.sign(t.z)*(2+e*4);this.faceTo(t,a,o),this.begin(t,"drive",.2,()=>{let l=this.b,c=V(a-l.x,o-l.z),f=this.err(t,2.2);this.launch(t,Ai(l,a+f*.6,1.75,o+f,.62+c*.027,0),"cross",s?s.i:-1),this.rx=a,this.rz=o})}shoot(t,e,n,s,r){let a=this.dir[t.team],o=this.b,l=V(a*dt-t.x,t.z);this.faceTo(t,a*dt,0);let c=()=>{let f=this.P[(1-t.team)*11],h=e;h===null&&(h=f.z>0?-.86:.86);let u=this.aiTeam(t.team),d=u?this.diff(t.team).shot:.92,p=this.duoOn&&!u&&this.duo>=1,v=()=>(this.r()+this.r()+this.r()-1.5)/1.5,g=this.spread(t,n,r,s,p),m=g.s*3,y=h*(si-.62)*(r==="H"?.75:1)+v()*m,M=(s?.5+this.r()*1.2:r==="F"?.45+n*1.25:r==="H"?1+n*.9:.25+Math.pow(n,1.4)*1.5)+v()*m*.5+(s||r||p?0:Math.max(0,n-.85)*l*.11);M=Math.max(.12,M);let R=r==="H"?11.5+l*.16:r==="F"?17.5+n*5+t.sh*1.5:s?12+t.jm*3:(17+n*11.5+t.sh*4)*(p?1.15:1),S=r==="F"&&l>9?(h>0?1:-1)*a*.5:s||r==="H"||l<13?0:(h>0?1:-1)*a*(p?.5:.2)*(n<.75?1:.4),x=Ai(o,a*dt,M,y,V(a*dt-o.x,y-o.z)/R,S);this.stats[t.team].shots++,this.launch(t,x,p?"duo":"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:y,y:M,on:Math.abs(y)<si&&M<Rr,duo:p,done:!1,d0:l,why:g.why,scr:g.scr,react:this.diff(1-t.team)&&(this.aiTeam(1-t.team)?this.diff(1-t.team).react:u?.2:.3),e:v()},this.shot.on&&this.stats[t.team].on++,p&&(this.duo=0,this.duoOn=!1,this.duoFx=1.6)};s?c():this.begin(t,"shot",.19,c)}spread(t,e,n,s,r){let a=this.dir[t.team],o=this.b,l=V(a*dt-o.x,o.z),c=this.aiTeam(t.team),f=c?this.diff(t.team).shot:.95,h=0,u=0;for(let M of this.P)if(M.team!==t.team&&M.k&&!M.out){let R=V(M.x-t.x,M.z-t.z);R<2.2&&(h+=(2.2-R)/2.2),R>1&&M.act!=="fall"&&this.lane(o.x,o.z,a*dt,0,M.x,M.z)<.8&&u++}h=Math.min(1.4,h);let d=s?0:Math.max(0,Math.abs(Ze(Math.atan2(a*dt-t.x,-t.z)-t.h))-.5),p=Math.max(0,V(t.vx,t.vz)-5.5)*.1,v=t.sh*(.85+.15*t.fit),g=Math.pow(Math.max(0,(l-18)/12),1.4)*.85,m=Math.max(0,e-.8)*2.6,_=r?.4:f*(1+h*.6+d*.45+p)*(1+g)*(1+m)*(n==="F"?.78:s?1.7:1),y=g>.55?1:m>.3?2:h>.45?3:d>.6?4:v<.35?5:0;return{s:.046*(1.72-v)*_*l,why:y,scr:Math.min(2,u)}}launch(t,e,n,s){let r=this.b;Object.assign(r,{vx:e.vx,vy:e.vy,vz:e.vz,cur:e.cur||0}),r.y<En+.03&&(r.y=En+.03),this.own=-1,this.hands=!1,t.noball=.42,this.last=t.team,this.lastP=t.i,this.rcv=s,this.pathT=-1;let a=n!=="shot"&&n!=="duo"&&n!=="clear"&&n!=="touch";if(this.lastK={by:t.i,team:t.team,type:n,to:s,t:this.t,done:!a},a&&this.stats[t.team].pass++,this.off=null,a&&this.kind0!=="throw"&&this.kind0!=="corner"&&this.kind0!=="goalkick"){let l=[];for(let c of this.P)c.team===t.team&&c!==t&&this.isOff(c)&&l.push(c.i);l.length&&(this.off=l)}this.kind0=null,this.ev(n==="shot"||n==="duo"?n:n==="pass"?"pass":"kick",t.i);let o=this.human(t.i);o&&s>=0&&!this.human(s)&&(o.c=s,o.sw=.6)}isOff(t){if(this.tr)return!1;let e=this.dir[t.team],n=t.x*e;if(n<.5||n<this.b.x*e+.2)return!1;let s=-99,r=-99;for(let a of this.P)if(a.team!==t.team){let o=a.x*e;o>s?(r=s,s=o):o>r&&(r=o)}return n>r+.35}faceTo(t,e,n){t.th=Math.atan2(e-t.x,n-t.z)}kicks(t){for(let e of this.P)if(e.busy>0&&(e.busy-=t),e.noball>0&&(e.noball-=t),e.cool>0&&(e.cool-=t),e.boost>0&&(e.boost-=t),e.run>0&&(e.run-=t),e.wall>0&&(e.wall-=t),e.kick&&(e.kick.t-=t,e.th!==null&&e.th!==void 0&&this.face(e,e.th,t,Math.max(13,Math.abs(Ze(e.th-e.h))/Math.max(.05,e.kick.t))),e.kick.t<=0)){let n=e.kick;e.kick=null,this.own===e.i&&n.fn()}}slide(t,e){let n=this.b,s=e?V(e.x,e.z):0,r=.3,a=Math.atan2(n.x+n.vx*r-t.x,n.z+n.vz*r-t.z);if(s>.3){let l=Math.atan2(e.x,e.z);a=Math.abs(Ze(a-l))<.9?a:l}t.h=a,t.act="slide",t.at=0,t.busy=1.5,t.sl={hit:!1,foul:!1};let o=Math.max(7.6,Math.min(9,V(t.vx,t.vz)+1.5));t.vx=Math.sin(a)*o,t.vz=Math.cos(a)*o,this.ev("slide",t.i)}predict(){if(this.t-this.pathT<.1&&this.pathT>=0)return;this.pathT=this.t;let t={...this.b};this.path.length=0;for(let e=0;e<=50;e++){this.path.push([t.x,t.y,t.z]);for(let n=0;n<4;n++)zs(t,.02)}for(let e of this.P)e.mt=null}meet(t){if(this.own>=0)return null;if((this.pathT<0||!this.path.length)&&this.predict(),t.mt&&t.mt[3]===this.pathT)return t.mt;let e=this.top(t)*.93,n=this.path,s=null;for(let r=0;r<n.length;r++){let[a,o,l]=n[r],c=r*.08;if(o>(t.k===0?2.3:1.7))continue;if(Math.abs(a)>dt+1||Math.abs(l)>ze+1)break;if(Math.max(0,V(a-t.x-t.vx*.12,l-t.z-t.vz*.12)-.42)<=e*Math.max(0,c-.22)+.15){s=[a,l,c,this.pathT,o];break}}if(!s){let r=n[n.length-1];s=[At(r[0],-dt,dt),At(r[2],-ze,ze),4+V(r[0]-t.x,r[2]-t.z)/e,this.pathT,0]}return t.mt=s}recv(t,e,n){let s=this.meet(t);if(!s||s[4]>.6)return s;let r=this.path,a=this.top(t)*.9,o=s,l=1e9,c=this.P.filter(f=>f.team!==t.team&&f.act!=="fall");for(let f=Math.max(0,Math.floor(s[2]/.08));f<r.length;f++){let[h,u,d]=r[f],p=f*.08;if(Math.abs(h)>dt-1||Math.abs(d)>ze-1||p>s[2]+1.8)break;if(u>.6)continue;let v=!0;for(let _ of c)if(V(h-_.x-_.vx*.3,d-_.z-_.vz*.3)-1<7*Math.max(0,p-.1)+.3){v=!1;break}if(!v)break;if(V(h-t.x,d-t.z)-.5>a*p)continue;let m=V(h-t.x-e*p,d-t.z-n*p)+p*.5;m<l&&(l=m,o=[h,d,p,s[3],u])}return o}lane(t,e,n,s,r,a){let o=n-t,l=s-e,c=o*o+l*l||1,f=At(((r-t)*o+(a-e)*l)/c,0,1);return V(t+o*f-r,e+l*f-a)+(f<.04?3:0)-f*1.2}brains(t){let e=this.b,n=this.P,s=this.own>=0?n[this.own]:null;if(this.own<0){this.predict();for(let r of[0,1]){let a=1e9,o=-1;for(let l of n)if(l.team===r&&l.act!=="fall"&&l.act!=="slide"&&(l.k||Math.abs(e.x+this.dir[r]*dt)<17)){let c=this.meet(l)[2]+(l.i===this.rcv?-.25:0)+(l.k===0?.15:0);c<a&&(a=c,o=l.i)}this.chase[r]=o,this["ct"+r]=a}}else this.chase=[-1,-1];if(s&&(this.poss=s.team),!this.mk||this.t-this.mk>.2){this.mk=this.t;for(let r of[0,1])this.plan(r,s)}for(let r of n){if(r.k===0){this.keeper(r,t);continue}{let p=this.human(r.i);if(p&&this.ph==="play"&&!p.auto)continue}if(r.ctl=0,r.want=0,this.ph==="set"&&r.i===this.taker){r.wx=r.wz=0;continue}if(r.busy>0||r.act==="slide"||r.act==="fall"){r.wx=r.wz=0;continue}let a=this.aiTeam(r.team)?this.diff(r.team):lc[2],o=this.top(r);if(s===r){this.carry(r,a,t,o);continue}if(this.own<0&&this.ph==="play"&&this.chase[r.team]===r.i&&!(this.rcv>=0&&this.rcv!==r.i&&n[this.rcv].team===r.team&&this.human(this.rcv))){let p=this.rcv===r.i?this.recv(r,r.run>0?this.dir[r.team]*5:0,0):this.meet(r),v=p[0]-r.x,g=p[1]-r.z,m=V(v,g)||1,_=p[2]>.5&&m<1.2,y=this.lastK;if(y&&y.team!==r.team&&this.t-y.t<a.react*2.2&&m>1.5)continue;let M=m<.25?0:Math.min(o,_?3:Math.max(4.5,m/Math.max(.12,p[2]-.05)*1.1));r.wx=v/m*M,r.wz=g/m*M,r.th=m<2?Math.atan2(e.x-r.x,e.z-r.z):null;continue}let l=r.gx,c=r.gz,f;if(r.press&&s){let p=-this.dir[r.team]*dt,v=p-s.x,g=-s.z,m=V(v,g)||1,_=r.press===1?.55:4.2;l=e.x+s.vx*.3+v/m*_,c=e.z+s.vz*.3+g/m*_,r.want=r.press===1?1:0}let h=l-r.x,u=c-r.z,d=V(h,u)||1;if(f=d<.6?0:r.hard>this.t&&r.press?Math.min(o,5+d*1.6):r.press===1?Math.min(o,s&&V(s.x-r.x,s.z-r.z)<2.2?Math.max(3.6,V(s.vx,s.vz)+1.2):9,3.5+d*1.6):r.run>0?o*.98:d>7?o*.9:Math.min(5.6,1.1+d*.85),r.wx=h/d*f,r.wz=u/d*f,r.th=d<3&&!r.run&&(f<.7||V(e.x-r.x,e.z-r.z)<9)||r.press===1&&d<2.5?Math.atan2(e.x-r.x,e.z-r.z):null,r.press===1&&s&&r.want&&this.aiTeam(r.team)&&r.cool<=0&&!r.act){let p=V(e.x-r.x,e.z-r.z);p<2.6&&p>1.3&&this.r()<t*.16*a.bold&&s.k&&(this.slide(r,null),r.cool=4)}}}plan(t,e){let n=this.P,s=this.b,r=this.dir[t],a=this.poss===t,o=this.aiTeam(t)?this.diff(t):lc[2],l=n.filter(d=>d.team===t&&d.k),c=n.filter(d=>d.team!==t);for(let d of l)d.press=0;let f=this.lineX(t),h=0,u=99;for(let d of l)d.run>0&&h++;if(e)for(let d of c)u=Math.min(u,V(d.x-e.x,d.z-e.z));for(let d of l){let p=this.anchor(d,s.x,s.z,a),v=p[0]*r,g=p[1];if(a){if(d.run>0)v=Math.max(f-.9,s.x*r-1),g=d.z*.85,this.rcv===d.i&&(v=this.rx*r,g=this.rz);else{if(v=Math.min(v,Math.max(f-.9,s.x*r-1)),e&&e!==d){let m=Math.max(f-.9,s.x*r-1),_=-1e9,y=v,M=g;for(let R=-1;R<9;R++){let S=v,x=g;if(R<0){if(d.sx===void 0||(S=d.sx,x=d.sz,V(S-v,x-g)>6))continue}else if(R){let P=R*Math.PI/4;S+=Math.sin(P)*4,x+=Math.cos(P)*4}if(S=Math.min(S,m),Math.abs(x)>ze-1.5)continue;let b=V(e.x-S*r,e.z-x),L=9;for(let P of c)P.k&&(L=Math.min(L,V(P.x-S*r,P.z-x)));for(let P of l)P!==d&&(L=Math.min(L,V(P.x-S*r,P.z-x)*.8+1));let T=Math.min(L,7)*.28-V(S-v,x-g)*.16+(R<0?.55:0)-Math.max(0,9-b)*.35;b>9&&b<19&&(T+=.45),b<28&&(T+=At(this.safe(t,s.x,s.z,S*r,x),-.3,.5)*2.2),T>_&&(_=T,y=S,M=x)}v=y,g=M,d.sx=y,d.sz=M}e&&h<2&&u>1.4&&this.t>(this["rn"+t]||0)&&(d.role==="F"||d.role==="M"&&d.k>5)&&d.x*r>f-14&&d.x*r<f&&s.x*r>-28&&s.x*r<f+4&&V(d.x-s.x,d.z-s.z)<34&&(d.run=1.9,h++,this["rn"+t]=this.t+2-o.bold*1.2)}if(s.x*r>30&&Math.abs(s.z)>13&&(d.k===9||d.k===7||d.k===6||(s.z>0?d.k===8:d.k===10))){let m={9:[8,-1.5],7:[13,3],6:[15,-4],8:[7,-5],10:[7,5]}[d.k];v=Math.min(dt-m[0],Math.max(f,s.x*r-1)),g=m[1]+Math.sin(this.t*.7+d.k)*2}}d.gx=At(v,-48,dt-3)*r,d.gz=At(g,-32.5,32.5)}if(!a){if(e){let g=-r*dt,m=l.filter(R=>(!this.human(R.i)||this.human(R.i).auto)&&R.act!=="fall").map(R=>[V(R.x-s.x-e.vx*.4,R.z-s.z-e.vz*.4)+(Math.abs(R.x-g)>Math.abs(s.x-g)+1?5:0),R]).sort((R,S)=>R[0]-S[0]),_=this.H.some(R=>R.team===t&&!R.auto&&V(n[R.c].x-s.x,n[R.c].z-s.z)<7),y=s.x*r>34&&!this.aiTeam(t)?0:1,M=this.H.some(R=>R.team===t&&R.pr>1);m[0]&&(y||M||m[0][0]<8)&&(m[0][1].press=M?1:_?2:1),M&&m[0]&&(m[0][1].hard=this.t+.4,m[1]&&m[1][0]<24&&(m[1][1].press=2,m[1][1].hard=this.t+.4)),m[1]&&m[1][0]<16&&o.press>1&&!M&&(m[1][1].press=2)}let d=new Set,p=-r*dt,v=c.filter(g=>g.k&&g!==e&&V(g.x-p,g.z)<36).sort((g,m)=>V(g.x-p,g.z)-V(m.x-p,m.z));for(let g of v.slice(0,6)){let m=null,_=8.5;for(let y of l){if(y.press||d.has(y.i)||y.role==="F"||this.human(y.i))continue;let M=V(y.gx-g.x,y.gz-g.z)*.6+V(y.x-g.x,y.z-g.z)*.4;M<_&&(_=M,m=y)}if(m){d.add(m.i);let y=p-g.x,M=-g.z,R=V(y,M)||1,S=1.3+Math.min(3,V(g.x-s.x,g.z-s.z)*.07),x=At(1.25-(V(g.x-p,g.z)-12)/24,.25,1),b=(this.aiTeam(t)?.35+o.mark:.8)*x;m.gx=m.gx*(1-b*.8)+(g.x+y/R*S+g.vx*.3)*b*.8,m.gz=m.gz*(1-b)+(g.z+M/R*S+g.vz*.3)*b}}}}lineX(t){let e=this.dir[t],n=-99,s=-99;for(let r of this.P)if(r.team!==t){let a=r.x*e;a>n?(s=n,n=a):a>s&&(s=a)}return Math.max(0,s)}carry(t,e,n,s){let r=!!this.human(t.i),a=this.b,o=this.dir[t.team],l=this.P;t.nx-=n;let c=t.x*o,f=V(dt-c,t.z),h=99,u=null;for(let v of l)if(v.team!==t.team){let g=V(v.x-t.x,v.z-t.z);g<h&&(h=g,u=v)}if(h<3&&t.nx>.14&&this.t-(t.gain||0)>.3&&(t.nx=Math.min(t.nx,.1+e.think*.3)),t.nx<=0&&!t.kick){t.nx=e.think*(.9+this.r()*.8),(t.hold===void 0||t.hold<this.t-6)&&(t.hold=this.t);let v=this.t-(t.gain||this.t);if(!r&&c>24&&f<29){let T=Math.abs(Math.atan2(si+t.z,dt-c)+Math.atan2(si-t.z,dt-c)),P=0;for(let I of l)I.team!==t.team&&I.k&&this.lane(t.x,t.z,o*dt,t.z*.2,I.x,I.z)<1.2&&P++;if(T*1.5+(f<12?.4:f<18?.2:0)-P*.16+(h<2?.08:0)+(t.sh-.6)*.2>.22+this.r()*.3*(1.6-e.bold)){this.shoot(t,this.r()<.75?null:this.r()*2-1,At(.4+f/60+this.r()*.2,0,.82),!1);return}}if(!r&&c>36&&Math.abs(t.z)>14&&(h<5||c>45)&&this.r()<.6){this.cross(t,.5);return}let g=null,m=-1e9;for(let T of l){if(T.team!==t.team||T===t||T.act==="fall")continue;let P=V(T.x-t.x,T.z-t.z);if(P<5||P>44||this.isOff(T)&&this.r()<.93)continue;let N=14;for(let H of l)H.team!==t.team&&(N=Math.min(N,V(H.x-T.x,H.z-T.z)));let I=this.safe(t.team,t.x,t.z,T.x+T.vx*.5,T.z+T.vz*.5)+(this.aiTeam(t.team)?(this.r()-.35)*.55*(1.45-e.bold):0),z=P>30||I<.06;if(z&&(P<18||N<4.5))continue;let k=z?1:1.6+I*5,O=T.x*o-c,B=O*(O<0?r?.085:.125:r?.11:.13)+Math.min(N,9)*.15+Math.min(k,4)*.16-P*.012-(T.k===0?1.1:0)-(z?2.5:0)+(T.x*o>30&&Math.abs(T.z)<16?1:0);B+=(this.r()-.5)*.8*(1.5-e.bold),B>m&&(m=B,g=[T,k,z])}let _=null;if(!r)for(let T of l)T.team===t.team&&T.run>.5&&T.k&&!this.isOff(T)&&T.x*o>c-4&&V(T.x-t.x,T.z-t.z)<34&&(_=T);let y=_&&v>.35?this.space(t,_,9):null;if(y&&y.v>-.07){let T=Math.atan2(_.x+o*10-t.x,_.z-t.z);this.through(t,T,this.r()*.3);return}let M=u?((t.x-u.x)*(u.vx-t.vx)+(t.z-u.z)*(u.vz-t.vz))/(h||1):0,R=h-At(M,0,6)*.35,S=R<3.6?At(1-R/3.6,0,1):0,x=(v<.5&&R>2.4?-1.1:0)+.25+S*1.9+Math.min(1.4,v*.4)-(c<-20?-.3:0);if(r&&v<2.2&&(g=null),g&&m+x>1.75+this.r()*.7){g[2]?this.loft(t,g[0].x+g[0].vx*.8,g[0].z+g[0].vz*.8,g[0].i):this.pass(t,g[0]);return}if(!r&&c<-34&&S>.4){this.loft(t,t.x+o*42,t.z*1.1+(this.r()-.5)*20,-1);return}let b=-1e9,L=0;for(let T=-4;T<=4;T++){let P=Math.atan2(o*(dt-c>8?dt-c:8),-t.z*(c>15?1:.25)),N=P+T*.38,I=Math.cos(T*.38)*2.1,z=t.x+Math.sin(N)*5,k=t.z+Math.cos(N)*5;(Math.abs(k)>ze-1.5||Math.abs(z)>dt-1.5)&&(I-=3);for(let O of l)if(O.team!==t.team){let B=this.lane(t.x,t.z,z,k,O.x+O.vx*.3,O.z+O.vz*.3);B<3&&(I-=(3-B)*.85)}I-=Math.abs(Ze(N-t.h))*.25,I+=this.r()*.3,I>b&&(b=I,L=N)}t.da=L,t.ds=h>5||h>2.4&&u&&(u.x-t.x)*Math.sin(L)+(u.z-t.z)*Math.cos(L)<0?s*.9:5}if(!r&&!t.kick&&(!t.act||t.act==="trap")&&e.bold>.85&&h<2.3&&h>1.1&&u&&this.t>(t.skT||0)+2.5&&Math.abs(Ze(Math.atan2(u.x-t.x,u.z-t.z)-t.h))<.8&&this.r()<n*1.3*e.bold&&this.skill(t,this.r()<.25?null:t.h+(this.lane(t.x,t.z,t.x+Math.sin(t.h+1)*5,t.z+Math.cos(t.h+1)*5,u.x,u.z)>this.lane(t.x,t.z,t.x+Math.sin(t.h-1)*5,t.z+Math.cos(t.h-1)*5,u.x,u.z)?1.1:-1.1))||t.kick)return;let d=t.da===void 0?Math.atan2(o,0):t.da,p=t.ds||5;t.wx=Math.sin(d)*p,t.wz=Math.cos(d)*p,t.th=null}keeper(t,e){let n=this.b,s=this.dir[t.team],r=-s*dt,a=this.P,o=this.own>=0?a[this.own]:null,l=this.aiTeam(t.team)?this.diff(t.team):{gk:1.2,react:.22,dive:1};if(t.th=Math.atan2(n.x-t.x,n.z-t.z),t.ctl=0,t.want=0,t.act.startsWith("dive")||t.act==="high"||t.act==="fall"){t.wx=t.dvx||0,t.wz=t.dvz||0,t.at>.5&&(t.wx=t.wz=0);return}if(this.ph==="set"&&t.i===this.taker){t.wx=t.wz=0;return}if(o===t){if(t.wx=t.wz=0,this.human(t.i)&&this.t-t.gain<5)return;if(!t.kick&&this.t-t.gain>1.3){let m=null,_=-9;for(let y of a)if(y.team===t.team&&y.k){let M=20;for(let x of a)x.team!==t.team&&(M=Math.min(M,V(x.x-y.x,x.z-y.z)));let R=V(y.x-t.x,y.z-t.z);if(R>34)continue;let S=Math.min(M,12)-R*.1+this.r()*2;S>_&&(_=S,m=y)}m&&_>5?this.pass(t,m):this.loft(t,t.x+s*46,(this.r()-.5)*36,-1)}return}let c=this.shot;if(c&&c.team!==t.team&&!c.done&&this.own<0){c.t+=e;let m=this.kind==="penalty",_=n.vx*s;if(!m&&_<-2){let y=(n.x-t.x)/-n.vx;t.wx=0,t.wz=0;let M=Math.min(l.react*(1.3-.5*t.rf)*(c.duo?1.5:1)+(c.scr||0)*.05,.05+c.d0*.0122),R=c.t<M;if(y<0||R&&y>.13){t.vx*=.8,t.vz*=.8;return}let S={...n};for(let P=Math.min(120,Math.round(y/.02));P>0;P--)zs(S,.02);let x={...S};for(let P=0;P<60&&Math.abs(x.x)<dt;P++)zs(x,.02);let b=S.z-t.z;if(Math.abs(x.z)>si+.9||x.y>Rr+.5){t.wz=At(b,-1.5,1.5);return}let L=Math.abs(r-t.x);if(S.y>2.3&&L>1.1&&y>.3){let N=V(r-t.x,x.z-t.z)||1;t.wx=(r+s*.7-t.x)/N*4.8,t.wz=(x.z-t.z)/N*4.8;return}let T=Math.abs(b);if(y>.5){t.wz=Math.sign(b)*Math.min(2.3+t.rf*1.2,T/Math.max(.15,y-.15)*1.1);return}if(T<.6){t.wz=At(b/Math.max(y,.1),-3,3),y<.24&&(S.y>1.75?(t.act="high",t.at=.1,t.dvx=0,t.dvz=b/Math.max(.1,y)):y<.16&&(t.act="gkcatch",t.at=0));return}y<.46||T>1.6?(this.dive(t,b,y,S.y),R&&T>At(1.44-c.d0*.04,.88,1.14)*(.75+.35*t.rf)*(.55+.5*l.dive)&&(t.at=.08,t.done=c)):t.wz=Math.sign(b)*3;return}}if(this.kind==="penalty"&&(this.ph==="set"||this.shot))return;let f=(m,_)=>Math.abs(m-r)<15.5&&Math.abs(_)<19;if(this.own<0&&this.chase[t.team]===t.i&&this.ph==="play"){let m=this.meet(t);if(f(m[0],m[1])&&m[2]<this["ct"+(1-t.team)]-.1){let _=V(m[0]-t.x,m[1]-t.z)||1,y=Math.min(this.top(t),_/Math.max(.1,m[2])*1.2+1);t.wx=(m[0]-t.x)/_*y,t.wz=(m[1]-t.z)/_*y;return}}let[h,u]=this.gkPos(t,n.x,n.z);if(o&&o.team!==t.team&&Math.abs(o.x-r)<19&&Math.abs(o.z)<17){let m=0;for(let _ of a)_.team===t.team&&_.k&&Math.abs(_.x-r)<Math.abs(o.x-r)&&this.lane(o.x,o.z,r,0,_.x,_.z)<2.2&&m++;if(o.kick){t.wx=t.wz=0;return}if(!m){let _=V(n.x-r,n.z),y=Math.min(_-3.4,_<15?5.2:3.4);if(y>1&&(h=r+(n.x-r)/_*y,u=n.z/_*y),V(n.x-t.x,n.z-t.z)<2.6&&!t.act&&t.cool<=0){let M=n.z-t.z;t.cool=1.6,this.r()<.6/l.gk&&this.dive(t,M,.25,.3)}}}let d=h-t.x,p=u-t.z,v=V(d,p)||1,g=v<.2?0:Math.min(v>2.5?5.6:3.3,v*3);t.wx=d/v*g,t.wz=p/v*g}dive(t,e,n,s){t.h=Math.atan2(this.dir[t.team],0);let r=Math.sin(t.h)*-1*1,a=-Math.sin(t.h),o=Math.sign(e)===Math.sign(a)?1:-1;t.act=o>0?"dive":"diveM",t.at=Math.max(0,.34-n),t.dy=s;let l=this.aiTeam(t.team)?this.diff(t.team).dive:1;t.rch=l*(.84+.22*t.rf);{let f=s<.62?"L":s>1.62?"H":"";f&&(t.act="dive"+f+(o>0?"":"M"))}let c=Math.abs(e)-1.25*t.rch;t.dvz=Math.sign(e)*At(c/Math.max(.2,n),-1.2,2.75*t.rch),t.dvx=0,t.busy=1.5,t.dz=Math.sign(e),this.ev("dive",t.i)}move(t,e,n){for(let s of this.P){if(s.ux=s.wx,s.uz=s.wz,this.anim1(s,t),e&&(s.wx=s.vx*.9,s.wz=s.vz*.9),n&&s.i===this.taker){s.vx=s.vz=0;continue}if(this.own===s.i&&!this.hands&&!s.kick&&this.ph==="play"&&!e){let a=this.b,o=a.x+a.vx*.12-s.x,l=a.z+a.vz*.12-s.z,c=V(o,l),f=V(s.wx||0,s.wz||0);if(c>.72){let h=Math.max(5.2,f),u=Math.min(1,(c-.72)*2.2)*(s.tc&&V((s.wx||0)-s.tc.wx,(s.wz||0)-s.tc.wz)<1.5?.3:.85);s.wx=(s.wx||0)*(1-u)+o/c*h*u,s.wz=(s.wz||0)*(1-u)+l/c*h*u}}if(s.sk){let a=s.sk;if(this.own!==s.i||e)s.sk=null;else{a.t+=t;let o=Math.min(1,a.t/a.T),l=o*o*(3-2*o);s.vx=a.vx+(a.ex-a.vx)*o+a.px/a.T,s.vz=a.vz+(a.ez-a.vz)*o+a.pz/a.T,s.h=Ze(a.h0+(a.k==="spin"?Math.sign(a.px*Math.cos(a.h0)-a.pz*Math.sin(a.h0))*-6.2832*l:Ze(a.a-a.h0)*l)),this.integ(s,t),o>=1&&(s.sk=null,s.vx=a.ex,s.vz=a.ez,s.act===a.k&&(s.act="",s.at=0));continue}}if(s.act==="slide"){let a=s.at<.75?.982:.86;s.vx*=a,s.vz*=a}else if(s.act==="fall")s.vx*=.93,s.vz*=.93;else if(s.act.startsWith("dive")||s.act==="high")s.vx=s.wx||0,s.vz=s.wz||0;else if(s.wall>0)s.vx=s.vz=0;else if(s.kick&&s.kp&&!n){let a=Math.max(un,s.kick.t),o=(s.kp[0]-s.x)/a,l=(s.kp[1]-s.z)/a,c=V(o,l)||1,f=Math.min(1,8/c),h=Math.min(1,t*22+(a<.08?1:0));s.vx+=(o*f-s.vx)*h,s.vz+=(l*f-s.vz)*h}else if(s.busy>0&&(s.kick||s.act))s.vx*=.955,s.vz*=.955;else{let a=s.boost>0?1.12:1;n&&this.kind!=="kickoff"?this.accel(s,(s.wx||0)*.5,(s.wz||0)*.5,t):n?s.vx=s.vz=0:this.accel(s,(s.wx||0)*a,(s.wz||0)*a,t)}if(this.integ(s,t),s.k===0){let a=dt-.25;s.x=At(s.x,-a,a)}let r=V(s.vx,s.vz);s.fit=Math.max(.35,s.fit-(e||n?0:t/(2*this.cfg.half)*(.12+r*.066)*(1.3-s.ph*.5))),s.stam=Math.min(1,s.stam+t*(r<5.5?.018+.016*s.fit:-.004)),!(s.act==="slide"||s.act==="fall"||s.act.startsWith("dive"))&&(s.th!==null&&s.th!==void 0&&(r<5.6||s.kick)?this.face(s,s.th,t,8):r>.6&&this.face(s,Math.atan2(s.vx,s.vz),t,11.5-r*.6))}this.apart(),this.bench()}apart(){let t=this.P;for(let e=0;e<22;e++)for(let n=e+1;n<22;n++){let s=t[e],r=t[n],a=r.x-s.x,o=r.z-s.z,l=a*a+o*o;if(l>.42||l<1e-6||s.act==="slide"||r.act==="slide"||s.act==="fall"||r.act==="fall"||s.wall>0&&r.wall>0)continue;let c=Math.sqrt(l),f=(.65-c)*.5,h=s.i===this.own?.35:.5;s.x-=a/c*f*h*2,s.z-=o/c*f*h*2,r.x+=a/c*f*(1-h)*2,r.z+=o/c*f*(1-h)*2}}touch(t){let e=this.b,n=V(t.ux||0,t.uz||0),s=V(t.vx,t.vz),r=Math.max(0,V(e.vx,e.vz)-s-7),a=n>6||s>6.4;t.gp===void 0&&(t.gp=.97);let o=Math.abs((t.gp-.97+1.5)%1-.5)<.25?0:1,l,c,f,h,u={x:t.x,z:t.z,vx:t.vx,vz:t.vz,ctl:t.ctl};if(n<.6&&s<1.6){l=.2+Math.min(.15,r*.02),c=.6,f=.4,h=o?-.09:.09;let v=Math.round(l/un);for(let g=0;g<v;g++)this.accel(u,0,0,un),u.x+=u.vx*un,u.z+=u.vz*un;u.h=t.th!==null&&t.th!==void 0?t.th:t.h}else{let v=Ia(Math.max(s,n*.75));t.gp=o?.46:.97;let g=a?o:1-o,m=((g?.46:.97)-t.gp+1)%1;m<.3&&(m+=1),l=Math.min(a?.46:.5,m/v),c=a?.6:.35,f=(a?.4+(1-t.dr)*.36:.38+(1-t.dr)*.1)+Math.min(.45,r*.04),h=g?-.1:.1;let _=Math.round(l/un);for(let y=0;y<_;y++)this.accel(u,t.ux||0,t.uz||0,un),u.x+=u.vx*un,u.z+=u.vz*un;u.h=V(u.vx,u.vz)>.5?Math.atan2(u.vx,u.vz):Math.atan2(t.ux,t.uz)}let d=Math.sin(u.h),p=Math.cos(u.h);t.tc={t:0,T:l,f:c,x0:e.x,z0:e.z,x1:u.x+d*f+p*h,z1:u.z+p*f-d*h,wx:t.ux||0,wz:t.uz||0,spr:a}}dribble(t,e){let n=this.b,s=t.tc;if(t.gp=((t.gp===void 0?.97:t.gp)+e*Ia(V(t.vx,t.vz)))%1,!s||t.kick&&!s.k)if(t.kick){let a=Math.max(.05,t.kick.t),o=t.th===null||t.th===void 0?t.h:t.th,l=(1-Math.pow(.955,a*60))/2.76;s=t.tc={k:1,t:0,T:a,f:0,x0:n.x,z0:n.z,x1:t.kp?t.kp[2]:t.x+t.vx*l+Math.sin(o)*.46,z1:t.kp?t.kp[3]:t.z+t.vz*l+Math.cos(o)*.46}}else this.touch(t),s=t.tc;!t.kick&&s.k&&(this.touch(t),s=t.tc);let r=V(n.x-t.x,n.z-t.z);if(!s.k&&!t.sk&&s.t>.08&&r<(s.spr?1:.82)){let a=t.ux||0,o=t.uz||0,l=V(s.wx,s.wz),c=V(a,o);(Math.abs(c-l)>1.8||c>.6&&l>.6&&Math.abs(Ze(Math.atan2(a,o)-Math.atan2(s.wx,s.wz)))>.4)&&(this.touch(t),s=t.tc)}if(!s.k&&s.t>=s.T&&r<.74&&(V(t.vx,t.vz)<.4&&V(t.ux||0,t.uz||0)<.3&&Math.abs(Ze(Math.atan2(n.x-t.x,n.z-t.z)-t.h))<.6?n.vx=n.vz=0:(this.touch(t),s=t.tc)),s.t<s.T){s.t+=e;let a=Math.min(1,s.t/s.T),o=(1+s.f)*a-s.f*a*a,l=s.x0+(s.x1-s.x0)*o,c=s.z0+(s.z1-s.z0)*o;n.vx=(l-n.x)/e,n.vz=(c-n.z)/e,n.x=l,n.z=c}else if(!s.k&&V(n.vx,n.vz)>.05){let a=n.y;n.vy=0,zs(n,e),n.y=a}n.y>En+.01?(n.vy-=9.81*e,n.y=Math.max(En,n.y+n.vy*e),n.vy*=.9):(n.y=En,n.vy=0),r>1.9&&(this.own=-1,t.tc=null)}ballTick(t,e){let n=this.b,s=n.x,r=this.own>=0?this.P[this.own]:null;if(r&&!e){if(this.hands){n.x=r.x+Math.sin(r.h)*.34,n.z=r.z+Math.cos(r.h)*.34,n.y=1.08,n.vx=r.vx,n.vz=r.vz,n.vy=0;return}if(this.dribble(r,t),this.own<0)return}else{let c=zs(n,t);c>2&&this.ev("bounce",Math.round(c))}if(this.path.length&&this.own<0&&!e){let c=this.path[0]}let a=Math.abs(n.x),o=Math.abs(n.z),l=Math.sign(n.x);if(a>dt-.5&&a<dt+.4&&!this.inNet){let c=(h,u,d,p)=>{let v=n.vx*h+n.vy*u+n.vz*d;n.x+=h*p,n.y+=u*p,n.z+=d*p,v<0&&(n.vx-=1.62*v*h,n.vy-=1.62*v*u,n.vz-=1.62*v*d,v<-3&&this.ev("post",0),this.pathT=-1,this.shot&&this.ph==="play"&&(this.ev("ooh",1),this.shot.done=!0))},f=.06+En;if(n.y<2.55){let h=n.x-l*(dt+.06),u=o-3.72,d=V(h,u);d<f&&d>1e-4&&c(h/d,0,u/d*Math.sign(n.z),f-d)}if(o<3.78){let h=n.x-l*(dt+.06),u=n.y-2.5,d=V(h,u);d<f&&d>1e-4&&c(h/d,u/d,0,f-d)}}if(this.inNet){let c=n.x*this.inNet;c>dt+1.72&&(n.x=this.inNet*(dt+1.72),n.vx*=-.12,n.vz*=.5),c<dt+.2&&(n.x=this.inNet*(dt+.2),n.vx=Math.abs(n.vx)*.2*this.inNet),Math.abs(n.z)>3.5&&(n.z=Math.sign(n.z)*3.5,n.vz*=-.15),n.y>2.3&&(n.y=2.3,n.vy*=-.1),n.vx*=.985,n.vz*=.985;return}if(!e&&this.ph==="play")if(a>dt+En){if(o<si&&n.y<Rr){this.goal(l);return}let c=this.dir[0]===l?0:1;if(this.shot&&this.shot.team===c&&o<9&&n.y<6&&this.ev("ooh",0),this.pens){this.penEnd(!1);return}let f=Math.sign(n.z)||1;this.ev("out",0),this.shot&&this.shot.team===c&&this.human(this.shot.by)&&this.shot.why&&this.ev("why",this.shot.why),this.kind="x",this.last===c?this.dead("goalkick",1-c,l*(dt-5.5),f*5):(this.stats[c].corners++,this.dead("corner",c,l*(dt-.3),f*(ze-.3)))}else o>ze+En&&(this.ev("out",0),this.dead("throw",1-this.last,At(n.x,-dt+1,dt-1),Math.sign(n.z)*(ze+.1),.95))}goal(t){let e=this.dir[0]===t?0:1;if(this.inNet=t,this.ev("net",0),this.tr){this.tr.goal=!0,this.own=-1,this.ev("ooh",0);return}if(this.pens){this.penEnd(!0);return}this.score[e]++;let n=this.lastP;this.shot&&this.shot.team===e&&(n=this.shot.by),this.og=this.P[n].team!==e,this.scorer=this.og?e*11+9:n,this.scorT=e,this.assist=-1,!this.og&&this.asst&&this.asst[0]===n&&this.t-this.asst[2]<9&&(this.assist=this.asst[1]),this.goals.push([e,n,this.min(),this.og?1:0,this.assist,this.P[n].who]),this.stats[e].on<this.score[e]&&this.stats[e].on++,this.celK=this.r()<.5,this.ph="goal",this.pt=0,this.own=-1,this.ev("goal",e);for(let s of this.P)s.kick=null,s.buf=null}min(){return Math.min(90,Math.floor(Math.min(this.clock,this.cfg.half*(this.halfN+1))/this.cfg.half*45)+1)}gainBall(t,e){let n=this.b,s=this.lastK;if(this.off&&this.off.includes(t.i)){this.off=null,this.ev("offside",t.i),this.dead("free",1-t.team,At(t.x,-dt+1,dt-1),At(t.z,-ze+1,ze-1),1.7);return}if(this.off=null,s&&!s.done&&s.team===t.team&&s.by!==t.i){this.stats[t.team].ok++,this.asst=[t.i,s.by,this.t];let r=this.human(s.by)||this.H.find(o=>o.team===t.team&&o.last===s.by),a=this.human(t.i);if(this.H.length>1&&this.H[0].team===this.H[1].team&&this.passBy!==void 0){let o=this.H.find(l=>l.id===this.passBy);o&&a&&a!==o&&(this.duo=Math.min(1,this.duo+.25),this.duo>=1&&(this.duoOn=!0),this.ev("duo+",0))}}s&&(s.done=!0);{let r=V(n.vx-t.vx,n.vz-t.vz)+Math.max(0,n.y-.5)*5+(t.stam<.2?2:0),a=12.5+(t.dr*.6+t.pa*.4)*9.5-(t.act?2:0);if(t.k&&!e&&!this.tr&&r>a&&!(t.buf&&this.t-t.buf.at<.9)){let o=r-a,l=V(n.vx,n.vz)||1,c=Math.atan2(n.vx/l+(t.vx||0)*.2,n.vz/l+(t.vz||0)*.2),f=2.4+o*.45;n.vx=Math.sin(c)*f+t.vx*.4,n.vz=Math.cos(c)*f+t.vz*.4,n.vy=0,n.cur=0,this.own=-1,this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.rcv=t.i,t.noball=.16,this.pathT=-1,this.poss=t.team,t.buf=null,t.act||(t.act="trap",t.at=0),this.heavy=(this.heavy||0)+1;return}}if(this.own=t.i,this.hands=!1,this.last=t.team,this.lastP=t.i,this.shot=null,this.rcv=-1,t.gain=this.t,t.tc=null,t.nx=.16,t.k&&!t.act&&V(n.vx,n.vz)>5&&V(t.vx,t.vz)<5.5&&(t.act="trap",t.at=0),this.poss!==t.team&&(this.duo=Math.max(0,this.duo-(this.duo<1?.12:0))),this.poss=t.team,t.buf&&this.t-t.buf.at<.9&&t.buf.h.c===t.i){let r=t.buf,a=r.h;t.buf=null;let o=a.x,l=a.z;V(a.x,a.z)<.2&&(a.x=r.x,a.z=r.z),this.humanKick(a,t,r.t,r.pw),a.x=o,a.z=l}else t.buf=null}contacts(t){if(this.ph!=="play")return;let e=this.b,n=this.P;for(let o of n)if(o.act==="slide"&&o.at>.08&&o.at<.72){let l=o.x+Math.sin(o.h)*.85,c=o.z+Math.cos(o.h)*.85,f=this.own>=0?n[this.own]:null;if(!o.sl.hit&&e.y<.6&&!this.hands&&V(e.x-l,e.z-c)<.8){o.sl.hit=!0,this.stats[o.team].tackles++;let h=o.h+(this.r()-.5)*.9,u=5+this.r()*4;this.own=-1,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,e.vx=Math.sin(h)*u,e.vz=Math.cos(h)*u,e.vy=.8,this.pathT=-1,o.noball=.5,this.ev("tackle",o.i),f&&(f.noball=.6,V(f.x-o.x,f.z-o.z)<1.5&&this.r()<.7&&(f.act="fall",f.at=0,f.busy=1.7))}for(let h of n)if(h.team!==o.team&&h.act!=="fall"&&h.act!=="jump"&&!o.sl.foul&&V(h.x-l,h.z-c)<.55){if(o.sl.hit){this.r()<.3&&(h.act="fall",h.at=0,h.busy=1.6),o.sl.foul=!0;continue}o.sl.foul=!0;let u=Math.abs(Ze(Math.atan2(o.x-h.x,o.z-h.z)-h.h));h.act="fall",h.at=0,h.busy=1.7,this.foul(o,h,.34+(u>2.1?.34:0)+Math.max(0,V(o.vx,o.vz)-7)*.1+At(V(h.x-e.x,h.z-e.z)-1,0,1.5)*.2);return}}if(this.own>=0){let o=n[this.own];if(this.hands||this.bodies(o,t))return;for(let l of n){if(l.team===o.team||l.busy>0||l.cool>0||l.act==="fall"||l.act==="slide")continue;let c=V(l.x-e.x,l.z-e.z),f=V(o.x-e.x,o.z-e.z),h=this.human(l.i);if(!(l.want||h&&c<.75||l.k===0)||c>(l.k===0?1.3:.98))continue;let d=Math.abs(Ze(Math.atan2(l.x-o.x,l.z-o.z)-o.h)),p=this.aiTeam(l.team)?this.diff(l.team).tackle:this.aiTeam(o.team)?.72:.62,v=this.human(o.i),g=this.aiTeam(l.team),m=(f-c)*1.1-.26+(d<1.1?.24:d<2?.02:-.5)+At(l.tk-.62,-.5,.4)*.5-(o.dr-.65)*.35+(p-.5)*.75+(V(o.vx,o.vz)>6?.06:0)-(v&&g?(1-this.diff(l.team).steal)*.5:0)+(this.r()-.5)*.16-(o.sk?.12:0),_=m>0;if(l.k===0)_=this.r()<.5/(g?this.diff(l.team).gk:1);else if(!_){let y=V(l.x-o.x,l.z-o.z);if(d>1.75&&y<.95&&(l.lunge>0?m<-.15:this.r()<.1*(1.4-l.tk))){o.act="fall",o.at=0,o.busy=1.6,this.foul(l,o,.3+(d>2.4?.15:0));return}if(l.lunge>0)l.lunge=0;else{l.cool=d>1.75?.55:m<-.2&&p>.3?.16:.8;continue}}if(_){if(this.stats[l.team].tackles++,this.ev("tackle",l.i),l.k===0&&this.keepBox(l)){this.catchBall(l);return}if(o.noball=.75,o.busy=.22,o.kick=null,this.lastK=null,this.off=null,l.act=l.act||"trap",l.at=0,c<.62)this.gainBall(l,!0),l.nx=.4;else{let y=l.h+(this.r()-.5)*.5;this.own=-1,this.last=l.team,this.lastP=l.i,e.vx=Math.sin(y)*4,e.vz=Math.cos(y)*4,this.rcv=l.i,this.lastK=null,this.pathT=-1}l.cool=.5;return}l.cool=this.aiTeam(l.team)?1.15+(1-p)*.8:.8}return}let s=V(e.vx,e.vy,e.vz),r=null,a=9;for(let o of n){if(o.noball>0||o.act==="fall"||o.act==="slide"||this.ph!=="play")continue;let l=V(o.x-e.x,o.z-e.z);if(o.k===0){if(this.save(o,l,s))return;continue}if(o.busy>0)continue;let c=o.i===this.rcv?.74:this.lastK&&!this.lastK.done&&this.last!==o.team?.56:.66;if(!(l>c+.2)){if(e.y<1.25&&l<c){if(this.last===o.team&&l>.5&&(e.vx-o.vx)*(o.x-e.x)+(e.vz-o.vz)*(o.z-e.z)>l*1.2&&!this.P.some(f=>f.team!==o.team&&V(f.x-e.x,f.z-e.z)<1.5))continue;l<a&&(a=l,r=o)}else if(e.y>=1.25&&e.y<2.6*o.jm&&!o.act&&l<.95){let f=9;for(let d of n)d.team!==o.team&&d.act!=="fall"&&(f=Math.min(f,V(d.x-o.x,d.z-o.z)));let h=o.x*this.dir[o.team];if(h>36&&Math.abs(o.z)<11&&(!this.human(o.i)||o.buf)||f<1.9||o.buf||h<-36&&e.vx*this.dir[o.team]<0){this.header(o);return}if(e.y<1.75&&l<.7){e.vx*=.2,e.vz*=.2,e.vy=Math.min(e.vy,-.5),this.ev("touch",o.i),this.gainBall(o);return}}}}if(r){let o=r,l=this.shot,c=this.last===o.team;if(s>19&&!(o.i===this.rcv&&c)){a<.5&&(!l||this.r()<.8)&&(e.vx*=-.25+(this.r()-.5)*.3,e.vz=e.vz*.3+(this.r()-.5)*7,e.vy=1+this.r()*3,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,l&&(l.done=!0,this.shot=null),this.pathT=-1,o.noball=.3,this.ev("block",o.i));return}if(!c&&this.lastK&&!this.lastK.done&&s>16.5){a<.45&&(e.vx=e.vx*.22+o.vx*.6,e.vz=e.vz*.22+o.vz*.6,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,o.noball=.12,this.rcv=-1,this.pathT=-1,this.ev("block",o.i));return}this.ev("touch",o.i),this.gainBall(o)}}bodies(t,e){let n=this.b,s=this.P,r=!1;for(let a of s){if(a.team===t.team||a.k===0||a.act==="fall"||a.act==="slide"||a.act==="jump")continue;let o=a.x-t.x,l=a.z-t.z,c=V(o,l);if(c>.98||c<.01)continue;let f=o/c,h=l/c,u=Math.abs(Ze(Math.atan2(o,l)-t.h)),d=(t.vx-a.vx)*f+(t.vz-a.vz)*h,p=V(a.x-n.x,a.z-n.z),v=V(t.x-n.x,t.z-n.z),g=u>2.15,m=Math.max(0,-(a.vx*f+a.vz*h));if(t.k&&c<.8&&p>.62&&p>v-.1&&(g?d>3.3&&m>4.6:d>6&&m>4.4&&m>d*.5))return t.act="fall",t.at=0,t.busy=1.6,this.foul(a,t,Math.min(.95,g?.3+(d-3.3)*.13:.42+(d-6)*.14)),!0;if(u<.55||!t.k)continue;r=!0;let _=this.human(a.i),y=this.human(t.i),M=(T,P)=>T&&V(T.x,T.z)>.3?Math.max(0,(T.x*f+T.z*h)*P)*.35:0,R=a.ph+a.stam*.2+M(_,-1)+(g?-.25:0),S=t.ph+t.stam*.2+M(y,1),x=R-S;t.bal-=e*At(1.9+x*3+Math.max(0,d)*.35,.15,4.5);let b=e*7*At(.6+x,.1,1.3),L=e*7*At(.6-x,.1,1.3);if(t.vx-=f*b,t.vz-=h*b,a.vx+=f*L,a.vz+=h*L,t.bal<=0)return t.bal=.7,t.busy=Math.max(t.busy,.28),t.noball=.5,t.kick=null,t.tc=null,this.own=-1,this.lastK=null,this.off=null,n.vx=t.vx*.7+f*.6,n.vz=t.vz*.7+h*.6,this.last=t.team,this.lastP=t.i,this.rcv=-1,this.pathT=-1,this.stats[a.team].tackles++,this.ev("duel",a.i),a.cool=0,!0}return r||(t.bal=Math.min(1,t.bal+e*.7)),!1}keepBox(t){let e=-this.dir[t.team]*dt;return Math.abs(t.x-e)<16.5&&Math.abs(t.z)<20}catchBall(t){if(this.gainBall(t),this.ph!=="play")return;this.hands=!0,t.act||(t.act="gkcatch",t.at=.1),t.kick=null,t.gain=this.t;let e=this.H.filter(n=>n.team===t.team);e.length&&!this.human(t.i)&&(e[0].c=t.i),this.ev("catch",t.i)}save(t,e,n){let s=this.b,r=this.shot,a=this.keepBox(t);if(e>3.2)return!1;let o=this.lastK&&this.lastK.team===t.team&&this.lastK.to===t.i&&this.lastK.type==="pass";if(t.act.startsWith("dive")||t.act==="high"){let l=t.dz||1,c=!1;if(t.act==="high")c=e<.75&&s.y<2.75;else{let u=1.56*(t.rch||1)*At((t.at-.02)/.36,0,1)*At(1.35-(t.at-.42)*.55,.75,1),d=(s.z-t.z)*l;c=Math.abs(s.x-t.x)<.55&&d>-.45&&d<u+.22&&s.y<2.55&&!(s.y>1.95&&d>1.55*(t.rch||1))&&t.at<1.2}if(!c||t.done===r&&r)return!1;r&&this.stats[t.team].saves++;let f=n<11+t.rf*6&&Math.abs(s.z-t.z)<1.5||t.act==="high"&&n<18+t.rf*5;if(r&&(t.done=r),f&&a)return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0;let h=this.dir[t.team];return s.vx=h*(Math.abs(s.z)>2.1?-4:3.5),s.vz=(t.dz||Math.sign(s.z)||1)*(5+n*.14),s.vy=1.6+s.y*.9,s.cur=0,this.last=t.team,this.lastP=t.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,t.noball=.7,this.pathT=-1,this.ev("save",t.i),this.ev("ooh",1),this.pens&&this.penEnd(!1),!0}if(t.noball>0||t.act==="fall"||e>(r&&r.d0<12&&s.y<1.7?.85+.3*t.rf:n>14?.8:1.05)||s.y>2.5)return!1;if(o||!a)return s.y<1&&this.gainBall(t),!0;if(r&&this.stats[t.team].saves++,n>21+t.rf*7||n>14&&e>.75){t.act||(t.act="gkcatch",t.at=0);{let l=Math.sign(s.z-t.z)||1;s.vx=this.dir[t.team]*3.5,s.vz=l*7.5,s.vy=2.2}return this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.off=null,t.noball=.4,this.pathT=-1,this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}header(t){let e=this.b,n=this.P,s=t,r=-1;for(let m of n)if(m.k&&m.noball<=0&&m.busy<=0&&!m.act&&V(m.x-e.x,m.z-e.z)<1.15){let _=m.jm+this.r()*.7+(m.star?.15:0)-V(m.x-e.x,m.z-e.z)*.4;_>r&&(r=_,s=m)}t=s,t.act="jump",t.at=.42,t.nod=1;let a=this.dir[t.team],o=t.x*a,l=V(dt-o,t.z);this.ev("head",t.i);let c=this.human(t.i),f=t.buf?"SFH".includes(t.buf.t):!0;if(this.off&&this.off.includes(t.i)){this.gainBall(t);return}if(this.lastK&&!this.lastK.done&&this.lastK.team===t.team&&(this.stats[t.team].ok++,this.asst=[t.i,this.lastK.by,this.t]),l<15&&Math.abs(t.z)<12&&f){let m=c&&V(c.x,c.z)>.3?At(c.z*1.2,-1,1):null;this.shoot(t,m,.4,!0),t.buf=null;return}let h=null,u=1e9,d=c&&V(c.x,c.z)>.3?Math.atan2(c.x,c.z):o<-25?Math.atan2(a,Math.sign(t.z)*.5):null;for(let m of n)if(m.team===t.team&&m!==t&&m.k){let _=V(m.x-t.x,m.z-t.z);if(_<4||_>18)continue;let y=d===null?0:Math.abs(Ze(Math.atan2(m.x-t.x,m.z-t.z)-d)),M=_*.2+y*6-(m.x-t.x)*a*.1;M<u&&(u=M,h=m)}let p,v;if(h&&!(o<-34))p=h.x+h.vx*.5,v=h.z+h.vz*.5;else{let m=d===null?Math.atan2(a,0):d;p=t.x+Math.sin(m)*14,v=t.z+Math.cos(m)*14,h=null}let g=V(p-e.x,v-e.z);this.launch(t,Ai(e,p+this.err(t,3),.2,v+this.err(t,3),.45+g*.035),"head",h?h.i:-1),this.rx=p,this.rz=v,t.busy=.4,t.buf=null}foul(t,e,n=.4){let s=this.dir[e.team],r=e.x*s,a=r>dt-16.5&&Math.abs(e.z)<20.16;this.stats[t.team].fouls++,t.fc++,this.ev("foul",t.i);let o=0;for(let h of this.P)h.team===t.team&&h!==t&&h.k&&!h.out&&h.x*s>r+.5&&Math.abs(h.z-e.z*.6)<18&&o++;let l=!o&&r>20&&Math.abs(e.z)<16&&Math.abs(e.z)<20&&this.own===e.i,c=!l&&o<2&&r>10&&this.own===e.i,f=n>1.12||l&&!a&&t.k&&r>27?"red":n+(t.fc>3?.3:0)+(c?.15:0)+(l?.5:0)>.7?"yellow":"";f==="yellow"&&t.yel?f="red2":f==="yellow"&&(t.yel=1),t.k===0&&f!=="yellow"&&(f=""),f&&this.ev(f,t.i),f.startsWith("red")&&(this.gone=t.i,this.reds[t.team]++),a?(this.ev("pen",e.team),this.dead("penalty",e.team,s*(dt-11),0,f?3.4:2.4)):this.dead("free",e.team,At(e.x,-dt+2,dt-2),At(e.z,-ze+1,ze-1),f?3.2:2.1)}setTick(t){let e=this.P[this.taker],n=this.b,s=this.kind,r=this.dir[e.team];for(let l of this.H){for(let c of l.q)l.c===e.i?!"WLKG".includes(c[1])&&!e.kick&&this.takeSet(e,l,"FH".includes(c[1])?"S":"OU".includes(c[1])?"P":c[1],"OU".includes(c[1])?Math.max(.6,c[2]||0):c[2]||0):s==="penalty"&&l.c===(1-e.team)*11?this.keep=Math.sign(l.z)||(this.r()<.5?-1:1):c[1]==="W"&&l.team!==e.team&&(l.c=this.nextFree(l));l.q.length=0,s==="penalty"&&l.team!==e.team&&l.c===(1-e.team)*11&&(l.kz=l.z)}s==="throw"&&(n.x=e.x+Math.sin(e.h)*.1,n.z=e.z+Math.cos(e.h)*.1,n.y=2.05,e.act="throwin",e.kick||(e.at=0));let a=this.human(e.i);if(a&&s!=="kickoff"&&!e.kick&&V(a.x,a.z)>.3&&s!=="penalty"){let l=Math.atan2(a.x,a.z);if(s==="throw"){let c=n.z>0?Math.PI:0;l=c+At(Ze(l-c),-1.2,1.2)}this.face(e,l,t,4),(s==="free"||s==="goalkick")&&(e.x=n.x-Math.sin(e.h)*1.8,e.z=n.z-Math.cos(e.h)*1.8)}let o=a?s==="penalty"?12:9:s==="kickoff"?1:s==="penalty"?2.2:1.3;if(!e.kick&&this.kt>o&&this.takeSet(e,null,"P",.3),e.kick){if(e.at+=t,e.kick.t-=t,s!=="throw"&&e.kick.run){let l=e.kick.run,c=At(1-e.kick.t/l,0,1),f=e.kick.ox,h=e.kick.oz,u=e.kick.a,d=oc[e.kick.act]||[0,.45],p=e.foot<0?1:-1,v=n.x-Math.sin(u)*d[1]-Math.cos(u)*d[0]*p,g=n.z-Math.cos(u)*d[1]+Math.sin(u)*d[0]*p;e.vx=(v-f)/l,e.vz=(g-h)/l,e.x=f+(v-f)*c,e.z=h+(g-h)*c,e.h=u,e.kick.t<Cr[e.kick.act]&&!e.act&&(e.act=e.kick.act+(e.foot<0?"M":""),e.at=Cr[e.kick.act]-e.kick.t)}if(e.kick.t<=0){let l=e.kick.fn;e.kick=null,this.ph="play",this.pt=0,this.kind0=s,this.own=e.i,this.mk=0,e.busy=.3,e.wx=e.wz=0,l(),s!=="penalty"&&(this.kind="open")}}}nextFree(t){let e=this.b;return this.P.filter(s=>s.team===t.team&&s.k&&!this.human(s.i)).sort((s,r)=>V(s.x-e.x,s.z-e.z)-V(r.x-e.x,r.z-e.z))[0].i}takeSet(t,e,n,s){let r=this.kind,a=this.b,o=this.dir[t.team],l=e?V(e.x,e.z):0,c=l>.25?Math.atan2(e.x,e.z):t.h,f="pass",h,u=c,d=0;this.passBy=e?e.id:void 0;let p=(g,m)=>this.pick(t,c,g,m),v=()=>{let g=null,m=1e9;for(let _ of this.P)if(_.team===t.team&&_!==t&&_.k){let y=9;for(let S of this.P)S.team!==t.team&&(y=Math.min(y,V(S.x-_.x,S.z-_.z)));let M=V(_.x-t.x,_.z-t.z);if(M<4)continue;let R=M-y*2.2-(_.x-t.x)*o*.15+(this.human(_.i)?-2:0);R<m&&(m=R,g=_)}return g};if(r==="kickoff"){let g=this.P[t.team*11+(this.H.filter(_=>_.team===t.team).length>1?8:10)];g.out&&(g=v());let m=e&&l>.3&&p(12)||g;u=Math.atan2(m.x-a.x,m.z-a.z),h=()=>this.rollTo(t,m.x,m.z,m.i,5)}else if(r==="throw"){let g=(e&&l>.3?p(8+s*18):null)||v(),m=g?g.x+g.vx*.5:t.x+o*8,_=g?g.z+g.vz*.5:t.z*.7;t.h=Math.atan2(m-t.x,_-t.z),t.at=0,t.kick={t:Cr.throwin,fn:()=>{let y=Math.min(26,V(m-a.x,_-a.z));this.launch(t,Ai(a,m,.35,_,.45+y*.035),"throw",g?g.i:-1),this.rx=m,this.rz=_}},t.act="throwin";return}else if(r==="penalty"){let g=!e,m=g?(this.r()<.5?-1:1)*(.55+this.r()*.45):l>.2?At(e.z*1.25,-1,1):0,_=g?.3+this.r()*.4:s;f="shot",u=Math.atan2(o*11,m*2.4),h=()=>this.penShot(t,m,_,g)}else if(r==="corner"){f="drive";let m=e&&l>.3&&n==="P"&&s<.15?v():null;if(m)u=Math.atan2(m.x-a.x,m.z-a.z),h=()=>this.rollTo(t,m.x,m.z,m.i,5),f="pass";else{let _=e&&l>.3?At(-Math.sign(a.z)*0+e.z*6,-7,7):(this.r()-.5)*9,y=this.P.filter(x=>x.team===t.team&&x!==t&&x.x*o>33&&Math.abs(x.z)<12).sort((x,b)=>Math.abs(x.z-_)-Math.abs(b.z-_)),M=y[0],R=o*(dt-6.5-this.r()*3),S=M?M.z*.8:_;u=Math.atan2(R-a.x,S-a.z),h=()=>{let x=V(R-a.x,S-a.z),b=this.err(t,2);this.launch(t,Ai(a,R+b,1.8,S+b,.65+x*.028,Math.sign(a.z)*o*.12),"cross",M?M.i:-1),this.rx=R,this.rz=S,M&&(M.run=1)}}}else{let g=V(o*dt-a.x,a.z);if(e&&n==="S"&&g<36||!e&&r==="free"&&g<27&&this.r()<.75){f="shot",u=Math.atan2(o*dt-a.x,-a.z);let _=e&&l>.25?At(e.z*1.25,-1,1):null,y=e?s:.5+this.r()*.2;h=()=>{this.own=t.i,this.freeShot(t,_,y)}}else{let _=r==="goalkick"?e?s>.3:this.r()<.5:s>.5,y=(e&&l>.3?p(10+s*34,_):null)||_&&this.P.filter(M=>M.team===t.team&&[9,6,7,5].includes(M.k)&&!M.out)[Math.floor(this.r()*3)]||v();f=_?"drive":"pass",u=Math.atan2(y.x-a.x,y.z-a.z),h=()=>{if(_){let M=V(y.x-a.x,y.z-a.z);this.launch(t,Ai(a,y.x,.3,y.z,.62+M*.032),"loft",y.i)}else this.rollTo(t,y.x,y.z,y.i,6);this.rx=y.x,this.rz=y.z}}}d=r==="kickoff"?.32:r==="penalty"?.85:.62,t.act="",t.kick={t:d,run:d,act:f,fn:h,ox:t.x,oz:t.z,a:u}}freeShot(t,e,n){let s=this.b,r=this.dir[t.team],a=this.P[(1-t.team)*11];e===null&&(e=s.z>0?-.8:.8);let o=this.aiTeam(t.team),l=(o?this.diff(t.team).shot:.9)*(1.6-t.sh),c=()=>(this.r()+this.r()+this.r()-1.5)/1.5,f=V(r*dt-s.x,s.z),h=e*(si-.55)+c()*1.1*l*f/22,u=1+n*1.35+c()*.55*l*f/22+Math.max(0,n-.85)*6,d=this.duoOn&&!o&&this.duo>=1,p=f/(20+n*5)+.12,v=Ai(s,r*dt,u,h,p,(h>0?1:-1)*r*.42);this.stats[t.team].shots++,this.launch(t,v,"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:h,y:u,on:Math.abs(h)<si&&u<Rr,duo:d,done:!1,d0:f,scr:1},this.shot.on&&this.stats[t.team].on++}penShot(t,e,n,s){let r=this.b,a=this.dir[t.team],o=this.P[(1-t.team)*11],l=()=>(this.r()+this.r()+this.r()-1.5)/1.5,c=(s?this.diff(t.team).shot:.85)*(1.6-t.sh),f=e*(si-.5)+l()*.55*c*(1+n),h=.25+n*1.55+l()*.35*c+Math.max(0,n-.8)*7,u=19+n*9;this.launch(t,Ai(r,a*dt,Math.max(.12,h),f,V(a*dt-r.x,f-r.z)/u),"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:f,y:h,on:Math.abs(f)<si&&h<Rr,done:!1,react:9,e:0},this.pens||(this.stats[t.team].shots++,this.shot.on&&this.stats[t.team].on++);let d=this.human(o.i),p=this.keep;if(d&&!p&&(p=Math.abs(d.kz||0)>.3?Math.sign(d.kz):0),!d){let v=this.aiTeam(o.team)?this.diff(o.team).gk:1;p=this.r()<.52/v?Math.sign(f):this.r()<.2?0:-Math.sign(f)}if(o.dvx=o.dvz=0,p){let v=11/u,g=Math.sign(f)===p;this.dive(o,p*(g?Math.max(1.2,Math.min(2.6,Math.abs(f)+(this.r()-.5)*.8)):2.2),Math.max(.3,v),h),o.at=0}this.keep=null}penMove(t){for(let s of this.P)this.anim1(s,s.i===this.taker?0:t),s.i!==this.taker&&(s.vx=s.vz=0);let e=this.P[(1-this.setTeam)*11],n=this.human(e.i);e.z=At(e.z+(n?At(n.z,-1,1)*.9:Math.sin(this.t*2.2)*.5)*t,-1,1),e.vz=0}startPens(){this.pens={s:[[],[]],n:0,turn:this.r()<.5?0:1,order:[0,0],over:0},this.dir=[1,1],this.ev("pens",0),this.ph="wait",this.pt=0,this.nextPen()}nextPen(){let t=this.pens,e=t.turn,n=[9,8,10,6,7,5,4,1,3,2],r=this.H.filter(o=>o.team===e).map(o=>this.capOf(o)),a=[...r,...n.filter(o=>!r.includes(o))].filter(o=>!this.P[e*11+o].out);t.tk=e*11+a[t.order[e]%a.length],this.inNet=0,this.dir=e===0?[1,-1]:[-1,1],e===1&&(this.dir=[-1,1]);for(let o of this.P)o.done=null;this.setup("penalty",e,this.dir[e]*(dt-11),0)}penEnd(t){let e=this.pens;if(!e||e.wait)return;e.wait=2.6,e.res=t,e.s[e.turn].push(t),e.order[e.turn]++,this.ev(t?"pgoal":"pmiss",e.turn);let n=this.P[this.taker];t?(n.act="win",n.at=0):(n.act="sad",n.at=0),this.shot=null}penWatch(t){let e=this.pens;if(!e.wait&&this.pt>3.2&&this.penEnd(!1),e.wait&&(e.wait-=t,e.wait<=0)){e.wait=0;let n=e.s[0],s=e.s[1],r=n.filter(f=>f).length,a=s.filter(f=>f).length,o=Math.max(0,5-n.length),l=Math.max(0,5-s.length),c=r>a+l||a>r+o;if(n.length>=5&&s.length>=5&&(c=n.length===s.length&&r!==a),c){this.finish();return}e.turn=1-e.turn,this.nextPen()}}},Lr=117;function pc(i){let t=new Float32Array(Lr);for(let n=0;n<22;n++){let s=i.P[n],r=n*5;t[r]=s.x,t[r+1]=s.z,t[r+2]=s.h,t[r+3]=Ir.indexOf(s.act),t[r+4]=s.at}let e=110;return t[e]=i.b.x,t[e+1]=i.b.y,t[e+2]=i.b.z,t[e+3]=i.own,t[e+4]=i.hands?1:0,t[e+5]=i.t,t[e+6]=i.own>=0&&!i.hands&&i.P[i.own].gp||0,t}function ks(i){return{t:i.t,ph:i.ph,pt:i.pt,k:i.kind,tk:i.taker,st:i.setTeam,sc:i.score,cl:i.clock,hn:i.halfN,dir:i.dir,po:i.poss,own:i.own,hands:i.hands,rcv:i.rcv,H:i.H.map(t=>[t.id,t.c,Math.round(i.P[t.c].stam*100),t.aim===void 0?-1:t.aim,t.gz===null||t.gz===void 0?-9:Math.round(t.gz*100)/100,Math.round((t.gs||0)*100)/100,t.auto?1:0]),tg:i.own<0&&i.lastK&&i.rcv>=0&&(i.lastK.type==="loft"||i.lastK.type==="cross")&&i.b.y>.3?[Math.round(i.rx*10)/10,Math.round(i.rz*10)/10,i.lastK.team]:0,ev:i.evs,duo:i.duo,dOn:i.duoOn,dfx:i.duoFx>0,scr:i.scorer,sct:i.scorT,og:i.og,as:i.assist,G:i.goals,S:i.stats,L:{w:i.P.map(t=>t.who),f:i.P.map(t=>Math.round(t.fit*20)*5),y:i.P.map(t=>t.out?2:t.yel?1:0),n:i.subs,u:i.sq.map(t=>t.map(e=>e.used?1:0).join("")),p:i.pend,tac:i.tac,fm:i.frm,r:i.reds},pens:i.pens&&{s:i.pens.s,turn:i.pens.turn,wait:i.pens.wait>0},net:i.inNet||0,bv:[i.b.vx,i.b.vy,i.b.vz]}}var ju=0,Wc=1,Qu=2;var Qr=1,tf=2,ur=3,ns=0,pn=1,Te=2,zi=0,fr=1,is=2,Xc=3,qc=4,Go=5;var ws=100,ef=101,nf=102,sf=103,rf=104,af=200,ta=201,of=202,lf=203,$c=204,Yc=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,ho=0,uo=1,fo=2,tr=3,po=4,mo=5,go=6,xo=7,Kc=0,vf=1,_f=2,gi=0,Zc=1,Jc=2,jc=3,Qc=4,th=5,eh=6,nh=7;var ih=300,Fi=301,ss=302,ea=303,na=304,xs=1e3,oi=1001,vo=1002,De=1003,Vo=1004;var sh=1005;var tn=1006,yf=1007;var ki=1008;var On=1009,rh=1010,ah=1011,dr=1012,Wo=1013,ti=1014,Pn=1015,ei=1016,Xo=1017,qo=1018,Ts=1020,oh=35902,lh=35899,ch=1021,hh=1022,Bn=1023,ci=1026,xi=1027,uh=1028,$o=1029,rs=1030,Yo=1031;var Ko=1033,ia=33776,sa=33777,ra=33778,aa=33779,Zo=35840,Jo=35841,jo=35842,Qo=35843,tl=36196,el=37492,nl=37496,il=37488,sl=37489,oa=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,vl=37820,_l=37821,yl=36492,Ml=36494,bl=36495,Sl=36283,wl=36284,la=36285,Tl=36286;var Fr=2300,_o=2301,oo=2302,kc=2303,Oc=2400,Bc=2401,Hc=2402;var Mf=3200;var fh=0,bf=1,Oi="",on="srgb",vs="srgb-linear",kr="linear",we="srgb";var lo=7680;var Sf=519,wf=512,Tf=513,Ef=514,dh=515,Af=516,Rf=517,ph=518,mh=519,gh=35044,El=35048;var Mn="300 es",Vn=2e3,Or=2001;function Ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rp.Float16Array=Float16Array);function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){let i=er("canvas");return i.style.display="block",i}var Eu={},nr=null;function Br(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function Pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Pf(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Pf(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in Eu||(Eu[t]=!0,qt(...i))}function If(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lf={[ho]:ho,[fo]:go,[po]:po,[tr]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:tr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,yo=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Pp(i,t){return(i%t+t)%t}function gc(i,t,e){return(1-e)*i+e*t}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var Jt=Mh,ui=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==u||c!==d||f!==p){let g=l*u+c*d+f*p+h*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+u*o,c=c*m+d*o,f=f*m+p*o,h=h*m+v*o}else{l=l*m+u*o,c=c*m+d*o,f=f*m+p*o,h=h*m+v*o;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-o*d,t[e+2]=c*p+f*d+o*u-l*h,t[e+3]=f*p-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bh=class bh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bh.prototype.isVector3=!0;var W=bh,xc=new W,Au=new ui,Sh=class Sh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],y=s[4],M=s[7],R=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*g+o*y+l*S,r[6]=a*m+o*M+l*x,r[1]=c*v+f*_+h*R,r[4]=c*g+f*y+h*S,r[7]=c*m+f*M+h*x,r[2]=u*v+d*_+p*R,r[5]=u*g+d*y+p*S,r[8]=u*m+d*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var $t=Sh,vc=new $t,Ru=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var pe=Ip();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=er("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,_s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Dp=0,yc=new W,fn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=tn,a=ki,o=Bn,l=On,c=i.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Es(),this.name="",this.source=new _s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=ih;fn.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,R=(m+1)/2,S=(f+u)/4,x=(h+v)/4,b=(p+g)/4;return y>M&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var ye=wh,bo=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ho=class Ho{constructor(t,e,n,s,r,a,o,l,c,f,h,u,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,d,p,v,g)}set(t,e,n,s,r,a,o,l,c,f,h,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Up)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),qi.crossVectors(n,Un),qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),qi.crossVectors(n,Un)),qi.normalize(),za.crossVectors(Un,qi),s[0]=qi.x,s[4]=za.x,s[8]=Un.x,s[1]=qi.y,s[5]=za.y,s[9]=Un.y,s[2]=qi.z,s[6]=za.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],y=n[7],M=n[11],R=n[15],S=s[0],x=s[4],b=s[8],L=s[12],T=s[1],P=s[5],N=s[9],I=s[13],z=s[2],k=s[6],O=s[10],B=s[14],H=s[3],$=s[7],tt=s[11],st=s[15];return r[0]=a*S+o*T+l*z+c*H,r[4]=a*x+o*P+l*k+c*$,r[8]=a*b+o*N+l*O+c*tt,r[12]=a*L+o*I+l*B+c*st,r[1]=f*S+h*T+u*z+d*H,r[5]=f*x+h*P+u*k+d*$,r[9]=f*b+h*N+u*O+d*tt,r[13]=f*L+h*I+u*B+d*st,r[2]=p*S+v*T+g*z+m*H,r[6]=p*x+v*P+g*k+m*$,r[10]=p*b+v*N+g*O+m*tt,r[14]=p*L+v*I+g*B+m*st,r[3]=_*S+y*T+M*z+R*H,r[7]=_*x+y*P+M*k+R*$,r[11]=_*b+y*N+M*O+R*tt,r[15]=_*L+y*I+M*B+R*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*d-c*u,y=o*d-c*h,M=o*u-l*h,R=a*d-c*f,S=a*u-l*f,x=a*h-o*f;return e*(v*_-g*y+m*M)-n*(p*_-g*R+m*S)+s*(p*y-v*R+m*x)-r*(p*M-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,y=e*l-s*a,M=e*c-r*a,R=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=f*v-h*p,L=f*g-u*p,T=f*m-d*p,P=h*g-u*v,N=h*m-d*v,I=u*m-d*g,z=_*I-y*N+M*P+R*T-S*L+x*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*I-l*N+c*P)*k,t[1]=(s*N-n*I-r*P)*k,t[2]=(v*x-g*S+m*R)*k,t[3]=(u*S-h*x-d*R)*k,t[4]=(l*T-a*I-c*L)*k,t[5]=(e*I-s*T+r*L)*k,t[6]=(g*M-p*x-m*y)*k,t[7]=(f*x-u*M+d*y)*k,t[8]=(a*N-o*T+c*b)*k,t[9]=(n*T-e*N-r*b)*k,t[10]=(p*S-v*M+m*_)*k,t[11]=(h*M-f*S-d*_)*k,t[12]=(o*L-a*P-l*b)*k,t[13]=(e*P-n*L+s*b)*k,t[14]=(v*y-p*R-g*_)*k,t[15]=(f*R-h*y+u*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,v=a*f,g=a*h,m=o*h,_=l*c,y=l*f,M=l*h,R=n.x,S=n.y,x=n.z;return s[0]=(1-(v+m))*R,s[1]=(d+M)*R,s[2]=(p-y)*R,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(u+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+y)*x,s[9]=(g-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,f=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Or)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Vn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Or)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ho.prototype.isMatrix4=!0;var Xe=Ho,Bs=new W,Yn=new Xe,Np=new W(0,0,0),Up=new W(1,1,1),qi=new W,za=new W,Un=new W,Pu=new Xe,Iu=new ui,Zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,Lu=new W,Hs=new ui,Ri=new Xe,Fa=new W,Dr=new W,Fp=new W,kp=new ui,Du=new W(1,0,0),Nu=new W(0,1,0),Uu=new W(0,0,1),zu={type:"added"},Op={type:"removed"},Gs={type:"childadded",child:null},Mc={type:"childremoved",child:null},bc=!0,Sc=!0,fi=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Zi,n=new ui,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new $t}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Dr,Fa,this.up):Ri.lookAt(Fa,Dr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};fi.DEFAULT_UP=new W(0,1,0);var Qn=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Pp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return pe.workingToColorSpace(_n.copy(this),t),Math.round(he(_n.r*255,0,255))*65536+Math.round(he(_n.g*255,0,255))*256+Math.round(he(_n.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=on){pe.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(fs),Kn.s===0&&(Kn.h=fs.h),fs.s===0&&(fs.h=Kn.h);let n=gc(Kn.h,fs.h,e),s=gc(Kn.s,fs.s,e),r=gc(Kn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ue;ue.NAMES=Uf;var Ji=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new W,Ci=new W,Tc=new W,Pi=new W,Vs=new W,Ws=new W,Fu=new W,Ec=new W,Ac=new W,Rc=new W,Cc=new ye,Pc=new ye,Ic=new ye,Vr=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),Ci.subVectors(n,e),Tc.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Ci),l=Zn.dot(Tc),c=Ci.dot(Ci),f=Ci.dot(Tc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),Ci.subVectors(t,e),Zn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Zn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Ws.subVectors(r,n),Ec.subVectors(t,n);let l=Vs.dot(Ec),c=Ws.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let f=Vs.dot(Ac),h=Ws.dot(Ac);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Vs,a);Rc.subVectors(t,r);let d=Vs.dot(Rc),p=Ws.dot(Rc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ws,o);let g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return Fu.subVectors(r,s),o=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(Fu,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),Oa.subVectors(this.max,Nr),Xs.subVectors(t.a,Nr),qs.subVectors(t.b,Nr),$s.subVectors(t.c,Nr),!Lc(Hp,Xs,qs,$s,Oa)))return!1;$i.subVectors(qs,Xs),Yi.subVectors($s,qs),ds.subVectors(Xs,$s);let e=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return Lc(e,Xs,qs,$s,Oa)?(Ba.crossVectors($i,Yi),e=[Ba.x,Ba.y,Ba.z],Lc(e,Xs,qs,$s,Oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new W,new W,new W,new W,new W,new W,new W,new W],Jn=new W,ka=new ji,Xs=new W,qs=new W,$s=new W,$i=new W,Yi=new W,ds=new W,Nr=new W,Oa=new W,Ba=new W,ps=new W,Hp=[1,0,0,0,1,0,0,0,1];function Lc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),f=n.dot(ps);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Je=new W,Ha=new Jt,Gp=0,qe=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nf(t,this.array)}};var Wr=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xr=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vp=new ji,Ur=new W,Dc=new W,sr=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Dc)),this.expandByPoint(Ur.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wp=0,Gn=new Xe,Nc=new fi,Ys=new W,zn=new ji,zr=new ji,ri=new W,Ga=new W,Va=new W,Oe=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?Xr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,zn.min),Va.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ga.addVectors(zn.min,zr.min),Va.addVectors(zn.max,zr.max),zn.expandByPoint(Ga),zn.expandByPoint(Va)):(zn.expandByPoint(zr.min),zn.expandByPoint(zr.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ri.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),ri.add(Ys)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new W,l[L]=new W;let f=new W,h=new W,u=new W,d=new Jt,p=new Jt,v=new Jt,g=new W,m=new W;function _(L,T,P){c[L]=c[T]=c[P]=1,f.fromBufferAttribute(n,L),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,P),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,P),h.sub(f),u.sub(f),p.sub(d),v.sub(d);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(N),o[L].add(g),o[T].add(g),o[P].add(g),l[L].add(m),l[T].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,T=y.length;L<T;++L){let P=y[L],N=P.start,I=P.count;for(let z=N,k=Math.min(t.count,N+I);z<k;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new W,R=new W,S=new W,x=new W;function b(L){S.fromBufferAttribute(s,L),x.copy(S);let T=o[L];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),R.crossVectors(x,T);let N=R.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,N)}for(let L=0,T=n.count;L<T;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,f=new W,h=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new qe(u,f,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ku(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new W,Fn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Df(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nf(t,this.data.array)}},Uc=new W,Xp=new W,qp=new $t,jn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qp.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$p=0,ys=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=fr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Yc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new W,zc=new W,Wa=new W,Xa=new W,wo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),f=Math.abs(1-a*a),h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zc).addScaledVector(Wa,u),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),R=Math.abs(c),S=Math.abs(f),x,b,L,T,P,N,I,z,k,O,B,H;if(M>=R&&M>=S?(L=l,N=h,k=p,H=m,l>=0?(x=c,b=f,T=u,P=d,I=v,z=g,O=_,B=y):(x=f,b=c,T=d,P=u,I=g,z=v,O=y,B=_)):R>=S?(L=c,N=u,k=v,H=_,c>=0?(x=f,b=l,T=d,P=h,I=g,z=p,O=y,B=m):(x=l,b=f,T=h,P=d,I=p,z=g,O=m,B=y)):(L=f,N=d,k=g,H=y,f>=0?(x=l,b=c,T=h,P=u,I=p,z=v,O=m,B=_):(x=c,b=l,T=u,P=h,I=v,z=p,O=_,B=m)),L===0)return null;let $=x/L,tt=b/L,st=1/L,ct=T-$*N,Ct=P-tt*N,J=I-$*k,mt=z-tt*k,Mt=O-$*H,Pt=B-tt*H,xt=Mt*mt-Pt*J,Ot=ct*Pt-Ct*Mt,Ae=J*Ct-mt*ct;if(s){if(xt<0||Ot<0||Ae<0)return null}else if((xt<0||Ot<0||Ae<0)&&(xt>0||Ot>0||Ae>0))return null;let gt=xt+Ot+Ae;if(gt===0)return null;let zt=st*(xt*N+Ot*k+Ae*H);return(gt>0?zt<0:zt>0)?null:this.at(zt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ou=new Xe,ms=new wo,qa=new sr,Bu=new W,$a=new W,Ya=new W,Ka=new W,Hu=new W,Gu=new W,Vu=new W,Za=new Jt,Ja=new Jt,ja=new Jt,Fc=new ye,Qa=new ye,Wu=new W,to=new W,fe=class extends fi{constructor(t=new Oe,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qa.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Fc.fromBufferAttribute(a[c],e),o?Qa.addScaledVector(Fc,h):Qa.addScaledVector(Fc.sub(n),h))}n.add(Qa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(qa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(qa,Bu)===null||ms.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=y;M<R;M+=3){let S=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=eo(this,m,t,n,c,f,h,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=eo(this,a,t,n,c,f,h,_,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=y;M<R;M+=3){let S=M,x=M+1,b=M+2;s=eo(this,m,t,n,c,f,h,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,y=g+1,M=g+2;s=eo(this,a,t,n,c,f,h,_,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Yp(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",l,Ya),i.getVertexAttribute("position",c,Ka);let f=Yp(i,t,e,n,$a,Ya,Ka,Wu);if(f){let h=new W;Vr.getBarycoord(Wu,$a,Ya,Ka,h),s&&(i.getVertexAttribute("uv",o,Za),i.getVertexAttribute("uv",l,Ja),i.getVertexAttribute("uv",c,ja),f.uv=new Jt().addScaledVector(Za,h.x).addScaledVector(Ja,h.y).addScaledVector(ja,h.z)),r&&(i.getVertexAttribute("uv1",o,Za),i.getVertexAttribute("uv1",l,Ja),i.getVertexAttribute("uv1",c,ja),f.uv1=new Jt().addScaledVector(Za,h.x).addScaledVector(Ja,h.y).addScaledVector(ja,h.z)),a&&(i.getVertexAttribute("normal",o,Hu),i.getVertexAttribute("normal",l,Gu),i.getVertexAttribute("normal",c,Vu),f.normal=new W().addScaledVector(Hu,h.x).addScaledVector(Gu,h.y).addScaledVector(Vu,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};Vr.getNormal($a,Ya,Ka,u.normal),f.face=u,f.barycoord=h}return f}var rr=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,f=De,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var gs=new sr,Kp=new Jt(.5,.5),no=new W,Ms=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],y=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,d-f,m-p,R-_).normalize(),s[1].setComponents(c+a,d+f,m+p,R+_).normalize(),s[2].setComponents(c+o,d+h,m+v,R+y).normalize(),s[3].setComponents(c-o,d-h,m-v,R-y).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,R-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,R-M).normalize(),e===Vn)s[5].setComponents(c+l,d+u,m+g,R+M).normalize();else if(e===Or)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Kp.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xu=new Xe,To=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qr=class extends fn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=De,this.minFilter=De,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this}};var $r=class extends fn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends fn{constructor(t,e,n=ti,s,r,a,o=De,l=De,c,f=ci,h=1){if(f!==ci&&f!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends Ui{constructor(t,e=ti,n=Fi,s,r,a=De,o=De,l,c=ci){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ar=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(h,2));function p(v,g,m,_,y,M,R,S,x,b,L){let T=M/x,P=R/b,N=M/2,I=R/2,z=S/2,k=x+1,O=b+1,B=0,H=0,$=new W;for(let tt=0;tt<O;tt++){let st=tt*P-I;for(let ct=0;ct<k;ct++){let Ct=ct*T-N;$[v]=Ct*_,$[g]=st*y,$[m]=z,c.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[m]=S>0?1:-1,f.push($.x,$.y,$.z),h.push(ct/x),h.push(1-tt/b),B+=1}}for(let tt=0;tt<b;tt++)for(let st=0;st<x;st++){let ct=u+st+k*tt,Ct=u+st+k*(tt+1),J=u+(st+1)+k*(tt+1),mt=u+(st+1)+k*tt;l.push(ct,Ct,mt),l.push(Ct,J,mt),H+=6}o.addGroup(d,H,L),d+=H,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var or=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function _(){let M=new W,R=new W,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let L=[],T=b/r,P=T*(e-t)+t;for(let N=0;N<=s;N++){let I=N/s,z=I*l+o,k=Math.sin(z),O=Math.cos(z);R.x=P*k,R.y=-T*n+g,R.z=P*O,h.push(R.x,R.y,R.z),M.set(k,x,O).normalize(),u.push(M.x,M.y,M.z),d.push(I,1-T),L.push(p++)}v.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let T=v[L][b],P=v[L+1][b],N=v[L+1][b+1],I=v[L][b+1];(t>0||L!==0)&&(f.push(T,P,I),S+=3),(e>0||L!==r-1)&&(f.push(P,N,I),S+=3)}c.addGroup(m,S,0),m+=S}function y(M){let R=p,S=new Jt,x=new W,b=0,L=M===!0?t:e,T=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let z=N/s*l+o,k=Math.cos(z),O=Math.sin(z);x.x=L*O,x.y=g*T,x.z=L*k,h.push(x.x,x.y,x.z),u.push(0,T,0),S.x=k*.5+.5,S.y=O*.5*T+.5,d.push(S.x,S.y),p++}for(let N=0;N<s;N++){let I=R+N,z=P+N;M===!0?f.push(z,z+1,I):f.push(z+1,z,I),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zr=class i extends Oe{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,h=new W,u=new Jt,d=new W,p=new W,v=new W,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){let y=n+_*f*s,M=Math.sin(y),R=Math.cos(y);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*M,h.y=t[S].y,h.z=t[S].x*R,a.push(h.x,h.y,h.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*M,b=l[3*S+1],L=l[3*S+0]*R;c.push(x,b,L)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,R=M,S=M+t.length,x=M+t.length+1,b=M+1;r.push(R,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Cn=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){let _=m*u-a;for(let y=0;y<c;y++){let M=y*h-r;p.push(M,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,M=_+c*(m+1),R=_+1+c*(m+1),S=_+1+c*m;d.push(y,M,S),d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var lr=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new W,u=new W,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=a+y*o,R=t*Math.cos(M),S=Math.sqrt(t*t-R*R),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let L=b/e,T=s+L*r;h.x=-S*Math.cos(T),h.y=R,h.z=S*Math.sin(T),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(L+x,1-y),_.push(c++)}f.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=f[m][_+1],M=f[m][_],R=f[m+1][_],S=f[m+1][_+1];(m!==0||a>0)&&d.push(y,M,S),(m!==n-1||l<Math.PI)&&d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var zf={clone:As,merge:bn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ao=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ro=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,o=2*e-n;break;case Hc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:a=t,l=2*n-e;break;case Hc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,y=(-1-d)*g+(1.5+d)*v+.5*p,M=d*g-d*v;for(let R=0;R!==o;++R)r[R]=m*a[f+R]+_*a[c+R]+y*a[l+R]+M*a[h+R];return r}},Po=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},Io=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lo=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*u+p*2,_=h[m],y=h[m+1],M=t*u+p*2,R=f[M],S=f[M+1],x=tm(n,e,_,R,s);r[p]=Ff(x,v,y,S,g)}return r}};function Ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ff(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=_o;var ts=class extends kn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="color";var No=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="number";var Uo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends kn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Fr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ku(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ku(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Fo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new Fo,cr=class{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,ko=class extends cr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Zs.get(a);h===void 0&&(h=[],Zs.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=er("img");function l(){f(),e&&e(this);let h=Zs.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Zs.delete(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),co.remove(`image:${t}`);let u=Zs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(h)}Zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ss=class extends cr{constructor(t){super(t)}load(t,e,n,s){let r=new fn,a=new ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var so=new W,ro=new ui,ai=new W,jr=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(so,ro,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new W,Zu=new Jt,Ju=new Jt,yn=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,Ju),e.subVectors(Ju,Zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oo=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mi=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Js=-90,js=1,hr=class extends fi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Js,js,t,e);s.layers=this.layers,this.add(s);let r=new yn(Js,js,t,e);r.layers=this.layers,this.add(r);let a=new yn(Js,js,t,e);a.layers=this.layers,this.add(a);let o=new yn(Js,js,t,e);o.layers=this.layers,this.add(o);let l=new yn(Js,js,t,e);l.layers=this.layers,this.add(l);let c=new yn(Js,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bo=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",em=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",nm="[^"+vh.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",_h),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),om=new RegExp("^"+im+sm+rm+am+"$"),lm=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(n)||ao.includes(e.objectIndex)||ao.includes(s)||ao.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Gc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Th=class Th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Th.prototype.isMatrix2=!0;var Vc=Th;function yh(i,t,e,n){let s=cm(n);switch(e){case ch:return i*t;case uh:return i*t/s.components*s.byteLength;case $o:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case jo:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:case oa:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yl:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case la:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(i){switch(i){case On:case rh:return{byteLength:1,components:1};case dr:case ah:case ei:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case ti:case Wo:case Pn:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function um(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ANISOTROPY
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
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
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,zg=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:bm,beginnormal_vertex:Sm,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Nm,common:Um,defaultnormal_vertex:zm,displacementmap_pars_vertex:Fm,displacementmap_vertex:km,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Vm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:i0,envmap_vertex:$m,fog_vertex:Ym,fog_pars_vertex:Km,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:t0,lights_lambert_pars_fragment:e0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:f0,lightprobes_pars_fragment:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:v0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:S0,morphinstance_vertex:w0,morphcolor_vertex:T0,morphnormal_vertex:E0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:I0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:k0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:H0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Y0,shadowmap_vertex:K0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:fg,backgroundCube_vert:dg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:vg,distance_vert:_g,distance_frag:yg,equirect_vert:Mg,equirect_frag:bg,linedashed_vert:Sg,linedashed_frag:wg,meshbasic_vert:Tg,meshbasic_frag:Eg,meshlambert_vert:Ag,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Pg,meshnormal_vert:Ig,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ng,meshphysical_vert:Ug,meshphysical_frag:zg,meshtoon_vert:Fg,meshtoon_frag:kg,points_vert:Og,points_frag:Bg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Wg},ua=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:zi});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=tn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new fe(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new ua(i,{minFilter:ki,generateMipmaps:t,type:ei,colorSpace:vs,depthBuffer:e})}function mr(i,t,e){return new Be({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:pn,blending:zi,depthTest:!1,depthWrite:!1})}function Of(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Hf=256,qg=512,Rh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),Xg),o=Math.min(2*a,Hf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ll(a,!1,!1),n.texture.minFilter=tn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$g());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),Hf),qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $g(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},_i={basic:{uniforms:bn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:bn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:bn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:bn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:bn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ue(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:bn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:bn([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:bn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:bn([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:bn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:bn([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:bn([wt.common,wt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:bn([wt.lights,wt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};_i.physical={uniforms:bn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Cl={r:0,b:0,g:0},Yg=new Xe,od=new $t;od.set(-1,0,0,0,1,0,0,0,1);function Kg(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,p=null;function v(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Fi||x===ss||x===ea||x===na)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let b=R.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Rh(i)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(R){let S=!1,x=v(R);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new fe(new ar(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:As(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==we,(f!==x||h!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fe(new Cn(2,2),new Be({name:"BackgroundMaterial",uniforms:As(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function y(R,S){R.getRGB(Cl,xh(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,y(a,o)},render:m,addToRenderList:_,dispose:M}}function Zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,N,I,z,k){let O=!1,B=h(P,z,I,N);r!==B&&(r=B,c(r.object)),O=d(P,z,I,k),O&&p(P,z,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(P,N,I,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function h(P,N,I,z){let k=z.wireframe===!0,O=n[N.id];O===void 0&&(O={},n[N.id]=O);let B=P.isInstancedMesh===!0?P.id:0,H=O[B];H===void 0&&(H={},O[B]=H);let $=H[I.id];$===void 0&&($={},H[I.id]=$);let tt=$[k];return tt===void 0&&(tt=u(l()),$[k]=tt),tt}function u(P){let N=[],I=[],z=[];for(let k=0;k<e;k++)N[k]=0,I[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:z,object:P,attributes:{},index:null}}function d(P,N,I,z){let k=r.attributes,O=N.attributes,B=0,H=I.getAttributes();for(let $ in H)if(H[$].location>=0){let st=k[$],ct=O[$];if(ct===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor)),st===void 0||st.attribute!==ct||ct&&st.data!==ct.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function p(P,N,I,z){let k={},O=N.attributes,B=0,H=I.getAttributes();for(let $ in H)if(H[$].location>=0){let st=O[$];st===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let ct={};ct.attribute=st,st&&st.data&&(ct.data=st.data),k[$]=ct,B++}r.attributes=k,r.attributesNum=B,r.index=z}function v(){let P=r.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function g(P){m(P,0)}function m(P,N){let I=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;I[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),k[P]!==N&&(i.vertexAttribDivisor(P,N),k[P]=N)}function _(){let P=r.newAttributes,N=r.enabledAttributes;for(let I=0,z=N.length;I<z;I++)N[I]!==P[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function y(P,N,I,z,k,O,B){B===!0?i.vertexAttribIPointer(P,N,I,k,O):i.vertexAttribPointer(P,N,I,z,k,O)}function M(P,N,I,z){v();let k=z.attributes,O=I.getAttributes(),B=N.defaultAttributeValues;for(let H in O){let $=O[H];if($.location>=0){let tt=k[H];if(tt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let st=tt.normalized,ct=tt.itemSize,Ct=t.get(tt);if(Ct===void 0)continue;let J=Ct.buffer,mt=Ct.type,Mt=Ct.bytesPerElement,Pt=mt===i.INT||mt===i.UNSIGNED_INT||tt.gpuType===Wo;if(tt.isInterleavedBufferAttribute){let xt=tt.data,Ot=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ae=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let gt=0;gt<$.locationSize;gt++)m($.location+gt,xt.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let gt=0;gt<$.locationSize;gt++)g($.location+gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let gt=0;gt<$.locationSize;gt++)y($.location+gt,ct/$.locationSize,mt,st,Ot*Mt,(Ae+ct/$.locationSize*gt)*Mt,Pt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<$.locationSize;xt++)m($.location+xt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<$.locationSize;xt++)g($.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<$.locationSize;xt++)y($.location+xt,ct/$.locationSize,mt,st,ct*Mt,ct/$.locationSize*xt*Mt,Pt)}}else if(B!==void 0){let st=B[H];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv($.location,st);break;case 3:i.vertexAttrib3fv($.location,st);break;case 4:i.vertexAttrib4fv($.location,st);break;default:i.vertexAttrib1fv($.location,st)}}}}_()}function R(){L();for(let P in n){let N=n[P];for(let I in N){let z=N[I];for(let k in z){let O=z[k];for(let B in O)f(O[B].object),delete O[B];delete z[k]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let I in N){let z=N[I];for(let k in z){let O=z[k];for(let B in O)f(O[B].object),delete O[B];delete z[k]}}delete n[P.id]}function x(P){for(let N in n){let I=n[N];for(let z in I){let k=I[z];if(k[P.id]===void 0)continue;let O=k[P.id];for(let B in O)f(O[B].object),delete O[B];delete k[P.id]}}}function b(P){for(let N in n){let I=n[N],z=P.isInstancedMesh===!0?P.id:0,k=I[z];if(k!==void 0){for(let O in k){let B=k[O];for(let H in B)f(B[H].object),delete B[H];delete k[O]}delete I[z],Object.keys(I).length===0&&delete n[N]}}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Jg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==On&&x!==Pn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:R,samples:S}}function Qg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=f(p,u,y,d);for(let R=0;R!==y;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Gf=256,tx=3,ex=20,ld=256,cd=16,nx=3,ix=new W,sx=new ue,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ix}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(sx));let g=new hr(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gf,Al(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===ss?this._setSize(t.image.length===0?Gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-tx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rx(),this._integrationMaterial=ax());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-nx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ox());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function rx(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function ax(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function ox(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ex}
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
	`)}function lx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ea||d===na)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new ua(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ea||d===na,v=d===Fi||d===ss;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Dl(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Dl(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===ea?u.mapping=Fi:d===na&&(u.mapping=ss),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function cx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function hx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,y=g.count>=65535?Xr:Wr,M=new y(Math.ceil(_/3)*6,1),R=M.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,L=0;b<_;b+=3){let T=x[b+0],P=x[b+1],N=x[b+2];R[L++]=T,R[L++]=P,R[L++]=P,R[L++]=N,R[L++]=N,R[L++]=T}}else{m=g.version;for(let x=0,b=0;x<_;x+=3){let L=x+0,T=x+1,P=x+2;R[b++]=L,R[b++]=T,R[b++]=T,R[b++]=P,R[b++]=P,R[b++]=L}}M.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function ux(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function fx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dx(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*R*4*h),x=new Hr(S,M,R,h);x.type=Pn,x.needsUpdate=!0;let b=y*4;for(let T=0;T<h;T++){let P=g[T],N=m[T],I=_[T],z=M*R*4*T;for(let k=0;k<P.count;k++){let O=k*b;d===!0&&(s.fromBufferAttribute(P,k),S[z+O+0]=s.x,S[z+O+1]=s.y,S[z+O+2]=s.z,S[z+O+3]=0),p===!0&&(s.fromBufferAttribute(N,k),S[z+O+4]=s.x,S[z+O+5]=s.y,S[z+O+6]=s.z,S[z+O+7]=0),v===!0&&(s.fromBufferAttribute(I,k),S[z+O+8]=s.x,S[z+O+9]=s.y,S[z+O+10]=s.z,S[z+O+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new Jt(M,R)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function px(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var mx={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function gx(i,t,e,n,s,r){let a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Oe;f.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ge([0,2,0,0,2,0],2));let h=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fe(f,h),d=new Oo(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,y=[],M=!1,R=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<y.length;b++){let L=y[b];L.setSize&&L.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,b=a.height;y.length>0&&o===null&&(o=new dn(x,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new dn(x,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&y.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ui(x,b),r===!0&&(c.format=xi,c.type=Ts)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<y.length;T++){let P=y[T];P.setSize&&P.setSize(x,b),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===gi&&y.length===0)return!1;if(_=x,x!==null){let b=x.width,L=x.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),b=(x-R)/1e3;R=x;let L=a,T=o;for(let P=0;P<y.length;P++){let N=y[P];N.enabled!==!1&&(N.render(S,T,L,b),N.needsSwap!==!1&&(L=T,T=T===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},pe.getTransfer(p)===we&&(h.defines.SRGB_TRANSFER="");let P=mx[v];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(_),S.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var hd=new fn,ud=new Ui(1,1),fd=new Yr(1),dd=new Hr,pd=new So,md=new $r,Vf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),$f=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),nn(e,n)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),nn(e,n)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),nn(e,n)}}function wx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function zl(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(ud):r=hd,e.setTexture2D(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(fd):r=md,e.setTextureCube(t||r,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dd,s)}function zx(i){switch(i){case 5126:return xx;case 35664:return vx;case 35665:return _x;case 35666:return yx;case 35674:return Mx;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Fx(i,t){i.uniform1fv(this.addr,t)}function kx(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function Bx(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Hx(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gx(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vx(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wx(i,t){i.uniform1iv(this.addr,t)}function Xx(i,t){i.uniform2iv(this.addr,t)}function qx(i,t){i.uniform3iv(this.addr,t)}function $x(i,t){i.uniform4iv(this.addr,t)}function Yx(i,t){i.uniform1uiv(this.addr,t)}function Kx(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function Jx(i,t){i.uniform4uiv(this.addr,t)}function jx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zl(ud):a=hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function tv(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zl(fd):a=md;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function nv(i){switch(i){case 5126:return Fx;case 35664:return kx;case 35665:return Ox;case 35666:return Bx;case 35674:return Hx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return $x;case 5125:return Yx;case 36294:return Kx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zx(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nv(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Yf(i,t){i.seq.push(t),i.map[t.id]=t}function iv(i,t,e){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yf(e,c===void 0?new Ch(o,i,t):new Ph(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Ih(o),Yf(e,h)),e=h}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);iv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sv=37297,rv=0;function av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zf=new $t;function ov(i){pe._getMatrix(Zf,pe.workingColorSpace,i);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+av(i.getShaderSource(t),o)}else return r}function lv(i,t){let e=ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cv={[Zc]:"Linear",[Jc]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function hv(i,t){let e=cv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new W;function uv(){pe.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function dv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ha(i){return i!==""}function jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(mv,gv)}function gv(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lh(e)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(xv,vv)}function vv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _v={[Qr]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function yv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mv={[ss]:"ENVMAP_MODE_REFRACTION"};function bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sv={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[i.combine]||"ENVMAP_BLENDING_NONE"}function Tv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=bv(e),h=wv(e),u=fv(e),d=dv(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(v=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?se.tonemapping_pars_fragment:"",e.toneMapping!==gi?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),a=Lh(a),a=jf(a,e),a=Qf(a,e),o=Lh(o),o=jf(o,e),o=Qf(o,e),a=td(a),o=td(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Mn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,y=m+g+o,M=Kf(s,s.VERTEX_SHADER,_),R=Kf(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(R)||"",z=P.trim(),k=N.trim(),O=I.trim(),B=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let $=Jf(s,M,"vertex"),tt=Jf(s,R,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+$+`
`+tt)}else z!==""?qt("WebGLProgram: Program Info Log:",z):(k===""||O==="")&&(H=!1);H&&(T.diagnostics={runnable:B,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:O,prefix:g}})}s.deleteShader(M),s.deleteShader(R),x=new pr(s,p),b=pv(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,sv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var Ev=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}};function Av(i){return i===rs||i===oa||i===la}function Rv(i,t,e,n,s,r){let a=new Gr,o=new Dh,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,L,T,P,N){let I=T.fog,z=P.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||k,O),H=u[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let tt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=tt!==void 0?tt.length:0,ct=0;z.morphAttributes.position!==void 0&&(ct=1),z.morphAttributes.normal!==void 0&&(ct=2),z.morphAttributes.color!==void 0&&(ct=3);let Ct,J,mt,Mt;if(H){let St=_i[H];Ct=St.vertexShader,J=St.fragmentShader}else{Ct=x.vertexShader,J=x.fragmentShader;let St=o.getVertexShaderStage(x),ie=o.getFragmentShaderStage(x);o.update(x,St,ie),mt=St.id,Mt=ie.id}let Pt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,Ae=P.isBatchedMesh===!0,gt=!!x.map,zt=!!x.matcap,Ft=!!B,bt=Ft&&B.isPMREMTexture===!0,Ht=!!x.aoMap,Vt=!!x.lightMap,oe=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,Ve=!!x.displacementMap,Me=!!x.emissiveMap,le=!!x.metalnessMap,Se=!!x.roughnessMap,Ce=x.anisotropy>0,F=x.clearcoat>0,Ye=x.diffuseRoughness>0,_e=x.dispersion>0,Qt=x.retroreflectivity>0,ut=x.iridescence>0,Re=x.sheen>0,Bt=x.transmission>0,Dt=Ce&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,G=F&&!!x.clearcoatRoughnessMap,et=Ye&&!!x.diffuseRoughnessMap,Q=ut&&!!x.iridescenceMap,lt=ut&&!!x.iridescenceThicknessMap,ft=Re&&!!x.sheenColorMap,Z=Re&&!!x.sheenRoughnessMap,j=!!x.specularMap,ot=!!x.specularColorMap,Et=!!x.specularIntensityMap,D=Bt&&!!x.transmissionMap,K=Bt&&!!x.thicknessMap,nt=!!x.gradientMap,at=!!x.alphaMap,pt=x.alphaTest>0,vt=!!x.alphaHash,Gt=!!x.extensions,rt=gi;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let jt=bt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Nt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Ct,fragmentShader:J,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Ae,batchingColor:Ae&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:zt,envMap:Ft,envMapMode:Ft&&B.mapping,envMapPMREM:bt,envMapMaxLod:bt?jt.length-1:null,envMapSize:bt?jt[0].width:null,aoMap:Ht,lightMap:Vt,bumpMap:oe,normalMap:me,displacementMap:Ve,emissiveMap:Me,normalMapObjectSpace:me&&x.normalMapType===bf,normalMapTangentSpace:me&&x.normalMapType===fh,packedNormalMap:me&&x.normalMapType===fh&&Av(x.normalMap.format),metalnessMap:le,roughnessMap:Se,anisotropy:Ce,anisotropyMap:Dt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Ye,diffuseRoughnessMap:et,dispersion:_e,retroreflection:Qt,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:Re,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ot,specularIntensityMap:Et,transmission:Bt,transmissionMap:D,thicknessMap:K,gradientMap:nt,opaque:x.transparent===!1&&x.blending===fr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:pt,alphaHash:vt,combine:x.combine,mapUv:gt&&d(x.map.channel),aoMapUv:Ht&&d(x.aoMap.channel),lightMapUv:Vt&&d(x.lightMap.channel),bumpMapUv:oe&&d(x.bumpMap.channel),normalMapUv:me&&d(x.normalMap.channel),displacementMapUv:Ve&&d(x.displacementMap.channel),emissiveMapUv:Me&&d(x.emissiveMap.channel),metalnessMapUv:le&&d(x.metalnessMap.channel),roughnessMapUv:Se&&d(x.roughnessMap.channel),anisotropyMapUv:Dt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ot&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:at&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(me||Ce),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(gt||at),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:Me&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],L;if(b){let T=_i[b];L=zf.clone(T.uniforms)}else L=x.uniforms;return L}function y(x,b){let L=f.get(b);return L!==void 0?++L.usedTimes:(L=new Tv(i,b,x,s),c.push(L),f.set(b,L)),L}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:S}}function Cv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,g,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let y=o(u,d,p,v,g,m);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,d,p,v,g,m){let _=o(u,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||Pv),n.length>1&&n.sort(d||nd),s.length>1&&s.sort(d||nd)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function Iv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ue};break;case"SpotLight":e={position:new W,direction:new W,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nv=0;function Uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zv(i){let t=new Lv,e=Dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Xe,a=new Xe;function o(c){let f=0,h=0,u=0,d=0,p=0,v=0,g=0,m=0,_=0,y=0,M=0,R=0,S=0,x=0,b=0,L=0;c.sort(Uv);for(let P=0,N=c.length;P<N;P++){let I=c[P],z=I.color,k=I.intensity,O=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===rs?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=z.r*k,h+=z.g*k,u+=z.b*k;else if(I.isSunLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=B;let st=$.getViewportCount();for(let ct=0;ct<st;ct++)n.sunShadowMatrix[v+ct]=$.getMatrix(ct),n.sunShadowCascade[v+ct]=$._cascadeData[ct];v+=st,p++}n.sun[d]=H,d++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=I.shadow.matrix,R++}n.directional[g]=H,g++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(z).multiplyScalar(k),H.distance=O,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let $=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,$.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=$.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=B,x++}_++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(z).multiplyScalar(k),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=H,y++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let $=I.shadow,tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,tt.shadowCameraNear=$.camera.near,tt.shadowCameraFar=$.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=H,m++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(k),H.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[M]=H,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==y||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==R||T.numPointShadows!==S||T.numSpotShadows!==x||T.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=_,T.rectAreaLength=y,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=R,T.numPointShadows=S,T.numSpotShadows=x,T.numSpotMaps=b,n.version=Nv++)}function l(c,f){let h=0,u=0,d=0,p=0,v=0,g=0,m=f.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function sd(i){let t=new zv(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sd(i),t.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`,Bv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Hv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],rd=new Xe,ca=new W,Ah=new W;function Gv(i,t,e){let n=new Ms,s=new Jt,r=new Jt,a=new ye,o=new Ao,l=new Ro,c={},f=e.maxTextureSize,h={[ns]:pn,[pn]:ns,[Te]:Te},u=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:kv,fragmentShader:Ov}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Oe;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let m=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===tf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(zi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=S.length;z<k;z++){let O=S[z],B=O.shadow;if(B===void 0){qt("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let H=B.getFrameExtents();s.multiply(H),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,B.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ur){if(O.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new dn(s.x,s.y,{format:rs,type:ei,minFilter:tn,magFilter:tn,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new Ui(s.x,s.y,Pn),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=ci,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De}else O.isPointLight?(B.map=new ua(s.x),B.map.depthTexture=new Yr(s.x,ti)):(B.map=new dn(s.x,s.y),B.map.depthTexture=new Ui(s.x,s.y,ti)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=ci,this.type===Qr?(B.map.depthTexture.compareFunction=$?ph:dh,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,b);let st=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let ct=0;ct<tt;ct++){let Ct=B.getCamera(ct);if(O.isPointLight){let J=B.camera,mt=B.matrix,Mt=O.distance||J.far;Mt!==J.far&&(J.far=Mt,J.updateProjectionMatrix()),ca.setFromMatrixPosition(O.matrixWorld),J.position.copy(ca),Ah.copy(J.position),Ah.add(Bv[ct]),J.up.copy(Hv[ct]),J.lookAt(Ah),J.updateMatrixWorld(),mt.makeTranslation(-ca.x,-ca.y,-ca.z),rd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(rd,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(B.map),i.clear());let J=B.getViewport(ct);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}n=B.getFrustum(ct),M(x,b,Ct,O,st,this.type)}B.isPointLightShadow!==!0&&this.type===ur&&_(B,b),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,T,P)};function _(S,x){let b=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(s.x,s.y,{format:rs,type:ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,d,v,null)}function y(S,x,b,L){let T=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)T=P;else if(T=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=T.uuid,I=x.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let k=z[I];k===void 0&&(k=T.clone(),z[I]=k,x.addEventListener("dispose",R)),T=k}if(T.visible=x.visible,T.wireframe=x.wireframe,L===ur?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:h[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=b}return T}function M(S,x,b,L,T,P){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===ur)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let z=t.update(S),k=S.material;if(Array.isArray(k)){let O=z.groups;for(let B=0,H=O.length;B<H;B++){let $=O[B],tt=k[$.materialIndex];if(tt&&tt.visible){let st=y(S,tt,L,P);S.onBeforeShadow(i,S,x,b,z,st,$),i.renderBufferDirect(b,null,z,st,S,$),S.onAfterShadow(i,S,x,b,z,st,$)}}}else if(k.visible){let O=y(S,k,L,P);S.onBeforeShadow(i,S,x,b,z,O,null),i.renderBufferDirect(b,null,z,O,S,null),S.onAfterShadow(i,S,x,b,z,O,null)}}let I=S.children;for(let z=0,k=I.length;z<k;z++)M(I[z],x,b,L,T,P)}function R(S){S.target.removeEventListener("dispose",R);for(let b in c){let L=c[b],T=S.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function Vv(i,t){function e(){let D=!1,K=new ye,nt=null,at=new ye(0,0,0,0);return{setMask:function(pt){nt!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){D=pt},setClear:function(pt,vt,Gt,rt,jt){jt===!0&&(pt*=rt,vt*=rt,Gt*=rt),K.set(pt,vt,Gt,rt),at.equals(K)===!1&&(i.clearColor(pt,vt,Gt,rt),at.copy(K))},reset:function(){D=!1,nt=null,at.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,nt=null,at=null,pt=null;return{setReversed:function(vt){if(K!==vt){let Gt=t.get("EXT_clip_control");vt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let rt=pt;pt=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(vt){vt?xt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!D&&(i.depthMask(vt),nt=vt)},setFunc:function(vt){if(K&&(vt=Lf[vt]),at!==vt){switch(vt){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=vt}},setLocked:function(vt){D=vt},setClear:function(vt){pt!==vt&&(pt=vt,K&&(vt=1-vt),i.clearDepth(vt))},reset:function(){D=!1,nt=null,at=null,pt=null,K=!1}}}function s(){let D=!1,K=null,nt=null,at=null,pt=null,vt=null,Gt=null,rt=null,jt=null;return{setTest:function(Nt){D||(Nt?xt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Nt){K!==Nt&&!D&&(i.stencilMask(Nt),K=Nt)},setFunc:function(Nt,St,ie){(nt!==Nt||at!==St||pt!==ie)&&(i.stencilFunc(Nt,St,ie),nt=Nt,at=St,pt=ie)},setOp:function(Nt,St,ie){(vt!==Nt||Gt!==St||rt!==ie)&&(i.stencilOp(Nt,St,ie),vt=Nt,Gt=St,rt=ie)},setLocked:function(Nt){D=Nt},setClear:function(Nt){jt!==Nt&&(i.clearStencil(Nt),jt=Nt)},reset:function(){D=!1,K=null,nt=null,at=null,pt=null,vt=null,Gt=null,rt=null,jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,y=null,M=null,R=null,S=null,x=null,b=new ue(0,0,0),L=0,T=!1,P=null,N=null,I=null,z=null,k=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec($)[1]),B=H>=1):$.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=H>=2);let tt=null,st={},ct=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),J=new ye().fromArray(ct),mt=new ye().fromArray(Ct);function Mt(D,K,nt,at){let pt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(D,vt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(K+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return vt}let Pt={};Pt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(tr),me(!1),Ve(Wc),xt(i.CULL_FACE),Vt(zi);function xt(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Ot(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function Ae(D,K){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(i.bindFramebuffer(D,K),u[D]=K,!0)}function gt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function zt(D,K){let nt=p,at=!1;if(D){nt=d.get(K),nt===void 0&&(nt=[],d.set(K,nt));let pt=D.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Gt=pt.length;vt<Gt;vt++)nt[vt]=i.COLOR_ATTACHMENT0+vt;nt.length=pt.length,at=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,at=!0);at&&i.drawBuffers(nt)}function Ft(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let bt={[ws]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};bt[sf]=i.MIN,bt[rf]=i.MAX;let Ht={[af]:i.ZERO,[ta]:i.ONE,[of]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(D,K,nt,at,pt,vt,Gt,rt,jt,Nt){if(D===zi){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),D!==Go){if(D!==m||Nt!==T){if((_!==ws||R!==ws)&&(i.blendEquation(i.FUNC_ADD),_=ws,R=ws),Nt)switch(D){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,b.set(0,0,0),L=0,m=D,T=Nt}return}pt=pt||K,vt=vt||nt,Gt=Gt||at,(K!==_||pt!==R)&&(i.blendEquationSeparate(bt[K],bt[pt]),_=K,R=pt),(nt!==y||at!==M||vt!==S||Gt!==x)&&(i.blendFuncSeparate(Ht[nt],Ht[at],Ht[vt],Ht[Gt]),y=nt,M=at,S=vt,x=Gt),(rt.equals(b)===!1||jt!==L)&&(i.blendColor(rt.r,rt.g,rt.b,jt),b.copy(rt),L=jt),m=D,T=!1}function oe(D,K){D.side===Te?Ot(i.CULL_FACE):xt(i.CULL_FACE);let nt=D.side===pn;K&&(nt=!nt),me(nt),D.blending===fr&&D.transparent===!1?Vt(zi):Vt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let at=D.stencilWrite;o.setTest(at),at&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function Ve(D){D!==ju?(xt(i.CULL_FACE),D!==N&&(D===Wc?i.cullFace(i.BACK):D===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),N=D}function Me(D){D!==I&&(B&&i.lineWidth(D),I=D)}function le(D,K,nt){D?(xt(i.POLYGON_OFFSET_FILL),(z!==K||k!==nt)&&(z=K,k=nt,a.getReversed()&&(K=-K,nt=-nt),i.polygonOffset(K,nt))):Ot(i.POLYGON_OFFSET_FILL)}function Se(D){D?xt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function Ce(D){D===void 0&&(D=i.TEXTURE0+O-1),tt!==D&&(i.activeTexture(D),tt=D)}function F(D,K,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+O-1:nt=tt);let at=st[nt];at===void 0&&(at={type:void 0,texture:void 0},st[nt]=at),(at.type!==D||at.texture!==K)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(D,K||Pt[D]),at.type=D,at.texture=K)}function Ye(){let D=st[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ut(){try{i.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Re(){try{i.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Q(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function lt(D,K){h[D]!==K&&(i.pixelStorei(D,K),h[D]=K)}function ft(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Z(D){mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function j(D,K){let nt=c.get(K);nt===void 0&&(nt=new WeakMap,c.set(K,nt));let at=nt.get(D);at===void 0&&(at=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,at,at),nt.set(D,at))}function ot(D,K,nt){let pt=c.get(K).get(D);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},tt=null,st={},u={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,y=null,M=null,R=null,S=null,x=null,b=new ue(0,0,0),L=0,T=!1,P=null,N=null,I=null,z=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ot,bindFramebuffer:Ae,getBoundFramebuffer:gt,drawBuffers:zt,useProgram:Ft,setBlending:Vt,setMaterial:oe,setFlipSided:me,setCullFace:Ve,setLineWidth:Me,setPolygonOffset:le,setScissorTest:Se,activeTexture:Ce,bindTexture:F,unbindTexture:Ye,compressedTexImage2D:_e,compressedTexImage3D:Qt,texImage2D:G,texImage3D:et,pixelStorei:lt,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ot,texStorage2D:C,texStorage3D:w,texSubImage2D:ut,texSubImage3D:Re,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Dt,scissor:ft,viewport:Z,reset:Et}}function Wv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,h=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return g?new OffscreenCanvas(C,w):er("canvas")}function _(C,w,G){let et=1,Q=Dt(C);if((Q.width>G||Q.height>G)&&(et=G/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(et*Q.width),ft=Math.floor(et*Q.height);u===void 0&&(u=m(lt,ft));let Z=w?m(lt,ft):u;return Z.width=lt,Z.height=ft,Z.getContext("2d").drawImage(C,0,0,lt,ft),qt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+ft+")."),Z}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function y(C){return C.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,G,et,Q,lt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft;et&&(ft=t.get("EXT_texture_norm16"),ft||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),G===i.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),w===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),G===i.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),G===i.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let j=lt?kr:pe.getTransfer(Q);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=j===we?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),G===i.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,w){let G;return C?w===null||w===ti||w===Ts?G=i.DEPTH24_STENCIL8:w===Pn?G=i.DEPTH32F_STENCIL8:w===dr&&(G=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ti||w===Ts?G=i.DEPTH_COMPONENT24:w===Pn?G=i.DEPTH_COMPONENT32F:w===dr&&(G=i.DEPTH_COMPONENT16),G}function b(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==tn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),v.register(C,w,w)}function T(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function P(C){I(C.target)}function N(C){z(C.target)}function I(C){C.removeEventListener("dispose",P),T(C),O(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&h.delete(C)}function z(C){C.removeEventListener("dispose",N),T(C),H(C)}function k(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):I(w))}p.clear(),h.clear()}function O(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,et=d.get(G);if(et){let Q=et[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(et).length===0&&d.delete(G)}n.remove(C)}function B(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let G=C.source,et=d.get(G);delete et[w.__cacheKey],a.memory.textures--}function H(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&I(G),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let lt=0;lt<w.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=C.textures;for(let Q=0,lt=et.length;Q<lt;Q++){let ft=n.get(et[Q]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(C)}let $=0;function tt(){$=0}function st(){return $}function ct(C){$=C}function Ct(){let C=$;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function J(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function mt(C,w){let G=n.get(C);if(C.isVideoTexture&&Re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let et=C.image;if(et===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function Mt(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Vt(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Pt(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Vt(G,C,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function xt(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){oe(G,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Ot={[xs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},Ae={[De]:i.NEAREST,[Vo]:i.NEAREST_MIPMAP_NEAREST,[sh]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[yf]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},gt={[wf]:i.NEVER,[mh]:i.ALWAYS,[Tf]:i.LESS,[dh]:i.LEQUAL,[Ef]:i.EQUAL,[ph]:i.GEQUAL,[Af]:i.GREATER,[Rf]:i.NOTEQUAL};function zt(C,w){let G=w.magFilter,et=w.minFilter;if(w.type===Pn&&w.format!==ci&&w.format!==xi&&t.has("OES_texture_float_linear")===!1&&((G!==De||et!==De&&et!==Vo)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=De,et=et!==De&&et!==tn&&w.mipmaps.length>0?Vo:De),i.texParameteri(C,i.TEXTURE_WRAP_S,Ot[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ot[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ot[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ae[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ae[et]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===De||w.minFilter!==sh&&w.minFilter!==ki||w.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ft(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P),L(w));let et=w.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let lt=J(w);if(lt!==C.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[lt].usedTimes++;let ft=Q[C.__cacheKey];ft!==void 0&&(Q[C.__cacheKey].usedTimes--,ft.usedTimes===0&&B(w)),C.__cacheKey=lt,C.__webglTexture=Q[lt].texture}return G}function bt(C,w,G){return Math.floor(Math.floor(C/G)/w)}function Ht(C,w,G,et){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,et,w.data);else{lt.sort((Et,D)=>Et.start-D.start);let ft=0;for(let Et=1;Et<lt.length;Et++){let D=lt[ft],K=lt[Et],nt=D.start+D.count,at=bt(K.start,w.width,4),pt=bt(D.start,w.width,4);K.start<=nt+1&&at===pt&&bt(K.start+K.count-1,w.width,4)===at?D.count=Math.max(D.count,K.start+K.count-D.start):(++ft,lt[ft]=K)}lt.length=ft+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Et=0,D=lt.length;Et<D;Et++){let K=lt[Et],nt=Math.floor(K.start/4),at=Math.ceil(K.count/4),pt=nt%w.width,vt=Math.floor(nt/w.width),Gt=at,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,pt,vt,Gt,rt,G,et,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Vt(C,w,G){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let Q=Ft(C,w),lt=w.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+G);let ft=n.get(lt);if(lt.version!==ft.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let rt=pe.getPrimaries(pe.workingColorSpace),jt=w.colorSpace===Oi?null:pe.getPrimaries(w.colorSpace),Nt=w.colorSpace===Oi||rt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,s.maxTextureSize);j=Bt(w,j);let ot=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),D=S(w.internalFormat,ot,Et,w.normalized,w.colorSpace,w.isVideoTexture);zt(et,w);let K,nt=w.mipmaps,at=w.isVideoTexture!==!0,pt=ft.__version===void 0||Q===!0,vt=lt.dataReady,Gt=b(w,j);if(w.isDepthTexture)D=x(w.format===xi,w.type),pt&&(at?e.texStorage2D(i.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,ot,Et,null));else if(w.isDataTexture)if(nt.length>0){at&&pt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,nt[0].width,nt[0].height);for(let rt=0,jt=nt.length;rt<jt;rt++)K=nt[rt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ot,Et,K.data):e.texImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,ot,Et,K.data);w.generateMipmaps=!1}else at?(pt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,j.width,j.height),vt&&Ht(w,j,ot,Et)):e.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,ot,Et,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,nt[0].width,nt[0].height,j.depth);for(let rt=0,jt=nt.length;rt<jt;rt++)if(K=nt[rt],w.format!==Bn)if(ot!==null)if(at){if(vt)if(w.layerUpdates.size>0){let Nt=yh(K.width,K.height,w.format,w.type);for(let St of w.layerUpdates){let ie=K.data.subarray(St*Nt/K.data.BYTES_PER_ELEMENT,(St+1)*Nt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,St,K.width,K.height,1,ot,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,ot,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,j.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,ot,Et,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,j.depth,0,ot,Et,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{at&&pt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,nt[0].width,nt[0].height);for(let rt=0,jt=nt.length;rt<jt;rt++)K=nt[rt],w.format!==Bn?ot!==null?at?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ot,K.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ot,Et,K.data):e.texImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,ot,Et,K.data)}else if(w.isDataArrayTexture)if(at){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,j.width,j.height,j.depth),vt)if(w.layerUpdates.size>0){let rt=yh(j.width,j.height,w.format,w.type);for(let jt of w.layerUpdates){let Nt=j.data.subarray(jt*rt/j.data.BYTES_PER_ELEMENT,(jt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,j.width,j.height,1,ot,Et,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ot,Et,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ot,Et,j.data);else if(w.isData3DTexture)at?(pt&&e.texStorage3D(i.TEXTURE_3D,Gt,D,j.width,j.height,j.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ot,Et,j.data)):e.texImage3D(i.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ot,Et,j.data);else if(w.isFramebufferTexture){if(pt)if(at)e.texStorage2D(i.TEXTURE_2D,Gt,D,j.width,j.height);else{let rt=j.width,jt=j.height;for(let Nt=0;Nt<Gt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,D,rt,jt,0,ot,Et,null),rt>>=1,jt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),h.add(w),rt.onpaint=ie=>{let Ke=ie.changedElements;for(let qn of h)Ke.includes(qn.image)&&(qn.needsUpdate=!0)},rt.requestPaint();return}let jt;try{jt=rt.getElementImageDefaultSize(j)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;rt.requestPaint();return}let Nt=Math.ceil(jt.width),St=Math.ceil(jt.height);if(Nt===0||St===0)return;(pt||C.__width!==Nt||C.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Nt,C.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(at&&pt){let rt=Dt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,D,rt.width,rt.height)}for(let rt=0,jt=nt.length;rt<jt;rt++)K=nt[rt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ot,Et,K):e.texImage2D(i.TEXTURE_2D,rt,D,ot,Et,K);w.generateMipmaps=!1}else if(at){if(pt){let rt=Dt(j);e.texStorage2D(i.TEXTURE_2D,Gt,D,rt.width,rt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Et,j)}else e.texImage2D(i.TEXTURE_2D,0,D,ot,Et,j);y(w)&&w.mipmapsAutoUpdate===!0&&M(et),ft.__version=lt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function oe(C,w,G){if(w.image.length!==6)return;let et=Ft(C,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let lt=n.get(Q);if(Q.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let ft=pe.getPrimaries(pe.workingColorSpace),Z=w.colorSpace===Oi?null:pe.getPrimaries(w.colorSpace),j=w.colorSpace===Oi||ft===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,Et=w.image[0]&&w.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!ot&&!Et?D[St]=_(w.image[St],!0,s.maxCubemapSize):D[St]=Et?w.image[St].image:w.image[St],D[St]=Bt(w,D[St]);let K=D[0],nt=r.convert(w.format,w.colorSpace),at=r.convert(w.type),pt=S(w.internalFormat,nt,at,w.normalized,w.colorSpace),vt=w.isVideoTexture!==!0,Gt=lt.__version===void 0||et===!0,rt=Q.dataReady,jt=b(w,K);zt(i.TEXTURE_CUBE_MAP,w);let Nt;if(w.isDepthTexture){if(pt=x(w.format===xi,w.type),Gt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,K.width,K.height,0,nt,at,null)}else if(ot){vt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,pt,K.width,K.height);for(let St=0;St<6;St++){Nt=D[St].mipmaps;for(let ie=0;ie<Nt.length;ie++){let Ke=Nt[ie];w.format!==Bn?nt!==null?vt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,Ke.width,Ke.height,nt,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,pt,Ke.width,Ke.height,0,Ke.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,Ke.width,Ke.height,nt,at,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,pt,Ke.width,Ke.height,0,nt,at,Ke.data)}}}else{if(Nt=w.mipmaps,vt&&Gt){Nt.length>0&&jt++;let St=Dt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,pt,St.width,St.height)}for(let St=0;St<6;St++)if(Et){vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,nt,at,D[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,D[St].width,D[St].height,0,nt,at,D[St].data);for(let ie=0;ie<Nt.length;ie++){let qn=Nt[ie].image[St].image;vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,qn.width,qn.height,nt,at,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,pt,qn.width,qn.height,0,nt,at,qn.data)}}else{vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,at,D[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,nt,at,D[St]);for(let ie=0;ie<Nt.length;ie++){let Ke=Nt[ie];vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,nt,at,Ke.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,pt,nt,at,Ke.image[St])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function me(C,w,G,et,Q,lt){let ft=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),j=S(G.internalFormat,ft,Z,G.normalized,G.colorSpace),ot=n.get(w),Et=n.get(G);if(Et.__renderTarget=w,!ot.__hasExternalTextures){let D=Math.max(1,w.width>>lt),K=Math.max(1,w.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,j,D,K,w.depth,0,ft,Z,null):e.texImage2D(Q,lt,j,D,K,0,ft,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Et.__webglTexture,0,Qt(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Et.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let et=w.depthTexture,Q=et&&et.isDepthTexture?et.type:null,lt=x(w.stencilBuffer,Q),ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(w),lt,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(w),lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,C)}else{let et=w.textures;for(let Q=0;Q<et.length;Q++){let lt=et[Q],ft=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),j=S(lt.internalFormat,ft,Z,lt.normalized,lt.colorSpace);ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,w,G){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(w.depthTexture);Q.__renderTarget=w;let lt=et?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),et?xt(w.depthTexture,0):mt(w.depthTexture,0);let ft=Q.__webglTexture,Z=Qt(w),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ot=w.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ci)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,j,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,j,ft,0);else if(w.depthTexture.format===xi)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,j,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=et}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)Me(w.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Me(w.__webglFramebuffer[0],C,0):Me(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),Ve(w.__webglDepthbuffer[et],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ve(w.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,w,G){let et=n.get(C);w!==void 0&&me(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&le(C)}function Ce(C){let w=C.texture,G=n.get(C),et=n.get(w);C.addEventListener("dispose",N),L(C);let Q=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),lt){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[Z][j]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Z=0,j=Q.length;Z<j;Z++){let ot=n.get(Q[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let j=Q[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let ot=r.convert(j.format,j.colorSpace),Et=r.convert(j.type),D=S(j.internalFormat,ot,Et,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),K=Qt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),zt(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)me(G.__webglFramebuffer[Z][j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else me(G.__webglFramebuffer[Z],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,j=Q.length;Z<j;Z++){let ot=Q[Z],Et=n.get(ot),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Et.__webglTexture),zt(D,ot),me(G.__webglFramebuffer,C,ot,i.COLOR_ATTACHMENT0+Z,D,0),y(ot)&&M(D)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),zt(Z,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)me(G.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,Z,j);else me(G.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,Z,0);y(w)?M(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&le(C)}function F(C){let w=C.textures;for(let G=0,et=w.length;G<et;G++){let Q=w[G];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let lt=R(C),ft=n.get(Q).__webglTexture;e.bindTexture(lt,ft),M(lt),e.unbindTexture()}}}let Ye=[];function _e(C){if(C.samples>0){if(ut(C)===!1){let w=C.textures,G=C.width,et=C.height,Q=i.COLOR_BUFFER_BIT,lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(C),Z=w.length>1;if(Z)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let Et=n.get(w[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,Q,i.NEAREST),l===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ye.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let Et=n.get(w[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Qt(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(C){let w=a.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function Bt(C,w){let G=C.colorSpace,et=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==vs&&G!==Oi&&(pe.getTransfer(G)===we?(et!==Bn||Q!==On)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",G)),w}function Dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=tt,this.getTextureUnits=st,this.setTextureUnits=ct,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=Pt,this.setTextureCube=xt,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ut,this.dispose=k}function Xv(i,t){function e(n,s=Oi){let r,a=pe.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Bn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===uh)return i.RED;if(n===$o)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===oa||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===wl||n===la||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:qv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Uh,m={},_=e.getContextAttributes(),y=null,M=null,R=[],S=[],x=new Jt,b=null,L=null,T=new yn;T.viewport=new ye;let P=new yn;P.viewport=new ye;let N=[T,P],I=new Bo,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=R[J];return mt===void 0&&(mt=new ir,R[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=R[J];return mt===void 0&&(mt=new ir,R[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=R[J];return mt===void 0&&(mt=new ir,R[J]=mt),mt.getHandSpace()};function O(J){let mt=S.indexOf(J.inputSource);if(mt===-1)return;let Mt=R[mt];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,c||a),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let J=0;J<R.length;J++){let mt=S[J];mt!==null&&(S[J]=null,R[J].disconnect(mt))}z=null,k=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(y),d=null,u=null,h=null,s=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?xi:ci,Pt=_.stencil?Ts:ti);let Ot={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new dn(u.textureWidth,u.textureHeight,{format:Bn,type:On,depthTexture:new Ui(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new dn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(J){for(let mt=0;mt<J.removed.length;mt++){let Mt=J.removed[mt],Pt=S.indexOf(Mt);Pt>=0&&(S[Pt]=null,R[Pt].disconnect(Mt))}for(let mt=0;mt<J.added.length;mt++){let Mt=J.added[mt],Pt=S.indexOf(Mt);if(Pt===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=S.length){S.push(Mt),Pt=Ot;break}else if(S[Ot]===null){S[Ot]=Mt,Pt=Ot;break}if(Pt===-1)break}let xt=R[Pt];xt&&xt.connect(Mt)}}function $(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,Mt=J.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),I.near=P.near=T.near=mt,I.far=P.far=T.far=Mt,(z!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,k=I.far),I.layers.mask=J.layers.mask|6,T.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Pt=J.parent,xt=I.cameras;$(I,Pt);for(let Ot=0;Ot<xt.length;Ot++)$(xt[Ot],Pt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,I,Pt)};function tt(J,mt,Mt){Mt===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=yo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let st=null;function ct(J,mt){if(f=mt.getViewerPose(c||a),p=mt,f!==null){let Mt=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Pt=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,Pt=!0);for(let gt=0;gt<Mt.length;gt++){let zt=Mt[gt],Ft=null;if(d!==null)Ft=d.getViewport(zt);else{let Ht=h.getViewSubImage(u,zt);Ft=Ht.viewport,gt===0&&(t.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(M))}let bt=N[gt];bt===void 0&&(bt=new yn,bt.layers.enable(gt),bt.viewport=new ye,N[gt]=bt),bt.matrix.fromArray(zt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(zt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),gt===0&&(I.matrix.copy(bt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pt===!0&&I.cameras.push(bt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let gt=h.getDepthInformation(Mt[0]);gt&&gt.isValid&&gt.texture&&g.init(gt,s.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let gt=0;gt<Mt.length;gt++){let zt=Mt[gt].camera;if(zt){let Ft=m[zt];Ft||(Ft=new Kr,m[zt]=Ft);let bt=h.getCameraImage(zt);Ft.sourceTexture=bt}}}}for(let Mt=0;Mt<R.length;Mt++){let Pt=S[Mt],xt=R[Mt];Pt!==null&&xt!==void 0&&xt.update(Pt,mt,c||a)}st&&st(J,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Ct=new ad;Ct.setAnimationLoop(ct),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}},Yv=new Xe,gd=new $t;gd.set(-1,0,0,0,1,0,0,0,1);function Kv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zv(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(_,R);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),M=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let L=0,T=b.length;L<T;L++)f(b[L],S,L,R);else f(b,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,M,R){if(u(_,y,M,R)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let T=x[L],P=v(T,!0);h(T,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,R){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){R[x]===void 0&&(R[x]=[]);let b=R[x],L=!1;for(let T=0;T<S.length;T++)d(S[T],b,T)===!0&&(L=!0);return L}return d(S,R,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let R=y[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,R=16;for(let x=0,b=y.length;x<b;x++){let L=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,P=L.length;T<P;T++){let N=L[T],I=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(y[x])||Array.isArray(N.value),k=M;for(let B=0,H=I.length;B<H;B++){let $=I[B],tt=v($,z),st=M%R,ct=st%tt.boundary,Ct=st+ct;M+=ct,Ct!==0&&R-Ct<tt.storage&&(M+=R-Ct),B===0&&(k=M),M+=tt.storage}let O=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new O((M-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let S=M%R;return S>0&&(M+=R-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var Jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function jv(){return vi===null&&(vi=new rr(Jv,16,16,rs,ei),vi.name="DFG_LUT",vi.minFilter=tn,vi.magFilter=tn,vi.wrapS=oi,vi.wrapT=oi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Nl=class{constructor(t={}){let{canvas:e=Cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=On}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([Ko,Yo,$o]),m=new Set([On,ti,dr,Ts,Xo,qo]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,x=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,N=null,I=null,z=null,k=null;this._outputColorSpace=on;let O=0,B=0,H=null,$=-1,tt=null,st=new ye,ct=new ye,Ct=null,J=new ue(0),mt=0,Mt=e.width,Pt=e.height,xt=1,Ot=null,Ae=null,gt=new ye(0,0,Mt,Pt),zt=new ye(0,0,Mt,Pt),Ft=!1,bt=new Ms,Ht=new To,Vt=!1,oe=!1,me=new Xe,Ve=new W,Me=new ye,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return H===null?xt:1}let F=n;function Ye(E,U){return e.getContext(E,U)}let _e,Qt,ut,Re,Bt,Dt,C,w,G,et,Q,lt,ft,Z,j,ot,Et,D,K,nt,at,pt,vt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),F===null){let U="webgl2";if(F=Ye(U,E),F===null)throw Ye(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+E.message),E}function Gt(){_e=new cx(F),_e.init(),at=new Xv(F,_e),Qt=new jg(F,_e,t,at),ut=new Vv(F,_e),Qt.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),I=F.createFramebuffer(),z=F.createFramebuffer(),k=F.createFramebuffer(),Re=new fx(F),Bt=new Cv,Dt=new Wv(F,_e,ut,Bt,Qt,at,Re),C=new lx(T),w=new um(F),pt=new Zg(F,w),G=new hx(F,w,Re,pt),et=new px(F,G,w,pt,Re),D=new dx(F,Qt,Dt),j=new Qg(Bt),Q=new Rv(T,C,_e,Qt,pt,j),lt=new Kv(T,Bt),ft=new Iv,Z=new Fv(_e),Et=new Kg(T,C,ut,et,p,l),ot=new Gv(T,et,Qt),vt=new Zv(F,Re,Qt,ut),K=new Jg(F,_e,Re),nt=new ux(F,_e,Re),Re.programs=Q.programs,T.capabilities=Qt,T.extensions=_e,T.properties=Bt,T.renderLists=ft,T.shadowMap=ot,T.state=ut,T.info=Re}v!==On&&(L=new gx(v,e.width,e.height,o,s,r));let rt=new zh(T,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E===void 0||E===xt||(xt=E,this.setSize(Mt,Pt,!1))},this.getSize=function(E){return E.set(Mt,Pt)},this.setSize=function(E,U,Y=!0){if(rt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,Pt=U,e.width=Math.floor(E*xt),e.height=Math.floor(U*xt),Y===!0&&(e.style.width=E+"px",e.style.height=U+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Mt*xt,Pt*xt).floor()},this.setDrawingBufferSize=function(E,U,Y){Mt=E,Pt=U,xt=Y,e.width=Math.floor(E*Y),e.height=Math.floor(U*Y),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(v===On){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(gt)},this.setViewport=function(E,U,Y,X){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,U,Y,X),ut.viewport(st.copy(gt).multiplyScalar(Ce()).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,U,Y,X){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,U,Y,X),ut.scissor(ct.copy(zt).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){ut.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Y=!0){let X=0;if(E){let q=!1;if(H!==null){let _t=H.texture.format;q=g.has(_t)}if(q){let _t=H.texture.type,It=m.has(_t),yt=Et.getClearColor(),Tt=Et.getClearAlpha(),kt=yt.r,Xt=yt.g,de=yt.b;It?(_[0]=kt,_[1]=Xt,_[2]=de,_[3]=Tt,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=kt,y[1]=Xt,y[2]=de,y[3]=Tt,F.clearBufferiv(F.COLOR,0,y))}else X|=F.COLOR_BUFFER_BIT}U&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L!==null&&L.dispose(),Et.dispose(),ft.dispose(),Z.dispose(),Dt.dispose(),Bt.dispose(),C.dispose(),et.dispose(),G.dispose(),pt.dispose(),vt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",pu),rt.removeEventListener("sessionend",mu),cs.stop()};function jt(E){E.preventDefault(),Br("WebGLRenderer: Context Lost."),P=!0}function Nt(){Br("WebGLRenderer: Context Restored."),P=!1;let E=Re.autoReset,U=ot.enabled,Y=ot.autoUpdate,X=ot.needsUpdate,q=ot.type;Gt(),Re.autoReset=E,ot.enabled=U,ot.autoUpdate=Y,ot.needsUpdate=X,ot.type=q}function St(E){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ie(E){let U=E.target;U.removeEventListener("dispose",ie),Ke(U)}function Ke(E){qn(E),Bt.remove(E)}function qn(E){let U=Bt.get(E).programs;U!==void 0&&(U.forEach(function(Y){Q.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Y,X,q,_t){U===null&&(U=le);let It=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=_p(E,U,Y,X,q);ut.setMaterial(X,It);let Tt=Y.index,kt=1;if(X.wireframe===!0){if(Tt=G.getWireframeAttribute(Y),Tt===void 0)return;kt=2}let Xt=Y.drawRange,de=Y.attributes.position,Ut=Xt.start*kt,ce=(Xt.start+Xt.count)*kt;_t!==null&&(Ut=Math.max(Ut,_t.start*kt),ce=Math.min(ce,(_t.start+_t.count)*kt)),Tt!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,Tt.count)):de!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,de.count));let We=ce-Ut;if(We<0||We===1/0)return;pt.setup(q,X,yt,Y,Tt);let Ne,Le=K;if(Tt!==null&&(Ne=w.get(Tt),Le=nt,Le.setIndex(Ne)),q.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*Ce()),Le.setMode(F.LINES)):Le.setMode(F.TRIANGLES);else if(q.isLine){let gn=X.linewidth;gn===void 0&&(gn=1),ut.setLineWidth(gn*Ce()),q.isLineSegments?Le.setMode(F.LINES):q.isLineLoop?Le.setMode(F.LINE_LOOP):Le.setMode(F.LINE_STRIP)}else q.isPoints?Le.setMode(F.POINTS):q.isSprite&&Le.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Le.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let gn=q._multiDrawStarts,Lt=q._multiDrawCounts,Tn=q._multiDrawCount,be=Tt?w.get(Tt).bytesPerElement:1,hs=Bt.get(X).currentProgram.getUniforms();for(let xn=0;xn<Tn;xn++)hs.setValue(F,"_gl_DrawID",xn),Le.render(gn[xn]/be,Lt[xn])}else if(q.isInstancedMesh)Le.renderInstances(Ut,We,q.count);else if(Y.isInstancedBufferGeometry){let gn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,gn);Le.renderInstances(Ut,We,Lt)}else Le.render(Ut,We)};function du(E,U,Y,X){N!==null&&E.isNodeMaterial&&N.setObject(X,E),Vt===!0&&j.setState(E,Y,!1),E.transparent===!0&&E.side===Te&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Ar(E,U,X),E.side=ns,E.needsUpdate=!0,Ar(E,U,X),E.side=Te):Ar(E,U,X)}this.compile=function(E,U,Y=null){Y===null&&(Y=E),N!==null&&N.renderStart(E,U,Y),S=Z.get(Y),S.init(U),b.push(S),Y.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==Y&&E.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),oe=this.localClippingEnabled,Vt=j.init(this.clippingPlanes,oe),Vt===!0&&j.setGlobalState(this.clippingPlanes,U),N!==null&&ot.render(S.state.shadowsArray,Y,U);let X=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){let yt=_t[It];du(yt,Y,U,q),X.add(yt)}else du(_t,Y,U,q),X.add(_t)}),S=b.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(E,U,Y=null){let X=this.compile(E,U,Y);return new Promise(q=>{function _t(){if(X.forEach(function(It){let Tt=Bt.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&X.delete(It)}),X.size===0){q(E);return}setTimeout(_t,10)}_e.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let rc=null;function xp(E){rc&&rc(E)}function pu(){cs.stop()}function mu(){cs.start()}let cs=new ad;cs.setAnimationLoop(xp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(E){rc=E,rt.setAnimationLoop(E),E===null?cs.stop():cs.start()},rt.addEventListener("sessionstart",pu),rt.addEventListener("sessionend",mu),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,U);let Y=rt.enabled===!0&&rt.isPresenting===!0,X=L!==null&&(H===null||Y)&&L.begin(T,H);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,U,H),S=Z.get(E,b.length),S.init(U),S.state.textureUnits=Dt.getTextureUnits(),b.push(S),me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ht.setFromArrayCamera(U):bt.setFromProjectionMatrix(me,Vn,U.reversedDepth),oe=this.localClippingEnabled,Vt=j.init(this.clippingPlanes,oe),R=ft.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&ac(It,U,-1/0,T.sortObjects)}ac(E,U,0,T.sortObjects),R.finish(),N!==null&&N.updateLights(S.state.lightsArray),T.sortObjects===!0&&R.sort(Ot,Ae),Se=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Se&&Et.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&j.beginShadows();let q=S.state.shadowsArray;if(ot.render(q,E,U),Vt===!0&&j.endShadows(),(X&&L.hasRenderPass())===!1){let It=R.opaque,yt=R.transmissive;if(S.setupLights(),U.isArrayCamera){let Tt=U.cameras;if(yt.length>0)for(let kt=0,Xt=Tt.length;kt<Xt;kt++){let de=Tt[kt];xu(It,yt,E,de)}Se&&Et.render(E);for(let kt=0,Xt=Tt.length;kt<Xt;kt++){let de=Tt[kt];gu(R,E,de,de.viewport)}}else yt.length>0&&xu(It,yt,E,U),Se&&Et.render(E),gu(R,E,U)}H!==null&&B===0&&(Dt.updateMultisampleRenderTarget(H),Dt.updateRenderTargetMipmap(H)),X&&L.end(T),E.isScene===!0&&E.onAfterRender(T,E,U),pt.resetDefaultState(),$=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],Dt.setTextureUnits(S.state.textureUnits),Vt===!0&&j.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function ac(E,U,Y,X){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let It=U.isArrayCamera?Ht:bt;if(!E.frustumCulled||E.intersectsFrustum(It)){X&&Me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(me);let yt=et.update(E),Tt=E.material;Tt.visible&&R.push(E,yt,Tt,Y,Me.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let It=U.isArrayCamera?Ht:bt;if(!E.frustumCulled||E.intersectsFrustum(It)){let yt=et.update(E),Tt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Me.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Me.copy(yt.boundingSphere.center)),Me.applyMatrix4(E.matrixWorld).applyMatrix4(me)),Array.isArray(Tt)){let kt=yt.groups;for(let Xt=0,de=kt.length;Xt<de;Xt++){let Ut=kt[Xt],ce=Tt[Ut.materialIndex];ce&&ce.visible&&R.push(E,yt,ce,Y,Me.z,Ut,U)}}else Tt.visible&&R.push(E,yt,Tt,Y,Me.z,null,U)}}}let _t=E.children;for(let It=0,yt=_t.length;It<yt;It++)ac(_t[It],U,Y,X)}function gu(E,U,Y,X){let{opaque:q,transmissive:_t,transparent:It}=E;S.setupLightsView(Y),Vt===!0&&j.setGlobalState(T.clippingPlanes,Y),X&&ut.viewport(st.copy(X)),q.length>0&&Ra(q,U,Y),_t.length>0&&Ra(_t,U,Y),It.length>0&&Ra(It,U,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function xu(E,U,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Ut=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new dn(1,1,{generateMipmaps:!0,type:Ut?ei:On,minFilter:ki,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let _t=S.state.transmissionRenderTarget[X.id],It=X.viewport||st;_t.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let yt=T.getRenderTarget(),Tt=T.getActiveCubeFace(),kt=T.getActiveMipmapLevel();T.setRenderTarget(_t),T.getClearColor(J),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),Se&&Et.render(Y);let Xt=T.toneMapping;T.toneMapping=gi;let de=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Vt===!0&&j.setGlobalState(T.clippingPlanes,X),Ra(E,Y,X),Dt.updateMultisampleRenderTarget(_t),Dt.updateRenderTargetMipmap(_t),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,We=U.length;ce<We;ce++){let Ne=U[ce],{object:Le,geometry:gn,material:Lt,group:Tn}=Ne;if(Lt.side===Te&&Le.layers.test(X.layers)){let be=Lt.side;Lt.side=pn,Lt.needsUpdate=!0,vu(Le,Y,X,gn,Lt,Tn),Lt.side=be,Lt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Dt.updateMultisampleRenderTarget(_t),Dt.updateRenderTargetMipmap(_t))}T.setRenderTarget(yt,Tt,kt),T.setClearColor(J,mt),de!==void 0&&(X.viewport=de),T.toneMapping=Xt}function Ra(E,U,Y){let X=U.isScene===!0?U.overrideMaterial:null;for(let q=0,_t=E.length;q<_t;q++){let It=E[q],{object:yt,geometry:Tt,group:kt}=It,Xt=It.material;Xt.allowOverride===!0&&X!==null&&(Xt=X),yt.layers.test(Y.layers)&&vu(yt,U,Y,Tt,Xt,kt)}}function vu(E,U,Y,X,q,_t){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(T,U,Y,X,q,_t),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(T,U,Y,X,E,_t),q.transparent===!0&&q.side===Te&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,T.renderBufferDirect(Y,U,X,q,E,_t),q.side=ns,q.needsUpdate=!0,T.renderBufferDirect(Y,U,X,q,E,_t),q.side=Te):T.renderBufferDirect(Y,U,X,q,E,_t),E.onAfterRender(T,U,Y,X,q,_t)}function _u(E){let U=0;for(let Y of E)Y.texture!==null&&U++;return U}function Ar(E,U,Y){U.isScene!==!0&&(U=le);let X=Bt.get(E),q=S.state.lights,_t=S.state.shadowsArray,It=q.state.version,yt=Q.getParameters(E,q.state,_t,U,Y,S.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(yt),kt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=C.get(E.envMap||X.environment,Xt),X.envMapRotation=X.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",ie),kt=new Map,X.programs=kt,X.programVariants=new Map);let de=kt.get(Tt);if(de!==void 0){if(X.currentProgram===de&&X.lightsStateVersion===It)return Mu(E,yt),de}else yt.uniforms=Q.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Y,yt),E.onBeforeCompile(yt,T),de=Q.acquireProgram(yt,Tt),kt.set(Tt,de),X.uniforms=yt.uniforms;let Ut=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=j.uniform),Mu(E,yt),X.needsLights=Mp(E),X.lightsStateVersion=It,X.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.sunLights.value=q.state.sun,Ut.sunLightShadows.value=q.state.sunShadow,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.sunShadowMatrix.value=q.state.sunShadowMatrix,Ut.sunShadowCascade.value=q.state.sunShadowCascade,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=_u(S.state.lightProbeGridArray),X.currentProgram=de,X.uniformsList=null,de}function vp(E,U,Y,X,q){let _t=Bt.get(E),It=_t.currentProgram.id+","+X+","+q,yt=_t.programVariants.get(It);return yt===void 0?(yt=Ar(E,U,Y),_t.programVariants.set(It,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=q),yt}function yu(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Mu(E,U){let Y=Bt.get(E);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function _p(E,U,Y,X,q){U.isScene!==!0&&(U=le),Dt.resetTextureUnits();let _t=U.fog,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,yt=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pe.workingColorSpace,Tt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,kt=C.get(X.envMap||It,Tt),Xt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,de=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!Y.morphAttributes.position,ce=!!Y.morphAttributes.normal,We=!!Y.morphAttributes.color,Ne=gi;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ne=T.toneMapping);let Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gn=Le!==void 0?Le.length:0,Lt=Bt.get(X),Tn=S.state.lights;if(Vt===!0&&(oe===!0||E!==tt)){let Ue=E===tt&&X.id===$;j.setState(X,E,Ue)}let be=!1,hs=!1;X.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Tn.state.version||q.isBatchedMesh&&Lt.batching===!1||!q.isBatchedMesh&&Lt.batching===!0||q.isBatchedMesh&&Lt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Lt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Lt.instancing===!1||!q.isInstancedMesh&&Lt.instancing===!0||q.isSkinnedMesh&&Lt.skinning===!1||!q.isSkinnedMesh&&Lt.skinning===!0||q.isInstancedMesh&&Lt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Lt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Lt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Lt.instancingMorph===!1&&q.morphTexture!==null||Lt.envMap!==kt||X.fog===!0&&Lt.fog!==_t||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==j.numPlanes||Lt.numIntersection!==j.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==de||Lt.morphTargets!==Ut||Lt.morphNormals!==ce||Lt.morphColors!==We||Lt.morphTargetsCount!==gn||Lt.numLightProbeGrids!==_u(S.state.lightProbeGridArray)?be=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==Ne)&&(hs=!0):(be=!0,Lt.__version=X.version);let xn=Lt.currentProgram;(be===!0||hs===!0)&&(xn=hs===!0?vp(X,U,q,yt,Ne):Ar(X,U,q),N&&X.isNodeMaterial&&N.onUpdateProgram(X,xn,Lt));let Ca=!1,Xi=!1,us=!1,xe=xn.getUniforms(),an=Lt.uniforms;if(ut.useProgram(xn.program)&&(Ca=!0,Xi=!0,us=!0),X.id!==$&&($=X.id,Xi=!0),Ca||tt!==E){ut.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(F,"projectionMatrix",E.projectionMatrix),xe.setValue(F,"viewMatrix",E.matrixWorldInverse);let Qe=xe.map.cameraPosition;Qe!==void 0&&Qe.setValue(F,Ve.setFromMatrixPosition(E.matrixWorld)),Qt.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Xi=!0,us=!0)}if(Lt.needsLights&&(Tn.state.sunShadowMap.length>0&&xe.setValue(F,"sunShadowMap",Tn.state.sunShadowMap,Dt),Tn.state.directionalShadowMap.length>0&&xe.setValue(F,"directionalShadowMap",Tn.state.directionalShadowMap,Dt),Tn.state.spotShadowMap.length>0&&xe.setValue(F,"spotShadowMap",Tn.state.spotShadowMap,Dt),Tn.state.pointShadowMap.length>0&&xe.setValue(F,"pointShadowMap",Tn.state.pointShadowMap,Dt)),q.isSkinnedMesh){xe.setOptional(F,q,"bindMatrix"),xe.setOptional(F,q,"bindMatrixInverse");let Ue=q.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),xe.setValue(F,"boneTexture",Ue.boneTexture,Dt))}q.isBatchedMesh&&(xe.setOptional(F,q,"batchingTexture"),xe.setValue(F,"batchingTexture",q._matricesTexture,Dt),xe.setOptional(F,q,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",q._indirectTexture,Dt),xe.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",q._colorsTexture,Dt));let $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&D.update(q,Y,xn),(Xi||Lt.receiveShadow!==q.receiveShadow)&&(Lt.receiveShadow=q.receiveShadow,xe.setValue(F,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=jv()),Xi){if(xe.setValue(F,"toneMappingExposure",T.toneMappingExposure),Lt.needsLights&&yp(an,us),_t&&X.fog===!0&&lt.refreshFogUniforms(an,_t),lt.refreshMaterialUniforms(an,X,xt,Pt,S.state.transmissionRenderTarget[E.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ue=M,Qe=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(Ue.textures[Qe]=ii.texture,Ue.min[Qe]=ii.boundingBox.min,Ue.max[Qe]=ii.boundingBox.max,Ue.resolution[Qe]=ii.resolution,Ue.intensity[Qe]=ii.intensity,Qe++);for(let ii in Ue)Ue[ii].length=Qe;an.probesSH.value=Ue.textures,an.probesMin.value=Ue.min,an.probesMax.value=Ue.max,an.probesResolution.value=Ue.resolution,an.probesIntensity.value=Ue.intensity}pr.upload(F,yu(Lt),an,Dt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(pr.upload(F,yu(Lt),an,Dt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(F,"center",q.center),xe.setValue(F,"modelViewMatrix",q.modelViewMatrix),xe.setValue(F,"normalMatrix",q.normalMatrix),xe.setValue(F,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ue=X.uniformsGroups;for(let Qe=0,ii=Ue.length;Qe<ii;Qe++){let Su=Ue[Qe];vt.update(Su,xn),vt.bind(Su,xn)}}return xn}function yp(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Mp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,U,Y){let X=Bt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Bt.get(E.texture).__webglTexture=U,Bt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Y=Bt.get(E);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Y=0){H=E,O=U,B=Y;let X=null,q=!1,_t=!1;if(E){let yt=Bt.get(E);if(yt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,yt.__webglFramebuffer),st.copy(E.viewport),ct.copy(E.scissor),Ct=E.scissorTest,ut.viewport(st),ut.scissor(ct),ut.setScissorTest(Ct),$=-1;return}else if(yt.__webglFramebuffer===void 0)Dt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Dt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&Bt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let kt=Bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?X=kt[U][Y]:X=kt[U],q=!0):E.samples>0&&Dt.useMultisampledRTT(E)===!1?X=Bt.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?X=kt[Y]:X=kt,st.copy(E.viewport),ct.copy(E.scissor),Ct=E.scissorTest}else st.copy(gt).multiplyScalar(xt).round(),ct.copy(zt).multiplyScalar(xt).round(),Ct=Ft;if(Y!==0&&(X=I),ut.bindFramebuffer(F.FRAMEBUFFER,X)&&ut.drawBuffers(E,X),ut.viewport(st),ut.scissor(ct),ut.setScissorTest(Ct),q){let yt=Bt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,Y)}else if(_t){let yt=U;for(let Tt=0;Tt<E.textures.length;Tt++){let kt=Bt.get(E.textures[Tt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Tt,kt.__webglTexture,Y,yt)}}else if(E!==null&&Y!==0){let yt=Bt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,Y)}$=-1};function bu(E){let U=Bt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Qt.textureFormatReadable(E.format),U.__typeReadable=Qt.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Y,X,q,_t,It,yt=0){if(!(E&&E.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let kt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);try{let Xt=E.textures[yt],de=Xt.format,Ut=Xt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let ce=bu(Xt);if(ce.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-X&&Y>=0&&Y<=E.height-q&&F.readPixels(U,Y,X,q,at.convert(de),at.convert(Ut),_t)}finally{ut.bindFramebuffer(F.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,U,Y,X,q,_t,It,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(U>=0&&U<=E.width-X&&Y>=0&&Y<=E.height-q){let kt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);let Xt=E.textures[yt],de=Xt.format,Ut=Xt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let ce=bu(Xt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(U,Y,X,q,at.convert(de),at.convert(Ut),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(F.READ_FRAMEBUFFER,kt);let Ne=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await If(F,Ne,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(We),F.deleteSync(Ne),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Y=0){let X=Math.pow(2,-Y),q=Math.floor(E.image.width*X),_t=Math.floor(E.image.height*X),It=U!==null?U.x:0,yt=U!==null?U.y:0;Dt.setTexture2D(E,0),ut.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,It,yt,q,_t),ut.unbindTexture()},this.copyTextureToTexture=function(E,U,Y=null,X=null,q=0,_t=0){let It,yt,Tt,kt,Xt,de,Ut,ce,We,Ne=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(Y!==null)It=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Xt=Y.min.y,de=Y.isBox3?Y.min.z:0;else{let xe=Math.pow(2,-q);It=Math.floor(E.width*xe),yt=Math.floor(E.height*xe),E.isDataArrayTexture?Tt=Ne.depth:E.isData3DTexture?Tt=Math.floor(Ne.depth*xe):Tt=1,kt=0,Xt=0,de=0}X!==null?(Ut=X.x,ce=X.y,We=X.z):(Ut=0,ce=0,We=0);let Le=at.convert(U.format),gn=at.convert(U.type),Lt;U.isData3DTexture?(Dt.setTexture3D(U,0),Lt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Dt.setTexture2DArray(U,0),Lt=F.TEXTURE_2D_ARRAY):(Dt.setTexture2D(U,0),Lt=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Tn=ut.getParameter(F.UNPACK_ROW_LENGTH),be=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),hs=ut.getParameter(F.UNPACK_SKIP_PIXELS),xn=ut.getParameter(F.UNPACK_SKIP_ROWS),Ca=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Ne.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ne.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,kt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let Xi=E.isDataArrayTexture||E.isData3DTexture,us=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let xe=Bt.get(E),an=Bt.get(U),$n=Bt.get(xe.__renderTarget),Ue=Bt.get(an.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,$n.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Qe=0;Qe<Tt;Qe++)Xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,q,de+Qe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(U).__webglTexture,_t,We+Qe)),F.blitFramebuffer(kt,Xt,kt+It,Xt+yt,Ut,ce,Ut+It,ce+yt,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Bt.has(E)){let xe=Bt.get(E),an=Bt.get(U);ut.bindFramebuffer(F.READ_FRAMEBUFFER,z),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let $n=0;$n<Tt;$n++)Xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.__webglTexture,q,de+$n):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,q),us?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,an.__webglTexture,_t,We+$n):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,an.__webglTexture,_t),q!==0?F.blitFramebuffer(kt,Xt,kt+It,Xt+yt,Ut,ce,Ut+It,ce+yt,F.COLOR_BUFFER_BIT,F.NEAREST):us?F.copyTexSubImage3D(Lt,_t,Ut,ce,We+$n,kt,Xt,It,yt):F.copyTexSubImage2D(Lt,_t,Ut,ce,kt,Xt,It,yt);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else us?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Lt,_t,Ut,ce,We,It,yt,Tt,Le,gn,Ne.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,_t,Ut,ce,We,Ne.width,Ne.height,Tt,Le,Ne.data):F.texSubImage3D(Lt,_t,Ut,ce,We,It,yt,Tt,Le,gn,Ne):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Ut,ce,It,yt,Le,gn,Ne.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Ut,ce,Ne.width,Ne.height,Le,Ne.data):F.texSubImage2D(F.TEXTURE_2D,_t,Ut,ce,It,yt,Le,gn,Ne);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Tn),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,hs),ut.pixelStorei(F.UNPACK_SKIP_ROWS,xn),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,Ca),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Lt),ut.unbindTexture()},this.initRenderTarget=function(E){Bt.get(E).__webglFramebuffer===void 0&&Dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Dt.setTextureCube(E,0):E.isData3DTexture?Dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Dt.setTexture2DArray(E,0):Dt.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){O=0,B=0,H=null,ut.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Fl=[-.6603,.5002,-.5602],Xn=`
precision highp float;
uniform float uExp;
const vec3 SD=vec3(-0.6603,0.5002,-0.5602),SC=vec3(3.15,2.22,1.28),SK=vec3(.47,.50,.62);
float sunAt(vec3 p){vec2 q=abs(p.xz+SD.xz*(32.8-p.y)*.62)-vec2(56.,37.5);float d=length(max(q,0.))+min(max(q.x,q.y),0.);return smoothstep(9.9,9.1,d);} // ظل السقف
// هوا الملعب: غبار ناعم بيضوّي جهة الشمس، وأشعة بتبيّن من تحت السقف
vec3 air(vec3 c,vec3 p){vec3 r=p-cameraPosition;float d=length(r);r/=d;float g=pow(.5+.5*dot(r,normalize(vec3(SD.x,.12,SD.z))),3.5);float a=(1.-exp(-max(d-20.,0.)*mix(.0022,.0052,g)))*mix(.85,.22,smoothstep(5.,18.,cameraPosition.y)); if(a<.004)return c; // من فوق طبقة الغبار أخفّ
 float L=.75; if(cameraPosition.y<14.){L=0.;for(int i=0;i<3;i++)L+=sunAt(cameraPosition+r*d*(.42+.24*float(i)));L/=3.;}
 return mix(c,mix(vec3(.30,.31,.38),vec3(1.55,.98,.50),g)*(.40+.75*L),a);}
vec3 tone(vec3 c){c*=uExp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(c,0.,1.);float l_=dot(c,vec3(.3,.6,.1));c=mix(vec3(l_),c,1.10);c*=mix(vec3(.90,.97,1.12),vec3(1.05,1.,.93),smoothstep(.0,.45,l_));c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
`,yi={uExp:{value:1},uTime:{value:0}},kl=82,os=22,sn,kh,vr,xd,Wn={},Yt={},vd={};async function yd(i,t=()=>{}){let e=async a=>{let o=await fetch(i+a+"?v="+(window.__v||""));if(!o.ok)throw new Error(a);return t(),o},n=new Ss,s=a=>new Promise((o,l)=>n.load(i+a+"?v="+(window.__v||""),c=>{c.colorSpace=on,c.flipY=!1,c.anisotropy=4,t(),o(c)},void 0,l)),r;[sn,vr,kh,xd,...r]=await Promise.all([e("people.json").then(a=>a.json()),e("people.bin").then(a=>a.arrayBuffer()),e("anim.json").then(a=>a.json()),e("anim.bin").then(a=>a.arrayBuffer()),s("m.webp"),s("f.webp"),s("mh.webp"),s("fh.webp")]),sn.tex={m:r[0],f:r[1],mh:r[2],fh:r[3]},sn.bones.forEach((a,o)=>Yt[a]=o),sn.bones.forEach((a,o)=>vd[o]=Yt[a.endsWith("_l")?a.slice(0,-1)+"r":a.endsWith("_r")?a.slice(0,-1)+"l":a]);for(let a in kh){let[o,l,c,f]=kh[a],h=new Int16Array(xd,o,l*91),u=new Float32Array(l*91);for(let p=0;p<u.length;p++)u[p]=p%91<3?h[p]/8e3:h[p]/32767;Wn[a]={n:a,f:l,loop:!!c,ev:f,d:u,dur:(c?l:l-1)/30};let d=new Float32Array(u.length);for(let p=0;p<l;p++){let v=p*91;d[v]=-u[v],d[v+1]=u[v+1],d[v+2]=u[v+2];for(let g=0;g<os;g++){let m=v+3+vd[g]*4,_=v+3+g*4;d[_]=u[m],d[_+1]=-u[m+1],d[_+2]=-u[m+2],d[_+3]=u[m+3]}}Wn[a+"M"]={n:a+"M",f:l,loop:!!c,ev:f,d,dur:Wn[a].dur}}for(let a of"mf"){let o=sn[a].heads;sn[a].off=sn.parents.map((l,c)=>l<0?o[c]:[o[c][0]-o[l][0],o[c][1]-o[l][1],o[c][2]-o[l][2]]),sn[a].leg=o[Yt.pelvis][1]/.94234}return sn}var Sn=Yt;var Qv=new Set(["spine_02","spine_03","neck_01","head","clavicle_l","upperarm_l","lowerarm_l","hand_l","clavicle_r","upperarm_r","lowerarm_r","hand_r"]),Bi=new Float32Array(91),as=new Float32Array(os*4),xr=new Float32Array(os*3);function Ol(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Math.max(0,Math.min(i.f-1,n));let s=Math.floor(n),r=n-s,a=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),o=s*91,l=a*91,c=i.d;for(let f=0;f<91;f++)e[f]=c[o+f]+(c[l+f]-c[o+f])*r}function Bl(i,t,e,n){if(!(e<=0)){if(!n)for(let s=0;s<3;s++)i[s]+=(t[s]-i[s])*e;for(let s=0;s<os;s++){if(n&&!n[s])continue;let r=3+s*4,a=i[r]*t[r]+i[r+1]*t[r+1]+i[r+2]*t[r+2]+i[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)i[r+l]=i[r+l]*(1-e)+t[r+l]*o}}}function t_(i){for(let t=0;t<os;t++){let e=3+t*4,n=1/(Math.hypot(i[e],i[e+1],i[e+2],i[e+3])||1);i[e]*=n,i[e+1]*=n,i[e+2]*=n,i[e+3]*=n}}function Ee(i,t,e,n){let s=3+t*4,r=Math.sin(n/2),a=Math.cos(n/2),o=e===0?r:0,l=e===1?r:0,c=e===2?r:0,f=i[s],h=i[s+1],u=i[s+2],d=i[s+3];i[s]=a*f+o*d+l*u-c*h,i[s+1]=a*h-o*u+l*d+c*f,i[s+2]=a*u+o*h-l*f+c*d,i[s+3]=a*d-o*f-l*h-c*u}var Oh=null,Rs=null,e_=[0,.18,0,.8,0,0],_r=class{constructor(t,e=1){if(this.k=t,this.scale=e,this.o=new Float32Array(91),this.ph=Math.random(),this.idt=Math.random()*3,this.w=[1,0,0,0,0,0],this.act=null,this.aw=0,this.at=0,this.old=null,this.ow=0,this.lean=0,this.pitch=0,this.look=0,this.up=0,this.upc=null,this.bones=new Float32Array(os*12),this.joint=new Float32Array(os*3),this.lv=0,!Rs){Rs=sn.bones.map(()=>-1);for(let n of["_l","_r"])Rs[Yt["upperarm"+n]]=Yt["lowerarm"+n],Rs[Yt["lowerarm"+n]]=Yt["hand"+n]}Oh||(Oh=sn.bones.map(n=>Qv.has(n)))}update(t,e){let n=this.o,s=Math.hypot(t.vx,t.vz),r=Math.sin(t.h),a=Math.cos(t.h),o=t.vx*r+t.vz*a,l=t.vx*a-t.vz*r,c=1-Math.exp(-e*11),f=this.w,h=[0,0,0,0,0,0],u=s>.5?Math.abs(l)/s:0,d=o<-.35*s&&s>.5;if(s<.35)h[0]=1;else if(u>.72&&s<5.2)h[l>0?4:5]=Math.min(1,s/1.6),h[0]=1-Math.min(1,s/1.6);else if(s<1.7){let x=(s-.35)/1.35;h[0]=1-x,h[1]=x}else if(s<3.6){let x=(s-1.7)/1.9;h[1]=1-x,h[2]=x}else{let x=Math.min(1,(s-3.6)/2.6);h[2]=1-x,h[3]=x}let p=0;for(let x=0;x<6;x++)f[x]+=(h[x]-f[x])*c,p+=f[x];if(this.ph+=(d?-1:1)*e*Ia(s)*(s>.2?1:0),t.gp>=0&&s>.6){let x=t.gp-this.ph;x-=Math.round(x),this.ph+=x*Math.min(1,e*15)}this.ph-=Math.floor(this.ph),this.idt+=e;let v=!0,g=0,m=[Wn.idle,Wn.walk,Wn.jog,Wn.run,Wn.side,Wn.sideM];for(let x=0;x<6;x++){let b=f[x]/p;b<.01||(Ol(t.idle&&x===0?Wn[t.idle]:m[x],x?(this.ph+e_[x])%1*m[x].dur:this.idt,Bi),g+=b,v?(n.set(Bi),v=!1):Bl(n,Bi,b/g))}if(t.act!==(this.act&&this.act.n)&&(this.act&&this.aw>.05&&(this.old=this.act,this.ot=this.at,this.ow=this.aw),this.act=t.act?Wn[t.act]:null,this.act?this.aw=0:this.aw=0),this.old&&(this.ow-=e*5,this.ow<=0?this.old=null:(Ol(this.old,this.ot+=e,Bi),Bl(n,Bi,Math.min(1,this.ow)))),this.act){this.at=t.at||0;let x=this.act,b=x.loop?1:Math.min(1,Math.max(0,(x.dur+.02-this.at)/.2));this.aw=Math.min(1,this.aw+e*(t.snap?60:13)),Ol(x,this.at,Bi),Bl(n,Bi,this.aw*(x.n[0]==="f"?1:b)),!x.loop&&x.n[0]!=="f"&&(this.aw=Math.min(this.aw,Math.max(b,.001)))}t.up&&(this.upc=Wn[t.up]),this.up+=((t.up?1:0)-this.up)*(1-Math.exp(-e*9)),this.up>.02&&this.upc&&(Ol(this.upc,this.idt,Bi),Bl(n,Bi,this.up*.92,Oh)),t_(n);let _=e>0?(s-this.lv)/e:0;this.lv=s;let y=1-this.aw*(this.act?1:0),M=this.ph0===void 0?0:Math.atan2(Math.sin(t.h-this.ph0),Math.cos(t.h-this.ph0))/Math.max(e,.004);this.ph0=t.h;let R=1-Math.exp(-e*7);this.lean+=(Math.max(-.44,Math.min(.44,-M*s*.0155))-this.lean)*R,this.pitch+=(Math.max(-.16,Math.min(.2,_*.016+s*.009))-this.pitch)*R;let S=Math.max(-1.15,Math.min(1.15,t.look||0));if(this.look+=(S-this.look)*(1-Math.exp(-e*8)),(y>.1||t.lookAlways)&&(Ee(n,Yt.head,1,this.look*.55),Ee(n,Yt.neck_01,1,this.look*.3),Ee(n,Yt.spine_03,1,this.look*.15)),t.nod&&(Ee(n,Yt.head,0,t.nod*.5),Ee(n,Yt.spine_02,0,t.nod*.5),Ee(n,Yt.spine_01,0,t.nod*.3)),t.idle==="stand"||t.calm){let x=y*this.w[0];Ee(n,Yt.thigh_l,2,-.16*x),Ee(n,Yt.thigh_r,2,.16*x)}{let x=t.jk&&!t.act&&!t.sk?t.jk:0;this.jk=(this.jk||0)+(x-(this.jk||0))*(1-Math.exp(-e*8));let b=this.jk*y;if(t.dn=0,b>.02){let L=.36*b;for(let T of["_l","_r"]){let P=T==="_l"?1:-1;Ee(n,Yt["thigh"+T],0,-L),Ee(n,Yt["calf"+T],0,L*2),Ee(n,Yt["foot"+T],0,-L),Ee(n,Yt["thigh"+T],2,-.13*P*b),Ee(n,Yt["upperarm"+T],2,.34*P*b)}Ee(n,Yt.spine_01,0,.2*b),Ee(n,Yt.head,0,-.16*b),t.dn=-.84*(1-Math.cos(L))*this.scale-.008*b}}if(t.sk==="trap"){let x=Math.sin(t.sku*Math.PI);Ee(n,Yt.thigh_r,0,-.5*x),Ee(n,Yt.calf_r,0,.42*x),Ee(n,Yt.spine_01,0,.12*x),Ee(n,Yt.upperarm_l,2,.3*x),Ee(n,Yt.upperarm_r,2,-.3*x)}else if(t.sk){let x=t.sku,b=Math.sin(Math.min(1,x*1.15)*Math.PI),L=t.sk==="stepM"?-1:1,T=L>0?"_l":"_r",P=L>0?"_r":"_l";if(t.sk==="spin")Ee(n,Yt.thigh_r,0,-.55*b),Ee(n,Yt.calf_r,0,.8*b);else if(t.sk==="drag")Ee(n,Yt.thigh_r,0,-.7*b),Ee(n,Yt.calf_r,0,.5*b);else{let N=Math.sin(Math.min(1,x*1.8)*Math.PI);Ee(n,Yt["thigh"+T],0,-.6*N),Ee(n,Yt["thigh"+T],2,.5*L*Math.sin(Math.min(1,x*1.8)*6.283)),Ee(n,Yt.spine_02,2,-.22*L*N)}Ee(n,Yt.upperarm_l,2,.5*b),Ee(n,Yt.upperarm_r,2,-.5*b),Ee(n,Yt.spine_01,0,.16*b)}t.ik&&(this.ik=t.ik);{let x=t.ik?1:0;this.ikw=t.snap?x:(this.ikw||0)+(x-(this.ikw||0))*(1-Math.exp(-e*(x?22:7)))}if(t.lw=0,t.tap>0&&!t.sk&&t.bl){t.lw=t.tap;let x=t.tapS;t.lt=Yt["thigh"+x],t.lc=Yt["calf"+x],t.lf=Yt["foot"+x]}if(t.sk&&t.bl){let x=t.sku,b=(T,P)=>x<=T||x>=P?0:Math.min(1,Math.sin((x-T)/(P-T)*Math.PI)*1.8),L="_r";if(t.sk==="trap")t.lw=b(-.35,.8);else if(t.sk==="drag")t.lw=b(.02,.75);else if(t.sk==="spin"){t.lw=b(0,.48);let T=b(.46,.95);T>t.lw&&(t.lw=T,L="_l")}t.lt=Yt["thigh"+L],t.lc=Yt["calf"+L],t.lf=Yt["foot"+L]}if(t.roll=0,t.dv){let x=(T,P,N)=>(N=Math.max(0,Math.min(1,(N-T)/(P-T))),N*N*(3-2*N)),b=x(.08,.3,t.at)*(1-x(.62,.95,t.at)),L=n[1]*sn[this.k].leg*this.scale;t.dv<0?t.y=-Math.max(0,L-.26)*.85*b:(t.y=.3*b,t.roll=.55*b*t.ds)}t.dn&&!t.dv&&(t.y=(t.y||0)+t.dn),this.solve(t,y)}solve(t,e=1){let n=this.ikw>.01?this.ik:null,s=this.ikw,r=this.o,a=sn[this.k].off,o=sn[this.k].heads,l=this.scale,c=sn.parents,f=this.bones,h=this.joint,u=this.lean*e+(t.roll||0),d=this.pitch*e,p=Math.sin(t.h/2),v=Math.cos(t.h/2),g=Math.sin(u/2),m=Math.cos(u/2),_=Math.sin(d/2),y=Math.cos(d/2),M=_*m,R=_*-g*0,S=y*g,x=y*m,b=1/Math.hypot(M,R,S,x);M*=b,S*=b,x*=b;let L=v*M+p*S,T=v*R+p*x,P=v*S-p*M,N=v*x-p*R;for(let I=0;I<os;I++){let z=3+I*4,k=r[z],O=r[z+1],B=r[z+2],H=r[z+3],$=c[I],tt=I*4,st,ct,Ct,J,mt,Mt,Pt,xt,Ot,Ae;if($<0)st=L,ct=T,Ct=P,J=N,mt=t.x,Mt=t.y||0,Pt=t.z,xt=r[0]*l,Ot=r[1]*sn[this.k].leg*l,Ae=r[2]*l;else{let Dt=$*4;st=as[Dt],ct=as[Dt+1],Ct=as[Dt+2],J=as[Dt+3],mt=xr[$*3],Mt=xr[$*3+1],Pt=xr[$*3+2];let C=a[I];xt=C[0]*l,Ot=C[1]*l,Ae=C[2]*l}let gt=2*(ct*Ae-Ct*Ot),zt=2*(Ct*xt-st*Ae),Ft=2*(st*Ot-ct*xt);mt+=xt+J*gt+ct*Ft-Ct*zt,Mt+=Ot+J*zt+Ct*gt-st*Ft,Pt+=Ae+J*Ft+st*zt-ct*gt,xr[I*3]=h[I*3]=mt,xr[I*3+1]=h[I*3+1]=Mt,xr[I*3+2]=h[I*3+2]=Pt;let bt=J*k+st*H+ct*B-Ct*O,Ht=J*O-st*B+ct*H+Ct*k,Vt=J*B+st*O-ct*k+Ct*H,oe=J*H-st*k-ct*O-Ct*B,me=n&&Rs[I]>0&&(!t.one||I===Yt.upperarm_r||I===Yt.lowerarm_r)?n:null,Ve=s;if(t.lw>.02&&(I===t.lt||I===t.lc)){let Dt=t.lc,C=t.lf,w=Math.hypot(...a[Dt])*l,G=Math.hypot(...a[C])*l,et=[t.bl[0],t.bl[1]+.2,t.bl[2]];if(Ve=t.lw,I===t.lt){let Q=et[0]-mt,lt=et[1]-Mt,ft=et[2]-Pt,Z=Math.hypot(Q,lt,ft)||1,j=Math.min(Z,(w+G)*.985);t.lk=Math.max(0,Math.min(1,(w+G+.22-Z)/.2)),Q/=Z,lt/=Z,ft/=Z;let ot=Math.max(-1,Math.min(1,(w*w+j*j-G*G)/(2*w*j))),Et=Math.sqrt(1-ot*ot),D=Math.sin(t.h),K=Math.cos(t.h),nt=0,at=D*Q+K*ft;D-=Q*at,nt-=lt*at,K-=ft*at;let pt=Math.hypot(D,nt,K)||1;me=[mt+(Q*ot+D/pt*Et)*w,Mt+(lt*ot+nt/pt*Et)*w,Pt+(ft*ot+K/pt*Et)*w]}else me=et;Ve*=t.lk}if(me){let Dt=a[Rs[I]>0?Rs[I]:I===t.lt?t.lc:t.lf],C=2*(Ht*Dt[2]-Vt*Dt[1]),w=2*(Vt*Dt[0]-bt*Dt[2]),G=2*(bt*Dt[1]-Ht*Dt[0]),et=Dt[0]+oe*C+Ht*G-Vt*w,Q=Dt[1]+oe*w+Vt*C-bt*G,lt=Dt[2]+oe*G+bt*w-Ht*C,ft=Math.hypot(et,Q,lt)||1;et/=ft,Q/=ft,lt/=ft;let Z=me[0]-mt,j=me[1]-Mt,ot=me[2]-Pt,Et=Math.hypot(Z,j,ot)||1;Z=et+(Z/Et-et)*Ve,j=Q+(j/Et-Q)*Ve,ot=lt+(ot/Et-lt)*Ve;let D=Math.hypot(Z,j,ot)||1;Z/=D,j/=D,ot/=D;let K=Q*ot-lt*j,nt=lt*Z-et*ot,at=et*j-Q*Z,pt=1+et*Z+Q*j+lt*ot,vt=Math.hypot(K,nt,at,pt);if(vt>1e-4){K/=vt,nt/=vt,at/=vt,pt/=vt;let Gt=pt*bt+K*oe+nt*Vt-at*Ht,rt=pt*Ht-K*Vt+nt*oe+at*bt,jt=pt*Vt+K*Ht-nt*bt+at*oe,Nt=pt*oe-K*bt-nt*Ht-at*Vt;bt=Gt,Ht=rt,Vt=jt,oe=Nt}}as[tt]=bt,as[tt+1]=Ht,as[tt+2]=Vt,as[tt+3]=oe;let Me=o[I],le=I*12,Se=(1-2*(Ht*Ht+Vt*Vt))*l,Ce=2*(bt*Ht-Vt*oe)*l,F=2*(bt*Vt+Ht*oe)*l,Ye=2*(bt*Ht+Vt*oe)*l,_e=(1-2*(bt*bt+Vt*Vt))*l,Qt=2*(Ht*Vt-bt*oe)*l,ut=2*(bt*Vt-Ht*oe)*l,Re=2*(Ht*Vt+bt*oe)*l,Bt=(1-2*(bt*bt+Ht*Ht))*l;f[le]=Se,f[le+1]=Ce,f[le+2]=F,f[le+3]=mt-(Se*Me[0]+Ce*Me[1]+F*Me[2]),f[le+4]=Ye,f[le+5]=_e,f[le+6]=Qt,f[le+7]=Mt-(Ye*Me[0]+_e*Me[1]+Qt*Me[2]),f[le+8]=ut,f[le+9]=Re,f[le+10]=Bt,f[le+11]=Pt-(ut*Me[0]+Re*Me[1]+Bt*Me[2])}}},_d=`
precision highp sampler2D;
uniform sampler2D uB; in float row; in float part; in vec4 bj; in vec4 bw;
vec4 B(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(out vec3 wp,out vec3 wn){
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<.0005)continue; int j=int(bj[i]+.5)*3; a+=B(j)*w; b+=B(j+1)*w; c+=B(j+2)*w;}
  vec4 p=vec4(position*2.0479375,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
}`,n_=`
vec3 lit(vec3 n,float sun,vec3 wrap){ // شمس + سما + ارتداد من العشب
  vec3 r=mix(vec3(.20,.25,.10),SK,smoothstep(-1.,.9,n.y))*(1.+.55*(1.-sun));
  return r+SC*sun*max(vec3(0.),(dot(n,SD)+wrap)/(1.+wrap));
}`,Hl=class{constructor(t,e,n=2){this.max=e,this.data=new Float32Array(kl*e*4);let s=this.tex=new rr(this.data,kl,e,Bn,Pn);s.minFilter=s.magFilter=De,s.needsUpdate=!0,this.kit=document.createElement("canvas"),this.kit.width=1024,this.kit.height=1024,this.kt=new bs(this.kit),this.kt.flipY=!1,this.kt.anisotropy=4,this.people=[],this.group=new Qn,t.add(this.group),this.batches={},this.shScene=new Ji,this.shU={uR:{value:new ye(0,0,40,24)}},this.feet(e),this.uni={uB:{value:s},uKit:{value:this.kt},uExp:yi.uExp,uM:{value:new ye}}}batch(t,e,n,s){let r=t+e+n+(s?"S":"");if(this.batches[r])return this.batches[r];let[a,o,l,c]=sn[t].meshes[e+"_"+n],f=new di(new Int16Array(vr,a,o*12),12),h=new mi,u=new di(new Uint8Array(vr,a,o*24),24),d=new di(new Int8Array(vr,a,o*24),24),p=new di(new Uint16Array(vr,a,o*12),12);h.setAttribute("position",new Fn(f,3,0,!0)),h.setAttribute("part",new Fn(u,1,6,!1)),h.setAttribute("normal",new Fn(d,3,8,!0)),h.setAttribute("uv",new Fn(p,2,6,!0)),h.setAttribute("bj",new Fn(u,4,16,!1)),h.setAttribute("bw",new Fn(u,4,20,!0)),h.setIndex(new qe(new Uint16Array(vr,l,c),1));let v=new pi(new Float32Array(this.max),1);v.setUsage(El),h.setAttribute("row",v),h.instanceCount=0;let g=e!=="body",m=new fe(h,this.mat(t,g));m.frustumCulled=!1,m.renderOrder=5,this.group.add(m);let _={g:h,row:v,m,n:0,only:s};return s&&(this.group.remove(m),m.material=this.smat(),this.shScene.add(m)),this.batches[r]=_}smat(){return this.sm||(this.sm=new Be({glslVersion:Mn,uniforms:{...this.uni,...this.shU},depthTest:!1,depthWrite:!1,side:Te,vertexShader:"uniform vec4 uR;"+_d+`void main(){vec3 p,n;skin(p,n);p.xz-=vec2(${(Fl[0]/Fl[1]*1).toFixed(4)},${(Fl[2]/Fl[1]*1).toFixed(4)})*max(p.y,0.);gl_Position=vec4((p.xz-uR.xy)/uR.zw,0.,1.);}`,fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(1.,0.,0.,1.);}"}))}feet(t){let e=new mi;e.setAttribute("position",new ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.fa=new pi(new Float32Array(t*12),4),this.fa.setUsage(El),e.setAttribute("f",this.fa),e.instanceCount=0,this.fm=new fe(e,new Be({glslVersion:Mn,uniforms:this.shU,depthTest:!1,depthWrite:!1,transparent:!0,side:Te,blending:Go,blendSrc:ta,blendDst:ta,vertexShader:"uniform vec4 uR;in vec4 f;out vec3 v;void main(){v=vec3(position.xy,f.w);gl_Position=vec4((f.xy+position.xy*f.z-uR.xy)/uR.zw,0.,1.);}",fragmentShader:"precision mediump float;in vec3 v;out vec4 o;void main(){float a=max(0.,1.-dot(v.xy,v.xy));o=vec4(0.,a*a*v.z,0.,0.);}"})),this.fm.frustumCulled=!1,this.fm.renderOrder=9,this.shScene.add(this.fm)}mat(t,e){let n=sn[t];return new Be({glslVersion:Mn,side:Te,uniforms:{...this.uni,uT:{value:sn.tex[t+(e?"h":"")]},uD:{value:new ye(n.knee,n.short,n.top,n.sleeve)},uE:{value:new ye(n.wrist,n.ankle,n.hem,n.height)}},vertexShader:_d+"out vec2 vU;out vec3 vN;out vec3 vR;out vec3 vP;out vec3 vRn;flat out int vPart;flat out int vRow;void main(){vec3 p,n;skin(p,n);vU=uv;vN=n;vP=p;vR=position*2.0479375;vRn=normal;vPart=int(part+.5);vRow=int(row+.5);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Xn+n_+`precision highp sampler2D;uniform sampler2D uB,uT,uKit;uniform vec4 uD,uE;in vec2 vU;in vec3 vN,vR,vP,vRn;flat in int vPart,vRow;out vec4 o;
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
  if(!gl_FrontFacing&&${!e})c*=.55; c=c*l*ao+s*SC*.5+rim*SK*(c+.10)+bk*SC*(c*.9+.16); if(skin>0.)c+=vec3(.34,.07,.03)*pow(max(0.,1.-abs(dot(n,SD))),3.)*sun*.35; c=mix(c,I(8).rgb,I(8).w); o=vec4(tone(air(c,vP)),1.); }`})}add(t){return t.row=this.people.length,t.an=new _r(t.k,t.scale||1),this.people.push(t),this.paint(t),t}clear(){this.people.length=0}paint(t){let e=a=>{let o=new ue(a);return[o.r,o.g,o.b]},n=(t.row*kl+66)*4,s=(a,o,l)=>{this.data.set(typeof o=="string"?e(o):o,n+a*4),this.data[n+a*4+3]=l},r=t.kit;s(0,r.a,r.p),s(1,r.b,t.row%32),s(2,r.s,t.gk?1:0),s(3,r.o,0),s(4,r.n,0),s(5,t.skin,t.beard||0),s(6,t.hc,0),s(7,r.shoe||"#ffffff",0),s(8,[0,0,0],0)}names(t){let e=this.kit.getContext("2d");e.clearRect(0,0,1024,1024),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let n of this.people){let s=n.row%32,r=s%8*128,a=(s>>3)*128;e.font=`700 ${n.num>9?104:118}px ${t}`,e.save(),e.translate(r+64,a+70),e.scale(n.num>9?.92:1,1),e.fillText(n.num,0,0),e.restore();let o=s%4*256,l=512+(s>>2)*64;e.font=`700 46px ${t}`,e.fillText(n.name,o+128,l+33,240)}this.kt.needsUpdate=!0}draw(t,e=16,n=90){let s=this.fa.array,r=0,a=0;for(let l in this.batches)this.batches[l].n=0;let o=(l,c,f,h,u)=>{let d=this.batch(l,c,f,u);d.row.array[d.n++]=h};for(let l of this.people){if(l.hide)continue;this.data.set(l.an.bones,l.row*kl*4);let c=l.an.joint,f=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),h=f<e?"hi":f<n?"mid":"low";o(l.k,"body",h,l.row),l.hair&&o(l.k,l.hair,h,l.row),l.lod=h,o(l.k,"body",f<e?"mid":"low",l.row,!0),l.hair&&o(l.k,l.hair,"low",l.row,!0);for(let u of[Sn.foot_l,Sn.foot_r,Sn.pelvis]){let d=u*3,p=Math.max(0,c[d+1]-(u===Sn.pelvis?.9:.09)),v=u===Sn.pelvis?.62:.3;s.set([c[d],c[d+2],v*(1+p),(u===Sn.pelvis?.42:.85)/(1+p*5)],a++*4)}}for(let l in this.batches){let c=this.batches[l];c.g.instanceCount=c.n,c.m.visible=c.n>0,c.row.needsUpdate=c.n>0}this.fa.needsUpdate=!0,this.fm.geometry.instanceCount=a,this.tex.needsUpdate=!0}};var Bh="out vec3 vP;out vec2 vU;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}",ni=i=>new Be({glslVersion:Mn,...i,uniforms:{uExp:yi.uExp,uTime:yi.uTime,...i.uniforms||{}}}),ln=i=>{let t=new ue(i);return new W(t.r,t.g,t.b)};async function Md(i,t,e,n=()=>{}){let s=new Ss,r=(gt,zt)=>new Promise((Ft,bt)=>s.load(t+gt,Ht=>{Ht.flipY=!1,zt&&(Ht.colorSpace=on),n(),Ft(Ht)},void 0,bt)),a={uS:{value:null},uR:{value:null},uAd:{value:null}},[o,l,c,f]=await Promise.all([fetch(t+"stadium.json").then(gt=>gt.json()),fetch(t+"stadium.bin").then(gt=>(n(),gt.arrayBuffer())),r("grass.webp"),r("crowd.webp",!0)]),h={meta:o,SH:a};c.wrapS=c.wrapT=xs,c.anisotropy=e>0?8:4;let u=new fe(new Cn(150,118).rotateX(-Math.PI/2),ni({uniforms:{uG:{value:c},uAd:a.uAd,uS:a.uS,uR:a.uR},vertexShader:Bh,fragmentShader:Xn+`uniform sampler2D uG,uS,uAd;uniform float uTime;uniform vec4 uR;in vec3 vP;out vec4 o;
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
  float edge=smoothstep(57.6,60.,a.x)+smoothstep(39.2,41.5,a.y); c*=vec3(.90,1.,1.02); c=mix(c,vec3(.050,.052,.056)*lt,clamp(edge,0.,1.)); o=vec4(tone(air(c,vP)),1.); }`}));u.renderOrder=0,i.add(u);let[d,p]=o.stand,v=0,g=new Oe;g.setAttribute("position",new qe(new Float32Array(l,0,d*3),3)),v+=d*12,g.setAttribute("col",new qe(new Uint8Array(l,v,d*4),4,!0)),v+=d*4,g.setIndex(new qe(new Uint32Array(l,v,p),1)),v+=p*4;let m=new fe(g,ni({side:Te,vertexShader:"in vec4 col;out vec3 vC,vP;void main(){vC=col.rgb*col.rgb;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Xn+"in vec3 vC,vP;out vec4 o;void main(){o=vec4(tone(air(vC*vec3(.95,.80,.62)*mix(vec3(.33,.36,.45),vec3(1.05,.80,.55),sunAt(vP))+vec3(.006,.008,.011),vP)),1.);}"}));m.frustumCulled=!1,i.add(m);let[_,y]=o.crowd,M=new di(new Float32Array(l,v,_*7),7);v+=_*28;let R=new Oe;R.setAttribute("position",new Fn(M,3,0)),R.setAttribute("d",new Fn(M,4,3)),R.setIndex(new qe(new Uint32Array(l,v,y),1));let S=h.crowdU={uC:{value:f},uA:{value:ln("#0f4fc4")},uB2:{value:ln("#e8357f")},uA2:{value:ln("#ffffff")},uB3:{value:ln("#ffffff")},uMood:{value:new Jt(.15,.15)}};f.anisotropy=2,f.generateMipmaps=!0;let x=new fe(R,ni({side:Te,alphaToCoverage:!0,uniforms:S,vertexShader:"in vec4 d;out vec4 vD;out vec3 vP;void main(){vD=d;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Xn+`uniform sampler2D uC;uniform vec3 uA,uB2,uA2,uB3;uniform vec2 uMood;uniform float uTime;in vec4 vD;in vec3 vP;out vec4 o;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){ float W=.52; float u=vD.x/W+mod(vD.z,2.)*.5,id=floor(u),f=fract(u); vec2 k=vec2(id,vD.z); float r=h(k),r2=h(k+7.7),r3=h(k+19.1); if(r3<.025)discard; float al=abs(fract(vD.x/19.)-.5)*19.; if(al<.62)discard;
  float side=smoothstep(-16.,16.,vP.x+(r-.5)*26.); float mood=mix(uMood.x,uMood.y,step(.5,side)); float wave=sin(uTime*(3.4+r*2.6)+r2*40.);
  float up=step(1.-mood,r2*.75+.25*(wave*.5+.5)); float y=vD.y*1.95+.50*(1.-up)-abs(wave)*.20*mood*up-(r-.5)*.12-.10; if(y>2.25||y<0.)discard;
  float cell=floor(r*15.99); vec2 cs=vec2(mod(cell,8.),floor(cell/8.)*2.+up); vec2 q=vec2(.5+(f-.5)*.50,1.-y/2.28); vec2 uv=(cs+q)/vec2(8.,4.); vec2 dx=vec2(dFdx(vD.x)/W*.50/8.,-dFdx(vD.y)*1.95/2.28/4.),dy=vec2(dFdy(vD.x)/W*.50/8.,-dFdy(vD.y)*1.95/2.28/4.);
  vec4 t=textureGrad(uC,uv,dx*.8,dy*.8); float cv=clamp((t.a-.30)*2.6,0.,1.); if(cv<.08)discard; vec3 c=t.rgb; if(t.a<.86){ vec3 tc=side<.5?(r2<.62?uA:uA2):(r2<.62?uB2:uB3); vec3 nt=r3<.4?vec3(.55):r3<.6?vec3(.05,.06,.09):r3<.8?vec3(.30,.06,.05):vec3(.05,.12,.25); c=t.r*mix(nt,tc,step(.36,fract(r3*7.3))*.86+.02); }
  float b=clamp(vD.w,.25,1.6)*.52; b*=.45+.55*smoothstep(.05,1.0,vD.y*1.95); c*=b*mix(vec3(.60,.64,.78),vec3(2.35,1.75,1.10),sunAt(vP)); float fl=step(.99935,h(k+floor(uTime*7.)))*step(.35,vD.y)*step(vD.y,.6); c=air(c,vP)+fl*vec3(1.6); o=vec4(tone(c),cv); }`}));x.frustumCulled=!1,i.add(x),h.crowd=x;let b=document.createElement("canvas");b.width=1024,b.height=768;let L=new bs(b);L.wrapS=xs,L.flipY=!0,L.colorSpace=on,L.anisotropy=4,h.ads={cv:b,at:L};let T=h.adM=ni({side:Te,uniforms:{uT:{value:L},uF:{value:0},uFc:{value:new W(1,.8,.2)}},vertexShader:Bh,fragmentShader:Xn+"uniform sampler2D uT;uniform float uTime,uF;uniform vec3 uFc;in vec2 vU;in vec3 vP;out vec4 o;void main(){float pg=floor(uTime/9.),k=fract(uTime/9.)*9.;float s=(dFdx(vU.x)<0.?-vU.x:vU.x)*2.;float y=1.-vU.y;float sl=smoothstep(8.4,9.,k);float yy=y+sl,row=mod(pg+floor(yy),6.);vec2 uv=vec2(s,1.-(row+clamp(fract(yy),.03,.97))/6.);vec3 c=textureGrad(uT,uv,dFdx(vec2(s,-y/6.)),dFdy(vec2(s,-y/6.))).rgb;float w=smoothstep(.55,0.,abs(fract(vU.x*.5)-fract(uTime*.9)));c=mix(c,uFc*(.35+1.2*w),uF);vec2 px=abs(fract(vec2(vU.x*1024.,vU.y*32.))-.5);o=vec4(tone(air(c*1.15+.012,vP)),1.);}"});a.uAd.value=L,L.generateMipmaps=!0,L.minFilter=ki;let P=[],N=[],I=[],z=(gt,zt,Ft,bt,Ht,Vt)=>{let oe=P.length/3;P.push(gt[0],Ft,gt[1],zt[0],Ft,zt[1],zt[0],bt,zt[1],gt[0],bt,gt[1]),N.push(Ht,0,Vt,0,Vt,1,Ht,1),I.push(oe,oe+1,oe+2,oe,oe+2,oe+3)};z([-56,-38.6],[56,-38.6],.05,.98,0,3.5),z([56,38.6],[-56,38.6],.05,.98,0,3.5),z([-57.4,37],[-57.4,5.4],.05,.98,0,1),z([-57.4,-5.4],[-57.4,-37],.05,.98,.5,1.5),z([-57.4,5.4],[-57.4,-5.4],.05,.98,0,.34),z([57.4,-37],[57.4,37],.05,.98,0,2.3);let k=0,O=o.led;for(let gt=0;gt<O.p.length;gt++){let zt=O.p[gt],Ft=O.p[(gt+1)%O.p.length],bt=Math.hypot(zt[0]-Ft[0],zt[1]-Ft[1])/44;z(Ft,zt,O.y0,O.y1,40+k+bt,40+k),k+=bt}let B=new Oe;B.setAttribute("position",new ge(P,3)),B.setAttribute("uv",new ge(N,2)),B.setIndex(I);let H=new fe(B,T);H.frustumCulled=!1,i.add(H);let $=[],tt=[],st=[];o.lamps.forEach((gt,zt)=>{let Ft=$.length/3;for(let[bt,Ht]of[[-1,-1],[1,-1],[1,1],[-1,1]])$.push(gt[0],gt[1],gt[2]),tt.push(bt,Ht);st.push(Ft,Ft+1,Ft+2,Ft,Ft+2,Ft+3)});let ct=new Oe;ct.setAttribute("position",new ge($,3)),ct.setAttribute("uv",new ge(tt,2)),ct.setIndex(st);let Ct=new fe(ct,ni({transparent:!0,depthWrite:!1,blending:is,vertexShader:"out vec2 vU;void main(){vU=uv;vec4 p=viewMatrix*vec4(position,1.);p.xy+=uv*3.4;gl_Position=projectionMatrix*p;}",fragmentShader:"precision mediump float;in vec2 vU;out vec4 o;void main(){float d=length(vU*vec2(.75,1.));float c=smoothstep(.17,.10,abs(vU.x)*.8)*smoothstep(.12,.06,abs(vU.y));float g=pow(max(0.,1.-d),3.2);float s=pow(max(0.,1.-abs(vU.y)*7.),2.)*pow(max(0.,1.-abs(vU.x)),2.)*.35;o=vec4(vec3(.92,.96,1.)*(c*.7+g*.07+s*.1),1.);}"}));Ct.frustumCulled=!1,Ct.renderOrder=8,i.add(Ct),h.lamps=Ct;let J=new fe(new lr(300,24,12),ni({side:pn,depthWrite:!1,vertexShader:Bh,fragmentShader:Xn+"in vec3 vP;out vec4 o;void main(){float y=normalize(vP).y;vec3 d=normalize(vP);float sd=max(0.,dot(d,SD)); vec3 c=mix(vec3(1.05,.72,.46),vec3(.20,.29,.52),smoothstep(0.,.62,y)); c+=vec3(1.5,.75,.25)*pow(sd,6.)*.6+vec3(3.,2.2,1.2)*pow(sd,90.)+vec3(9.)*smoothstep(.9985,.9992,sd); if(d.y<-.12){o=vec4(.035,.04,.045,1.);return;}vec2 q=d.xz/(y+.12)*1.4;float f=0.,a=.5;for(int i=0;i<4;i++){f+=a*(sin(q.x*1.7+sin(q.y*1.3+float(i)))*sin(q.y*1.9+sin(q.x*1.1)));q=q*2.03+3.1;a*=.5;}c=mix(c,mix(vec3(.62,.50,.52),vec3(1.8,1.2,.72),pow(sd,2.)),smoothstep(.05,.5,f)*.55);o=vec4(tone(c),1.);}"}));J.renderOrder=-1,J.frustumCulled=!1,i.add(J);let mt=ni({vertexShader:"out vec3 vN;void main(){vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Xn+"in vec3 vN;out vec4 o;void main(){vec3 n=normalize(vN);o=vec4(tone(vec3(.72)*(SK+SC*.8*max(0.,dot(n,SD)))),1.);}"});h.nets=[];for(let gt of[-1,1]){let zt=new Qn;zt.position.x=gt*52.56,zt.scale.x=gt;let Ft=(le,Se,Ce,F,Ye,_e)=>{let Qt=new fe(new or(Ye,Ye,F,10),mt);Qt.position.set(le,Se,Ce),_e==="z"&&(Qt.rotation.x=Math.PI/2),_e==="x"&&(Qt.rotation.z=Math.PI/2),zt.add(Qt)};Ft(0,1.25,3.72,2.5,.06),Ft(0,1.25,-3.72,2.5,.06),Ft(0,2.5,0,7.56,.06,"z");for(let le of[-1,1])Ft(.95,2.46,le*3.72,1.9,.025,"x"),Ft(1.9,.02,0,7.4,.025,"z");let bt={uHit:{value:new ye(0,0,0,0)}},Ht=[],Vt=[],oe=[],me=(le,Se,Ce,F,Ye)=>{let _e=Ht.length/3;for(let Qt=0;Qt<=Se;Qt++)for(let ut=0;ut<=Ce;ut++)Ht.push(...le(Qt/Se,ut/Ce)),Vt.push(Qt/Se*F,ut/Ce*Ye);for(let Qt=0;Qt<Se;Qt++)for(let ut=0;ut<Ce;ut++){let Re=_e+Qt*(Ce+1)+ut;oe.push(Re,Re+1,Re+Ce+2,Re,Re+Ce+2,Re+Ce+1)}};me((le,Se)=>[1.9+.22*Math.sin(Se*Math.PI)*.6+0,(1-Se)*2.44,(le-.5)*7.4],24,9,7.4,2.44),me((le,Se)=>[Se*1.9,2.46-.12*Math.sin(Se*Math.PI),(le-.5)*7.4],24,6,7.4,1.9);for(let le of[-1,1])me((Se,Ce)=>[Se*1.9,(1-Ce)*2.44,le*3.7],6,8,1.9,2.44);let Ve=new Oe;Ve.setAttribute("position",new ge(Ht,3)),Ve.setAttribute("uv",new ge(Vt,2)),Ve.setIndex(oe);let Me=new fe(Ve,ni({side:Te,transparent:!0,depthWrite:!1,uniforms:bt,vertexShader:"uniform vec4 uHit;uniform float uTime;out vec2 vU;void main(){vU=uv;vec3 p=position;float d=length((p-uHit.xyz)*vec3(.6,1.,1.));float k=uHit.w*exp(-d*d*1.1);float e=smoothstep(0.,.5,p.x)*smoothstep(0.,.25,p.y);p.x+=k*e*1.0;p.y+=sin(d*5.-uTime*18.)*abs(uHit.w)*.05*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Xn+"in vec2 vU;out vec4 o;void main(){vec2 q=vU/.125;q=vec2(q.x+q.y,q.x-q.y)*.5;vec2 w=fwidth(q);vec2 d=abs(fract(q)-.5);vec2 l=smoothstep(vec2(.43)-w*.8,vec2(.47),d);float a=max(l.x,l.y)*min(1.,.16/max(w.x,w.y)+.12);o=vec4(tone(vec3(.75)),a*.85);}"}));Me.renderOrder=6,Me.frustumCulled=!1,zt.add(Me),i.add(zt),h.nets.push(bt.uHit.value)}for(let gt of[-1,1])for(let zt of[-1,1]){let Ft=new fe(new or(.02,.02,1.5,6),mt);Ft.position.set(gt*52.5,.75,zt*34),i.add(Ft);let bt=new fe(new Cn(.45,.3,6,1),ni({side:Te,uniforms:{uC:{value:ln("#ffc42e")}},vertexShader:"uniform float uTime;void main(){vec3 p=position;p.z+=sin(p.x*9.-uTime*7.)*.05*(p.x+.22);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Xn+"uniform vec3 uC;out vec4 o;void main(){o=vec4(tone(uC*.9),1.);}"}));bt.position.set(gt*52.5+.23,1.33,zt*34),i.add(bt)}let Mt=new mi,Pt=new Cn(1,1,8,3);Mt.index=Pt.index,Mt.attributes.position=Pt.attributes.position,Mt.attributes.uv=Pt.attributes.uv;let xt=[],Ot=new Float32Array(l,d*16+p*4,_*7);for(let gt=0;gt<46;gt++){let zt,Ft,bt=0;do zt=Math.floor(_/2*((gt*.6180339+bt*.137)%1))*2,Ft=Ot[zt*7],bt++;while(Math.abs(Ft)<22&&bt<9);xt.push(Ft,Ot[zt*7+1]+2.1,Ot[zt*7+2],gt*1.7)}Mt.setAttribute("ins",new pi(new Float32Array(xt),4)),Mt.instanceCount=46;let Ae=new fe(Mt,ni({side:Te,uniforms:{uA:S.uA,uB2:S.uB2,uA2:S.uA2,uB3:S.uB3,uMood:S.uMood},vertexShader:"in vec4 ins;uniform float uTime;uniform vec2 uMood;out vec2 vU;out float vS;out float vL;void main(){vU=uv;vS=ins.x;float m=ins.x<0.?uMood.x:uMood.y;float a=sin(uTime*(1.1+m*2.)+ins.w)*.75;vec2 p=vec2((position.x+.5)*2.6,position.y*1.7+1.2);float r=sin(p.x*3.-uTime*6.+ins.w)*.16*p.x;vL=.8+r*.9;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vec3 t=normalize(vec3(-ins.z,0.,ins.x));vec3 w=ins.xyz+t*p.x+vec3(0.,p.y+.4,0.)+vec3(0.,0.,r);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Xn+"uniform vec3 uA,uB2,uA2,uB3;in vec2 vU;in float vS,vL;out vec4 o;void main(){vec3 a=vS<0.?uA:uB2,b=vS<0.?uA2:uB3;vec3 c=abs(vU.y-.5)<.17?b:a;o=vec4(tone(c*c*vec3(1.5,1.2,.9)*vL+c*.42*vL),1.);}"}));return Ae.frustumCulled=!1,i.add(Ae),h}function bd(i,t,e,n,s){let{cv:r,at:a}=i.ads,o=r.getContext("2d"),l=s.length,c=r.width;o.textAlign="center",o.textBaseline="middle",s.forEach((f,h)=>{let[u,d,p]=f;o.fillStyle=d,o.fillRect(0,h*128,c,128),o.fillStyle=p,o.font=`700 74px ${t}`,o.direction="rtl";for(let v of[.25,.75])o.fillText(u,c*v,h*128+66,c*.42)}),a.needsUpdate=!0}function Sd(i){let t=(1+Math.sqrt(5))/2,e=[];for(let a of[-1,1])for(let o of[-t,t])e.push([0,a,o],[a,o,0],[o,0,a]);let n=e.map(a=>new W(...a).normalize()),s=new fe(new lr(.125,28,18),ni({uniforms:{uV:{value:n},uK:{value:ln("#101426")},uK2:{value:ln("#ff9d1e")}},vertexShader:"out vec3 vO,vN,vP;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Xn+"uniform vec3 uV[12],uK,uK2;in vec3 vO,vN,vP;out vec4 o;void main(){vec3 q=normalize(vO);float a=-1.,b=-1.;for(int i=0;i<12;i++){float d=dot(q,uV[i]);if(d>a){b=a;a=d;}else if(d>b)b=d;}float w=fwidth(a)+.002;float pn=smoothstep(.925-w,.925+w,a-.35*(b-.45)*(1.));float rg=smoothstep(.895-w,.895+w,a-.35*(b-.45))-pn;float sm=1.-smoothstep(.004,.012+w,abs(a-b));vec3 c=mix(vec3(.93),uK,pn);c=mix(c,uK2,rg*.9);c*=1.-sm*.35;vec3 n=normalize(vN),v=normalize(cameraPosition-vP);vec3 l=mix(vec3(.24,.29,.14),SK,n.y*.5+.5)+SC*sunAt(vP)*max(0.,(dot(n,SD)+.1)/1.1);float s=pow(max(0.,dot(n,normalize(v+SD))),50.)*.5;float rm=pow(1.-max(0.,dot(n,v)),3.)*max(0.,dot(n,SD)*.7+.4)*sunAt(vP);o=vec4(tone(air(c*.82*l+s*SC*.5+rm*SC*.5,vP)),1.);}"}));return s.renderOrder=5,i.add(s),s.frustumCulled=!1,{m:s,sh:[]}}var In=(i,t,e)=>i<t?t:i>e?e:i,fa=i=>Math.atan2(Math.sin(i),Math.cos(i));var Gl=class{constructor(t,e){this.level=e;let n=this.r=new Nl({canvas:t,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=vs,n.setClearColor(329487),this.scene=new Ji,this.cam=new yn(28,2,.4,700),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.7,2,2.5][e]||1),this.cp=new W(0,20,50),this.cl=new W,this.cf=28,this.mode="menu",this.t=0,this.prev=null,this.vel=new Float32Array(44),this.shake=0,this.fr=0,this.ft=0,this.goalN=0}async load(t,e){await yd(t,e),this.S=await Md(this.scene,t,this.level,e),this.squad=new Hl(this.scene,32);{let n=[1536,2048,2048][this.level]||1536;this.srt=new dn(n,n*.625,{depthBuffer:!1,magFilter:tn,minFilter:tn}),this.S.SH.uS.value=this.srt.texture,this.S.SH.uR.value=this.squad.shU.uR.value}this.ball=Sd(this.scene),this.marks(),this.confetti()}size(t,e){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}marks(){let t=(l,c)=>{let f=new fe(new Cn(c,c).rotateX(-Math.PI/2),new Be({glslVersion:Mn,transparent:!0,depthWrite:!1,uniforms:{uC:{value:new W(1,1,1)},uA:{value:1},uTime:yi.uTime},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform vec3 uC;uniform float uA,uTime;out vec4 o;void main(){"+l+"}"}));return f.renderOrder=3,f.frustumCulled=!1,this.scene.add(f),f},e="float d=length(v);float w=fwidth(d);float a=smoothstep(.98,.98-w*1.5,d)*smoothstep(.72-w,.72+w,d);float an=atan(v.x,v.y);a+=smoothstep(.72,.3,d)*.16;o=vec4(uC,a*uA*(.8+.2*sin(uTime*6.)));";this.rings=[t(e,1.75),t(e,1.75)],this.rings.forEach(l=>l.visible=!1);{let l=new Oe;l.setAttribute("position",new ge([-.24,.36,0,.24,.36,0,0,0,0,-.13,.3,0,.13,.3,0,0,.1,0],3)),l.setIndex([0,3,5,0,5,2,1,5,4,1,2,5,0,1,4,0,4,3]),this.tgt=new fe(l,new Ni({color:"#fff",depthTest:!1,transparent:!0,opacity:.9,side:Te})),this.tgt.renderOrder=9,this.tgt.frustumCulled=!1,this.scene.add(this.tgt)}this.tgt.visible=!1,this.ret=new fe(new Cn(1,1),new Be({glslVersion:Mn,transparent:!0,depthWrite:!1,depthTest:!1,side:Te,uniforms:{uA:{value:1},uC:{value:new W(1,.78,.1)}},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform float uA;uniform vec3 uC;out vec4 o;void main(){float d=length(v),w=fwidth(d);float a=smoothstep(1.,1.-w*1.5,d)*smoothstep(.72-w,.72+w,d)+smoothstep(.24+w,.24,d);o=vec4(uC,a*uA);}"})),this.ret.rotation.y=Math.PI/2,this.ret.renderOrder=9,this.ret.frustumCulled=!1,this.ret.visible=!1,this.scene.add(this.ret),this.bsh=t("float d=length(v);o=vec4(0.,.02,.01,smoothstep(1.,.35,d)*uA);",.42),this.land=t("float d=length(v);float w=fwidth(d);float a=smoothstep(1.,1.-w*2.,d)*smoothstep(.8-w,.8+w,d);o=vec4(uC,a*uA);",1.6),this.land.visible=!1;{let l=new Oe;l.setAttribute("position",new ge([-.27,0,-.16,.27,0,-.16,0,0,.34,0,0,-.04],3)),l.setIndex([0,3,2,3,1,2]),this.dirA=new fe(l,new Ni({color:"#fff",side:Te,transparent:!0,depthWrite:!1})),this.dirA.renderOrder=2,this.dirA.visible=!1,this.dirA.frustumCulled=!1,this.scene.add(this.dirA)}this.aim=t("o=vec4(uC,smoothstep(1.,.2,abs(v.x))*smoothstep(1.,-.6,-v.y)*uA);",1),this.aim.visible=!1;let n=new Oe;n.setAttribute("position",new ge([-.24,.36,0,.24,.36,0,0,0,0],3)),this.arrows=[0,1].map(()=>{let l=new fe(n,new Ni({color:"#fff",depthTest:!1,transparent:!0,side:Te}));return l.renderOrder=9,l.visible=!1,l.frustumCulled=!1,this.scene.add(l),l}),this.crd=new fe(new Cn(.1,.145),new Ni({color:"#ffd400",side:Te})),this.crd.visible=!1,this.crd.renderOrder=6,this.scene.add(this.crd);let s=18;this.trN=s,this.trP=new Float32Array(s*6);let r=new Oe;r.setAttribute("position",new qe(this.trP,3)),r.setAttribute("a",new qe(new Float32Array(Array.from({length:s*2},(l,c)=>1-(c>>1)/(s-1))),1));let a=[];for(let l=0;l<s-1;l++)a.push(l*2,l*2+1,l*2+3,l*2,l*2+3,l*2+2);r.setIndex(a),this.trail=new fe(r,new Be({glslVersion:Mn,transparent:!0,depthWrite:!1,blending:is,side:Te,uniforms:{uC:{value:new W(1,1,1)},uA:{value:0}},vertexShader:"in float a;out float vA;void main(){vA=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in float vA;uniform vec3 uC;uniform float uA;out vec4 o;void main(){o=vec4(uC,vA*vA*uA);}"})),this.trail.frustumCulled=!1,this.trail.renderOrder=7,this.scene.add(this.trail),this.hist=[];let o=[[0,0],[.16,0],[.17,.03],[.07,.07],[.04,.16],[.06,.22],[.17,.32],[.2,.46],[.18,.5],[.16,.46],[0,.36]].map(l=>new Jt(...l));this.cup=new fe(new Zr(o,28),new Be({glslVersion:Mn,side:Te,vertexShader:"out vec3 n;out vec3 p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision mediump float;in vec3 n;in vec3 p;out vec4 o;void main(){vec3 v=normalize(cameraPosition-p),m=normalize(n);if(dot(m,v)<0.)m=-m;vec3 r=reflect(-v,m);float s=pow(max(0.,r.y),2.)*.7+pow(max(0.,dot(r,normalize(vec3(.5,.6,.6)))),24.)*1.3+.22+.18*sin(r.x*9.);o=vec4(vec3(1.,.76,.28)*s+vec3(.12,.06,.0),1.);}"})),this.cup.visible=!1,this.cup.renderOrder=5,this.scene.add(this.cup)}confetti(){let e=new mi;e.setAttribute("position",new ge([-.06,-.035,0,.06,-.035,0,.06,.035,0,-.06,.035,0],3)),e.setIndex([0,1,2,0,2,3]);let n=new Float32Array(420*4);for(let s=0;s<420*4;s++)n[s]=Math.random();e.setAttribute("s",new pi(n,4)),e.instanceCount=420,this.conf=new fe(e,new Be({glslVersion:Mn,side:Te,uniforms:{uT:{value:0},uO:{value:new W},uA:{value:new W(1,.8,.2)},uB:{value:new W(1,1,1)}},vertexShader:"in vec4 s;uniform float uT;uniform vec3 uO;out float vK;void main(){vK=s.w;float t=mod(uT*(.22+s.z*.12)+s.y,1.);vec3 c=uO+vec3((s.x-.5)*16.+sin(uT*2.+s.w*30.)*.5,9.*(1.-t),(s.z*7.13-floor(s.z*7.13)-.5)*13.);float a=uT*(3.+s.x*5.)+s.y*20.;vec3 p=position;p=vec3(p.x*cos(a),p.y,p.x*sin(a));p=vec3(p.x,p.y*cos(a*1.3)-p.z*sin(a*1.3),p.y*sin(a*1.3)+p.z*cos(a*1.3));gl_Position=projectionMatrix*viewMatrix*vec4(c+p,1.);}",fragmentShader:"precision mediump float;in float vK;uniform vec3 uA,uB;out vec4 o;void main(){o=vec4(vK<.45?uA:vK<.8?uB:vec3(1.,.8,.25),1.);}"})),this.conf.frustumCulled=!1,this.conf.visible=!1,this.conf.renderOrder=7,this.scene.add(this.conf)}swap(t,e,n){let s=this.squad,r=s.people[t];this.squad.people[t]={...e,row:t,an:new _r(e.k,e.scale||1)},s.paint(s.people[t]),s.names(n)}teams(t,e,n,s,r,a){let o=this.squad;o.clear(),[...n.slice(0,11),...s.slice(0,11)].forEach(c=>o.add({...c}));{let c={a:"#17191d",b:"#e9e4d2",p:0,s:"#17191d",o:"#17191d",n:"#e9e4d2",shoe:"#17191d"},f={num:"",name:"",kit:c,gk:!1,beard:0};this.refs=[o.add({...f,k:"m",skin:"#dcb08a",hc:"#1d120c",hair:"short01",beard:.3,scale:.98}),o.add({...f,k:"f",skin:"#f2cfae",hc:"#1d120c",hair:"ponytail01",scale:1})],this.refs.forEach(h=>h.hide=!0),this.bk=null}o.names(r);let l=this.S.crowdU;l.uA.value.copy(ln(t.fan[0])),l.uA2.value.copy(ln(t.fan[1])),l.uB2.value.copy(ln(e.fan[0])),l.uB3.value.copy(ln(e.fan[1])),bd(this.S,r,t,e,a),this.fans=[t.fan,e.fan],this.prev=null,this.hist.length=0}flip(t){let e=this.S.crowdU,[n,s]=t>0?this.fans:[this.fans[1],this.fans[0]];e.uA.value.copy(ln(n[0])),e.uA2.value.copy(ln(n[1])),e.uB2.value.copy(ln(s[0])),e.uB3.value.copy(ln(s[1])),this.fside=t}frame(t,e,n){this.t+=n,yi.uTime.value=this.t;let s=this.squad.people,r=this.prev,a=t[113],o=t[110],l=t[111],c=t[112],f=t[115]-(this.pt===void 0?t[115]:this.pt);this.pt=t[115];let h=e.dt===void 0?n:e.dt;for(let T=0;T<22;T++){let P=s[T],N=T*5,I=T*2,z=t[N],k=t[N+1];if(r&&!e.cut&&h>0){let st=(z-r[N])/h,ct=(k-r[N+1])/h;Math.hypot(st,ct)>14&&(st=ct=0);let Ct=1-Math.exp(-h*16);this.vel[I]+=(st-this.vel[I])*Ct,this.vel[I+1]+=(ct-this.vel[I+1])*Ct}else e.cut&&(this.vel[I]=this.vel[I+1]=0);let O=Ir[t[N+3]]||"",B=t[N+2],H=P.st||(P.st={});if(H.x=z,H.z=k,H.y=0,H.h=B,H.vx=this.vel[I],H.vz=this.vel[I+1],H.sk=Da[O]?O:null,H.bl=a===T||O==="trap"&&Math.hypot(o-z,c-k)<1.1?[o,l,c]:null,H.tap=0,a===T&&!t[114]){if(this.tapI!==T&&(this.tapI=T,this.tapT=0),h>0){let st=(o-(this.bx0??o))/h,ct=(c-(this.bz0??c))/h;Math.hypot(st-(this.bvx||0),ct-(this.bvz||0))>1.6&&this.tapT<=0&&!e.cut&&(this.tapT=.2,this.tapS=(o-z)*Math.cos(B)-(c-k)*Math.sin(B)>0?"_l":"_r"),this.bvx=st,this.bvz=ct,this.tapT-=h}this.tapT>0&&!O&&(H.tap=Math.min(1,Math.sin(Math.min(1,(.2-this.tapT)/.2+.15)*Math.PI)*1.4),H.tapS=this.tapS)}H.sku=H.sk?Math.min(1,t[N+4]/Da[O]):0,H.sk&&(O="");{let st=/^dive([LH])/.exec(O);H.dv=st?st[1]==="L"?-1:1:0,st&&(H.ds=O.endsWith("M")?1:-1,O=O.replace(/^dive[LH]/,"dive"))}H.ik=null,P.gk&&!t[114]&&(O.startsWith("dive")||O==="high"||O==="gkcatch")&&t[N+4]<1.1&&Math.hypot(o-z,l-1.1,c-k)<3.4&&(H.ik=[o,l,c]);{let st=a>=0&&!t[114]?a:-1,ct=Math.hypot(H.vx,H.vz);if(H.one=!1,H.jk=0,st>=0&&!O&&!P.gk){let Ct=Math.hypot(o-z,c-k),J=Math.abs(fa(Math.atan2(o-z,c-k)-B));st>10!=T>10?Ct<6.5&&J<.7&&(H.jk=In((6.5-Ct)/2,0,1)*In((5.8-ct)/2,0,1)):st!==T&&Ct>9&&Ct<30&&ct>4.4&&e.ref&&(P.cw=(P.cw??Math.random()*6)-Math.max(0,h),P.cw<0&&(P.cw<-.9&&(P.cw=5+Math.random()*9),H.ik=[z+Math.sin(B)*.45-Math.cos(B)*.12,2.25,k+Math.cos(B)*.45+Math.sin(B)*.12],H.one=!0))}e.sad===T&&!O&&ct<2.2&&(O="sad",t[N+4]=Math.min(1.9,e.sadT))}H.act=O===""?null:O,H.at=t[N+4],H.snap=e.cut,H.gp=a===T&&!t[114]&&O===""?t[116]:-1,H.up=null,H.idle=null,H.nod=0;let $=Math.hypot(H.vx,H.vz)<.5;(e.calm&&$||$&&(Math.hypot(o-z,c-k)>7||a===T))&&(H.idle="stand"),P.gk&&!e.calm&&!O&&Math.hypot(H.vx,H.vz)<1.4&&(H.idle="gkset"),a===T&&t[114]&&(H.up="hold",H.idle=null),O==="jump"&&(H.nod=Math.max(0,1-Math.abs(H.at-.55)*5)),e.wide===T&&!O&&(H.up="wide");let tt=fa(Math.atan2(o-z,c-k)-B);H.look=Math.abs(tt)<2?tt:0,(O==="arms"||O==="win"||O==="lift")&&(H.look=0),P.hide=e.hide&&e.hide(T),P.hide||P.an.update(H,Math.max(h,0))}this.bx0=o,this.bz0=c,this.prev=this.prev||new Float32Array(t.length),this.prev.set(t),this.judge(t,e,h);let u=this.ball.m,d=o,p=l,v=c;if(a>=0&&t[114]){let T=s[a].an.joint,P=0,N=this.hl||(this.hl=Sn.hand_l),I=this.hr||(this.hr=Sn.hand_r);d=(T[N*3]+T[I*3])/2,p=(T[N*3+1]+T[I*3+1])/2+.04,v=(T[N*3+2]+T[I*3+2])/2;let z=Math.sin(t[a*5+2])*.1,k=Math.cos(t[a*5+2])*.1;d+=z,v+=k}if(e.throwin>=0){let T=s[e.throwin].an.joint,P=this.hl||(this.hl=Sn.hand_l),N=this.hr||(this.hr=Sn.hand_r);d=(T[P*3]+T[N*3])/2,p=(T[P*3+1]+T[N*3+1])/2,v=(T[P*3+2]+T[N*3+2])/2}let g=d-u.position.x,m=v-u.position.z,_=Math.hypot(g,m);_>1e-4&&_<2&&u.rotateOnWorldAxis(new W(m/_,0,-g/_),_/.115),u.position.set(d,Math.max(.115,p),v),u.visible=!e.noball;{let T=e.cam&&e.cam.m==="tele"&&!t[114]&&!(e.throwin>=0)?1.32:1;u.scale.setScalar(T),T>1&&(u.position.y=Math.max(.125*T,p))}this.bsh.position.set(d+1.32*(p-.1),.017,v+1.12*(p-.1)),this.bsh.visible=!e.noball;let y=1+p*.12;this.bsh.scale.set(y,1,y),this.bsh.material.uniforms.uA.value=.72/y;let M=h>0?Math.hypot(g,m)/h:0;this.hist.unshift([d,p,v]),this.hist.length>this.trN&&this.hist.pop(),(e.cut||_>4)&&(this.hist=[[d,p,v]]);let R=this.trail.material.uniforms;R.uA.value+=((M>17||e.duo?e.duo?.75:.3:0)-R.uA.value)*Math.min(1,n*7),e.duo?R.uC.value.set(1,.72,.2):R.uC.value.set(.9,.95,1);let S=this.hist;for(let T=0;T<this.trN;T++){let P=S[Math.min(T,S.length-1)],N=.1*(1-T/this.trN);this.trP.set([P[0],Math.max(.03,P[1]-N),P[2],P[0],P[1]+N,P[2]],T*6)}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.visible=R.uA.value>.02;for(let T=0;T<2;T++){let P=e.ctl&&e.ctl[T],N=this.rings[T],I=this.arrows[T];if(N.visible=!1,I.visible=!!P,!P)continue;let z=s[P[0]],k=z.an.joint;N.position.set(k[0],.02,k[2]),N.material.uniforms.uC.value.copy(ln(P[1])),N.material.uniforms.uA.value=P[2]?.95:.55,I.position.set(k[0],t[P[0]*5+3]?2.15:2.12,k[2]),I.quaternion.copy(this.cam.quaternion);let O=(P[2]?1.25:.9)*In(this.cam.position.distanceTo(I.position)/34,.4,1.5);I.scale.setScalar(O),I.material.color.set(P[1]).convertLinearToSRGB(),I.material.color.set(P[1])}if(this.land.visible=!!e.spot,e.spot){this.land.position.set(e.spot[0],.02,e.spot[1]);let T=e.spotW?.85+Math.sin(this.t*7)*.07:1.7+Math.sin(this.t*5)*.15;this.land.material.uniforms.uA.value=e.spotW?.7:1,this.land.scale.set(T,1,T),e.spotW?this.land.material.uniforms.uC.value.set(1,1,1):this.land.material.uniforms.uC.value.set(1,.75,.1)}{let T=e.ctl&&e.ctl.find(N=>N[2]),P=this.dirA;if(P.visible=!!(T&&e.stick),P.visible){let N=s[T[0]].an.joint,I=Math.atan2(e.stick[0],e.stick[1]);P.position.set(N[0]+e.stick[0]*1.15,.03,N[2]+e.stick[1]*1.15),P.rotation.y=I,P.scale.setScalar(In(this.cam.position.distanceTo(P.position)/46,.7,1.4))}}if(this.ret.visible=!!e.shoot,e.shoot){let[T,P,N,I,z]=e.shoot,k=this.ret,O=Math.min(1,n*16);k.position.set(T,k.position.y+(P-k.position.y)*O,k.position.z+(N-k.position.z)*O);{let B=In(e.shoot[5]||1,.55,3.4);k.scale.setScalar(k.scale.x+(B-k.scale.x)*O)}k.quaternion.copy(this.cam.quaternion),k.material.uniforms.uA.value=I?1:.45,z?k.material.uniforms.uC.value.set(1,.15,.08):k.material.uniforms.uC.value.set(1,.72,.08)}let x=this.tgt,b=e.aim>=0&&s[e.aim];if(x.visible=!!b,b){let T=s[e.aim].an.joint;x.position.set(T[0],2.12,T[2]),x.quaternion.copy(this.cam.quaternion),x.scale.setScalar(.95*In(this.cam.position.distanceTo(x.position)/34,.4,1.5))}let L=e.ctl&&e.ctl.find(T=>T[2]);if(L){this.lastMe!==L[0]&&(this.lastMe=L[0],this.pulse=1),this.pulse=Math.max(0,(this.pulse||0)-n*1.8);let T=1+this.pulse*1.6;this.rings[e.ctl.indexOf(L)].scale.set(T,1,T)}for(let T=0;T<2;T++){let P=this.S.nets[T];e.net===(T?1:-1)?Math.abs(d)-52.56>.9&&(P.x=1.9,P.y=p,P.z=v,P.w+=(.55-P.w)*Math.min(1,n*14)):P.w*=Math.exp(-n*3)}this.camera(t,e,n);{let T=Math.max(1,29/this.cam.fov);this.squad.draw(this.cam.position,(this.level>0?22:13)*T,95*T)}this.conf.visible=!!e.conf,e.conf&&(this.conf.material.uniforms.uT.value=this.t,this.conf.material.uniforms.uO.value.set(...e.conf)),this.render(n)}book(t,e){this.bk={i:t,c:e,t:0}}judge(t,e,n){let s=this.refs;if(!s)return;let r=t[110],a=t[112],o=this.bk;o&&(o.t+=n)>3.6&&(this.bk=null),this.crd.visible=!1;for(let l=0;l<2;l++){let c=s[l];if(c.hide=!e.ref,c.hide){c.st=null;continue}let f,h,u=6.8,d=1.6;if(l){let g=this.fside>0?11:0,m=[];for(let _=g;_<g+11;_++)t[_*5+1]<60&&m.push(t[_*5]);m.sort((_,y)=>y-_),f=In(Math.max(m[1]||0,r,0),0,52),h=-35.3,d=.5,u=7.4}else if(o){let g=o.i*5,m=(c.st?c.st.x:0)-t[g],_=(c.st?c.st.z:0)-t[g+1],y=Math.hypot(m,_)||1;f=t[g]+m/y*1.9,h=t[g+1]+_/y*1.9,d=.3,u=8.4}else f=r*.88-Math.sign(r)*3,h=a+(a>0?-10:10);let p=c.st;if((!p||e.cut)&&(p=c.st={...p||{},x:f,z:h,y:0,h:l?0:Math.atan2(r-f,a-h),vx:0,vz:0,act:null,at:0,go:!1}),n>0){let g=f-p.x,m=h-p.z,_=Math.hypot(g,m);_>d*2.2&&(p.go=!0),_<d&&(p.go=!1);let y=p.go?Math.min(u,_*.9+.6):0,M=g/(_||1)*y,R=m/(_||1)*y;if(!l&&!o){let T=p.x-r,P=p.z-a,N=Math.hypot(T,P)||1;N<5&&(M+=T/N*(5-N)*1.6,R+=P/N*(5-N)*1.6)}let S=1-Math.exp(-n*3.2);p.vx+=(M-p.vx)*S,p.vz+=(R-p.vz)*S,p.x+=p.vx*n,p.z+=p.vz*n;let x=Math.hypot(p.vx,p.vz),b=Math.atan2((o&&!l?t[o.i*5]:r)-p.x,(o&&!l?t[o.i*5+1]:a)-p.z),L=l?0:x>3.4?Math.atan2(p.vx,p.vz):b;p.h=fa(p.h+In(fa(L-p.h),-5*n,5*n))}let v=fa(Math.atan2(r-p.x,a-p.z)-p.h);if(p.look=Math.abs(v)<2?v:0,p.idle="stand",p.snap=e.cut,p.ik=null,p.one=!1,!l&&o&&o.t>1.1&&o.t<3.2&&(p.ik=[p.x+Math.sin(p.h)*.22,2.6,p.z+Math.cos(p.h)*.22],p.one=!0,p.look=0),c.an.update(p,Math.max(n,0)),p.ik){let g=c.an.joint,m=Sn.hand_r*3,_=Sn.lowerarm_r*3;this.crd.visible=!0,this.crd.position.set(g[m]*1.5-g[_]*.5,g[m+1]*1.5-g[_+1]*.5+.03,g[m+2]*1.5-g[_+2]*.5),this.crd.rotation.y=p.h,this.crd.material.color.set(o.c==="r"?"#e0141e":"#ffd400")}}}face(t,e){let n=this.fc||(this.fc=new Map),s=[t.k,t.skin,t.hc,t.hair,t.beard,t.kit.a,t.kit.b,t.kit.p].join();if(n.has(s))return n.get(s);if(e)return null;let r=this.squad,a=r.people,o=352,l=416,c=this.frt||(this.frt=new dn(o,l,{samples:4})),f=Math.atan2(-.18,-.98),h={...t,row:31,num:"",name:"",scale:1,hide:!1,an:new _r(t.k,1)},u={x:0,z:0,y:0,h:f-.6,vx:0,vz:0,act:null,at:0,idle:"stand",look:t.k==="f"?-.12:.35,snap:!0};h.an.idt=.4;for(let L=0;L<12;L++)h.an.update(u,.05);let d=this.fcam||(this.fcam=new yn(10.4,o/l,.3,40)),p=h.an.joint,v=Sn.head*3;d.position.set(p[v]+Math.sin(f)*2.6,p[v+1]+.1,p[v+2]+Math.cos(f)*2.6),d.lookAt(p[v],p[v+1]-.005,p[v+2]),d.updateMatrixWorld();let g=this.r;r.people=[h],r.paint(h),r.draw(d.position,99,99),g.setRenderTarget(c),g.setClearColor(0,0),g.clear(),r.group.updateMatrixWorld(!0);let m=yi.uExp.value;yi.uExp.value=m*.6,g.render(r.group,d),yi.uExp.value=m;let _=new Uint8Array(o*l*4);g.readRenderTargetPixels(c,0,0,o,l,_),g.setRenderTarget(null),g.setClearColor(329487,1),r.people=a;let y=document.createElement("canvas");y.width=o,y.height=l;let M=y.getContext("2d"),R=M.createImageData(o,l);for(let L=0;L<l;L++)R.data.set(_.subarray((l-1-L)*o*4,(l-L)*o*4),L*o*4);M.putImageData(R,0,0);let S=document.createElement("canvas");S.width=o/2,S.height=l/2;let x=S.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(y,0,0,o/2,l/2);let b=S.toDataURL("image/webp",.86);return n.set(s,b),b}camera(t,e,n){let s=e.cam||{m:"tele"},r=t[110],a=t[111],o=t[112],l,c,f,h,u,d,p=28,v=3.2;if(s.m==="tele"){let _=In((s.vx||0)*.5,-5.5,5.5),y=In(r+_,-43,43),M=o*.56+4;s.p&&(y=y*.72+In(s.p[0],y-16,y+16)*.28,M=M*.8+(s.p[1]*.56+4)*.2),s.tg&&(y=y*.6+In(s.tg[0],y-20,y+20)*.4,M=M*.45+(s.tg[1]*.56+5)*.55),s.shot&&(y=y*.4+s.shot*43*.6,M=M*.7+1),s.goal&&(y=In(y+s.goal,-46,46));let R=(s.zoom||1)*(1+Math.abs(s.goal||0)*.006);l=y*.93,c=17.5*R,f=M+46.5*R,s.low&&(M+=2.5),h=y,u=0,d=M,p=18.5,v=2.3}else s.m==="fixed"&&([l,c,f]=s.p,[h,u,d]=s.l,p=s.f||30,v=s.k||99);(e.cut||s.cut)&&(v=1e3);let g=1-Math.exp(-n*v);this.cp.x+=(l-this.cp.x)*g,this.cp.y+=(c-this.cp.y)*g,this.cp.z+=(f-this.cp.z)*g,this.cl.x+=(h-this.cl.x)*g,this.cl.y+=(u-this.cl.y)*g,this.cl.z+=(d-this.cl.z)*g,this.cf+=(p-this.cf)*g,this.shake*=Math.exp(-n*5);let m=this.cam;m.position.copy(this.cp),this.shake>.01&&(m.position.x+=Math.sin(this.t*61)*this.shake*.22,m.position.y+=Math.sin(this.t*53)*this.shake*.16),m.lookAt(this.cl);{let _=s.m==="tele"&&!s.cut?Math.max(.4,((this.cp.z-39.6)*(this.cp.z-this.cl.z)+this.cp.y*this.cp.y)/Math.hypot(this.cp.z-this.cl.z,this.cp.y)):.4;Math.abs(_-m.near)>.3&&(m.near=_,this.asp=0)}(Math.abs(m.fov-this.cf)>.01||this.asp!==m.aspect)&&(m.fov=this.cf,this.asp=m.aspect,m.updateProjectionMatrix()),this.yaw=Math.atan2(this.cl.x-this.cp.x,this.cl.z-this.cp.z)}shadows(){let t=this.cp,e=this.cl,n=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),s=In(n*1.15,9,62),r=this.squad.shU.uR.value,a=e.x-t.x,o=e.z-t.z,l=Math.hypot(a,o)||1,c=s*.18;r.set(e.x+a/l*c,e.z+o/l*c,s,s*.625);let f=this.r,h=this.squad.shScene;f.setRenderTarget(this.srt),f.setClearColor(0,0),f.clear(!0,!1,!1),f.render(h,this.cam),f.setRenderTarget(null),f.setClearColor(329487,1)}glow(){let t=this.r,e=t.domElement.width,n=t.domElement.height,s=this.gl;if(!s){let o=(c,f)=>new Be({glslVersion:Mn,depthTest:!1,depthWrite:!1,transparent:!!f,blending:f?is:zi,uniforms:{t:{value:null},d:{value:new Jt}},vertexShader:"out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision mediump float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){"+c+"}"}),l=()=>new dn(4,4,{depthBuffer:!1});s=this.gl={a:l(),b:l(),q:new fe(new Cn(2,2)),s:new Ji,pick:o("vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=texture(t,v+d*(vec2(i&1,i>>1)*2.-1.)).rgb;c*=.25;float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b));o=vec4(c*smoothstep(.80,1.,m)*smoothstep(.25,.8,n+.1),1.);"),blur:o("vec3 c=texture(t,v).rgb*.2;for(int i=1;i<5;i++){float w=.4*exp(-float(i*i)*.11)*.62;c+=(texture(t,v+d*float(i)*1.5).rgb+texture(t,v-d*float(i)*1.5).rgb)*w*.55;}o=vec4(c,1.);"),put:o("o=vec4(texture(t,v).rgb*vec3(.42,.36,.28),1.);",1)},s.q.frustumCulled=!1,s.s.add(s.q)}(s.w!==e||s.h!==n)&&(s.w=e,s.h=n,s.f&&s.f.dispose(),s.f=new qr(e,n),s.f.minFilter=s.f.magFilter=tn,s.a.setSize(e>>3,n>>3),s.b.setSize(e>>3,n>>3));let r=(o,l,c,f,h)=>{o.uniforms.t.value=l,o.uniforms.d.value.set(c,f),s.q.material=o,t.setRenderTarget(h),t.render(s.s,this.cam)},a=t.autoClear;t.copyFramebufferToTexture(s.f),t.autoClear=!1,r(s.pick,s.f,2/e,2/n,s.a);for(let o of[1,2])r(s.blur,s.a.texture,o*8/e,0,s.b),r(s.blur,s.b.texture,0,o*8/n,s.a);r(s.put,s.a.texture,0,0,null),t.autoClear=a}render(t){if(this.shadows(),this.r.render(this.scene,this.cam),this.level>0&&!this.noglow&&this.glow(),!(this.fixed||!(t>0)||t>.25)&&(this.ft+=t,this.fr++,this.ft>1.6)){let e=this.fps=this.fr/this.ft;this.ft=this.fr=0;let n=this.pr;e<40&&n<=this.want*.75&&(this.noglow=1),e<40&&n>.8?n=Math.max(.8,n*.86):e>57&&n<this.want&&(n=Math.min(this.want,n*1.07)),Math.abs(n-this.pr)>.02&&(this.pr=n,this.size(this.w,this.h))}}color(t){return ln(t)}project(t,e,n){let s=new W(t,e,n).project(this.cam);return[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,s.z<1]}};var i_="https://uitwqjlrogdzrbtygcaa.supabase.co",s_="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",Vl=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(i_,s_,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("koora-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&this.send("ping",performance.now())},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",e);return}if(t==="pong"){this.rtt=this.rtt*.6+(performance.now()-e)/1e3*.4;return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};function wd(i){let e=new Uint8Array(189),n=new DataView(e.buffer);for(let r=0;r<22;r++){let a=r*5,o=r*8;n.setInt16(o,Math.round(i[a]*500)),n.setInt16(o+2,Math.round(i[a+1]*500)),n.setInt16(o+4,Math.round(i[a+2]*1e4)),n.setUint8(o+6,i[a+3]),n.setUint8(o+7,Math.min(255,Math.round(i[a+4]%4*60)))}n.setInt16(176,Math.round(i[110]*500)),n.setInt16(178,Math.round(i[111]*500)),n.setInt16(180,Math.round(i[112]*500)),n.setInt8(182,i[113]),n.setUint8(183,i[114]),n.setFloat32(184,i[115]),n.setUint8(188,Math.round(i[116]*255));let s="";for(let r=0;r<189;r++)s+=String.fromCharCode(e[r]);return btoa(s)}function Td(i){let t=atob(i),e=new Uint8Array(t.length);for(let r=0;r<e.length;r++)e[r]=t.charCodeAt(r);let n=new DataView(e.buffer),s=new Float32Array(117);for(let r=0;r<22;r++){let a=r*5,o=r*8;s[a]=n.getInt16(o)/500,s[a+1]=n.getInt16(o+2)/500,s[a+2]=n.getInt16(o+4)/1e4,s[a+3]=n.getUint8(o+6),s[a+4]=n.getUint8(o+7)/60}return s[110]=n.getInt16(176)/500,s[111]=n.getInt16(178)/500,s[112]=n.getInt16(180)/500,s[113]=n.getInt8(182),s[114]=n.getUint8(183),s[115]=n.getFloat32(184),s[116]=e.length>188?e[188]/255:0,s}var Pe,Hi,da,pa,yr={},Hh=!1,ma=null,r_=["crowd","goal","ooh","chant","kick","net","post","w1","w2"],Kt={async prep(i){ma={},await Promise.all(r_.map(async t=>{try{ma[t]=await(await fetch(i+t+".mp3")).arrayBuffer()}catch{}})),Pe&&this.decode()},unlock(){if(Pe){Pe.state==="suspended"&&Pe.resume();return}try{Pe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Hi=Pe.createGain(),Hi.gain.value=Hh?0:.8;let i=Pe.createDynamicsCompressor();i.threshold.value=-14,Hi.connect(i).connect(Pe.destination),da=Pe.createGain(),da.gain.value=0,da.connect(Hi),pa=Pe.createGain(),pa.gain.value=0,pa.connect(Hi),this.decode()},async decode(){if(!ma||!Pe)return;let i=ma;ma=null;for(let t in i)try{yr[t]=await Pe.decodeAudioData(i[t])}catch{}for(let[t,e]of[["crowd",da],["chant",pa]])if(yr[t]){let n=Pe.createBufferSource();n.buffer=yr[t],n.loop=!0,n.loopStart=.03,n.loopEnd=yr[t].duration-.06,n.connect(e),n.start()}},play(i,t=1,e=1,n=0){if(!Pe||!yr[i])return;let s=Pe.createBufferSource(),r=Pe.createGain();s.buffer=yr[i],s.playbackRate.value=e,r.gain.value=t;let a=s.connect(r);if(n&&Pe.createStereoPanner){let o=Pe.createStereoPanner();o.pan.value=Math.max(-.8,Math.min(.8,n)),a=a.connect(o)}a.connect(Hi),s.start()},mood(i,t){Pe&&(da.gain.setTargetAtTime(i,Pe.currentTime,.5),pa.gain.setTargetAtTime(t,Pe.currentTime,1.2))},tick(i,t=.1){if(!Pe)return;let e=Pe.createOscillator(),n=Pe.createGain();e.type="triangle",e.frequency.value=i;let s=Pe.currentTime;n.gain.setValueAtTime(t,s),n.gain.exponentialRampToValueAtTime(.001,s+.12),e.connect(n).connect(Hi),e.start(s),e.stop(s+.13)},mute(i){Hh=i,Hi&&(Hi.gain.value=i?0:.8)},get muted(){return Hh}};document.addEventListener("visibilitychange",()=>{Pe&&(document.hidden?Pe.suspend():Pe.resume())});var rn=[{id:"gaza",name:"غزة",k:{a:"#1450c8",b:"#ffffff",p:6,s:"#0c2f82",o:"#1450c8",n:"#ffffff"},fan:["#1450c8","#f4f6ff"],say:"موج البحر"},{id:"jericho",name:"أريحا",k:{a:"#e8357f",b:"#ffffff",p:1,s:"#ffffff",o:"#e8357f",n:"#1b1033"},fan:["#e8357f","#fff0f6"],say:"مدينة القمر"},{id:"jaffa",name:"يافا",k:{a:"#f4700f",b:"#fff6e6",p:7,s:"#1b1b26",o:"#f4700f",n:"#1b1b26"},fan:["#f4700f","#fff3dd"],say:"البرتقالة"},{id:"quds",name:"القدس",k:{a:"#f2b81c",b:"#15151d",p:3,s:"#15151d",o:"#f2b81c",n:"#15151d"},fan:["#f2b81c","#1a1a22"],say:"القبة الذهبية"},{id:"nablus",name:"نابلس",k:{a:"#c4172a",b:"#ffffff",p:2,s:"#ffffff",o:"#c4172a",n:"#10121c"},fan:["#c4172a","#ffffff"],say:"جبل النار"},{id:"amman",name:"عمّان",k:{a:"#f5f5f2",b:"#0e6b46",p:5,s:"#0e6b46",o:"#f5f5f2",n:"#0e6b46"},fan:["#0e8a58","#f5f5f2"],say:"السبع جبال"},{id:"beirut",name:"بيروت",k:{a:"#0f8f8a",b:"#0b1f3f",p:4,s:"#0b1f3f",o:"#0f8f8a",n:"#ffffff"},fan:["#12a39d","#0b1f3f"],say:"ست الدنيا"},{id:"sham",name:"الشام",k:{a:"#5a1836",b:"#ecd9a8",p:6,s:"#ecd9a8",o:"#5a1836",n:"#ecd9a8"},fan:["#7a2048","#ecd9a8"],say:"الياسمين"}],a_=[{a:"#c8f02c",b:"#12240a",p:0,s:"#12240a",o:"#c8f02c",n:"#12240a"},{a:"#22d3ee",b:"#06222b",p:0,s:"#06222b",o:"#22d3ee",n:"#06222b"}],o_=["سامي","خالد","عمر","يزن","كرم","آدم","رامي","زيد","مجد","وسيم","فارس","نور","إياد","تامر","باسل","ليث","هادي","طارق","مالك","جاد","أنس","براء"],l_=["سلمى","ريم","دانا","يارا","هلا","جنى","ميار","تالا","رنا","لين","مايا","سما","نادين","جود","شهد","رغد","سارة","ليان","بيسان","حلا","فرح","نغم"],c_=[1,2,4,5,3,6,8,14,11,9,17,12,15,13,16,18,19,20],ga={G:"حارس",FB:"ظهير",CB:"دفاع",DM:"ارتكاز",CM:"وسط",W:"جناح",ST:"مهاجم"},Ed={G:"حارس",FB:"ظهير",CB:"قلب دفاع",DM:"ارتكاز",CM:"وسط",W:"جناح",ST:"مهاجم"},Gh=["سرعة","تسديد","تمرير","مراوغة","دفاع","بدن","ردة فعل"],Wl=["#fff4ea","#f2cfae","#dcb08a","#c08d66","#8f5f40","#6b4329"],Xl=["#120b08","#1d120c","#2c1a10","#3d2616","#0c0908","#5a3a20"];function Mr(i,t,e,n,s){let r=s*7919+13;for(let f=0;f<3;f++)r=r*48271%2147483647;let a=()=>(r=r*48271%2147483647)/2147483647,o=[],l=[...o_].sort(()=>a()-.5),c=[...l_].sort(()=>a()-.5);for(let f=0;f<18;f++){let h=n[f],u=h?h==="h"?"m":"f":e==="x"?f%2?"f":"m":e,d={k:u,num:c_[f],name:u==="m"?l.pop():c.pop(),skin:Wl[Math.floor(a()*Wl.length)],hc:Xl[Math.floor(a()*Xl.length)],hair:u==="m"?["short02","short01","short03"][Math.floor(a()*3)]:["ponytail01","braid01","ponytail01","afro01"][Math.floor(a()*4)],beard:u==="m"&&a()<.45?.35+a()*.5:0,scale:(u==="m"?.97:.985)+a()*.05,kit:f&&f!==11?t.k:a_[i],gk:f===0||f===11,pos:f<11?Fs[f]:Na[f-11]};d.a=h?dc[h]:Ua(d.pos,a,f>10?-4:0),d.shoe=["#ffffff","#ffe14a","#ff5a7a","#8affd0","#1b1b22"][Math.floor(a()*5)],h==="h"&&Object.assign(d,{name:"حمود",num:7,skin:"#f0cdb0",hc:"#1c110b",hair:"short02",beard:.5,scale:1,shoe:"#ffd23e"}),h==="l"&&Object.assign(d,{name:"لولو",num:10,skin:"#ffeee2",hc:"#4a2a18",hair:"ponytail01",beard:0,scale:1,shoe:"#ff7ab0"}),o.push(d)}return o}function Ad(i,t,e){let n=(t*48271+11)%2147483647,s=()=>(n=n*48271%2147483647)/2147483647;for(let o=0;o<4;o++)s();let r=s()<.5?"m":"f",a=r==="m"?h_:u_;return{k:r,name:a[Math.floor(s()*a.length)],pos:i,skin:Wl[Math.floor(s()*Wl.length)],hc:Xl[Math.floor(s()*Xl.length)],hair:r==="m"?["short02","short01","short03"][Math.floor(s()*3)]:["ponytail01","braid01","afro01"][Math.floor(s()*3)],beard:r==="m"&&s()<.5?.35+s()*.5:0,scale:(r==="m"?.98:.985)+s()*.05,a:Ua(i,s,e)}}var h_=["صقر","نمر","غيث","سيف","بدر","عاصم","رعد","شادي","منير","يونس","حازم","لؤي","قصي","عدي","مهند","أيهم"],u_=["نجمة","لمار","جمان","ورد","شمس","تولين","ميس","ندى","غزل","رهف","أسيل","وتين","زينة","هيا","لانا","ديما"],Vh=[["حمود ❤ لولو","#f4f5f2","#16213a"],["قهوة الدار","#1d1613","#e9d3b0"],["كلاسيكو","#12214a","#ffffff"],["شاي بالنعنع","#0d3d2b","#eef4e6"],["سوا للنهاية","#f4f5f2","#b3224f"],["كنافة نابلسية","#a3410f","#fff1da"]],ql=["سهل","وسط","صعب","أسطوري"],xa=["ربع النهائي","نصف النهائي","النهائي"];var va=8;var ke={c:600,t:{},b:""},Rd=()=>{};function Cd(i,t){Rd=t;try{let e=JSON.parse(i||"null");e&&e.c>=0&&Object.assign(ke,{c:Math.floor(e.c),t:e.t||{},b:e.b||""})}catch{}}var Wh=()=>Rd(JSON.stringify(ke)),Xh=i=>ke.t[i];function $l(i,t){if(!t||typeof t!="object")return i;for(let e in t){let n=i[e],s=t[e];if(!(!n||!s)){if(s.p&&Array.isArray(s.p.a)&&!n.gk==(s.p.pos!=="G")){let{name:r,k:a,skin:o,hc:l,hair:c,beard:f,scale:h,a:u}=s.p;Object.assign(n,{name:r,k:a==="f"?"f":"m",skin:o,hc:l,hair:c,beard:f,scale:h,a:u.map(d=>Math.max(0,Math.min(95,+d||0))),bought:!0})}n.up=Math.max(0,Math.min(va,s.u|0)),n.up&&(n.a=n.a.map(r=>r?Math.min(97,r+n.up):0))}}return i}var f_=i=>Math.round((60+Math.max(0,i-70)**2*7)/10)*10,Yl=i=>80+i*60,Pd=(i,t,e)=>Math.round((i>0?300:i===0?150:80)*(.8+e*.25)/10)*10+t*20,Id=i=>{ke.c+=i,Wh()};function Ld(i,t,e){let n=Yl(e);if(e>=va||ke.c<n)return!1;ke.c-=n;let s=ke.t[i]=ke.t[i]||{};return(s[t]=s[t]||{}).u=e+1,Wh(),!0}var Dd=i=>Math.floor(Date.now()/864e5)*100+Math.floor(i/3)%100;function Nd(i){let t=ke.b.startsWith(i+":")?ke.b.slice(String(i).length+1).split(""):[];return["ST","CB","W","CM","FB","G","DM",["ST","W","CB","CM"][i%4]].map((e,n)=>{let s=Ad(e,i*11+n*131+5,[2,9,5,0,7,4,10,6][(i+n)%8]);return s.o=Nn(s.a,e),s.cost=f_(s.o),s.sold=t.includes(String(n)),s.id=n,s})}function Ud(i,t){let e=-1;return i.forEach((n,s)=>{n.pos===t&&s!==8&&s!==9&&(e<0||Nn(n.a,t)<Nn(i[e].a,t))&&(e=s)}),e}function zd(i,t,e,n){if(e.sold||ke.c<e.cost||t<0)return!1;ke.c-=e.cost;let{name:s,k:r,skin:a,hc:o,hair:l,beard:c,scale:f,a:h,pos:u}=e;return(ke.t[i]=ke.t[i]||{})[t]={p:{name:s,k:r,skin:a,hc:o,hair:l,beard:+c.toFixed(2),scale:+f.toFixed(3),a:h,pos:u}},ke.b=(ke.b.startsWith(n+":")?ke.b:n+":")+e.id,Wh(),!0}function Fd(i,t,e){let n=Array(11).fill(-1),s=new Set;for(let o in e)n[o]=+o,s.add(+o);let r=Nn(i[0].a,"G")>=Nn(i[11].a,"G")?0:11;n[0]=r,s.add(0),s.add(11);let a=[];for(let o=1;o<11;o++)n[o]<0&&i.forEach((l,c)=>{s.has(c)||a.push([Nn(l.a,Hn(t,o))+(l.pos===Hn(t,o)?6:0),o,c])});a.sort((o,l)=>l[0]-o[0]);for(let[,o,l]of a)n[o]<0&&!s.has(l)&&(n[o]=l,s.add(l));return n}var p_=i=>Sn[i],ht=i=>document.querySelector(i),Ma=new URLSearchParams(location.search),ae={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}},je=(i,t,e)=>i<t?t:i>e?e:i,Wd=i=>Math.atan2(Math.sin(i),Math.cos(i)),cn=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),eu="Plex",wa=Ma.has("test"),Zt=(i,t)=>ht(i).classList.toggle("hide",!t),ee=ae.get("mk_me")==="l"?"l":"h",bi=ae.get("mk_room"),m_=!!ae.get("mk_me"),Wi={h:"حمود",l:"لولو"},Ln=()=>ee==="h"?"l":"h",hn=(i,t)=>ee==="h"?i:t,Is=(i,t)=>ee==="h"?t:i,nu=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches,Ei=Ma.has("q")?+Ma.get("q"):ae.get("koora_g")!==null?+ae.get("koora_g"):nu?0:1;ae.get("koora_try")!==null&&!Ma.has("q")&&(Ei=Math.max(0,+ae.get("koora_try")-1),ae.set("koora_g",Ei));var Kl=12;Ma.has("q")||ae.set("koora_try",Ei);var Us=()=>ae.set("koora_try",null);addEventListener("pagehide",Us);document.addEventListener("visibilitychange",()=>{document.hidden&&Us()});var Rt=new Gl(ht("#c"),Ei),_a=!1,Zl=0,Jl=0;ht("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),ae.set("koora_g",Math.max(0,Ei-1)),Us(),window.__diag("koora","context lost lvl "+Ei),location.reload()});function Xd(){let i=innerWidth,t=innerHeight;_a=t>i*1.05;let e=ht("#app").style;Zl=_a?t:i,Jl=_a?i:t,e.width=Zl+"px",e.height=Jl+"px",e.transformOrigin="0 0",e.transform=_a?`translateX(${i}px) rotate(90deg)`:"",Rt.size(Zl,Jl)}addEventListener("resize",Xd);var jl=i=>_a?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY],it={mode:"solo",t:{h:0,l:1},ai:3,diff:1,half:180,bet:"",ready:{h:0,l:0},v:0,ln:{}};try{let i=JSON.parse(ae.get("koora_cfg")||"{}");rn[i.a]&&(it.t[ee]=i.a),i.diff>=0&&(it.diff=i.diff),i.hv&&i.half&&(it.half=i.half)}catch{}var A=null,re=null,wn="load",Ti=!1,ls={h:0,l:0,d:0},te=null;try{te=JSON.parse(ae.get("koora_cup")||"null")}catch{}var mn=()=>it.mode==="vs"||it.mode==="coop"||it.mode==="cup2",iu=()=>it.mode==="cup"||it.mode==="cup2",ic=()=>{let i=[{},{}];return it.mode==="vs"?(i[0][9]="h",i[1][9]="l"):it.mode==="coop"||it.mode==="cup2"?(i[0][9]="h",i[0][8]="l"):(i[0][9]=ee,i[0][8]=Ln()),i},g_=()=>ae.set("koora_cfg",JSON.stringify({a:it.t[ee],diff:it.diff,half:it.half,hv:1})),ya={};try{ya=JSON.parse(ae.get("koora_ln")||"{}")||{}}catch{}var Kh=i=>100+i*17,qd=(i,t)=>Array.isArray(i)&&i.length===11&&new Set(i).size===11&&i.every((e,n)=>e>=0&&e<18&&n===0==(e===0||e===11))&&Object.keys(t).every(e=>i[e]===+e);Cd(ae.get("koora_club"),i=>ae.set("koora_club",i));var $d=()=>{let i=rn[it.t[ee]].id,t=Xh(i),e=ya[i]||{o:null,t:0};return t?{...e,x:t}:e};function Zh(i,t,e,n){for(let s=0;s<2;s++)for(let r=1;r<11;r++){let a=Hn(e,r);if(n[r]||t[i[r]].pos===a)continue;let o=i.findIndex((c,f)=>f&&!n[f]&&t[c].pos===a&&Hn(e,f)!==a);if(o>0){[i[r],i[o]]=[i[o],i[r]];continue}let l=t.findIndex((c,f)=>c.pos===a&&!i.includes(f));l>=0&&(i[r]=l)}return i}function Ta(){let i={mode:it.mode,diff:it.diff,half:it.half,bet:it.bet,seed:Math.floor(Math.random()*1e6)+1,id:Date.now()};if(it.mode==="vs")i.a=it.t.h,i.b=it.t.l;else if(i.a=mn()?it.t.h:it.t[ee],iu())i.a=te.team,i.b=te.opp[te.round],i.diff=je(te.round+(te.hard?1:0),0,3),i.round=te.round;else{do i.b=it.ai;while(!1);i.b===i.a&&(i.b=(i.a+1)%rn.length)}i.a===i.b&&(i.b=(i.b+1)%rn.length);let t=it.mode==="vs";return it.ln[ee]=$d(),i.la=(t||mn()?it.ln.h:it.ln[ee])||{},i.lb=t?it.ln.l||{}:{f:[0,2,1,3,0,2,4,1][i.b]||0},i}function Er(i,t){let e=rn[i.a],n=rn[i.b],s=ic(),r=i.mode==="vs",a=Mr(0,e,r?"m":"x",s[0],Kh(i.a)),o=Mr(1,n,r?"f":"x",s[1],Kh(i.b));$l(a,i.la&&i.la.x),r&&$l(o,i.lb&&i.lb.x),Rt.teams(e,n,a,o,eu,Vh);let l=[...a.slice(0,11),...o.slice(0,11)],c=(h,u,d)=>({diff:i.diff,sq:h.map(p=>({pos:p.pos,a:p.a})),ord:qd(u&&u.o,d)?u.o:u&&u.f?Zh([0,1,2,3,4,5,6,7,8,9,10],h,u.f,d):null,tac:u&&u.t||0,f:u&&u.f||0});if(A={n:0,c:i,host:t,A:e,B:n,R:l,SQ:[a,o],w:l.map((h,u)=>u%11),sim:null,t:0,acc:0,cur:null,prv:null,buf:[],ring:[],seen:0,m:null,slow:{},off:null,intro:0,camCut:!0,cid:re&&re.partner?re.partner.cid:null,begun:!1,tips:+(ae.get("koora_n")||0)<1,rep:null,lastPh:"",inp:{ev:[],id:0},pred:null,over:!1,snt:0,myTeam:r&&ee==="l"?1:0,lag:.1,res:!1},t){let h=r?[{id:"h",team:0,cap:9},{id:"l",team:1,cap:9}]:i.mode==="coop"||i.mode==="cup2"?[{id:"h",team:0,cap:9},{id:"l",team:0,cap:8}]:[{id:ee,team:0,cap:9}];A.sim=new La({half:i.half,teams:[c(a,i.la,s[0]),c(o,i.lb,s[1])],humans:h,cup:i.mode.startsWith("cup")}),A.cur=pc(A.sim),A.prv=A.cur,Yd(ks(A.sim))}let f=document.documentElement.style;f.setProperty("--A",e.k.a),f.setProperty("--A2",e.k.b),f.setProperty("--B",n.k.a),f.setProperty("--B2",n.k.b),ht("#tA").textContent=e.name,ht("#tB").textContent=n.name,ht("#intro .v").innerHTML=`<div>${e.name}<small>${r?"فريق حمود":e.say}</small></div><span>${i.round!==void 0?xa[i.round]:"ضد"}</span><div>${n.name}<small>${r?"فريق لولو":ql[i.diff]}</small></div>`,Dn("match"),Zt("#hud",!1),Zt("#intro",!0),Ti=!1,x_(),Rt.cp.set(-70,34,60),window.__diag("koora","start v"+window.__v+" "+i.mode+" lvl "+Ei)}function Yd(i){if(!i.L)return;for(let e=0;e<22;e++){let n=i.L.w[e];n!==A.w[e]&&(A.w[e]=n,A.R[e]=A.SQ[e>10?1:0][n],Rt.swap(e,A.R[e],eu))}let t=i.L.r.join();if(t!==A.rd){A.rd=t;for(let e of[0,1])ht(e?"#tB":"#tA").innerHTML=cn((e?A.B:A.A).name)+'<i class="rc"></i>'.repeat(i.L.r[e])}}function x_(){if(!(!nu||wa))try{let i=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var ne={x:0,z:0,s:!1,down:{},keys:{}},br=null,Vi=[0,0],Sr=()=>{let i=A&&A.m;return i?i.po===A.myTeam:!0},wr=(i,t=0)=>{if(!A)return;let e=A.inp.ev;e.push([++A.inp.id,i,Math.round(t*100)/100]),e.length>6&&e.shift()},Ea=()=>{let i=A&&A.m&&A.m.H.find(t=>t[0]===ee);return i?i[1]:-1};function su(i){if(ne.down[i]||!A)return;Kt.unlock();let t=A.m,e=Sr()||t&&t.ph==="set"&&t.tk===Ea();ne.down[i]={t:performance.now(),a:e,sw:""},i!=="C"&&!e&&performance.now()-(A.flip||0)>380&&(i==="A"&&wr("W"),i==="D"&&wr("L"))}function v_(i,t,e){let n=ne.down[i];if(!(!n||n.sw||Math.hypot(t,e)<26))if(n.ts=performance.now(),n.sw=Math.abs(e)>Math.abs(t)?e<0?"up":"dn":"sd",i==="C"){if(Sr()){let s=tp(t,e);wr("K",Math.atan2(s[0],s[1]))}}else navigator.vibrate&&navigator.vibrate(12)}function ru(i){let t=ne.down[i];if(t){if(delete ne.down[i],i==="C"){!t.sw&&performance.now()-t.t<210&&wr(Sr()?"K":"G",9);return}t.a&&wr(i==="A"?t.sw==="up"?"O":"P":i==="B"?t.sw==="up"?"U":"T":t.sw==="up"?"H":t.sw==="dn"?"F":"S",au(t))}}var au=i=>je((performance.now()-i.t-60)/640,0,1);for(let i of"ABCD"){let t=ht("#b"+i);t.addEventListener("pointerdown",n=>{n.preventDefault();try{t.setPointerCapture(n.pointerId)}catch{}t.classList.add("dn"),su(i),t.p0=jl(n),t.t0=performance.now()}),t.addEventListener("pointermove",n=>{if(ne.down[i]&&t.p0){let s=jl(n),r=performance.now(),a=ne.down[i];if(i==="C"&&r-t.t0>150){t.t0=r,a.sw&&r-a.ts>450&&(a.sw=""),a.sw||(t.p0=s);return}v_(i,s[0]-t.p0[0],s[1]-t.p0[1])}});let e=n=>{t.classList.remove("dn"),ru(i)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}var ba=ht("#lz"),Cs=ht("#joy"),Kd=ht("#joy i");ba.addEventListener("pointerdown",i=>{if(br!==null)return;Kt.unlock(),br=i.pointerId;try{ba.setPointerCapture(br)}catch{}let[t,e]=jl(i);Vi=[je(t,70,Zl*.44),je(e,90,Jl-66)],Cs.style.left=Vi[0]-64+"px",Cs.style.top=Vi[1]-64+"px",Cs.style.bottom="auto",Cs.classList.add("on"),Zd(t,e)});function Zd(i,t){let e=i-Vi[0],n=t-Vi[1],s=Math.hypot(e,n),r=50;s>r&&(s>r*1.5&&(Vi[0]+=e/s*(s-r*1.5),Vi[1]+=n/s*(s-r*1.5),Cs.style.left=Vi[0]-64+"px",Cs.style.top=Vi[1]-64+"px"),e*=r/s,n*=r/s),Kd.style.transform=`translate(${e}px,${n}px)`,ne.x=e/r,ne.z=n/r,Math.hypot(ne.x,ne.z)<.16&&(ne.x=ne.z=0)}ba.addEventListener("pointermove",i=>{i.pointerId===br&&Zd(...jl(i))});var Jd=i=>{i.pointerId===br&&(br=null,ne.x=ne.z=0,Kd.style.transform="",Cs.classList.remove("on"))};ba.addEventListener("pointerup",Jd);ba.addEventListener("pointercancel",Jd);var Ql={KeyJ:"A",KeyK:"B",KeyL:"D",ShiftLeft:"C",ShiftRight:"C",Space:"D"},tc={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};addEventListener("keydown",i=>{i.target.tagName==="INPUT"||i.repeat||(Ql[i.code]&&(su(Ql[i.code]),A&&i.preventDefault()),tc[i.code]&&(ne.keys[i.code]=1,jd()),i.code==="Escape"&&A&&hu(),i.code==="Enter"&&A&&ou())});addEventListener("keyup",i=>{Ql[i.code]&&ru(Ql[i.code]),tc[i.code]&&(delete ne.keys[i.code],jd())});var jd=()=>{let i=0,t=0;for(let n in ne.keys)i+=tc[n][0],t+=tc[n][1];let e=Math.hypot(i,t)||1;ne.x=i/e,ne.z=t/e};addEventListener("contextmenu",i=>i.preventDefault());var Qd=()=>tp(ne.x,ne.z);function tp(i,t){let e=Rt.yaw||Math.PI,n=Math.sin(e),s=Math.cos(e);return A&&A.camK?[-s*i-n*t,n*i-s*t]:[i,t]}function ep(){let i=Qd();return{x:Math.round(i[0]*100)/100,z:Math.round(i[1]*100)/100,s:ne.down.C?1:0,p:ne.down.B&&!ne.down.B.a?ne.down.B.sw==="up"?2:1:0,e:A.inp.ev}}function ou(){if(!A)return;if(A.intro<90&&A.intro>.4){A.host?A.intro=99:re.send("skip",1);return}let i=A.m;i&&(i.ph==="replay"||i.ph==="goal")&&(A.host?A.sim.skip():re.send("skip",1))}ht("#app").addEventListener("pointerdown",i=>{Kt.unlock(),A&&!i.target.closest("button,.sc,.pop")&&ou()});var Mi=hn("","ي"),Ds=[{t:`حرّك${Mi} العصا، ووصّل${Mi} الكورة للدايرة`,s:"العصا عالشمال، حط إصبعك واسحب",on:{9:[-14,4,1.57]},b:[-13.4,4,9],spot:[-2,-5]},{t:`ضل${Mi} كابس${hn("","ة")} جري وروح${Mi} للدايرة`,s:"بالركض بتدفش الكورة أبعد، وبدون سرعة بتضل قريبة من رجلك",on:{9:[-4,-4,1.57]},b:[-3.4,-4,9],spot:[22,6],tip:"C"},{t:`اسحب${Mi} زر الجري لفوق أو لتحت`,s:"هاي مهارة بتغيّر اتجاهك فجأة. وكبسة سريعة عليه بتلفّ حوالين الكورة",on:{9:[-6,0,1.57],16:[4,0,-1.57]},b:[-5.4,0,9],tip:"C",sk:1},{t:`وجّه${Mi} العصا على زميلك واكبس${Mi} تمرير`,s:"السهم الأبيض بيبيّن لمين رايحة. وبعدها بتصير إنت اللي استلم",on:{9:[0,9,1.57],10:[13,-5,-1.57]},b:[.6,9,9],tip:"A",n:2},{t:`سدّد${Mi} عالمرمى`,s:"العصا لفوق أو لتحت بتختار الزاوية، والعلامة عالمرمى بتبيّن وين رايحة",on:{9:[33,5,1.57],11:[51,0,-1.57]},b:[33.6,5,9],tip:"D",sh:1},{t:`ضل${Mi} كابس${hn("","ة")} ضغط لتاخد${Mi} الكورة`,s:"لما الكورة مع الخصم، ضغط بيلاحقه وبيفتك لحاله",on:{9:[-9,3,1.57],20:[6,-2,-1.57]},b:[5.4,-2,20],tip:"B",tk:1}];function Jh(){it.mode="solo";let i=Ta();i.diff=0,Er(i,!0),A.tr={i:0,w:0,n:0},sp(),Zt("#sb",!1),Zt("#tr",!0),jh()}function jh(){let i=A.tr,t=Ds[i.i],e=A.sim;e.train(t.on,...t.b),i.n=0,i.w=0,i.e0=e.evn,i.l=e.own,i.shot=0,i.ok=!1,A.pred=null,A.camCut=!0,ht("#tr").innerHTML=`<b>${t.t}</b><span>${t.s}</span><i>${Ds.map((n,s)=>`<u class="${s<=i.i?"y":""}"></u>`).join("")}</i>`;for(let n of"ABCD")ht("#b"+n).classList.toggle("tip",t.tip===n)}function __(i){let t=A.tr,e=Ds[t.i],n=A.sim,s=n.P[n.H[0].c];if(t.ok){if((t.w+=i)>1.3){if(++t.i>=Ds.length){y_();return}jh()}return}let r=!1;if(e.spot?r=n.own===s.i&&Math.hypot(s.x-e.spot[0],s.z-e.spot[1])<2.2:e.sk?r=n.evs.some(o=>o[1]==="skill"&&o[2]===s.i&&o[0]>t.e0)&&!s.sk:e.n?(n.own>=0&&n.own!==t.l&&(t.l=n.own,t.n++),r=t.n>=e.n):e.sh?r=n.tr.goal:r=n.own===9,r){t.ok=!0,t.w=0,He(hn("ممتاز!","ممتازة!"),"",1e3,"#5fe08a"),Kt.tick(880);return}let a=n.tr.out||e.sh&&n.hands||e.tk&&n.b.x<-44||!e.tk&&n.own>10||!e.tk&&n.own<0&&Math.hypot(n.b.vx,n.b.vz)<.3;t.w=a?t.w+i:0,t.w>1.1&&(He("كمان مرة","",800),jh())}function y_(){ae.set("koora_tr",1),np(),Dn("menu"),Tr(`<h2>${hn("صرت جاهز","صرتي جاهزة")}</h2><p class="sub">باقي زرين: بينية بتمرّر بالمساحة قدام زميلك، وزحلقة للحظة الأخيرة بس. واسحب تمرير أو بينية لفوق للكورة العالية.</p><button class="b p" id="x1"><span>${hn("العب","العبي")} ماتش سهل</span></button><button class="b" id="x"><span>القائمة</span></button>`),ht("#x").onclick=sc(),ht("#x1").onclick=()=>{Zt("#pop",!1),it.mode="solo",it.diff=0,Er(Ta(),!0)}}function np(){Zt("#tr",!1),Zt("#sb",!0);for(let i of"ABCD")ht("#b"+i).classList.remove("tip")}function lu(i,t,e,n){for(let r=0;r<22;r++){let a=r*5,o=t[a]-i[a],l=t[a+1]-i[a+1],c=Math.abs(o)+Math.abs(l)>3;n[a]=c?t[a]:i[a]+o*e,n[a+1]=c?t[a+1]:i[a+1]+l*e,n[a+2]=c?t[a+2]:i[a+2]+Wd(t[a+2]-i[a+2])*e,n[a+3]=t[a+3],n[a+4]=i[a+3]===t[a+3]&&t[a+4]>=i[a+4]?i[a+4]+(t[a+4]-i[a+4])*e:t[a+4]}let s=Math.abs(t[110]-i[110])+Math.abs(t[112]-i[112])>7;for(let r=110;r<113;r++)n[r]=s?t[r]:i[r]+(t[r]-i[r])*e;n[113]=t[113],n[114]=t[114],n[115]=i[115]+(t[115]-i[115])*e;{let r=t[116]-i[116];r<-.5?r+=1:r>.5&&(r-=1),n[116]=i[113]===t[113]?(i[116]+r*e+1)%1:t[116]}return n}var $e=new Float32Array(Lr),M_=i=>({ph:i.ph,pt:+i.pt.toFixed(2),k:i.k,tk:i.tk,st:i.st,sc:i.sc,cl:+i.cl.toFixed(2),hn:i.hn,dir:i.dir,po:i.po,own:i.own,rcv:i.rcv,H:i.H,tg:i.tg,ev:i.ev.slice(-8),duo:i.duo,dOn:i.dOn,dfx:i.dfx,net:i.net,bv:i.bv.map(t=>+t.toFixed(1))}),b_=i=>({G:i.G,S:i.S,pens:i.pens,scr:i.scr,sct:i.sct,og:i.og,as:i.as,L:i.L});function S_(i){let t=A.sim;for(t.input(ee,ep()),A.acc=Math.min(.12,A.acc+i);A.acc>=un;)A.acc-=un,t.step(),A.prv=A.cur,A.cur=pc(t),++A.n%2===0&&ip(A.cur);if(A.m=ks(t),lu(A.prv,A.cur,A.acc/un,$e),t.ph==="half"&&t.pt>6.5&&t.second(),re&&mn()){A.snt+=i;let e=re.direct()?1/30:1/16;if(A.snt>=e){A.snt=Math.min(e,A.snt-e);let n=b_(A.m),s=JSON.stringify(n);A.fc=(A.fc||0)+1;let r={a:wd(A.cur),m:M_(A.m)};(s!==A.sj||A.fc%12===0)&&(r.s=n,A.sj=s),re.send("f",r,!0)}}}function ip(i){A.ring.push(i.slice()),A.ring.length>420&&A.ring.shift()}function w_(i){if(!A||A.host)return;let t=Td(i.a);i.s&&Object.assign(A.slow,i.s);let e=performance.now()/1e3,n=A.buf;if(n.length&&t[115]<=n[n.length-1].a[115])return;let s=t[115]-e;A.off===null||Math.abs(s-A.off)>1.5?A.off=s:s>A.off?A.off+=(s-A.off)*.3:A.off+=(s-A.off)*.015,A.lag+=(je(A.off-s+.055,.05,.3)-A.lag)*(A.off-s+.055>A.lag?.25:.02),A.intro<90&&i.m.ph!=="intro"&&(A.intro=99),n.push({a:t,m:i.m}),n.length>40&&n.shift(),A.got=e}function T_(i){let t=performance.now()/1e3;A.snt+=i,A.snt>1/22&&(A.snt=0,re.send("i",ep(),!0));let e=A.buf;if(!e.length)return!1;let n=t+A.off-A.lag,s=e.length-1;for(;s>0&&e[s].a[115]>n;)s--;let r=e[s],a=e[Math.min(s+1,e.length-1)],o=a.a[115]-r.a[115];lu(r.a,a.a,o>0?je((n-r.a[115])/o,0,1):1,$e),A.m={...A.slow,...e[e.length-1].m,hands:$e[114]>0,duo:a.m.duo,ph:a.m.ph,pt:a.m.pt,own:a.m.own},(A.rt=(A.rt||0)+i)>1/30&&(A.rt=0,ip($e));let l=Ea(),c=A.m;if(l>=0&&c.ph==="play"){let f=l*5,h=e[e.length-1],u=e[Math.max(0,e.length-3)],d=h.a[115]-u.a[115]||1,p=(h.a[f]-u.a[f])/d,v=(h.a[f+1]-u.a[f+1])/d,g=Math.min(.25,re.rtt*.5+.03),m=A.pred;(!m||m.c!==l)&&(m=A.pred={c:l,x:$e[f],z:$e[f+1],vx:p,vz:v,k:0}),m.k=Math.min(1,m.k+i*3);let _=Qd(),y=Math.hypot(..._),M=h.a[f+3],R=p,S=v;if(y>.2&&!M){let z=ne.down.C?7.9:5.1;R=_[0]/y*z*.75+p*.25,S=_[1]/y*z*.75+v*.25}let x=1-Math.exp(-i*12);m.vx+=(R-m.vx)*x,m.vz+=(S-m.vz)*x,m.x+=m.vx*i,m.z+=m.vz*i;let b=h.a[f]+p*g,L=h.a[f+1]+v*g,T=Math.hypot(b-m.x,L-m.z),P=1-Math.exp(-i*(T>1.6||M?9:3.2));T>5&&(m.x=b,m.z=L),m.x+=(b-m.x)*P,m.z+=(L-m.z)*P;let N=(m.x-$e[f])*m.k,I=(m.z-$e[f+1])*m.k;$e[f]+=N,$e[f+1]+=I,y>.2&&!M&&Math.hypot(m.vx,m.vz)>1&&($e[f+2]+=Wd(Math.atan2(m.vx,m.vz)-$e[f+2])*.7),$e[113]===l&&!$e[114]&&($e[110]+=N,$e[112]+=I)}else A.pred=null;return!0}var Ge=new Float32Array(Lr),wi=(i,t,e,n,s="",r=0)=>{let a=i*5;Ge[a]=t,Ge[a+1]=e,Ge[a+2]=n,Ge[a+3]=Ir.indexOf(s),Ge[a+4]=r};function E_(i){let t=A.intro+=i,e=[3.4,7.4];ht("#intro .v").style.opacity=t<7.2?1:0;let n;Ge.fill(0),Ge[113]=-1,Ge[111]=.11,Ge[115]=Rt.t;for(let l=0;l<22;l++){let c=l>10;wi(l,(c?1:-1)*(1.4+l%11*1.15),-3,0,"stand",l*.37)}let s=ic(),r=9,a=A.c.mode==="vs"?20:8;if(wi(r,-.62,1,.12,"arms",t),wi(a,.62,1,-.12,"arms",t+.7),A.c.mode!=="vs"&&wi(10,-11.7,-3,0,"stand"),Ge[110]=0,Ge[112]=6,t<e[0]){let l=t/e[0],c=-2.3+l*.55;n={m:"fixed",p:[Math.sin(c)*60,21-l*5,Math.cos(c)*-42],l:[0,4,0],f:58}}else if(t<e[1]){let l=(t-e[0])/(e[1]-e[0]);n={m:"fixed",p:[1.3-l*2.6,1.55,5.6-l*.5],l:[0,1.22,0],f:34}}else t<90&&(A.intro=99);let o=Math.abs(t-e[0])<i||t<=i;return A.intro<90?(Rt.frame(Ge,{cam:{...n,k:99},cut:o,dt:i,noball:!0},i),!0):!1}function sp(){A.intro=99,A.begun=!0,Ns(),Zt("#intro",!1),Zt("#hud",!0),A.host&&A.sim.start(),A.camCut=!0}function A_(i){let t=Rt.t;Ge.fill(0),Ge[113]=-1,Ge[111]=.11,Ge[110]=-2.55,Ge[112]=1.35,Ge[115]=t,wi(9,-1.75,0,.34,"stand",t%3),wi(8,-.62,.15,.12,"stand",(t+1.2)%3);let e=Math.sin(t*.12)*.5;Rt.frame(Ge,{cam:{m:"fixed",p:[1.1+e,1.45,5.9],l:[.72,1.08,0],f:31,k:3},hide:n=>n!==9&&n!==8,dt:i,cut:Rt.first!==!1},i),Rt.first=!1}var kd="";function Qh(){let i=rn[it.t[ee]],t=rn[it.mode==="vs"?it.t[Ln()]:it.t[ee]],e=[it.t[ee],it.t[Ln()],it.mode].join();if(e===kd)return;kd=e;let n=it.mode==="vs",s=n?rn[it.t.h]:i,r=Mr(0,s,"x",{9:"h",8:"l"},5);n&&(r[8].kit=rn[it.t.l].k);let a=n?rn[it.t.l]:rn[(it.t[ee]+1)%8];Rt.teams(s,a,r,Mr(1,a,"x",{},9),eu,Vh)}function Od(i){if(A.tr&&(__(i),!A))return;if(A.intro<90&&E_(i)){A.host&&re&&mn()&&(A.snt+=i,A.snt>.5&&(A.snt=0,re.send("go",{...A.c,r:1}))),A.host||(A.m=null);return}if(A.begun||sp(),A.host)S_(i);else if(!T_(i)){Rt.frame(Ge,{cam:{m:"tele"},dt:i,noball:!0},i);return}if(A.m.ph==="goal"&&A.m.scr===void 0){Rt.frame($e,{cam:{m:"tele",zoom:ae.zoom},dt:i},i);return}let t=A.m,e=$e;Yd(t),I_(t);let n={hide:f=>e[f*5+1]>60,dt:i,ref:!A.tr&&!t.pens&&t.k!=="penalty"&&t.ph!=="full",ctl:[],net:t.net,duo:t.dfx,calm:t.ph==="dead"||t.ph==="half"||t.ph==="set"&&t.k!=="penalty"},s=t.ph!==A.lastPh&&(t.ph==="set"||t.ph==="full"||t.ph==="half");if(t.ph!==A.lastPh&&P_(t,A.lastPh),t.pens&&t.ph==="set"&&A.lastTk!==t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length&&(A.lastTk=t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length,n.cut=!0),(s||A.camCut)&&(n.cut=!0,A.camCut=!1),A.lastPh=t.ph,Rt.fside!==t.dir[0]&&!t.pens&&Rt.flip(t.dir[0]),t.ph==="replay"&&A.goalT!==void 0&&A.ring.length>1){C_(i,t);return}let r={[ee]:"#ffe14a",[Ln()]:ee==="h"?"#ff6fae":"#4da3ff"};for(let f of t.H)["play","set","dead"].includes(t.ph)&&!(t.k==="penalty"||A.camK)&&n.ctl.push([f[1],r[f[0]],f[0]===ee]);let a=Ea();A.camK=!1;let o=e[110],l=e[112],c={m:"tele",vx:t.bv?t.bv[0]:0,p:a>=0&&t.ph==="play"?[e[a*5],e[a*5+1]]:null,zoom:ae.zoom||1,low:t.ph==="set"&&l>20};{let f=Math.abs(o),h=t.bv?t.bv[0]*Math.sign(o):0,u=t.ph==="play"&&f>28&&h>13&&t.own<0;A.hot=u?.7:Math.max(0,(A.hot||0)-i),A.hot>0&&(c.zoom*=.88,c.shot=Math.sign(o))}if(n.cam=c,A.tr?(n.spot=Ds[A.tr.i].spot,n.hide=f=>!Ds[A.tr.i].on[f]):t.tg&&t.ph==="play"&&t.tg[2]===A.myTeam?(n.spot=c.tg=t.tg,n.spotW=1):t.tg&&t.ph==="play"&&(c.tg=t.tg),t.ph==="play"&&!A.tr){let f=Math.hypot(ne.x,ne.z);f>.2&&(n.stick=[ne.x/f,ne.z/f])}t.k==="throw"&&t.ph==="set"&&(n.throwin=t.tk);{let f=t.H.find(h=>h[0]===ee);if(A.wasA!==Sr()&&(A.wasA=Sr(),A.flip=performance.now()),f&&t.ph==="play"&&t.own===a&&!t.hands&&!A.camK){let h=t.dir[A.myTeam],u=e[a*5]*h;if(u>10&&(c.goal=h*je((u-12)*.5,0,9)),f[4]>-5){let d=ne.down.D&&ne.down.D.a,p=d?au(ne.down.D):.25,v=Math.hypot(dt-u,e[a*5+1]);n.shoot=[h*dt,Math.max(.35,.25+Math.pow(p,1.4)*1.5+Math.max(0,p-.85)*v*.11),f[4]*3.04,!!d,p>.85,(f[5]||.4)*2.3*(1+Math.max(0,p-.8)*2.6)]}}n.aim=f&&t.ph==="play"&&!A.camK&&f[3]!==a?f[3]:-1}if(t.ph==="dead"&&A.lsh>=0&&A.sadT<2.2?(n.sad=A.lsh,n.sadT=A.sadT+=i):t.ph!=="dead"&&(A.sadT=0),t.k==="penalty"&&(t.ph==="set"||t.ph==="play"||t.pens&&t.ph!=="full")){let f=t.dir[t.st];n.cam={m:"fixed",p:[f*31.5,3,1.9],l:[f*52.5,1.15,0],f:31,k:6},A.camK=!0}else if(t.k==="free"&&t.ph==="set"&&Math.hypot(t.dir[t.st]*dt-o,l)<34){let f=t.dir[t.st],h=f*dt-o,u=-l,d=Math.hypot(h,u);n.cam={m:"fixed",p:[o-h/d*8.5,3.3,l-u/d*8.5],l:[o+h/d*14,.9,l+u/d*14],f:40,k:9},A.camK=!0,A.fkc=.7}else if(t.k==="corner"&&t.ph==="set"&&l>0){let f=Math.sign(o);n.cam={m:"fixed",p:[o+f*3.5,6.2,l+10.5],l:[o-f*5,.2,l-14],f:42,k:9},A.camK=!0,A.fkc=.5}else A.fkc>0&&t.ph==="play"&&(A.fkc-=i,n.cam={m:"fixed",p:[Rt.cp.x,Rt.cp.y,Rt.cp.z],l:[o,1.2,l],f:36,k:6});if(t.ph==="goal"){let f=t.scr*5,h=Math.sign(e[f])||1,u=Math.sign(e[f+1])||1;t.pt>1.1&&(n.cam={m:"fixed",p:[je(e[f]+Math.sin(e[f+2]+.5)*5.4,-56,56),1.55,je(e[f+1]+Math.cos(e[f+2]+.5)*5.4,-37,37)],l:[e[f],.85,e[f+1]],f:36,k:3.2,cut:!A.gc},A.gc=!0),n.wide=t.scr}else A.gc=!1;if(t.ph==="half"){let f=t.pt;n.cam={m:"fixed",p:[-40+f*4,17,46],l:[0,2,0],f:48}}t.ph==="full"&&R_(e,n,t,i),n.cam.m==="tele"&&n.cut&&(n.cam.cut=!0),Rt.frame(e,n,i),L_(t,e,i);{let f=ht("#tag"),h=a>=0&&["play","set"].includes(t.ph)&&!A.camK;if(h){let u=Rt.squad.people[a].an.joint,d=Rt.project(u[0],0,u[2]);f.style.transform=`translate(${d[0].toFixed(1)}px,${(d[1]+5).toFixed(1)}px) translate(-50%,0)`}ve.tg!==h&&(ve.tg=h,Zt("#tag",h)),Ps("tgn",ht("#tgn"),a>=0?A.R[a].name:"");{let u=-1,d=1e9;if(a>=0){let m=t.own>=0&&Math.floor(t.own/11)!==A.myTeam?t.own:-1;for(let _=(1-A.myTeam)*11,y=_+11;_<y;_++){let M=Math.hypot(e[_*5]-e[a*5],e[_*5+1]-e[a*5+1])-(_===m?60:0)-(_===A.fo?1.5:0);M<d&&e[_*5+1]<60&&(d=M,u=_)}}A.fo=u;let p=ht("#tag2"),v=h&&u>=0&&!A.tr&&!t.H.some(m=>m[1]===u);if(v){let m=Rt.squad.people[u].an.joint,_=Rt.project(m[0],0,m[2]),y=Rt.squad.people[a].an.joint,M=Math.abs(m[0]-y[0])<3.4&&m[2]-y[2]<2.4&&m[2]-y[2]>-1.2;p.style.transform=`translate(${_[0].toFixed(1)}px,${(_[1]+(M?24:4)).toFixed(1)}px) translate(-50%,0)`}ve.tg2!==v&&(ve.tg2=v,Zt("#tag2",v));let g=u>=0?A.R[u].name:"";Ps("tg2n",p,g),Ps("nbA",ht("#nbA"),a>=0?A.R[a].name:""),Ps("nbB",ht("#nbB"),g),ve.nbs!==A.myTeam&&(ve.nbs=A.myTeam,ht("#nb").classList.toggle("sw",A.myTeam===1))}{let u=t.H.find(p=>p[1]===a),d=u?u[2]:100;if(ve.tgw!==d){ve.tgw=d;let p=ht("#tgs");p.style.width=d+"%",p.style.background=d>55?"#6be38a":d>28?"#ffd23d":"#ff5a4d"}}}}function R_(i,t,e,n){let s=cu(e);if(A.ft=(A.ft||0)+n,t.noball=!0,s<0){t.cam={m:"fixed",p:[Math.sin(A.ft*.12)*14,5,22],l:[0,1,0],f:34,k:3};return}let r=A.c.round===2&&s===0;Ge.set(i),Ge[115]=Rt.t;let a=s*11+9,o=A.c.mode==="vs",l=0;for(let h=0;h<22;h++){if(Math.floor(h/11)!==s){wi(h,(h%11-5)*2+1,-13,0,"sad",(A.ft+h*.37)%2.1);continue}if(h===a||!o&&h===8)continue;let u=l%2?1:-1;wi(h,u*(1.5+(l>>1)*.95),-1.6-l%3*.8,-u*.15,"win",(A.ft+h*.21)%1.3),l++}wi(a,o?0:-.55,.4,.05,r||o?"lift":"win",A.ft%1),o||wi(8,.55,.4,-.05,r?"lift":"win",(A.ft+.4)%1),i.set(Ge),(r||o)&&(Rt.cup.visible=!0,Rt.cup.position.set(0,(o?1.98:1.95)+Math.sin(A.ft*6.28)*.02,.52)),t.conf=[0,0,0];let c=A.ft;t.cam={m:"fixed",p:[2.2-Math.min(c,9)*.42,1.7+Math.min(c,6)*.06,6.8],l:[0,1.45,0],f:36,k:4,cut:A.ft<=n};let f=s?A.B.fan:A.A.fan;Rt.conf.material.uniforms.uA.value.copy(Rt.color(f[0])),Rt.conf.material.uniforms.uB.value.copy(Rt.color(f[1]))}function C_(i,t){let e=A.ring,n=A.goalT;if(!A.rep){let g=e.length-1;for(;g>0&&e[g][115]>n+1.1;)g--;let m=g;for(;m>0&&e[m][115]>n-5&&!(Math.abs(e[m][110]-e[m-1][110])+Math.abs(e[m][112]-e[m-1][112])>6);)m--;let _=g;for(;_>m&&e[_][115]>n-.02;)_--;for(;_>m&&e[_][113]<0;)_--;let y=e[m][115],M=je(e[_][115],Math.max(y,n-2.2),n-.15),R=e[_][113],S=Math.sign(e[g][110]),x=R>=0?e[_][R*5+1]:e[_][112],b=R>=0?e[_][R*5]:e[_][110],L=null,T=1e9;for(let P of[1,-1])for(let N of[2.4,-1.5,4.5]){let I=je(b+S*N,-51,51),z=je(x+P*6.2,-36,36),k=b-I,O=x-z,B=k*k+O*O,H=x*P>0?.5:0;for(let $=m;$<=g;$+=3){let tt=e[$];if(!(tt[115]<M-.8||tt[115]>M+.3)){for(let st=0;st<22;st++)if(st!==R){let ct=tt[st*5]-I,Ct=tt[st*5+1]-z,J=je((ct*k+Ct*O)/B,0,.9);Math.hypot(ct-k*J,Ct-O*J)<1.1&&H++}}}H<T&&(T=H,L=[I,.75,z])}A.rep={s:m,e:g,i:m,n:-1,sg:S,x:b,z:x,cp:L,S:[[Math.max(y,M-3.2),Math.min(M+.6,n+.1),.95],[Math.max(y,M-.8),Math.min(M+.45,n+.2),.42],[Math.max(y,M-.1),Math.min(e[g][115],n+.75),.5]]},Ns(),Zt("#rep",!0),Zt("#hud",!1)}let s=A.rep,r=!1;if(s.n<0||s.t>s.S[s.n][1]){if(s.n<2)s.n++,s.t=s.S[s.n][0],s.i=s.s,r=!0,s.n&&Ns();else if(s.t=s.S[2][1],A.host&&!s.done){s.done=!0;let g=A.sim;setTimeout(()=>g===(A&&A.sim)&&g.skip(),250)}}else s.t+=i*s.S[s.n][2];for(;s.i<s.e-1&&e[s.i+1][115]<s.t;)s.i++;let a=e[s.i],o=e[Math.min(s.e,s.i+1)],l=o[115]-a[115],c=new Float32Array(Lr);lu(a,o,l>0?je((s.t-a[115])/l,0,1):1,c);let f=c[110],h=c[112],u=c[111],d=s.sg,p=s.z>0?-1:1,v=[{p:[je(f-d*15,-46,46),9.5,je(h+p*9,-30,30)],l:[f+d*4,.6,h],f:36,k:3},{p:s.cp,l:[f*.6+s.x*.4,.95+u*.25,h*.6+s.z*.4],f:34,k:7},{p:[d*57.4,2.9,p*4.6],l:[f,.8+u*.4,h],f:44,k:6}][s.n];Rt.frame(c,{cam:{m:"fixed",...v},cut:r,ref:!0,hide:g=>c[g*5+1]>60||Math.hypot(c[g*5]-v.p[0],c[g*5+1]-v.p[2])<2.3,dt:r?0:i*s.S[s.n][2],net:s.t>n-.02?d:0},i)}var cu=i=>{let[t,e]=i.sc;return i.pens&&(t=i.pens.s[0].filter(n=>n).length,e=i.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1};function Ns(){let i=ht("#wipe");i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),clearTimeout(Ns.t),Ns.t=setTimeout(()=>i.classList.remove("on"),800)}function He(i,t="",e=1500,n="",s=""){let r=ht("#cap");r.innerHTML=(s?`<i class="cd ${s}"></i>`:"")+cn(i)+(t?`<small>${cn(t)}</small>`:""),r.style.color=n,r.classList.add("on"),clearTimeout(He.t),He.t=setTimeout(()=>r.classList.remove("on"),e)}function P_(i,t){if(i.ph==="set"&&t&&t!=="intro"&&Ns(),i.ph!=="replay"&&Zt("#rep",!1),(t==="replay"||i.ph==="set")&&Zt("#hud",!0),ht("#goal").classList.remove("on"),Rt.cup.visible=!1,i.ph==="goal"){A.goalT=$e[115];let e=i.sct,n=A.R[i.scr],s=(e?A.B:A.A).k,r=ht("#goal");r.style.setProperty("--gc",s.a),r.style.setProperty("--gt",tu(s.a)>.5?"#0e1210":"#fff");let a=i.G&&i.G[i.G.length-1],o=(e?A.B:A.A).name,l=a?a[2]:"";r.innerHTML=(i.og?"":`<div class="pc"><b>${Nn(n.a,n.pos)}<small>${ga[n.pos]}</small></b><img alt="" src="${Rt.face(n)}"></div>`)+`<div class="tx"><em>${i.og?"هدف عكسي":"هدف"}</em><h3>${i.og?o:cn(n.name)}</h3><p>${i.og?"":o+" · "}الدقيقة ${l}${i.as>=0&&!i.og?" · صناعة "+cn(A.R[i.as].name):""}</p></div><div class="rs"><b>${i.sc[0]} - ${i.sc[1]}</b></div>`,r.classList.add("on"),Zt("#hud",!1),Rt.shake=.8,Rt.S.adM.uniforms.uFc.value.copy(Rt.color(tu(s.a)<.12?s.b:s.a)),navigator.vibrate&&e===A.myTeam&&navigator.vibrate([60,40,160])}if(i.ph==="half"){let e=i.S,n=e[0].poss+e[1].poss||1,s=(r,a,o)=>`<div><b>${a}</b><span>${r}</span><b>${o}</b></div>`;ht("#half").innerHTML=`<h3>نهاية الشوط الأول</h3><div class="r"><i style="background:var(--A)"></i><span>${A.A.name}</span><b>${i.sc[0]} - ${i.sc[1]}</b><span>${A.B.name}</span><i style="background:var(--B)"></i></div>${s("الاستحواذ",Math.round(e[0].poss/n*100)+"%",Math.round(e[1].poss/n*100)+"%")}${s("تسديدات",e[0].shots,e[1].shots)}${s("عالمرمى",e[0].on,e[1].on)}`}Zt("#half",i.ph==="half"),i.ph==="half"?Zt("#hud",!1):t==="half"&&Zt("#hud",!0),i.ph==="set"&&i.k==="kickoff"&&i.hn===1&&t==="half"&&He("الشوط الثاني","",1500),i.ph==="full"&&(Ns(),A.ft=0,Zt("#hud",!1),setTimeout(()=>A&&A.m&&A.m.ph==="full"&&dp(),wa?300:4200))}var tu=i=>{let t=parseInt(i.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255};function I_(i){for(let[t,e,n]of i.ev){if(t<=A.seen)continue;A.seen=t;let s=A.R[n]||{},r=($e[110]-Rt.cl.x)/24,a=n>=0&&Math.floor(n/11)===A.myTeam;if(e==="pass")Kt.play("kick",.35,1.15,r);else if(e==="kick")Kt.play("kick",.6,.95,r);else if(e==="touch"||e==="bounce")Kt.play("kick",.13,1.5,r);else if(e==="head"||e==="block")Kt.play("kick",.4,1.35,r);else if(e==="tackle")Kt.play("kick",.5,.8,r);else if(e==="shot"||e==="duo")A.lsh=n,Kt.play("kick",1,.82,r),Rt.shake=e==="duo"?.5:.15,A.exc=1,e==="duo"&&He("تسديدة الثنائي","حمود ولولو",1300,"#f6e04a");else if(e==="post")Kt.play("post",.8,1,r),He("بالقائم!","",1200);else if(e==="net")Kt.play("net",.9,1,r);else if(e==="goal")Kt.play("goal",1),A.exc=3;else if(e==="ooh")A.sadT=0,Kt.play("ooh",.7),A.exc=1.4;else if(e==="save")Kt.play("kick",.6,.7,r),(i.ph==="play"||i.pens)&&He("تصدّي!",s.name||"",1100);else if(e==="whistle")Kt.play(n?"w2":"w1",.5);else if(e==="foul")Kt.play("w1",.55),He("خطأ",s.name||"",1300),navigator.vibrate&&n===Ea()&&navigator.vibrate(50);else if(e==="yellow")Rt.book(n,"y"),setTimeout(()=>He("إنذار",s.name||"",1900,"","y"),750);else if(e==="red"||e==="red2")Rt.book(n,"r"),Kt.play("ooh",.8),setTimeout(()=>He("طرد",(s.name||"")+(e==="red2"?"، إنذار تاني":""),2300,"","r"),750);else if(e==="why")setTimeout(()=>He(["","المسافة بعيدة","قوية زيادة","سدّد تحت الضغط","جسمه مش باتجاه المرمى","التسديد مش قوته"][n]||"","",1300),250);else if(e==="duel")Kt.play("kick",.3,.55,r);else if(e==="sub"){let o=Math.floor(n/1e4),l=A.SQ[o>10?1:0],c=l[Math.floor(n/100)%100],f=l[n%100];A.sbq=(A.sbq||0)+1,setTimeout(()=>He("تبديل "+(o>10?A.B:A.A).name,"دخل "+f.name+"، طلع "+c.name,1700),(A.sbq-1)*1700),clearTimeout(A.sbt),A.sbt=setTimeout(()=>A&&(A.sbq=0),2500)}else e==="pen"?setTimeout(()=>He("ضربة جزاء","",1500,"#f6e04a"),900):e==="offside"?(Kt.play("w1",.5),He("تسلل",s.name||"",1400)):e==="out"?i.k!=="penalty"&&(A.exc=Math.max(A.exc||0,.3)):e==="full"?(Kt.play("w2",.55),Kt.play("goal",.7)):e==="pgoal"?(Kt.play("goal",.8),He("دخلت!","",1500,"#5fe08a")):e==="pmiss"?(Kt.play("ooh",.8),He("ضاعت!","",1500,"#ff6a5a")):e==="pens"?He("ركلات الترجيح","",2200,"#f6e04a"):e==="duo+"&&(i.duo>=1&&He("التفاهم كامل","سدّدوا هلأ!",1300,"#f6e04a"),Kt.tick(520+i.duo*500))}}var Gi=i=>`<svg viewBox="0 0 32 32">${i}</svg>`,ec={تمرير:Gi('<circle class="f" cx="7" cy="22" r="3.6"/><path d="M12.5 19.5L26 11M18.5 10H26.5V17.5"/>'),بينية:Gi('<circle class="f" cx="6.5" cy="24" r="3.4"/><path d="M8 17C10 9 17 6 25.5 8.5M20 4.5L26 8.7L21 14M17 25V18M22.5 25V18" />'),تشتيت:Gi('<circle cx="8" cy="24" r="3.4" fill="currentColor" stroke="none"/><path d="M11 19C14 9 20 6 27 7M22 3L27.500 7L23.500 12"/>'),تسديد:Gi('<path d="M4 25V6H28V25M4 12H28M10 6V25M16 6V14M22 6V25" stroke-width="1.2" opacity=".75"/><circle class="f" cx="16" cy="22" r="5"/>'),جري:Gi('<path d="M7 7L16 16L7 25M16 7L25 16L16 25"/>'),بدّل:Gi('<path d="M6 12H25M20 7L25.5 12L20 17M26 21H7M12 16L6.5 21L12 26"/>'),ضغط:Gi('<circle class="f" cx="16" cy="16" r="3.6"/><path d="M16 3V9M16 23V29M3 16H9M23 16H29M13.5 6.8L16 9.3L18.500 6.8M13.5 25.2L16 22.7L18.5 25.2M6.8 13.5L9.3 16L6.8 18.5M25.2 13.5L22.7 16L25.2 18.5"/>'),زحلقة:Gi('<circle class="f" cx="8" cy="9" r="3.2"/><path d="M10 14L15 20L27 22M15 20L8 25M11 14.500L19 13M4 28H28"/>'),غطسة:Gi('<path d="M9 27V17L6.500 12.5a1.800 1.800 0 0 1 3-1.800L11.500 13V6.5a1.700 1.700 0 0 1 3.400 0V12V5a1.700 1.700 0 0 1 3.400 0V12V6.5a1.700 1.700 0 0 1 3.400 0V13.500V10a1.700 1.700 0 0 1 3.400 0V19C25 23 23 25 22.500 27ZM9 23.500H22.800"/>')};ec["ضغط ٢"]=ec.ضغط;var ve={},qh=(i,t,e)=>{ve[i]!==e&&(ve[i]=e,t.innerHTML=ec[e]+`<span>${e}</span>`)},Ps=(i,t,e)=>{ve[i]!==e&&(ve[i]=e,t.textContent=e)},Ie=ht("#radar").getContext("2d"),$h=0;function L_(i,t,e){Ps("sc",ht("#sc"),i.sc[0]+" - "+i.sc[1]);let n=i.cl/A.c.half*2700,s=2700*(i.hn+1),r=`${String(Math.floor(Math.min(n,s)/60)).padStart(2,"0")}:${String(Math.floor(Math.min(n,s)%60)).padStart(2,"0")}`;n>s&&(r=(i.hn+1)*45+"+"+Math.ceil((n-s)/60)),Ps("ck",ht("#ck"),r);let a=Ea(),o=Sr()||i.ph==="set"&&i.tk===a,l=i.k==="penalty"&&i.ph==="set",c=l&&i.tk!==a;qh("bA",ht("#bA"),c?"غطسة":o?"تمرير":"بدّل"),qh("bB",ht("#bB"),o?"بينية":ne.down.B&&ne.down.B.sw==="up"?"ضغط ٢":"ضغط"),qh("bD",ht("#bD"),c?"غطسة":o?i.ph==="play"&&a>=0&&t[a*5]*i.dir[A.myTeam]<0?"تشتيت":"تسديد":"زحلقة");{let _=i.H.find(M=>M[0]===ee),y=!!(_&&_[6]&&i.ph==="play");ve.au!==y&&(ve.au=y,ht("#joy").classList.toggle("au",y))}{let _=o?"مهارة":"افتكاك";ve.bC!==_&&(ve.bC=_,ht("#bC").innerHTML=ec.جري+`<span>جري</span><small>${_}</small>`)}if(ve.sw!==!o&&(ve.sw=!o,ht("#bB").classList.toggle("up",!o)),a>=0){Ps("nm",ht("#me span"),A.R[a].num+" "+A.R[a].name);let _=i.H.find(M=>M[0]===ee),y=_?_[2]:100;if(ve.st!==y){ve.st=y;let M=ht("#me b").style;M.width=y+"%",M.background=y>45?"#6be38a":y>20?"#ffd23d":"#ff5a4d"}}let f=null;for(let _ of"ABD")ne.down[_]&&ne.down[_].a&&(f=ne.down[_]);!!f!==ve.pw&&(ve.pw=!!f,Zt("#pw",!!f)),f&&(ht("#pw b").style.width=au(f)*100+"%");let h=A.c.mode==="coop"||A.c.mode==="cup2";ve.co!==h&&(ve.co=h,Zt("#duo",h)),h&&ve.du!==i.duo&&(ve.du=i.duo,ht("#duo b").style.width=i.duo*100+"%",ht("#duo").classList.toggle("on",i.duo>=1),ht("#duot").textContent=i.duo>=1?"سدّدوا!":"التفاهم");let u="";if(i.ph==="set"){let _=i.tk===a,y=Math.floor(i.tk/11)===A.myTeam;u=i.k==="penalty"?_?"حدّد الزاوية بالعصا، واكبس تسديد":a===(1-i.st)*11?"العصا لجهة الغطسة":"":_?{kickoff:"مرّر لتبدأ",throw:"حدّد الاتجاه ومرّر",corner:"اكبس تمرير لترفعها",free:"سدّد أو مرّر",goalkick:"مرّر، وطوّل الكبسة للبعيد"}[i.k]:y?"":{corner:"ركنية عليكم",free:"ركلة حرة عليكم"}[i.k]||"",ee==="l"&&(u=u.replace("حدّد","حدّدي").replace("اكبس","اكبسي").replace("مرّر","مرّري").replace("سدّد أو مرّر","سدّدي أو مرّري").replace("وطوّل","وطوّلي").replace("سدّد أو","سدّدي أو"))}if(i.ph==="play"&&!A.tr&&A.tips&&a>=0){let _=i.dir[A.myTeam]*t[a*5],y=99;for(let M=0;M<22;M++)Math.floor(M/11)!==A.myTeam&&(y=Math.min(y,Math.hypot(t[M*5]-t[a*5],t[M*5+1]-t[a*5+1])));i.own===a&&!i.hands?u=Math.hypot(dt-_,t[a*5+1])<21?hn("سدّد","سدّدي")+"، المرمى قريب":y<2.6?hn("مرّر","مرّري")+"، الخصم لازق فيك":"":i.own>=0&&Math.floor(i.own/11)!==A.myTeam&&!ne.down.B&&(u=hn("ضل كابس","ضلي كابسة")+" ضغط، واسحب"+hn("","ي")+"ه لفوق ليضغطوا اتنين"),u!==A.hiN&&(A.hiN=u,A.hiT=0),A.hiT+=e,A.hiT<.35&&(u=ve.hi||"")}ve.hi!==u&&(ve.hi=u,Zt("#hint",!!u),ht("#hint").textContent=u);let d=i.pens?JSON.stringify(i.pens.s)+i.pens.turn:"";if(ve.ps!==d&&(ve.ps=d,Zt("#pens",!!d),d&&(ht("#pens").innerHTML=[0,1].map(_=>{let y=i.pens.s[_],M=Math.max(5,i.pens.s[0].length,i.pens.s[1].length);return`<div><b>${(_?A.B:A.A).name}</b>${Array.from({length:M},(R,S)=>`<i class="${y[S]===void 0?"":y[S]?"y":"n"}"></i>`).join("")}</div>`}).join(""))),re&&mn()){let _=Math.round(re.rtt*1e3);(A.pgt===void 0||(A.pgt+=e)>1)&&(A.pgt=0,ht("#ping").textContent=_+" ms")}if(ve.ck!==A.camK&&(ve.ck=A.camK,Zt("#radar",!A.camK),Zt("#nb",!A.camK)),$h+=e,$h<.05)return;$h=0;let p=300,v=194,g=_=>(_/105+.5)*(p-24)+12,m=_=>(_/68+.5)*(v-20)+10;Ie.clearRect(0,0,p,v),Ie.fillStyle="#0e12108c",Ie.fillRect(0,0,p,v),Ie.strokeStyle="#ffffff50",Ie.lineWidth=1.5,Ie.strokeRect(12,10,p-24,v-20),Ie.beginPath(),Ie.moveTo(p/2,10),Ie.lineTo(p/2,v-10),Ie.stroke(),Ie.beginPath(),Ie.arc(p/2,v/2,25,0,7),Ie.stroke();for(let _ of[0,1])Ie.strokeRect(_?p-55:12,v/2-50,43,100);for(let _=0;_<22;_++){if(A.tr&&!Ds[A.tr.i].on[_]||t[_*5+1]>60)continue;let y=_>10,M=(y?A.B:A.A).k;Ie.fillStyle=M.a,Ie.strokeStyle=_===a?"#ffffff":tu(M.a)>.5?"#0009":"#fff9",Ie.lineWidth=_===a?4:1.5,Ie.beginPath(),Ie.arc(g(t[_*5]),m(t[_*5+1]),_===a?8:6,0,7),Ie.fill(),Ie.stroke()}Ie.fillStyle="#fff",Ie.strokeStyle="#000",Ie.lineWidth=2,Ie.beginPath(),Ie.arc(g(t[110]),m(t[112]),4.5,0,7),Ie.fill(),Ie.stroke()}var D_=i=>{let t="s"+Math.random().toString(36).slice(2,7),e={0:"",1:[6,16,26].map(n=>`<rect x="${n+2}" y="0" width="5" height="40" fill="${i.b}"/>`).join(""),2:[8,18,28].map(n=>`<rect y="${n}" width="40" height="5" fill="${i.b}"/>`).join(""),3:`<path d="M6 4L34 36h-9L-3 4z" fill="${i.b}"/>`,4:`<rect x="20" width="20" height="40" fill="${i.b}"/>`,5:[11,15,19,23,27].map(n=>`<rect x="${n}" width="1.4" height="40" fill="${i.b}"/>`).join(""),6:`<path d="M8 19h24M8 27h24" stroke="${i.b}" stroke-width="1.3" stroke-dasharray="1.6 1.2"/><path d="M9 23l3-3 3 3-3 3zM17 23l3-3 3 3-3 3zM25 23l3-3 3 3-3 3z" fill="${i.b}"/>`,7:`<rect width="40" height="13" fill="${i.b}"/>`}[i.p];return`<svg viewBox="0 0 40 36"><clipPath id="${t}"><path d="M13 3q7 5 14 0l10 6-4 8-4-2v19H11V15l-4 2-4-8z"/></clipPath><g clip-path="url(#${t})"><rect width="40" height="40" fill="${i.a}"/>${e}</g></svg>`};function Dn(i){wn=i;for(let t of["menu","set","end"])Zt("#"+t,i===t);Zt("#top",i!=="load"),Zt("#ps",i==="match"),Zt("#lu",i==="match"),i!=="match"&&(Zt("#hud",!1),Zt("#intro",!1),Zt("#rep",!1),Zt("#half",!1),ht("#goal").classList.remove("on"),Rt.cup.visible=!1,ht("#ping").textContent=""),i!=="match"&&np(),i==="menu"&&nc(),i==="set"&&Sa(),(i==="menu"||i==="set")&&(A=null,Rt.first=!0)}function nc(){setTimeout(fu,300),Qh();let i=re&&re.online(),t=Wi[Ln()];ht("#menu").innerHTML=`<div><h1>كلاسيكو</h1><p class="sub">${bi?`<span class="dot ${i?"on":""}"></span>${i?t+Is(" فاتح اللعبة هلأ"," فاتحة اللعبة هلأ"):t+Is(" مش فاتح اللعبة هلأ"," مش فاتحة اللعبة هلأ")}`:"لتلعبوا سوا، كل واحد يفتح رابطه الخاص مرة وحدة."}</p>
  <button class="b ${bi?"p":""}" data-m="vs" ${bi?"":"disabled"}><span>حمود ضد لولو</span><small>${ls.h+ls.l+ls.d?`حمود ${ls.h} · لولو ${ls.l}`:"كل واحد بفريقه"}</small></button><button class="b" data-m="coop" ${bi?"":"disabled"}><span>سوا بنفس الفريق</span><small>ضد الكمبيوتر</small></button><button class="b" data-m="${bi&&i?"cup2":"cup"}"><span>الكاس</span><small>${te&&te.round<3&&te.team>=0?"وصلت "+xa[te.round]:"ثلاث أدوار للكاس"}${bi&&i?" · سوا":""}</small></button><button class="b ${bi?"":"p"}" data-m="solo"><span>العب ${hn("لحالك","لحالك")}</span><small>تدريب وماتش</small></button><button class="b" id="clb"><span>فريقي</span><small>${rn[it.t[ee]].name} · ${ke.c} نقطة</small></button><div class="ft" style="margin-top:8px"><button class="b" id="trn"><span>تدريب دقيقة</span></button><button class="b" id="opt"><span>الإعدادات</span></button></div><div class="ft" style="margin-top:8px"><button class="b" id="how"><span>طريقة اللعب</span></button><button class="b" id="all"><span>كل الألعاب</span></button><i class="vr">نسخة 13</i></div></div>`,document.querySelectorAll("#menu [data-m]").forEach(e=>e.onclick=()=>{Kt.unlock(),Kt.tick(620),rp(e.dataset.m),Ls()}),ht("#clb").onclick=()=>{Kt.unlock(),Kt.tick(620),it.mode="solo",hp()},ht("#how").onclick=fp,ht("#trn").onclick=()=>{Kt.unlock(),Jh()},ht("#all").onclick=()=>{Us(),location.href="../"},ht("#opt").onclick=uu}function rp(i){it.mode=i,it.ready={h:0,l:0},i.startsWith("cup")&&(!te||te.round>2)&&(te={team:-1,round:0,opp:[],hard:!!(te&&te.won),won:te&&te.won}),Dn("set")}function Sa(){Qh();let i=mn(),t=it.mode,e=t==="vs",n=iu(),s=Ln(),r=n&&te.team>=0,a=n&&r?te.team:i&&!e?it.t.h:it.t[ee];n&&r&&(it.t[ee]=te.team,Qh());let o=(h,u,d)=>h.map(([p,v])=>`<button class="ch ${p===u?"me":""}" data-${d}="${p}">${v}</button>`).join(""),l=e?it.t[s]:t==="solo"||t==="coop"?it.ai:-1;ht("#set").innerHTML=`<div class="w"><h2>${{vs:"حمود ضد لولو",coop:"سوا بنفس الفريق",cup:"الكاس",cup2:"الكاس، سوا",solo:hn("العب لحالك","العبي لحالك")}[t]}</h2>${r?`<p class="sub" style="margin:0">${xa[te.round]} ضد <b style="color:#fff">${rn[te.opp[te.round]].name}</b> · ${ql[je(te.round+(te.hard?1:0),0,3)]}</p>`:""}
  <div class="tg">${rn.map((h,u)=>`<button class="tm ${u===a?"me":""} ${u===l&&u!==a?"ot":""} ${r&&u!==a?"no":""} ${e&&u===l?"no":""}" data-o="${e?Wi[s]:"الخصم"}" data-t="${u}">${D_(h.k)}${h.name}</button>`).join("")}</div>
  ${t==="solo"||t==="coop"?`<div class="ln"><span>الصعوبة</span>${o(ql.map((h,u)=>[u,h]),it.diff,"d")}</div>`:""}<div class="ln"><span>الشوط</span>${o([[120,"دقيقتين"],[180,"3 دقايق"],[300,"5 دقايق"]],it.half,"h")}${t==="solo"||t==="coop"?'<button class="ch" id="rnd">غيّر الخصم</button>':""}</div>
  ${i&&!e&&ee==="l"?"":'<div class="ln"><span>الفريق</span><button class="ch" id="sq">التشكيلة والسوق</button></div>'}${e?`<div class="ln"><span>الرهان</span><input type="text" id="bet" maxlength="60" placeholder="شو على الخسران؟" value="${cn(it.bet)}">${["عزومة كنافة","أغنية بالصوت"].map(h=>`<button class="ch" data-b="${h}">${h}</button>`).join("")}</div>`:""}
  <div class="ft"><button class="b bk" id="bk">رجوع</button><button class="b p" id="go" ${i&&!re.online()?"disabled":""}><span>${i?it.ready[ee]?"جاهز، بنستنى "+Wi[s]:hn("أنا جاهز","أنا جاهزة"):"ابدأ الماتش"}</span><small>${i?re.online()?Wi[s]+(it.ready[s]?Is(" جاهز"," جاهزة"):Is(" عم يختار"," عم تختار")):Is("لازم يفتح "+Wi[s]+" اللعبة","لازم تفتح "+Wi[s]+" اللعبة"):""}</small></button></div></div>`;let c=(h,u)=>document.querySelectorAll("#set "+h).forEach(d=>d.onclick=()=>{Kt.tick(560),u(d)}),f=()=>{it.ready={h:0,l:0},g_(),Sa(),Ls()};c("[data-t]",h=>{let u=+h.dataset.t;r||e&&u===it.t[s]||(i&&!e?it.t.h=it.t.l=u:it.t[ee]=u,it.ai===u&&(it.ai=(u+1)%8),f())}),c("[data-d]",h=>{it.diff=+h.dataset.d,f()}),c("[data-h]",h=>{it.half=+h.dataset.h,f()}),c("[data-b]",h=>{it.bet=h.dataset.b,f()}),c("#rnd",()=>{do it.ai=(it.ai+1)%8;while(it.ai===a);f()}),ht("#bet")&&(ht("#bet").onchange=h=>{it.bet=h.target.value.trim(),f()}),ht("#sq")&&(ht("#sq").onclick=hp),ht("#bk").onclick=()=>{it.ready={h:0,l:0},it.v++,i&&re.send("lb",{...it,leave:1}),Dn("menu")},ht("#go").onclick=()=>{if(Kt.unlock(),ht("#bet")&&(it.bet=ht("#bet").value.trim()),n&&!r){let h=i?it.t.h:it.t[ee];te.team=h,te.round=0,te.opp=rn.map((u,d)=>d).filter(u=>u!==h).sort(()=>Math.random()-.5).slice(0,3),ap()}if(!i){Er(Ta(),!0);return}it.ready[ee]=it.ready[ee]?0:1,Sa(),Ls(),op()}}var ap=()=>{ae.set("koora_cup",JSON.stringify(te))};function Ls(){re&&mn()&&re.online()&&(it.v++,re.send("lb",{mode:it.mode,t:it.t,ai:it.ai,diff:it.diff,half:it.half,bet:it.bet,ln:(it.ln[ee]=$d(),it.ln),ready:it.ready,v:it.v,cup:iu()?te:null}))}function op(){if(ee==="h"&&!A&&mn()&&it.ready.h&&it.ready.l){let i=Ta();Er(i,!0),re.send("go",i)}}function Bd(i,t){if(i==="f"){w_(t);return}if(i==="i"){A&&A.host&&A.sim.input(Ln(),t);return}if(i==="lb"){if(wn==="match")return;if(t.leave){wn==="set"&&mn()&&(it.ready={h:0,l:0},Sa());return}it.v=Math.max(it.v,t.v),it.mode=t.mode;let e=it.t[ee];Object.assign(it,{t:t.t,ai:t.ai,diff:t.diff,half:t.half,bet:t.bet,ready:t.ready}),t.ln&&t.ln[Ln()]&&(it.ln[Ln()]=t.ln[Ln()]),t.cup&&(te=t.cup),document.activeElement===ht("#bet")&&ht("#bet").blur(),Dn("set"),op();return}if(i==="go"){if(ee==="h"||A&&A.c.id===t.id)return;it.mode=t.mode,Er(t,!1);return}if(i==="skip"){ou();return}if(i==="sb"){A&&A.host&&lp(A.c.mode==="vs"?1:0,t);return}if(i==="pz"){Aa(t,!0);return}if(i==="quit"){A&&(He(Wi[Ln()]+Is(" طلع من الماتش"," طلعت من الماتش"),"",2500),Zt("#pop",!1),Dn("menu"));return}if(i==="again"){A&&A.over&&(it.ready={h:0,l:0},Dn("set"));return}i==="st"&&(ls=t,wn==="menu"&&nc())}function Aa(i,t){A&&(Ti=i,i?(Tr(`<h2>${t?Wi[Ln()]+Is(" وقّف اللعب"," وقّفت اللعب"):"توقيف"}</h2><button class="b p" id="res"><span>كمّل</span></button><button class="b" id="ln2"><span>التشكيلة والتبديلات</span></button><button class="b" id="how2"><span>طريقة اللعب</span></button><button class="b" id="opt2"><span>الإعدادات</span></button><button class="b" id="out"><span>اطلع من الماتش</span></button>`),ht("#res").onclick=()=>{Aa(!1),mn()&&re.send("pz",!1)},ht("#ln2").onclick=cp,ht("#how2").onclick=()=>fp(!0),ht("#opt2").onclick=()=>uu(!0),ht("#out").onclick=()=>{mn()&&re.send("quit",1),Zt("#pop",!1),Ti=!1,Dn("menu")}):Zt("#pop",!1))}function hu(){!A||A.over||wn!=="match"||(Aa(!Ti),mn()&&re.send("pz",Ti))}ht("#ps").onclick=hu;ht("#lu").onclick=()=>{!A||A.over||A.tr||wn!=="match"||A.intro<90||(Ti||hu(),cp())};ht("#mu").onclick=()=>{Kt.unlock(),Kt.mute(!Kt.muted),ht("#muw").style.display=Kt.muted?"none":"",ae.set("koora_mute",Kt.muted?1:null)};function Tr(i){ht("#pop").innerHTML=`<div>${i}</div>`,Zt("#pop",!0)}var sc=i=>()=>{i?Aa(!0):Zt("#pop",!1)};function lp(i,t){t[0]==="f"?A.sim.form(i,+t[1],!0):t[0]==="t"?A.sim.tac[i]=je(+t[1]||0,-1,1):A.sim.order(i,+t[0],+t[1]),A.m=ks(A.sim)}function cp(){let i=A.myTeam,t=A.SQ[i],e=-1,n=ic()[i],s=a=>{if(A.host)lp(i,a);else{re.send("sb",a);let o=A.slow.L;o&&(a[0]==="t"?o.tac[i]=a[1]:a[0]==="f"?o.fm[i]=a[1]:o.p[i].push(a))}},r=()=>{let a=(A.host?ks(A.sim):A.slow).L;if(!a)return;let o=a.w.slice(i*11,i*11+11),l=a.p[i],c=l.filter(u=>u[1]>=100),f=a.n[i]+c.length,h={};for(let[u,d]of l)d>=100?(o[u]=d-100,h[d-100]=1):[o[u],o[d]]=[o[d],o[u]];up({sq:t,w:o,C:n,sel:e,fit:u=>a.w[i*11+u]===o[u]?a.f[i*11+u]:100,y:u=>a.w[i*11+u]===o[u]?a.y[i*11+u]:0,used:u=>a.u[i][u]==="1"||h[u],note:`تبديلات ${f} من 5${l.length?"، بتتنفّذ أول ما اللعب يوقف":""}`,fm:a.fm[i],onFm:u=>{s(["f",u]),r()},tac:a.tac[i],onTac:u=>{s(["t",u]),r()},pick:u=>{e>=0&&e!==u&&u&&e&&!n[u]&&!n[e]&&a.y[i*11+u]!==2&&a.y[i*11+e]!==2?(s([e,u]),e=-1):e=e===u?-1:u,r()},sub:u=>{e<0||n[e]||f>=5||a.y[i*11+e]===2||(s([e,100+u]),e=-1,r())},close:()=>Aa(!0)})};r()}function hp(){let i=it.t[ee],t=it.mode==="vs",e=t&&ee==="l"?1:0,n=ic()[e],s=rn[i].id,r=()=>$l(Mr(e,rn[i],t?e?"f":"m":"x",n,Kh(i)),Xh(s)),a=r(),o=ya[s]||{o:null,t:0},l=qd(o.o,n)?o.o.slice():Zh([0,1,2,3,4,5,6,7,8,9,10],a,o.f||0,n),c=o.t||0,f=o.f||0,h=-1,u=()=>{ya[s]={o:l,t:c,f},ae.set("koora_ln",JSON.stringify(ya)),Ls()},d=()=>Zh(l,a,f,n),p=()=>up({sq:a,w:l,C:n,sel:h,fit:()=>100,y:()=>0,used:v=>l.includes(v),all:!0,note:"اضغط لاعب بالملعب، وبعده بديل أو لاعب تاني",fm:f,onFm:v=>{f=v,d(),u(),p()},tac:c,onTac:v=>{c=v,u(),p()},pick:v=>{h>=0&&h!==v&&v&&h&&!n[v]&&!n[h]?([l[v],l[h]]=[l[h],l[v]],u(),h=-1):h=h===v?-1:v,p()},sub:v=>{h<0||n[h]||h===0!=(a[v].pos==="G")||(l[h]=v,u(),h=-1,p())},close:()=>Zt("#pop",!1),best:()=>{l=Fd(a,f,n),h=-1,u(),p(),He("هاي أقوى تشكيلة","",1100)},up:v=>{Ld(s,v,a[v].up||0)&&(Kt.tick(880),a=r(),Ls(),p())},shop:()=>U_(s,()=>a,()=>{a=r(),Ls()},()=>{h=-1,p()})});p()}function Si(){if(clearTimeout(Si.t),!Si.L)return;document.querySelectorAll("#pop img[data-n]").forEach(e=>{let n=Si.L[+e.dataset.n],s=n&&Rt.face(n,!0);s&&(e.src=s,e.removeAttribute("data-n"))});let i=document.querySelector("#pop img[data-n]");if(!i)return;let t=Si.L[+i.dataset.n];i.removeAttribute("data-n"),t&&(i.src=Rt.face(t)),Si.t=setTimeout(Si,24)}var N_=(i,t,e)=>Math.round(t.reduce((n,s,r)=>n+Nn(i[s].a,Hn(e,r)),0)/11);function up(i){let t=i.fm||0,e=Array.from({length:11},(u,d)=>Hn(t,d)),n=i.sq,s={0:[50,88],1:[13,64],2:[37,68],3:[63,68],4:[87,64],5:[50,48],6:[26,38],7:[74,38],8:[15,14],9:[50,10],10:[85,14]},r=i.sel>=0?n[i.w[i.sel]]:null,a=r&&i.C[i.sel];for(let u in Rn[t].o)s[u]=Rn[t].o[u].y;Si.L=n;let o=u=>{let d=n[i.w[u]],p=i.y(u),v=i.fit(u),g=Nn(d.a,e[u]);return`<button class="pl ${u===i.sel?"me":""} ${p===2?"out":""}" data-k="${u}" style="left:${s[u][0]}%;top:${Math.max(10,Math.min(89,s[u][1]))}%"><img alt="" data-n="${i.w[u]}"><b class="${d.pos!==e[u]?"bad":""}">${g}<small>${ga[e[u]]}</small></b><span>${cn(d.name)}</span>${p?`<i class="cd ${p===2?"r":"y"}"></i>`:""}<u><i style="width:${v}%;background:${v>75?"#6be38a":v>58?"#ffd23d":"#ff5a4d"}"></i></u></button>`},l=r&&(r.up||0),c=r?`<div class="ab"><img alt="" data-n="${i.w[i.sel]}"><h3>${cn(r.name)} <small>${Ed[r.pos]}${i.C[i.sel]?"، الكابتن":""}${l?"، تطوير "+l:""}</small></h3><div class="gr">${r.a.map((u,d)=>u&&(r.pos!=="G"?d<6:d>4||d===2)?`<div><span>${Gh[d]}</span><u><i style="width:${u}%"></i></u><b>${u}</b></div>`:"").join("")}</div>${i.up?`<button class="tr" id="up" ${l>=va||ke.c<Yl(l)?"disabled":""}>${l>=va?"وصل أعلى تطوير":`طوّر${hn("","ي")}${r.k==="f"?"ها":"ه"} <b>+1</b> بـ ${Yl(l)} نقطة`}</button>`:""}</div>`:`<div class="ab no"><h3>${Rn[t].n} <small>قوة الفريق ${N_(n,i.w,t)}</small></h3><p class="sub">${Rn[t].s}</p><p class="sub" style="color:#fff">${i.note}</p></div>`,f=n.map((u,d)=>[u,d]).filter(([,u])=>!i.w.includes(u)).map(([u,d])=>{let p=!i.all&&i.used(d),v=r&&!a&&!p&&i.sel===0==(u.pos==="G");return`<button class="bn ${v?"ok":""}" data-i="${d}" ${p?"disabled":""}><img alt="" data-n="${d}"><b>${Nn(u.a,v?e[i.sel]:u.pos)}</b>${cn(u.name)}<small>${p?"طلع":ga[u.pos]}</small></button>`}).join("");ht("#pop").innerHTML=`<div class="lu"><div class="pt">${e.map((u,d)=>o(d)).join("")}</div><div class="sd">${i.shop?`<div class="cl"><span><b>${ke.c}</b> نقطة</span><button id="bst">أقوى تشكيلة</button><button id="shp">السوق</button></div>`:""}${c}<div class="bs">${f}</div><div class="ln fm">${Rn.map((u,d)=>`<button class="ch ${d===t?"me":""}" data-f="${d}" dir="ltr">${u.n}</button>`).join("")}</div><div class="ln fm">${[[-1,"دفاعية"],[0,"متوازنة"],[1,"هجومية"]].map(([u,d])=>`<button class="ch ${u===i.tac?"me":""}" data-v="${u}">${d}</button>`).join("")}<button class="b p" id="x"><span>تمام</span></button></div></div></div>`,Zt("#pop",!0),Si();let h=(u,d)=>document.querySelectorAll("#pop "+u).forEach(p=>p.onclick=()=>{Kt.tick(560),d(p)});h(".pl",u=>i.pick(+u.dataset.k)),h(".bn",u=>i.sub(+u.dataset.i)),h("[data-v]",u=>i.onTac(+u.dataset.v)),h("[data-f]",u=>i.onFm(+u.dataset.f)),h("#up",()=>i.up(i.w[i.sel])),h("#bst",i.best),h("#shp",i.shop),ht("#x").onclick=i.close}function U_(i,t,e,n){let s=Dd(+(ae.get("koora_n")||0)),r=0,a="",o=null,l=()=>{let c=Nd(s),f=t(),h=c[r],u=Ud(f,h.pos),d=h.sold&&o||f[u],p=f[5].kit,v=f[0].kit;c.forEach(y=>y.kit=y.pos==="G"?v:p),Si.L=[...c,d];let g=Nn(d.a,d.pos),m=!h.sold&&ke.c>=h.cost;ht("#pop").innerHTML=`<div class="lu mk"><div class="gd">${c.map((y,M)=>`<button class="cr ${M===r?"me":""} ${y.sold?"out":""}" data-i="${M}"><img alt="" data-n="${M}"><b>${y.o}<small>${ga[y.pos]}</small></b><span>${cn(y.name)}</span><em>${y.sold?"صار معك":y.cost}</em></button>`).join("")}</div><div class="sd"><div class="cl"><span><b>${ke.c}</b> نقطة</span><button id="x">رجوع للفريق</button></div>
    <div class="vs"><div><img alt="" data-n="${r}"><b>${h.o}</b><span>${cn(h.name)}</span></div><i>${h.sold?"مكان":"بدل"}</i><div><img alt="" data-n="8"><b>${g}</b><span>${cn(d.name)}</span></div></div>
    <div class="cm">${h.a.map((y,M)=>y&&(h.pos!=="G"?M<6:M>4||M===2)?`<div><b class="${y>d.a[M]?"up":""}">${y}</b><span>${Gh[M]}</span><b class="${d.a[M]>y?"up":""}">${d.a[M]}</b></div>`:"").join("")}</div>
    <button class="b p" id="by" ${m?"":"disabled"}><span>${h.sold?h.k==="f"?"صارت بفريقك":"صار بفريقك":"ضمّ"+hn("","ي")+" "+cn(h.name)}</span><small>${h.sold?"":h.cost+" نقطة"}</small></button><p class="sub">${a||(m||h.sold?`${h.k==="f"?"بتاخد":"بياخد"} مكان ${cn(d.name)} بالفريق. السوق بيتغيّر كل يوم وكل 3 ماتشات.`:`ناقصك ${h.cost-ke.c} نقطة. الفوز بيعطيك أكتر شي.`)}</p></div></div>`,Zt("#pop",!0),Si();let _=(y,M)=>document.querySelectorAll("#pop "+y).forEach(R=>R.onclick=()=>{Kt.tick(560),M(R)});_(".cr",y=>{r=+y.dataset.i,a="",o=null,l()}),_("#x",n),_("#by",()=>{zd(i,u,h,s)&&(o=d,Kt.tick(880),a=`${cn(h.name)} ${h.k==="f"?"انضمت":"انضم"} لفريقك مكان ${cn(d.name)}. رتّب${hn("","ي")} التشكيلة إذا بدك ${h.k==="f"?"ياها أساسية":"ياه أساسي"}.`,e(),l())})};l()}function fp(i){Tr(`<h2>طريقة اللعب</h2><div class="how"><b>جري</b><span>ضل كابس للركض. كبسة سريعة: لفّة حوالين الكورة. سحبة لجنب اللاعب: تمويه وقطع. لقدامه: دفشة طويلة. لوراه: سحب الكورة ولفّة</span><b>تسديد</b><span>العصا بتختار الزاوية، وطول الكبسة القوة. اسحبه لتحت للمقوّسة، ولفوق للساقطة فوق الحارس</span><b>بينية</b><span>تمريرة بالمساحة. اسحبها لفوق لتطلع عالية</span><b>تمرير</b><span>طوّل الكبسة للأبعد. اسحبه لفوق للكورة العالية، وعالجناح بترفعها قدام المرمى</span><b>بدون كورة</b><span>ضغط: بيلاحق حامل الكورة، واسحبه لفوق ليضغطوا اتنين. بدّل: لاعب تاني. كبسة على جري: افتكاك. زحلقة: بس إذا متأكد</span><b>الالتحام</b><span>كتف بكتف مسموح، والأقوى بدنياً بيكسب. دفش من ورا أو دخلة على الرجل خطأ، والقوية عليها كرت</span><b>سوا</b><span>كل تمريرة بين حمود ولولو بتعبّي "التفاهم"، ولما يكمل بتطلع تسديدة الثنائي</span></div>${nu?"":'<p class="sub">كيبورد: الأسهم، J تمرير، K بينية وضغط، L تسديد وزحلقة، Shift جري</p>'}<button class="b p" id="x"><span>تمام</span></button>`),ht("#x").onclick=sc(i===!0)}function uu(i){Tr(`<h2>الإعدادات</h2><div class="ln" style="margin:10px 0"><span>الرسم</span>${["خفيف","متوسط","عالي"].map((t,e)=>`<button class="ch ${e===Ei?"me":""}" data-g="${e}">${t}</button>`).join("")}</div><div class="ln" style="margin:10px 0"><span>الكاميرا</span>${[[.92,"قريبة"],[1.06,"عادية"],[1.26,"بعيدة"]].map(([t,e])=>`<button class="ch ${t===ae.zoom?"me":""}" data-z="${t}">${e}</button>`).join("")}</div><p class="sub">تغيير الرسم بيعيد فتح اللعبة.${Rt.fps?" السرعة هلأ "+Math.round(Rt.fps)+" صورة بالثانية.":""}</p><button class="b p" id="x"><span>تمام</span></button>`),ht("#x").onclick=sc(i===!0),document.querySelectorAll("[data-g]").forEach(t=>t.onclick=()=>{+t.dataset.g!==Ei&&(A&&mn()&&re.send("quit",1),ae.set("koora_g",t.dataset.g),Us(),location.reload())}),document.querySelectorAll("[data-z]").forEach(t=>t.onclick=()=>{ae.zoom=+t.dataset.z,ae.set("koora_z8",ae.zoom),uu(i)})}ae.zoom=+(ae.get("koora_z8")||1.06);function dp(){let i=A.m,t=cu(i),e=i.S,n=A.c,s=n.mode==="vs",r=n.round!==void 0;A.over=!0,A.res||(A.pts=Pd(t<0?0:t===A.myTeam?1:-1,i.sc[A.myTeam],s?1:n.diff),Id(A.pts)),A.res||ae.set("koora_n",+(ae.get("koora_n")||0)+1);let a=e[0].poss+e[1].poss||1,o="",l=t===A.myTeam;s?o=t<0?"تعادل!":t?"لولو كسبت":"حمود كسب":r?o=t===0?n.round===2?"الكاس إلكم!":"تأهلتوا على "+xa[n.round+1]:"خسرتوا هالمرة":o=t<0?"تعادل":l?"فوز!":"خسارة",A.res||(A.res=!0,s&&A.host&&(async()=>{let h=await re.load("koora/stats")||{h:0,l:0,d:0};t<0?h.d++:h[t?"l":"h"]++,h.last={sc:i.sc,bet:n.bet,at:Date.now()},ls=h,re.save("koora/stats",h),re.send("st",h)})(),r&&t===0&&(te.round++,te.round>2&&(te.won=(te.won||0)+1),ap()));let c=(h,u,d,p=v=>v)=>{let v=u+d||1;return`<div class="st"><b>${p(u)}</b><u class="l"><i style="width:${u/v*100}%;background:var(--A)"></i></u><span>${h}</span><u><i style="width:${d/v*100}%;background:var(--B)"></i></u><b>${p(d)}</b></div>`},f=h=>(i.G||[]).filter(u=>u[0]===h).map(u=>`${cn((A.SQ[u[1]>10?1:0][u[5]]||A.R[u[1]]).name)} ${u[2]}'${u[3]?" (عكسي)":""}`).join("، ");ht("#end").innerHTML=`<div><h2>${o}</h2><div class="r"><span>${A.A.name}</span><b>${i.sc[0]} - ${i.sc[1]}</b><span>${A.B.name}</span></div>${i.pens?`<p class="sub" style="margin:0">بركلات الترجيح ${i.pens.s[0].filter(h=>h).length} - ${i.pens.s[1].filter(h=>h).length}</p>`:""}<div class="gl"><span dir="rtl">${f(0)}</span><span dir="rtl">${f(1)}</span></div>${s&&n.bet&&t>=0?`<div id="bet2">${t?"على حمود":"على لولو"}: ${cn(n.bet)}</div>`:""}
  <div class="pts">+${A.pts} نقطة لناديك <small>صار معك ${ke.c}</small></div>${c("الاستحواذ",Math.round(e[0].poss/a*100),Math.round(e[1].poss/a*100),h=>h+"%")}${c("تسديدات",e[0].shots,e[1].shots)}${c("عالمرمى",e[0].on,e[1].on)}${c("تمريرات صح",e[0].ok,e[1].ok)}${c("تصدّيات",e[0].saves,e[1].saves)}${c("أخطاء",e[0].fouls,e[1].fouls)}<div class="ft" style="max-width:460px;margin:10px auto 0"><button class="b" id="hm">القائمة</button><button class="b p" id="ag"><span>${r?t===0?n.round===2?"كاس جديد":"الدور الجاي":hn("جرّب","جرّبي")+" كمان مرة":"كمان ماتش"}</span></button></div></div>`,wn="end",Zt("#end",!0),ht("#hm").onclick=()=>{mn()&&re.send("again",1),Dn("menu")},ht("#ag").onclick=()=>{mn()&&re.send("again",1),r&&te.round>2&&(te={team:-1,round:0,opp:[],hard:!0,won:te.won}),it.ready={h:0,l:0},Dn("set")}}var Hd=0;async function fu(){if(!(wa||Date.now()-Hd<2e4||document.hidden)){Hd=Date.now();try{let i=await(await fetch(location.pathname,{cache:"no-store"})).text(),t=(i.match(/__v='([^']+)'/)||[])[1];if(!t||t===window.__v||sessionStorage.getItem("koora_rl")===t||wn!=="menu"||!ht("#pop").classList.contains("hide"))return;await fetch(location.pathname,{cache:"reload"}),sessionStorage.setItem("koora_rl",t),Us(),location.reload()}catch{}}}addEventListener("visibilitychange",fu);addEventListener("pageshow",fu);var Gd=0,pp=wa;function mp(i){Kl>0&&(Kl-=i,Kl<=0&&Us());let t=.12,e=.12,n=.12,s=.1;if(A&&(wn==="match"||wn==="end")){let a=mn()&&wn==="match"&&A.intro>90&&(!re.online()||!A.host&&A.got&&performance.now()/1e3-A.got>3&&!Ti);a!==A.wt&&(A.wt=a,a?He("النت مقطوع","بنستنى "+Wi[Ln()],9e5):ht("#cap").classList.remove("on")),!Ti&&!(a&&A.host)||!A.host&&!Ti?Od(i):Rt.render(0);let o=A&&A.m;if(o&&o.bv){A.exc=Math.max(0,(A.exc||0)-i*.45);let l=Math.abs($e[110]);t=.16+je((l-22)/40,0,.3)+je(A.exc,0,1)*.4;let c=o.dir[0]>0?0:1,f=o.ph==="goal"||o.ph==="replay"?o.sct:o.ph==="full"?cu(o):-1;e=f===c?.95:f>=0?.03:t,n=f===1-c?.95:f>=0?.03:t,s=o.ph==="play"?.13:.2}}else wn!=="load"&&A_(i);let r=Rt.S.crowdU.uMood.value;r.x+=(e-r.x)*Math.min(1,i*3),r.y+=(n-r.y)*Math.min(1,i*3),Rt.S.adM.uniforms.uF.value+=((A&&A.m&&A.m.ph==="goal"?1:0)-Rt.S.adM.uniforms.uF.value)*Math.min(1,i*5),Kt.mood(A?.28+t*.5:.14,A?s:.05)}function gp(i){if(requestAnimationFrame(gp),pp)return;let t=Math.min(.1,(i-Gd)/1e3||.016);Gd=i,mp(t)}var Vd=0,Yh=0;setInterval(()=>{if(Rt.fps&&A&&Kl<=0){if(Rt.fps<26&&Rt.pr<=.75&&Rt.squad.shadowN>0){if(++Yh>3){Yh=0,Rt.squad.shadowN=0;for(let i in Rt.squad.batches)i.endsWith("S")&&Rt.squad.batches[i].sh.forEach(t=>t.removeFromParent());Rt.squad.batches=Object.fromEntries(Object.entries(Rt.squad.batches).filter(([i])=>!i.endsWith("S")))}}else Yh=0;Vd||(Vd=1,window.__diag("koora","fps "+Math.round(Rt.fps)+" pr "+Rt.pr.toFixed(2)+" lvl "+Ei+(re&&re.direct()?" p2p":"")))}},3e3);async function z_(){Xd();let i=0,t=()=>{ht("#ld b").style.width=Math.min(100,++i/13*100)+"%"};ae.get("koora_mute")&&(Kt.mute(!0),ht("#muw").style.display="none");try{await Promise.all([Rt.load("assets/",t),Promise.all(["500","700"].flatMap(e=>[document.fonts.load(e+" 40px Plex","حمود"),document.fonts.load(e+" 40px Plex","10")])).then(t)])}catch(e){throw ht("#ldm").textContent="ما قدرنا نحمّل ملفات اللعبة. تأكد من النت وافتحها من جديد.",window.__diag("koora-err","load "+e.message),e}Kt.prep("assets/"),bi&&window.supabase&&(re=new Vl(bi,ee,{msg:Bd,online:(e,n,s)=>{A&&e&&mn()&&s.cid!==A.cid&&(A.cid?(A.cid=s.cid,A.host&&!A.over?re.send("go",{...A.c,r:1}):!A.host&&!A.over&&(He("انقطع الماتش","",2500),Zt("#pop",!1),Ti=!1,Dn("menu"))):A.cid=s.cid),wn==="menu"?nc():wn==="set"&&(e||(it.ready[Ln()]=0),document.activeElement!==ht("#bet")&&Sa(),e&&!n&&Ls())}}),re.load("koora/stats").then(e=>{e&&(ls=e,wn==="menu"&&nc())})),Zt("#ld",!1),bi&&!m_?(Dn("menu"),Tr('<h2>مين معنا؟</h2><button class="b" data-w="h"><span>حمود</span></button><button class="b" data-w="l"><span>لولو</span></button>'),document.querySelectorAll("[data-w]").forEach(e=>e.onclick=()=>{ae.set("mk_me",e.dataset.w),location.reload()})):(Dn("menu"),!ae.get("koora_tr")&&!wa&&(ae.set("koora_tr",1),Tr(`<h2>أول مرة؟</h2><p class="sub">ست خطوات قصيرة بتعلّمك الأزرار.</p><button class="b p" id="x1"><span>${hn("ابدأ","ابدئي")} التدريب</span></button><button class="b" id="x"><span>بعدين</span></button>`),ht("#x").onclick=sc(),ht("#x1").onclick=()=>{Zt("#pop",!1),Kt.unlock(),Jh()})),requestAnimationFrame(gp),window.__k={LS:ae,bones:Rt.squad&&Object.fromEntries(["ball_l","ball_r"].map(e=>[e,p_(e)])),view:Rt,get M(){return A},cfg:it,begin:Er,plan:Ta,tick:mp,screen:Dn,setMode:rp,got:Bd,get net(){return re},out:$e,inp:ne,emit:wr,press:su,rel:ru,get scr(){return wn},endScreen:dp,train:Jh,run:e=>{pp=!e},meta:ks,set cup(e){te=e},get cup(){return te}},window.__ready=1}z_();})();
