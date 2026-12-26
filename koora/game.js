(()=>{var Sp=Object.defineProperty;var wp=(i,t,e)=>t in i?Sp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Tu=(i,t,e)=>wp(i,typeof t!="symbol"?t+"":t,e);var fn=.016666666666666666,dt=52.5,Ue=34,si=3.66,Cr=2.44,on=.11,Lr=["","shot","shotM","pass","passM","drive","driveM","jump","fall","slide","dive","diveM","high","gkcatch","throwin","win","knees","sad","lift","arms","stand","spin","step","stepM","drag","diveL","diveLM","diveH","diveHM","trap"];var Tp={shot:.93,pass:.9,drive:.86,jump:1.1,fall:1.85,slide:1.6,dive:1.9,diveL:1.9,diveH:1.9,high:.75,gkcatch:.5,throwin:.85,spin:.56,step:.42,drag:.46,trap:.32},Da={spin:.56,step:.42,stepM:.42,drag:.46,trap:.32},Pr={shot:.345,pass:.3,drive:.3,throwin:.64},oc={shot:[.58,.5],pass:[.62,.48],drive:[.58,.56]},Pa=[[-50,-46,0,"G"],[-37,14,-24,"D"],[-41,2,-8,"D"],[-41,2,8,"D"],[-37,14,24,"D"],[-30,17,0,"M"],[-26,30,-13,"M"],[-26,30,13,"M"],[-12,42,-25,"F"],[-6,44,0,"F"],[-12,42,25,"F"]],Fs=["G","FB","CB","CB","FB","DM","CM","CM","W","ST","W"],Na=["G","CB","FB","DM","CM","W","ST"],Cn=[{n:"4-3-3",s:"جناحين عالخط ومهاجم واحد. قوية بالهجوم من الأطراف.",o:{}},{n:"4-4-2",s:"مهاجمين اتنين وأربع لاعبين بالوسط. بسيطة وبتسكّر الأطراف، بس الوسط بيضل ناقص لاعب.",o:{5:{p:"CM",r:"M",a:["x",-5,7,.2],d:[13,6],k:[-22,7],y:[60,41]},6:{p:"CM",r:"M",a:["x",1,-8,.2],d:[13,-6],k:[-22,-7],y:[40,41]},7:{p:"ST",r:"F",a:["x",21,8,.15],d:[29,6],k:[-8,6],y:[62,12]},8:{p:"W",r:"M",a:["x",9,-26,0],d:[14,-19],k:[-16,-24],y:[15,35]},9:{p:"ST",r:"F",a:["x",23,-7,.15],d:[30,-5],k:[-6,-5],y:[38,12]},10:{p:"W",r:"M",a:["x",9,26,0],d:[14,19],k:[-16,24],y:[85,35]}}},{n:"4-2-3-1",s:"لاعبين بيحموا الدفاع وصانع لعب ورا المهاجم. متوازنة وأصعب ينفتح وسطها.",o:{5:{p:"DM",r:"M",a:["b",11,7,.15],d:[11,6],k:[-28,7],y:[62,50]},6:{p:"CM",r:"M",a:["b",14,-7,.15],d:[11,-6],k:[-28,-7],y:[38,50]},7:{p:"CM",r:"M",a:["x",11,0,.5],d:[20,0],k:[-16,0],y:[50,30]},8:{p:"W",r:"F",a:["x",15,-26,0],d:[17,-19],k:[-16,-23],y:[15,25]},10:{p:"W",r:"F",a:["x",15,26,0],d:[17,19],k:[-16,23],y:[85,25]}}},{n:"3-5-2",s:"خمسة بالوسط ومهاجمين. بتسيطر عالكورة، بس الأطراف ورا بتضل مفتوحة.",o:{1:{p:"FB",r:"M",a:["x",7,-28,0],d:[6,-21],k:[-22,-25],y:[12,44]},2:{p:"CB",r:"D",a:["b",0,-13,.12],d:[0,-9],k:[-37,-12],y:[27,68]},3:{p:"CB",r:"D",a:["b",0,13,.12],d:[0,9],k:[-37,12],y:[73,68]},4:{p:"FB",r:"M",a:["x",7,28,0],d:[6,21],k:[-22,25],y:[88,44]},5:{p:"CB",r:"D",a:["b",-1.5,0,.14],d:[-1,0],k:[-40,0],y:[50,70]},6:{p:"CM",r:"M",a:["x",5,-11,.15],d:[15,-9],k:[-20,-11],y:[33,36]},7:{p:"CM",r:"M",a:["x",5,11,.15],d:[15,9],k:[-20,11],y:[67,36]},8:{p:"ST",r:"F",a:["x",21,-8,.15],d:[28,-6],k:[-8,-6],y:[37,11]},9:{p:"ST",r:"F",a:["x",23,7,.15],d:[30,5],k:[-6,5],y:[63,11]},10:{p:"DM",r:"M",a:["b",12,0,.22],d:[10,0],k:[-28,0],y:[50,50]}}},{n:"5-4-1",s:"خمسة بالدفاع وأربعة قدامهم. لتحافظ عالنتيجة وتضرب بالمرتدة.",o:{1:{p:"FB",r:"D",a:["b",8,-25,0],d:[1,-20],k:[-36,-23],y:[11,62]},2:{p:"CB",r:"D",a:["b",0,-12,.12],d:[0,-9.5],k:[-39,-11],y:[30,68]},3:{p:"CB",r:"D",a:["b",0,12,.12],d:[0,9.5],k:[-39,11],y:[70,68]},4:{p:"FB",r:"D",a:["b",8,25,0],d:[1,20],k:[-36,23],y:[89,62]},5:{p:"CB",r:"D",a:["b",-1.5,0,.14],d:[-1,0],k:[-41,0],y:[50,70]},6:{p:"CM",r:"M",a:["x",-5,-8,.2],d:[12,-6],k:[-26,-8],y:[38,42]},7:{p:"CM",r:"M",a:["x",1,8,.2],d:[12,6],k:[-26,8],y:[62,42]},8:{p:"W",r:"M",a:["x",12,-26,0],d:[13,-18],k:[-20,-23],y:[14,34]},10:{p:"W",r:"M",a:["x",12,26,0],d:[13,18],k:[-20,23],y:[86,34]}}}],Hn=(i,t)=>(Cn[i]&&Cn[i].o[t]||{p:Fs[t]}).p,Ep={G:[48,30,58,45,32,74,81],CB:[63,42,64,57,83,83,0],FB:[82,52,72,72,75,70,0],DM:[68,62,78,72,78,79,0],CM:[72,74,84,80,62,68,0],W:[89,76,75,85,40,60,0],ST:[81,86,67,78,36,79,0]};function za(i,t,e=0){return Ep[i].map((n,s)=>n?Math.round(Math.max(30,Math.min(95,n+e+(t()-.5)*13))):0)}var dc={h:[90,91,84,90,52,80,0],l:[92,88,90,92,50,74,0]},Ap={G:[0,0,1,0,0,2,9],CB:[2,0,1.5,.5,6,4,0],FB:[3,.3,2,2,4,2,0],DM:[1,.7,3,2,4,3,0],CM:[1.5,2,4,3,1.5,1.5,0],W:[3,2.5,2,4,.2,.8,0],ST:[2.5,5,1,2.5,.2,2,0]},Nn=(i,t)=>{let e=Ap[t],n=0,s=0;return e.forEach((r,a)=>{n+=r*i[a],s+=r}),Math.round(n/s)},lc=[{think:.5,pass:1.1,shot:1.4,tackle:.19,press:1,gk:2,run:.9,bold:.45,react:.34,dive:.78,mark:.16,steal:.5},{think:.4,pass:.85,shot:1.2,tackle:.29,press:1,gk:1.6,run:.96,bold:.86,react:.26,dive:.94,mark:.26,steal:.62},{think:.32,pass:.72,shot:1.02,tackle:.28,press:2,gk:1.45,run:1,bold:.92,react:.235,dive:.97,mark:.38,steal:.74},{think:.2,pass:.42,shot:.6,tackle:.6,press:2,gk:1.05,run:1.04,bold:1,react:.215,dive:1,mark:.5,steal:.82}],Ia=i=>Math.max(.62,Math.min(1.98,i<1.7?.85+(i-.35)*.2:1.12+(i-1.7)*.13))/.95,H=Math.hypot,At=(i,t,e)=>i<t?t:i>e?e:i,Ze=i=>Math.atan2(Math.sin(i),Math.cos(i));function Us(i,t){let e=H(i.vx,i.vy,i.vz);if(i.y>on+.02||i.vy>.6){let s=.0095*e;if(i.vx-=i.vx*s*t,i.vz-=i.vz*s*t,i.vy-=(i.vy*s+9.81)*t,i.cur){let r=H(i.vx,i.vz)||1,a=i.cur*r*t,o=i.vx;i.vx+=-i.vz/r*a,i.vz+=o/r*a}}else{let s=H(i.vx,i.vz);if(s>0){let r=Math.max(0,s-(1+.22*s)*t)/s;i.vx*=r,i.vz*=r}i.cur=0,i.y=on,i.vy=0}i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let n=0;if(i.y<on)if(i.y=on,i.vy<-.7){n=-i.vy;let s=1-Math.min(.2,n*.055);i.vy*=-.56,i.vx*=s,i.vz*=s,i.cur*=.4}else i.vy=0;return n}var uc=9.6,Eu=i=>i/.22-Math.log(1+.22*i)/.0484;function fc(i,t){let e=t,n=40,s=i+Eu(t);for(let r=0;r<18;r++){let a=(e+n)/2;Eu(a)<s?e=a:n=a}return e}var cc=[],Ir=[0];for(let i=0;i<=70;i++)cc.push(fc(i,uc)),i&&Ir.push(Ir[i-1]+2/(cc[i]+cc[i-1]));var hc=i=>{i=At(i,0,69.9);let t=Math.floor(i);return Ir[t]+(Ir[t+1]-Ir[t])*(i-t)};function Ai(i,t,e,n,s,r=0){let a=(t-i.x)/s,o=(e-i.y)/s+4.905*s,l=(n-i.z)/s;for(let c=0;c<5;c++){let f={x:i.x,y:i.y+50,z:i.z,vx:a,vy:o,vz:l,cur:r},h=Math.max(4,Math.round(s/.025)),u=s/h;for(let d=0;d<h;d++)Us(f,u);a+=(t-f.x)/s,o+=(e+50-f.y)/s,l+=(n-f.z)/s}return{vx:a,vy:o,vz:l,cur:r}}var La=class{constructor(t){Tu(this,"chase",[-1,-1]);this.cfg=t,this.r=t.rng||Math.random,this.t=0,this.clock=0,this.halfN=0,this.score=[0,0],this.dir=[1,-1],this.ph="intro",this.pt=0,this.kind="kickoff",this.kt=0,this.taker=-1,this.evs=[],this.evn=0,this.poss=0,this.duo=0,this.duoOn=!1,this.pens=null,this.scorer=-1,this.scorT=0,this.assist=-1,this.extra=0,this.b={x:0,y:on,z:0,vx:0,vy:0,vz:0,cur:0},this.own=-1,this.hands=!1,this.last=0,this.lastK=null,this.shot=null,this.path=[],this.pathT=-1,this.off=null,this.goals=[],this.stats=[0,1].map(()=>({poss:0,shots:0,on:0,pass:0,ok:0,corners:0,fouls:0,saves:0,tackles:0})),this.subs=[0,0],this.pend=[[],[]],this.tac=[t.teams[0].tac||0,t.teams[1].tac||0],this.frm=[Cn[t.teams[0].f]?t.teams[0].f:0,Cn[t.teams[1].f]?t.teams[1].f:0],this.reds=[0,0],this.sq=t.teams.map((e,n)=>(e.sq||[...Fs,...Na].map((s,r)=>{let a=t.humans.find(o=>o.team===n&&(o.cap===void 0?9:o.cap)===r);return{pos:s,a:a?dc[a.id==="l"?"l":"h"]:za(s,this.r)}})).map(s=>({pos:s.pos,a:s.a,used:!1,fit:1,yel:0}))),this.ord=t.teams.map(e=>e.ord&&e.ord.length===11?e.ord.slice():[0,1,2,3,4,5,6,7,8,9,10]),this.P=[];for(let e=0;e<22;e++){let n=e<11?0:1,s=e%11,r=Pa[s][3];this.P.push({i:e,team:n,k:s,role:r,x:0,z:0,vx:0,vz:0,h:0,act:"",at:0,stam:1,busy:0,cool:0,noball:0,tx:0,tz:0,ts:1,th:null,nx:this.r()*.4,run:0,kick:null,buf:null,yel:0,fc:0,bal:1,tkc:0,foot:this.r()<.2?-1:1}),this.wear(this.P[e],this.ord[n][s])}this.form(0,this.frm[0]),this.form(1,this.frm[1]),this.H=t.humans.map(e=>({id:e.id,team:e.team,cap:e.cap===void 0?9:e.cap,c:e.team*11+(e.cap===void 0?9:e.cap),x:0,z:0,s:!1,pr:!1,seen:0,q:[],idle:0,sw:0}));for(let e of this.H){let n=this.P[e.c];n.star=!0}this.setup("kickoff",this.first=this.r()<.5?0:1,0,0),this.ph="intro",this.pt=0}ev(t,e){this.evs.push([++this.evn,t,e]),this.evs.length>14&&this.evs.shift()}input(t,e){let n=this.H.find(r=>r.id===t);if(!n)return;n.x=At(+e.x||0,-1,1),n.z=At(+e.z||0,-1,1);let s=H(n.x,n.z);if(s>1&&(n.x/=s,n.z/=s),n.s=!!e.s,n.pr=+e.p||0,e.e)for(let r of e.e)r[0]>n.seen&&(n.seen=r[0],n.q.push(r))}human(t){for(let e of this.H)if(e.c===t)return e;return null}diff(t){return lc[this.cfg.teams[t].diff]}form(t,e,n){if(Cn[e]){this.frm[t]=e;for(let s of this.P)if(s.team===t){let r=Cn[e].o[s.k];s.role=r?r.r:Pa[s.k][3],s.sx=void 0}if(n){let s=this.P.filter(o=>o.team===t),r=s.map(o=>this.sq[t][o.who].pos),a=o=>o&&o!==8&&o!==9&&!s[o].out&&!this.H.some(l=>l.team===t&&l.cap===o);this.pend[t]=this.pend[t].filter(o=>o[1]>=100);for(let o=1;o<11;o++){let l=Hn(e,o);if(!a(o)||r[o]===l)continue;let c=r.findIndex((f,h)=>a(h)&&f===l&&Hn(e,h)!==l);c>0&&this.order(t,o,c)&&([r[o],r[c]]=[r[c],r[o]])}}}}aiTeam(t){return!this.H.some(e=>e.team===t)}top(t){let e=this.aiTeam(t.team)?this.diff(t.team).run:1;return(6.4+t.pace*1.6)*e*(.85+.15*t.stam)*(.9+.1*t.fit)}wear(t,e){let n=this.sq[t.team][e],s=a=>At((a-48)/45,.02,1),r=n.a;t.who=e,n.used=!0,t.pace=s(r[0]),t.sh=s(r[1]),t.pa=s(r[2]),t.dr=s(r[3]),t.tk=s(r[4]),t.ph=s(r[5]),t.rf=s(r[6]),t.jm=.9+t.ph*.2,t.fit=n.fit,t.stam=Math.min(1,.5+n.fit*.5),t.yel=n.yel,t.fc=n.fc||0}order(t,e,n){let s=this.P,r=s[t*11+e];if(!r||r.out)return!1;let a=this.pend[t],o=l=>this.H.some(c=>c.team===t&&c.cap===l);if(n>=100){let l=n-100,c=this.sq[t][l];if(!c||c.used||o(e)||Fs[e]==="G"!=(c.pos==="G"))return!1;let f=a.findIndex(h=>h[1]===n||h[0]===e&&h[1]>=100);if(f>=0&&a.splice(f,1),this.subs[t]+a.filter(h=>h[1]>=100).length>=5)return!1;a.push([e,n])}else{if(e===n||!e||!n||o(e)||o(n)||s[t*11+n].out)return!1;a.push([e,n])}return!0}swapIn(){for(let t of[0,1])for(let[e,n]of this.pend[t].splice(0)){let s=this.P[t*11+e];if(s.out)continue;let r=a=>{let o=this.sq[t][a.who];o.fit=a.fit,o.yel=a.yel,o.fc=a.fc};if(n>=100){if(this.sq[t][n-100].used||this.subs[t]>=5)continue;r(s);let a=s.who;this.wear(s,n-100),this.subs[t]++,this.ev("sub",s.i*1e4+a*100+s.who)}else{let a=this.P[t*11+n];if(a.out)continue;r(s),r(a);let o=s.who;this.wear(s,a.who),this.wear(a,o)}}}coach(){let t=this.min();if(!(t<55||this.pens))for(let e of[0,1]){if(!this.aiTeam(e)||this.subs[e]>(t<65?0:t<75?2:4))continue;let n=this.P.filter(r=>r.team===e&&r.k&&!r.out).map(r=>[r.fit-(r.yel?.12:0),r]).sort((r,a)=>r[0]-a[0]),s=0;for(let[r,a]of n){if(s>=2||r>.74)break;let o=this.sq[e].findIndex(l=>!l.used&&(l.pos===Hn(this.frm[e],a.k)||l.pos==={DM:"CM",CM:"DM",W:"ST",ST:"W",CB:"FB",FB:"CB"}[Hn(this.frm[e],a.k)]));o>=0&&this.order(e,a.k,100+o)&&s++}}}bench(){for(let t of this.P)t.out&&(t.x=0,t.z=72+t.k,t.vx=t.vz=t.wx=t.wz=0,t.act="fall",t.at=0,t.kick=null,t.press=0,t.run=0,t.busy=1)}capOf(t){let e=this.P,n=t.team*11;if(e[n+t.cap].out){let s=this.H.filter(r=>r!==t&&r.team===t.team).map(r=>r.cap);for(let r of[9,8,10,6,7,5,4,1,2,3])if(!e[n+r].out&&!s.includes(r)){t.cap=r;break}}return t.cap}setup(t,e,n,s){this.kind=t,this.kt=0,this.ph="set",this.inNet=0,this.pt=0;let r=this.b;Object.assign(r,{x:n,y:on,z:s,vx:0,vy:0,vz:0,cur:0}),this.own=-1,this.hands=!1,this.shot=null,this.off=null,this.poss=e,this.last=e,this.setTeam=e,this.rcv=-1,this.lastK=null,t!=="penalty"&&(this.coach(),this.swapIn());for(let h of this.H)this.capOf(h);let a=this.dir[e],o=this.P;for(let h of o){h.act="",h.at=0,h.kick=null,h.bal=1,h.buf=null,h.tc=null,h.sk=null,h.lunge=0,h.busy=0,h.noball=0,h.vx=h.vz=0,h.run=0,h.cool=0;let u=this.anchor(h,n,s,h.team===e);h.x=u[0],h.z=u[1],h.h=Math.atan2(n-h.x,s-h.z)}let l=-1,c=h=>{let u=-1,d=1e9;for(let m of o)if(m.team===e&&!m.out&&h(m)){let v=H(m.x-n,m.z-s);v<d&&(d=v,u=m.i)}return u},f=this.H.filter(h=>h.team===e);if(t==="kickoff"){for(let u of o){let d=Pa[u.k],m=this.dir[u.team],v=Cn[this.frm[u.team]].o[u.k];if(u.x=m*(u.k===0?-48:v?Math.min(-1.2,v.k[0]*.72):Math.min(-1.2,d[0]*.62-(u.role==="F"?3:0))),u.z=v?v.k[1]:d[2]*.95,u.team!==e&&H(u.x,u.z)<10){let g=H(u.x,u.z)||1;u.x=-Math.sqrt(Math.max(0,100-Math.min(99,u.z*u.z)))*m*-1*-1,Math.abs(u.z)<1&&(u.x=-m*10.2)}u.h=Math.atan2(-u.x,-u.z)}l=e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out),o[l].x=-a*.55,o[l].z=.3,o[l].h=Math.atan2(a,0);let h=o[e*11+(f.length>1?8:10)];h.x=-a*3.5,h.z=f.length>1?-6:6}else if(t==="throw"){l=c(u=>u.k!==0),o[l].x=n,o[l].z=Math.sign(s)*(Ue+.35),o[l].h=s>0?Math.PI:0,o[l].act="throwin",o[l].at=0;let h=o.filter(u=>u.team===e&&u.k&&!u.out&&u.i!==l).sort((u,d)=>H(u.x-n,u.z-s)-H(d.x-n,d.z-s));[[7,6],[-6,8],[2,13]].forEach((u,d)=>{h[d]&&(h[d].x=At(n+a*u[0],-50,50),h[d].z=s-Math.sign(s)*u[1])})}else if(t==="goalkick"){l=e*11,o[l].x=n-a*1.6,o[l].z=s,o[l].h=Math.atan2(a,0);for(let h of o)h.team!==e&&h.x*-a>34&&(h.x=-a*(32-this.r()*5)),h.team===e&&(h.k===2||h.k===3)&&(h.x=-a*42,h.z=h.k===2?-15:15)}else if(t==="corner"){l=c(p=>p.k!==0&&p.role!=="D"&&(f.length<2||!p.star));let h=Math.sign(s);o[l].x=n+a*.5,o[l].z=s+h*.7,o[l].h=Math.atan2(-a*.4,-h);let u=[[8,-3],[10.5,1.5],[6.5,3.5],[12,5],[15,-5],[19,2]],d=0;for(let p of[9,8,10,2,3,6,7]){let _=o[e*11+p];_.i===l||_.out||d>=u.length||(_.x=a*(dt-u[d][0]),_.z=u[d][1]*h,_.h=Math.atan2(0,h),d++)}let m=[[5,3.4],[5.5,0],[7,-3],[9.4,1.9],[6,4.4],[11,5],[14,-4],[17,3],[22,0],[32,-6]],v=0;for(let p=1;p<11;p++){let _=o[(1-e)*11+p];_.x=a*(dt-m[v][0]),_.z=m[v][1]*h,_.h=Math.atan2(0,h),v++}let g=o[(1-e)*11];g.x=a*(dt-1),g.z=-h*.4,g.h=Math.atan2(-a,h)}else if(t==="free"){l=c(m=>m.k!==0);let h=a*dt,u=H(h-n,s),d=Math.atan2(h-n,-s);if(f.length&&u<32){let m=f[Math.floor(this.r()*f.length)];l=e*11+m.cap}if(o[l].x=n-Math.sin(d)*2,o[l].z=s-Math.cos(d)*2+.4,o[l].h=d,u<31){let m=0;for(let v of[5,6,7,2]){let g=o[(1-e)*11+v],p=(m-1.5)*.62;g.x=n+Math.sin(d)*9.2+Math.cos(d)*p,g.z=s+Math.cos(d)*9.2-Math.sin(d)*p,g.h=d+Math.PI,g.wall=1.6,m++}}for(let m of o)if(m.team!==e&&!m.wall){let v=H(m.x-n,m.z-s);v<9.2&&(m.x=n+(m.x-n)/(v||1)*9.3,m.z=s+(m.z-s)/(v||1)*9.3)}}else if(t==="penalty"){l=this.pens?this.pens.tk:f.length?e*11+f[Math.floor(this.r()*f.length)].cap:e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out);let h=0;for(let u of o)if(u.i!==l){if(u.k===0&&u.team!==e){u.x=a*(dt-.35),u.z=0,u.h=Math.atan2(-a,0);continue}this.pens?(u.x=u.team===e?-4*a:4*a,u.z=-10+u.k*1.5,u.k===0&&(u.x=a*44,u.z=26),u.x=u.k===0?u.x:u.team?3:-3,u.z=-9+u.k*1.4,u.h=Math.atan2(a,0)):(u.x=a*(dt-17.5-h%4*1.7),u.z=-16+h++*1.65,H(u.x-n,u.z)<9.6&&(u.x=n-a*10),u.h=Math.atan2(a,0))}o[l].x=n-a*3.4,o[l].z=s+1.1,o[l].h=Math.atan2(a,-.3),this.keep=null,this.shot=null}for(let h of o)h.x=At(h.x,-dt-1,dt+1),h.z=At(h.z,-Ue-.8,Ue+.8);if(this.taker=l,f.length){let h=f.find(u=>u.c===l||u.team*11+u.cap===l)||f[Math.floor(this.r()*f.length)];h.c=l;for(let u of f)u!==h&&((u.c===l||o[u.c].k===0)&&(u.c=e*11+u.cap),u.c===l&&(u.c=this.free(u,n,s)))}for(let h of this.H)h.q.length=0,h.team!==e&&(h.c=t==="penalty"?h.team*11:this.free(h,n,s));if(t==="penalty"){let h=!1;for(let u of this.H)u.team!==e&&(h&&(u.c=u.team*11+u.cap),h=!0)}this.setX=n,this.setZ=s,this.bench()}free(t,e,n){let s=t.c,r=1e9;for(let a of this.P){if(a.team!==t.team||a.k===0||a.act==="fall"||this.H.some(l=>l!==t&&l.c===a.i))continue;let o=H(a.x-e,a.z-n);o<r&&(r=o,s=a.i)}return s}anchor(t,e,n,s){let r=Pa[t.k],a=this.dir[t.team],o=e*a,l=At((o+dt)/(2*dt),0,1);if(t.k===0)return this.gkPos(t,e,n);let c=t.k,f=Math.sign(r[2]),h=Cn[this.frm[t.team]].o[c],u=t.role==="D",d,m;if(s){let v=At(o-19,-40,6),g=f*n>4;if(h){let[p,_,y,M]=h.a,R=Math.abs(y)>20&&y*n>0;d=p==="b"?Math.max(v+_,u?-99:o-12)+(R&&u?5:0):o+_+(R?3:0),m=y+n*M,h.r==="M"&&p==="x"&&Math.abs(m-n)<6&&Math.abs(d-o)<7&&(d+=7)}else c===2||c===3?(d=v,m=f*9.5+n*.14):c===1||c===4?(d=v+(g?13:5),m=f*(g?25:21)+n*.06):c===5?(d=Math.max(v+10,o-9),m=n*.22):t.role==="M"?(d=o+(g?6:3),m=f*13+n*.15,Math.abs(m-n)<6&&Math.abs(d-o)<7&&(d+=7)):c===9?(d=o+22,m=At(n*.22,-7,7)):(d=o+(g?17:19),m=f*(g?28.5:24));d=At(d+this.tac[t.team]*(u?3:2),-44,u?20:47)}else{let v=At(o-18-At(o,0,30)*.35+this.tac[t.team]*4,-40,-3+this.tac[t.team]*3),g=At(n*.5,-14,14);h?(d=v+h.d[0],h.r==="F"&&h.d[0]>25?d=Math.max(v+h.d[0]*.85,o-8):u||(d=v+h.d[0]*.88),m=g*(h.r==="F"?.8:1)+h.d[1]*.84):t.role==="D"?(d=v,m=g+(c===2||c===3?f*4.8:f*14.5)):t.role==="M"?(d=v+(c===5?9.5:13),m=g*1.05+f*10):c===9?(d=Math.max(v+25,o-8),m=n*.3):(d=v+17,m=g*.85+f*18),t.role!=="F"&&(d=Math.min(d,Math.max(o+3,-44+(t.role==="M"?6:0)))),t.role==="D"&&(d=Math.max(d,-46))}return[At(d,-47,49)*a,At(m,-31,31)]}gkPos(t,e,n){let s=this.dir[t.team],r=-s*dt,a=e-r,o=H(a,n)||1,l=o>36?Math.min(6,2.4+(o-36)*.13):At(.7+o*.055,.9,2.4);return[r+a/o*l,At(n/o*l,-2.9,2.9)]}train(t,e,n,s){this.dir=[1,-1],this.setup("kickoff",0,0,0),this.ph="play",this.kind="open",this.taker=-1,this.tr={on:t,out:!1,goal:!1},this.off=null;for(let r of this.P){let a=t[r.i];r.vx=r.vz=0,a&&(r.x=a[0],r.z=a[1],r.h=a[2]||0,r.act="")}Object.assign(this.b,{x:e,z:n,y:on,vx:0,vy:0,vz:0,cur:0}),this.own=s,this.poss=s>10?1:0,s>=0&&(this.P[s].gain=this.t),this.H[0].c=9,this.park()}park(){for(let t of this.P)this.tr.on[t.i]||(t.x=t.team?60:-60,t.z=0,t.vx=t.vz=0,t.act="fall",t.at=0,t.kick=null)}step(){if(this.tr&&(this.clock=0,this.park(),this.tr.out||this.tr.goal)){this.t+=fn,this.move(fn,!0),this.ballTick(fn,!0);return}let t=fn;this.t+=t,this.pt+=t,this.duoFx>0&&(this.duoFx-=t);let e=this.ph;if(e==="intro"){this.anims(t);return}if(e==="half"||e==="full"||e==="wait"){this.anims(t);return}if(e==="goal"){this.celebrate(t),this.ballTick(t,!0),this.pt>5.2&&(this.ph="replay",this.pt=0);return}if(e==="replay"){this.pt>13&&this.afterGoal();return}if(e==="dead"){this.move(t,!0),this.ballTick(t,!0),this.pt>this.deadT&&this.nextSet();return}if(e==="set"){this.kt+=t,this.setTick(t),this.kind!=="penalty"?(this.brains(t),this.move(t,!1,!0)):this.penMove(t);return}this.bench(),this.clock+=t;let n=this.stats;if(n[this.own>=0?this.P[this.own].team:this.poss].poss+=t,this.humans(t),this.brains(t),this.move(t),this.kicks(t),this.ballTick(t),this.contacts(t),this.ph==="play"&&this.kind!=="penalty"){let s=this.cfg.half;if(this.clock>=s*(this.halfN+1)){let r=this.dir[this.poss];(this.b.x*r<22&&!this.shot||this.clock>s*(this.halfN+1)+9)&&this.whistleHalf()}}else this.ph==="play"&&this.kind==="penalty"&&this.pens&&this.penWatch(t)}whistleHalf(){this.ev("whistle",2),this.halfN===0?(this.ph="half",this.pt=0):this.finish()}finish(){if(this.cfg.cup&&this.score[0]===this.score[1]&&!this.pens){this.startPens();return}this.ph="full",this.pt=0;let t=this.winner();for(let e of this.P)e.kick=null,e.vx=e.vz=0,e.act=t<0?"":e.team===t?"win":"sad",e.at=this.r();this.ev("full",t)}winner(){let[t,e]=this.score;return this.pens&&(t=this.pens.s[0].filter(n=>n).length,e=this.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1}second(){if(this.ph==="half"){for(let t of this.P)t.fit=Math.min(1,t.fit+.06);this.halfN=1,this.clock=this.cfg.half,this.dir=[-1,1],this.setup("kickoff",1-this.first,0,0)}}start(){this.ph==="intro"&&(this.setup("kickoff",this.first,0,0),this.ev("whistle",0))}skip(){(this.ph==="replay"||this.ph==="goal"&&this.pt>1.5)&&this.afterGoal()}afterGoal(){this.pens||(this.setup("kickoff",1-this.scorT,0,0),this.clock>=this.cfg.half*(this.halfN+1)&&this.whistleHalf())}dead(t,e,n,s,r=1.25){if(this.ph==="play"){if(this.tr){this.tr.out=!0;return}this.ph="dead",this.pt=0,this.deadT=r,this.next=[t,e,n,s],this.shot=null;for(let a of this.P)a.kick=null,a.buf=null;this.own>=0&&t!=="penalty"&&(this.own=-1),this.hands=!1}}nextSet(){if(this.gone>=0){let r=this.P[this.gone];this.gone=-1,r.out=!0,r.yel=2;for(let a of this.H)this.capOf(a),a.c===r.i&&(a.c=a.team*11+a.cap);this.bench()}let[t,e,n,s]=this.next;if(this.clock>=this.cfg.half*(this.halfN+1)&&t!=="penalty"&&t!=="free"&&t!=="corner"){this.whistleHalf();return}this.setup(t,e,n,s)}celebrate(t){let e=this.P[this.scorer],n=this.scorT;for(let s of this.P){if(s.act==="fall"||s.act.startsWith("dive")||s.act==="slide"||s.act==="high"){this.anim1(s,t),s.vx*=.92,s.vz*=.92,this.integ(s,t);continue}if(s.team===n&&e&&s.k)if(s===e){this.pt<.5&&(s.act="");let r=this.b.x>0?47:-47,a=(s.z>=0?1:-1)*30,o=H(r-s.x,a-s.z);if(this.pt<2.6&&o>3&&s.act!=="knees")this.steer(s,r,a,6.6,t);else{s.act!=="knees"&&s.act!=="win"&&(s.act=this.celK?"knees":"win",s.at=0,this.celK&&(s.h=Math.atan2(r-s.x,a-s.z)));let l=s.act==="knees"?.955:.85;s.vx*=l,s.vz*=l}}else H(e.x-s.x,e.z-s.z)>2.6+s.k*.22?this.steer(s,e.x,e.z,6,t):(s.vx*=.85,s.vz*=.85,s.act||(s.act="win",s.at=this.r()),s.h=Math.atan2(e.x-s.x,e.z-s.z));else this.pt>.4&&s.act!=="sad"&&(s.act="sad",s.at=this.r()*2),s.vx*=.9,s.vz*=.9;this.integ(s,t),this.anim1(s,t)}this.apart()}anims(t){for(let e of this.P)e.vx*=.9,e.vz*=.9,this.anim1(e,t)}anim1(t,e){if(!t.act)return;t.at+=e;let n=t.act.replace(/M$/,""),s=Tp[n];if(s&&t.at>=s){if(n.startsWith("dive")){let r=(t.act.endsWith("M")?-1:1)*1.05;t.x+=Math.cos(t.h)*r,t.z-=Math.sin(t.h)*r}t.act="",t.at=0}}steer(t,e,n,s,r){let a=e-t.x,o=n-t.z,l=H(a,o)||1,c=Math.min(s,l*3);this.accel(t,a/l*c,o/l*c,r)}accel(t,e,n,s){let r=H(t.vx,t.vz),a=H(e,n),o=t.ctl,l=r>1&&a>.3?1-(t.vx*e+t.vz*n)/(r*a):0,c=(a<.3?o?17:12:o?(a<5.5?17:12-r*.5)+Math.min(1,l)*(a<5.5?4:13):10.5-r*.4+Math.min(1,l)*5)*s,f=e-t.vx,h=n-t.vz,u=H(f,h),d=Math.min(c,u*(o?16:8)*s);u>d&&(f*=d/u,h*=d/u),t.vx+=f,t.vz+=h}integ(t,e){t.x+=t.vx*e,t.z+=t.vz*e,t.x=At(t.x,-dt-4,dt+4),t.z=At(t.z,-Ue-3.6,Ue+3.6)}face(t,e,n,s=11){let r=Ze(e-t.h);t.h=Ze(t.h+At(r,-s*n,s*n))}humans(t){let e=this.b,n=this.own>=0?this.P[this.own]:null;for(let s of this.H){s.sw-=t;let r=this.P[s.c],a=n&&n.team===s.team;if(a&&n.i!==s.c&&!this.human(n.i)&&!(n.k===0&&this.hands&&this.H.some(m=>m!==s&&m.team===s.team&&m.c===n.i))){let m=this.H.find(v=>v!==s&&v.team===s.team);(!m||H(r.x-n.x,r.z-n.z)<=H(this.P[m.c].x-n.x,this.P[m.c].z-n.z))&&(s.c=n.i,r=n)}if(!a&&r.k===0&&this.own!==r.i&&(s.c=this.free(s,e.x,e.z),r=this.P[s.c]),!a&&s.sw<0&&!this.shot){let m=H(r.x-e.x,r.z-e.z),v=this.P[this.free(s,e.x,e.z)],g=H(v.x-e.x,v.z-e.z);v!==r&&this.rcv!==r.i&&m>g+7&&!s.pr&&(s.c=v.i,s.sw=1.2,r=v)}let o=H(s.x,s.z);s.idle=o<.15&&!s.pr&&!s.s&&!s.q.length&&!r.kick?s.idle+t:0,s.auto=s.idle>.7&&this.ph==="play"&&!this.tr&&!this.hands;for(let m of s.q)this.command(s,this.P[s.c],m);if(s.q.length=0,r=this.P[s.c],r.busy>0||r.act==="slide"||r.act==="fall")continue;let l=s.auto,c=this.top(r),f=this.own===r.i,h=o<.15?0:(s.s?c:4.9)*Math.min(1,o+.1)*(f?s.s?.96:.97:1),u=0,d=0;if(o>.15&&(u=s.x/o,d=s.z/o),this.hands&&f&&(h=0),r.th=null,!f&&this.own<0&&(this.rcv===r.i||this.chase[r.team]===r.i)){let m=this.rcv===r.i?this.recv(r,u*h,d*h):this.meet(r);if(m){let v=m[0]-r.x,g=m[1]-r.z,p=H(v,g),_=p>.1?(v*u+g*d)/p:1,y=this.rcv===r.i&&m[2]<2;if(o<.15||y||_>.3&&p>.5&&p<11){let M=o<.15||y?1:.5*Math.min(1,(12-p)/6),R=Math.min(c,p<.4?0:Math.max(m[2]<.5?2.4:0,p/Math.max(.15,m[2])*1.12));u=u*(1-M)+(p>.1?v/p:0)*M,d=d*(1-M)+(p>.1?g/p:0)*M;let S=H(u,d)||1;u/=S,d/=S,h=o<.15?R:Math.max(R,h),p<1&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}}}if(r.lunge>0&&(r.lunge-=t),!a&&n&&r.lunge>0&&H(e.x-r.x,e.z-r.z)<2.4){let m=e.x+n.vx*.12-r.x,v=e.z+n.vz*.12-r.z,g=H(m,v)||1;u=m/g,d=v/g,h=Math.min(c,3+g*4),r.want=1,r.th=Math.atan2(m,v)}else if(!a&&s.pr&&n){let m=-this.dir[r.team]*dt,v=m-n.x,g=-n.z,p=H(v,g)||1,_=H(n.x-r.x,n.z-r.z),y=_>3.5?1.5:.6,M=e.x+n.vx*.22+v/p*y,R=e.z+n.vz*.22+g/p*y,S=M-r.x,x=R-r.z,b=H(S,x)||1,C=o<.15?1:.75;s.pr>1&&(r.stam=Math.max(0,r.stam-t*.02)),u=u*(1-C)+S/b*C,d=d*(1-C)+x/b*C,h=Math.min(c,Math.max(b*4,_>2.5?c:4)),r.want=1,_<3&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}else if(r.want=0,s.idle>.3&&this.ph==="play"&&!f&&this.rcv!==r.i&&this.chase[r.team]!==r.i&&r.gx!==void 0){let m=r.gx,v=r.gz,g=5.4;if(!a&&n&&n.k&&H(n.x-r.x,n.z-r.z)<14){let M=-this.dir[r.team]*dt,R=M-n.x,S=-n.z,x=H(R,S)||1;m=n.x+n.vx*.3+R/x*2.6,v=n.z+n.vz*.3+S/x*2.6,g=Math.min(c,6.6),r.th=Math.atan2(e.x-r.x,e.z-r.z)}let p=m-r.x,_=v-r.z,y=H(p,_)||1;u=p/y,d=_/y,h=y<.5?0:Math.min(g,.8+y*1.1)}if(f&&!this.hands){if((s.at=(s.at||0)-t)<=0){s.at=.1;let m=this.pick(r,o>.2?Math.atan2(s.x,s.z):r.h,10,!1);s.aim=m?m.i:-1;let v=H(this.dir[r.team]*dt-r.x,r.z);s.gz=v<34?this.aimShot(r,s.x,s.z):null,s.gs=v<34?this.spread(r,.5).s:0}}else s.gz=null,s.aim=this.rcv>=0&&this.P[this.rcv].team===s.team?this.rcv:-1;if(l){r.ctl=0;continue}s.s&&h>6&&(r.stam=Math.max(0,r.stam-t*.035)),r.wx=u*h,r.wz=d*h,r.ctl=1}}command(t,e,n){let[,s,r=0]=n,a=this.b,o=this.own===e.i,l=o||this.own>=0&&this.P[this.own].team===t.team||this.own<0&&(this.rcv>=0?this.P[this.rcv].team===t.team:this.poss===t.team);if(s==="W"){if(this.own===e.i)return;let c=null,f=1e9;for(let h of this.P){if(h.team!==t.team||h.k===0||h.i===t.c||this.human(h.i)||h.act==="fall")continue;let u=-this.dir[h.team]*dt,d=H(h.x-a.x,h.z-a.z)-(Math.abs(h.x-u)<Math.abs(a.x-u)?3:0)+(h.i===t.prev&&t.sw>0?8:0);d<f&&(f=d,c=h)}c&&(t.prev=t.c,t.c=c.i,t.sw=1.6);return}if(s==="L"){e.busy<=0&&!e.act&&!o&&this.slide(e,t);return}if(s==="K"){o&&!this.hands&&e.busy<=0&&!e.kick&&this.skill(e,r>8?null:r);return}if(s==="G"){!o&&e.busy<=0&&!e.act&&(e.lunge=.38);return}if(o){if(e.kick||e.busy>0)return;this.humanKick(t,e,s,r);return}(l||H(e.x-a.x,e.z-a.z)<7)&&(e.buf={t:s,pw:r,x:t.x,z:t.z,at:this.t,h:t})}skill(t,e){if(this.t<(t.skT||0)||t.stam<.06)return!1;let n=this.b,s=e===null?0:Ze(e-t.h),r=H(t.vx,t.vz);if(t.skT=this.t+1.6,t.stam=Math.max(0,t.stam-.07),e!==null&&Math.abs(s)<.6)return n.vx=Math.sin(e)*12.5,n.vz=Math.cos(e)*12.5,this.own=-1,t.noball=.28,this.rcv=t.i,t.boost=.9,t.tc=null,this.pathT=-1,this.ev("touch",t.i),!0;let a=e===null?"spin":Math.abs(s)>2.3?"drag":s>0?"step":"stepM",o=Da[a],l=a==="spin"?t.h:a==="drag"?e:t.h+Math.sign(s)*Math.min(1.25,Math.abs(s)),c=a==="spin"?At(r,3.6,5.4):a==="drag"?3.2:At(r,4.2,6.2),f=a==="spin"?(this.r()<.5?-1:1)*.55:0;t.sk={k:a,t:0,T:o,h0:t.h,a:l,vx:t.vx,vz:t.vz,ex:Math.sin(l)*c,ez:Math.cos(l)*c,px:Math.cos(t.h)*f,pz:-Math.sin(t.h)*f},t.busy=o,t.act=a,t.at=0,t.th=null;let h=t.sk,u=t.x+(h.vx+h.ex)/2*o+h.px,d=t.z+(h.vz+h.ez)/2*o+h.pz;t.tc={sk:1,t:0,T:o,f:0,x0:n.x,z0:n.z,x1:u+Math.sin(l)*.5,z1:d+Math.cos(l)*.5,wx:h.ex,wz:h.ez};for(let m of this.P)if(m.team!==t.team&&m.k&&!m.act){let v=H(m.x-t.x,m.z-t.z);if(v<2.7&&v>.7&&Math.abs(Ze(Math.atan2(m.x-t.x,m.z-t.z)-h.h0))<1.2){let g=this.aiTeam(m.team)?this.diff(m.team).tackle:.5;this.r()>g*(v<1.1||v>2.3?1.5:.95)&&(m.cool=Math.max(m.cool,.7),m.busy=Math.max(m.busy,.3))}}return this.ev("skill",t.i),!0}humanKick(t,e,n,s){let r=t.x,a=t.z,o=H(r,a),l=o>.2?Math.atan2(r,a):e.h,c=this.dir[e.team];if(this.hands&&"SFHOU".includes(n)){this.loft(e,e.x+Math.sin(l)*1+c*48,At(e.z+Math.cos(l)*18,-28,28),-1);return}if(n==="S"||n==="F"||n==="H"){if(H(c*dt-e.x,e.z)>48||e.x*c<0){let m=e.x*c<0&&Math.sin(l)*c<.25?Math.atan2(c,At(a,-.7,.7)):l,v=e.x*c<0?32+s*24:24+s*26;this.loft(e,e.x+Math.sin(m)*v,At(e.z+Math.cos(m)*v,-30,30),-1);return}this.shoot(e,this.aimShot(e,r,a),s,!1,n);return}let f=e.x*c,h=f>30&&Math.abs(e.z)>14;if(n==="O"||n==="P"&&h&&s>.45){if(n==="O"&&(s=Math.max(s,.15)),h){this.cross(e,s);return}let d=this.pick(e,l,20+s*28,!0);d?this.loft(e,d.x+d.vx*1,d.z+d.vz*1,d.i):this.loft(e,e.x+Math.sin(l)*(18+s*26),e.z+Math.cos(l)*(18+s*26),-1);return}if(n==="T"||n==="U"){this.through(e,l,s,n==="U");return}let u=this.pick(e,l,10+s*26,!1);if(u)this.pass(e,u,0);else{let d=10+s*18;this.ground(e,e.x+Math.sin(l)*d,e.z+Math.cos(l)*d,-1,4.5)}}aimShot(t,e,n){if(Math.abs(n)>.3)return Math.sign(n)*(.62+.38*At((Math.abs(n)-.3)/.45,0,1));let s=this.P[(1-t.team)*11],r=this.dir[t.team]*dt,a=(s.x-t.x)/(r-t.x||1);return t.z+(s.z-t.z)/(a||1)>0?-.9:.9}safe(t,e,n,s,r){let a=s-e,o=r-n,l=H(a,o)||1,c=hc(l),f=3;for(let h of this.P){if(h.team===t||h.act==="fall")continue;let u=h.x+h.vx*.2,d=h.z+h.vz*.2;if(H(u-e-a*.5,d-n-o*.5)>l*.5+14)continue;let m=Math.max(4,Math.min(9,Math.ceil(l/3)));for(let v=1;v<=m;v++){let g=v/m,p=Math.max(0,H(e+a*g-u,n+o*g-d)-.6)/6.4+.13-(c-hc(l*(1-g)));p<f&&(f=p)}}return f}pick(t,e,n,s){let r=null,a=1e9;for(let o of this.P){if(o.team!==t.team||o===t||o.act==="fall"||o.k===0&&Math.abs(o.x-t.x)>25)continue;let l=o.x+o.vx*.35-t.x,c=o.z+o.vz*.35-t.z,f=H(l,c);if(f<2.5||f>62)continue;let h=Math.abs(Ze(Math.atan2(l,c)-e));if(h>(f<9?1:.75))continue;let u=9;for(let v of this.P)v.team!==t.team&&v.act!=="fall"&&(u=Math.min(u,H(v.x-o.x,v.z-o.z)));let d=s?1:this.safe(t.team,t.x,t.z,o.x+o.vx*.4,o.z+o.vz*.4),m=h*22+Math.abs(f-n)*(s?.8:.3)-(this.human(o.i)?3:0)+(this.isOff(o)?16:0)+(o.k===0?14:0)+(s?0:At(.3-d,0,.8)*20)+Math.max(0,3-u)*1.5;m<a&&(a=m,r=o)}return r}begin(t,e,n,s){let r=t.foot<0?"M":"";if(this.hands&&(this.hands=!1),t.act=e+r,t.at=Math.max(0,Pr[e]-n),t.kp=null,oc[e]&&this.own===t.i){let a=this.b,o=t.th===null||t.th===void 0?t.h:t.th,l=Math.min(.45,H(a.vx,a.vz)*n*.5),c=H(a.vx,a.vz)||1,f=a.x+a.vx/c*l,h=a.z+a.vz/c*l,u=t.foot<0?1:-1,d=Math.sin(o),m=Math.cos(o),[v,g]=oc[e],p=f-d*g-m*v*u,_=h-m*g+d*v*u,y=H(p-t.x,_-t.z);y/n>6.2&&(n+=Math.min(.16,y/6.2-n),t.at=Math.max(0,Pr[e]-n)),t.kp=[p,_,f,h]}t.kick={t:n,fn:s},t.busy=n+(e==="shot"?.34:.16),t.buf=null}err(t,e){let n=0;for(let a of this.P)if(a.team!==t.team){let o=H(a.x-t.x,a.z-t.z);o<2.6&&(n+=(2.6-o)/2.6)}let s=this.aiTeam(t.team)?this.diff(t.team).pass*1.75:.36;return(this.r()+this.r()+this.r()-1.5)/1.5*e*s*(1.35-t.pa)*(1+Math.min(1.5,n)*.7)}pass(t,e,n=0){this.faceTo(t,e.x,e.z),this.begin(t,"pass",.11,()=>{let s=e.x,r=e.z,a=0;for(let o=0;o<3;o++){let l=H(s-this.b.x,r-this.b.z);a=l/(fc(l,uc)*.84),s=At(e.x+e.vx*a*.8,-dt+1,dt-1),r=At(e.z+e.vz*a*.8,-Ue+1,Ue-1)}this.rollTo(t,s,r,e.i,uc)})}ground(t,e,n,s,r){this.faceTo(t,e,n),this.begin(t,"pass",.11,()=>this.rollTo(t,e,n,s,r))}rollTo(t,e,n,s,r){let a=this.b,o=e-a.x,l=n-a.z,c=H(o,l)||1,f=fc(c,r),h=Math.atan2(o,l)+this.err(t,.11);this.launch(t,{vx:Math.sin(h)*f,vy:f<7?.3:Math.min(1.7,.35+f*.085),vz:Math.cos(h)*f,cur:0},"pass",s),this.rx=a.x+Math.sin(h)*c,this.rz=a.z+Math.cos(h)*c}space(t,e,n){let s=this.dir[t.team],r=null;for(let a of[5,8,11,15,19]){let o=e.x+s*a,l=e.z+e.vz*.4-Math.sign(e.z)*(Math.abs(e.z)>12?a*.18:0);if(o*s>dt-6||Math.abs(l)>Ue-2)continue;let c=H(o-t.x,l-t.z);if(c>46)break;let f=.11+Math.max(0,hc(c)*.92),h=Math.max(f,H(o-e.x,l-e.z)/7.1+.1),u=9;for(let g of this.P)g.team!==t.team&&g.act!=="fall"&&(u=Math.min(u,Math.max(0,H(o-g.x-g.vx*.3,l-g.z-g.vz*.3)-.8)/6.7+.3-h));let d=this.safe(t.team,t.x,t.z,o,l),m=Math.min(u,d+.15),v=Math.min(m,.5)-Math.abs(a-n)*.02;(!r||v>r.w)&&(r={x:o,z:l,v:m,w:v,L:a})}return r}through(t,e,n,s){let r=null,a=1e9,o=this.dir[t.team];for(let m of this.P){if(m.team!==t.team||m===t||m.k===0||m.act==="fall")continue;let v=8+n*10,g=m.x+o*v,p=m.z,_=g-t.x,y=p-t.z,M=H(_,y),R=Math.abs(Ze(Math.atan2(_,y)-e));if(R>.8||M>50)continue;let S=R*24+M*.15-m.x*o*.12+(this.isOff(m)?10:0);S<a&&(a=S,r=m)}if(!r){let m=14+n*16;this.ground(t,t.x+Math.sin(e)*m,t.z+Math.cos(e)*m,-1,3.4);return}let l=r,c=6.5+n*11,f=this.space(t,l,c),h=f?f.x:At(l.x+o*c+l.vx*.3,-dt+3,Math.abs(l.z)<14?dt-11.5:dt-5),u=f?f.z:At(l.z+l.vz*.5,-Ue+2,Ue-2),d=0;for(let m of this.P)m.team!==t.team&&this.lane(t.x,t.z,h,u,m.x,m.z)<1.4&&d++;l.run=2.2,s||d>0&&H(h-t.x,u-t.z)>20?this.loft(t,h,u,l.i):this.ground(t,h,u,l.i,3.8)}loft(t,e,n,s){this.faceTo(t,e,n),e=At(e,-dt+1.5,dt-1.5),n=At(n,-Ue+1.5,Ue-1.5),this.begin(t,"drive",.2,()=>{let r=this.b,a=H(e-r.x,n-r.z),o=this.err(t,.1),l=.62+a*.031,c=Math.cos(o),f=Math.sin(o),h=e-r.x,u=n-r.z,d=r.x+h*c+u*f,m=r.z+u*c-h*f;this.launch(t,Ai(r,d,.3,m,l),"loft",s),this.rx=d,this.rz=m})}cross(t,e){let n=this.dir[t.team],s=null,r=-1e9;for(let l of this.P){if(l.team!==t.team||l===t||l.k===0)continue;let c=l.x*n;if(c<32||Math.abs(l.z)>13)continue;let f=9;for(let u of this.P)u.team!==t.team&&u.k&&(f=Math.min(f,H(u.x-l.x,u.z-l.z)));let h=f+(c-34)*.25+(this.human(l.i)?4:0);h>r&&(r=h,s=l)}let a=s?At((s.x+s.vx*1)*n,36,dt-5.6)*n:n*(dt-9),o=s?At(s.z+s.vz*.8,-8,8):-Math.sign(t.z)*(2+e*4);this.faceTo(t,a,o),this.begin(t,"drive",.2,()=>{let l=this.b,c=H(a-l.x,o-l.z),f=this.err(t,2.2);this.launch(t,Ai(l,a+f*.6,1.75,o+f,.62+c*.027,0),"cross",s?s.i:-1),this.rx=a,this.rz=o})}shoot(t,e,n,s,r){let a=this.dir[t.team],o=this.b,l=H(a*dt-t.x,t.z);this.faceTo(t,a*dt,0);let c=()=>{let f=this.P[(1-t.team)*11],h=e;h===null&&(h=f.z>0?-.86:.86);let u=this.aiTeam(t.team),d=u?this.diff(t.team).shot:.92,m=this.duoOn&&!u&&this.duo>=1,v=()=>(this.r()+this.r()+this.r()-1.5)/1.5,g=this.spread(t,n,r,s,m),p=g.s*3,y=h*(si-.62)*(r==="H"?.75:1)+v()*p,M=(s?.5+this.r()*1.2:r==="F"?.45+n*1.25:r==="H"?1+n*.9:.25+Math.pow(n,1.4)*1.5)+v()*p*.5+(s||r||m?0:Math.max(0,n-.85)*l*.11);M=Math.max(.12,M);let R=r==="H"?11.5+l*.16:r==="F"?17.5+n*5+t.sh*1.5:s?12+t.jm*3:(17+n*11.5+t.sh*4)*(m?1.15:1),S=r==="F"&&l>9?(h>0?1:-1)*a*.5:s||r==="H"||l<13?0:(h>0?1:-1)*a*(m?.5:.2)*(n<.75?1:.4),x=Ai(o,a*dt,M,y,H(a*dt-o.x,y-o.z)/R,S);this.stats[t.team].shots++,this.launch(t,x,m?"duo":"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:y,y:M,on:Math.abs(y)<si&&M<Cr,duo:m,done:!1,d0:l,why:g.why,scr:g.scr,react:this.diff(1-t.team)&&(this.aiTeam(1-t.team)?this.diff(1-t.team).react:u?.2:.3),e:v()},this.shot.on&&this.stats[t.team].on++,m&&(this.duo=0,this.duoOn=!1,this.duoFx=1.6)};s?c():this.begin(t,"shot",.19,c)}spread(t,e,n,s,r){let a=this.dir[t.team],o=this.b,l=H(a*dt-o.x,o.z),c=this.aiTeam(t.team),f=c?this.diff(t.team).shot:.95,h=0,u=0;for(let M of this.P)if(M.team!==t.team&&M.k&&!M.out){let R=H(M.x-t.x,M.z-t.z);R<2.2&&(h+=(2.2-R)/2.2),R>1&&M.act!=="fall"&&this.lane(o.x,o.z,a*dt,0,M.x,M.z)<.8&&u++}h=Math.min(1.4,h);let d=s?0:Math.max(0,Math.abs(Ze(Math.atan2(a*dt-t.x,-t.z)-t.h))-.5),m=Math.max(0,H(t.vx,t.vz)-5.5)*.1,v=t.sh*(.85+.15*t.fit),g=Math.pow(Math.max(0,(l-18)/12),1.4)*.85,p=Math.max(0,e-.8)*2.6,_=r?.4:f*(1+h*.6+d*.45+m)*(1+g)*(1+p)*(n==="F"?.78:s?1.7:1),y=g>.55?1:p>.3?2:h>.45?3:d>.6?4:v<.35?5:0;return{s:.046*(1.72-v)*_*l,why:y,scr:Math.min(2,u)}}launch(t,e,n,s){let r=this.b;Object.assign(r,{vx:e.vx,vy:e.vy,vz:e.vz,cur:e.cur||0}),r.y<on+.03&&(r.y=on+.03),this.own=-1,this.hands=!1,t.noball=.42,this.last=t.team,this.lastP=t.i,this.rcv=s,this.pathT=-1;let a=n!=="shot"&&n!=="duo"&&n!=="clear"&&n!=="touch";if(this.lastK={by:t.i,team:t.team,type:n,to:s,t:this.t,done:!a},a&&this.stats[t.team].pass++,this.off=null,a&&this.kind0!=="throw"&&this.kind0!=="corner"&&this.kind0!=="goalkick"){let l=[];for(let c of this.P)c.team===t.team&&c!==t&&this.isOff(c)&&l.push(c.i);l.length&&(this.off=l)}this.kind0=null,this.ev(n==="shot"||n==="duo"?n:n==="pass"?"pass":"kick",t.i);let o=this.human(t.i);o&&s>=0&&!this.human(s)&&(o.c=s,o.sw=.6)}isOff(t){if(this.tr)return!1;let e=this.dir[t.team],n=t.x*e;if(n<.5||n<this.b.x*e+.2)return!1;let s=-99,r=-99;for(let a of this.P)if(a.team!==t.team){let o=a.x*e;o>s?(r=s,s=o):o>r&&(r=o)}return n>r+.35}faceTo(t,e,n){t.th=Math.atan2(e-t.x,n-t.z)}kicks(t){for(let e of this.P)if(e.busy>0&&(e.busy-=t),e.noball>0&&(e.noball-=t),e.cool>0&&(e.cool-=t),e.boost>0&&(e.boost-=t),e.run>0&&(e.run-=t),e.wall>0&&(e.wall-=t),e.kick&&(e.kick.t-=t,e.th!==null&&e.th!==void 0&&this.face(e,e.th,t,Math.max(13,Math.abs(Ze(e.th-e.h))/Math.max(.05,e.kick.t))),e.kick.t<=0)){let n=e.kick;e.kick=null,this.own===e.i&&n.fn()}}slide(t,e){let n=this.b,s=e?H(e.x,e.z):0,r=.3,a=Math.atan2(n.x+n.vx*r-t.x,n.z+n.vz*r-t.z);if(s>.3){let l=Math.atan2(e.x,e.z);a=Math.abs(Ze(a-l))<.9?a:l}t.h=a,t.act="slide",t.at=0,t.busy=1.5,t.sl={hit:!1,foul:!1};let o=Math.max(7.6,Math.min(9,H(t.vx,t.vz)+1.5));t.vx=Math.sin(a)*o,t.vz=Math.cos(a)*o,this.ev("slide",t.i)}predict(){if(this.t-this.pathT<.1&&this.pathT>=0)return;this.pathT=this.t;let t={...this.b};this.path.length=0;for(let e=0;e<=50;e++){this.path.push([t.x,t.y,t.z]);for(let n=0;n<4;n++)Us(t,.02)}for(let e of this.P)e.mt=null}meet(t){if(this.own>=0)return null;if((this.pathT<0||!this.path.length)&&this.predict(),t.mt&&t.mt[3]===this.pathT)return t.mt;let e=this.top(t)*.93,n=this.path,s=null;for(let r=0;r<n.length;r++){let[a,o,l]=n[r],c=r*.08;if(o>(t.k===0?2.3:1.7))continue;if(Math.abs(a)>dt+1||Math.abs(l)>Ue+1)break;if(Math.max(0,H(a-t.x-t.vx*.12,l-t.z-t.vz*.12)-.42)<=e*Math.max(0,c-.22)+.15){s=[a,l,c,this.pathT,o];break}}if(!s){let r=n[n.length-1];s=[At(r[0],-dt,dt),At(r[2],-Ue,Ue),4+H(r[0]-t.x,r[2]-t.z)/e,this.pathT,0]}return t.mt=s}recv(t,e,n){let s=this.meet(t);if(!s||s[4]>.6)return s;let r=this.path,a=this.top(t)*.9,o=s,l=1e9,c=this.P.filter(f=>f.team!==t.team&&f.act!=="fall");for(let f=Math.max(0,Math.floor(s[2]/.08));f<r.length;f++){let[h,u,d]=r[f],m=f*.08;if(Math.abs(h)>dt-1||Math.abs(d)>Ue-1||m>s[2]+1.8)break;if(u>.6)continue;let v=!0;for(let _ of c)if(H(h-_.x-_.vx*.3,d-_.z-_.vz*.3)-1<7*Math.max(0,m-.1)+.3){v=!1;break}if(!v)break;if(H(h-t.x,d-t.z)-.5>a*m)continue;let p=H(h-t.x-e*m,d-t.z-n*m)+m*.5;p<l&&(l=p,o=[h,d,m,s[3],u])}return o}lane(t,e,n,s,r,a){let o=n-t,l=s-e,c=o*o+l*l||1,f=At(((r-t)*o+(a-e)*l)/c,0,1);return H(t+o*f-r,e+l*f-a)+(f<.04?3:0)-f*1.2}brains(t){let e=this.b,n=this.P,s=this.own>=0?n[this.own]:null;if(this.own<0){this.predict();for(let r of[0,1]){let a=1e9,o=-1;for(let l of n)if(l.team===r&&l.act!=="fall"&&l.act!=="slide"&&(l.k||Math.abs(e.x+this.dir[r]*dt)<17)){let c=this.meet(l)[2]+(l.i===this.rcv?-.25:0)+(l.k===0?.15:0);c<a&&(a=c,o=l.i)}this.chase[r]=o,this["ct"+r]=a}}else this.chase=[-1,-1];if(s&&(this.poss=s.team),!this.mk||this.t-this.mk>.2){this.mk=this.t;for(let r of[0,1])this.plan(r,s)}for(let r of n){if(r.k===0){this.keeper(r,t);continue}{let m=this.human(r.i);if(m&&this.ph==="play"&&!m.auto)continue}if(r.ctl=0,r.want=0,this.ph==="set"&&r.i===this.taker){r.wx=r.wz=0;continue}if(r.busy>0||r.act==="slide"||r.act==="fall"){r.wx=r.wz=0;continue}let a=this.aiTeam(r.team)?this.diff(r.team):lc[2],o=this.top(r);if(s===r){this.carry(r,a,t,o);continue}if(this.own<0&&this.ph==="play"&&this.chase[r.team]===r.i&&!(this.rcv>=0&&this.rcv!==r.i&&n[this.rcv].team===r.team&&this.human(this.rcv))){let m=this.rcv===r.i?this.recv(r,r.run>0?this.dir[r.team]*5:0,0):this.meet(r),v=m[0]-r.x,g=m[1]-r.z,p=H(v,g)||1,_=m[2]>.5&&p<1.2,y=this.lastK;if(y&&y.team!==r.team&&this.t-y.t<a.react*2.2&&p>1.5)continue;let M=p<.25?0:Math.min(o,_?3:Math.max(4.5,p/Math.max(.12,m[2]-.05)*1.1));r.wx=v/p*M,r.wz=g/p*M,r.th=p<2?Math.atan2(e.x-r.x,e.z-r.z):null;continue}let l=r.gx,c=r.gz,f;if(r.press&&s){let m=-this.dir[r.team]*dt,v=m-s.x,g=-s.z,p=H(v,g)||1,_=r.press===1?.55:4.2;l=e.x+s.vx*.3+v/p*_,c=e.z+s.vz*.3+g/p*_,r.want=r.press===1?1:0}let h=l-r.x,u=c-r.z,d=H(h,u)||1;if(f=d<.6?0:r.hard>this.t&&r.press?Math.min(o,5+d*1.6):r.press===1?Math.min(o,s&&H(s.x-r.x,s.z-r.z)<2.2?Math.max(3.6,H(s.vx,s.vz)+1.2):9,3.5+d*1.6):r.run>0?o*.98:d>7?o*.9:Math.min(5.6,1.1+d*.85),r.wx=h/d*f,r.wz=u/d*f,r.th=d<3&&!r.run&&(f<.7||H(e.x-r.x,e.z-r.z)<9)||r.press===1&&d<2.5?Math.atan2(e.x-r.x,e.z-r.z):null,r.press===1&&s&&r.want&&this.aiTeam(r.team)&&r.cool<=0&&!r.act){let m=H(e.x-r.x,e.z-r.z);m<2.6&&m>1.3&&this.r()<t*.16*a.bold&&s.k&&(this.slide(r,null),r.cool=4)}}}plan(t,e){let n=this.P,s=this.b,r=this.dir[t],a=this.poss===t,o=this.aiTeam(t)?this.diff(t):lc[2],l=n.filter(d=>d.team===t&&d.k),c=n.filter(d=>d.team!==t);for(let d of l)d.press=0;let f=this.lineX(t),h=0,u=99;for(let d of l)d.run>0&&h++;if(e)for(let d of c)u=Math.min(u,H(d.x-e.x,d.z-e.z));for(let d of l){let m=this.anchor(d,s.x,s.z,a),v=m[0]*r,g=m[1];if(a){if(d.run>0)v=Math.max(f-.9,s.x*r-1),g=d.z*.85,this.rcv===d.i&&(v=this.rx*r,g=this.rz);else{if(v=Math.min(v,Math.max(f-.9,s.x*r-1)),e&&e!==d){let p=Math.max(f-.9,s.x*r-1),_=-1e9,y=v,M=g;for(let R=-1;R<9;R++){let S=v,x=g;if(R<0){if(d.sx===void 0||(S=d.sx,x=d.sz,H(S-v,x-g)>6))continue}else if(R){let I=R*Math.PI/4;S+=Math.sin(I)*4,x+=Math.cos(I)*4}if(S=Math.min(S,p),Math.abs(x)>Ue-1.5)continue;let b=H(e.x-S*r,e.z-x),C=9;for(let I of c)I.k&&(C=Math.min(C,H(I.x-S*r,I.z-x)));for(let I of l)I!==d&&(C=Math.min(C,H(I.x-S*r,I.z-x)*.8+1));let T=Math.min(C,7)*.28-H(S-v,x-g)*.16+(R<0?.55:0)-Math.max(0,9-b)*.35;b>9&&b<19&&(T+=.45),b<28&&(T+=At(this.safe(t,s.x,s.z,S*r,x),-.3,.5)*2.2),T>_&&(_=T,y=S,M=x)}v=y,g=M,d.sx=y,d.sz=M}e&&h<2&&u>1.4&&this.t>(this["rn"+t]||0)&&(d.role==="F"||d.role==="M"&&d.k>5)&&d.x*r>f-14&&d.x*r<f&&s.x*r>-28&&s.x*r<f+4&&H(d.x-s.x,d.z-s.z)<34&&(d.run=1.9,h++,this["rn"+t]=this.t+2-o.bold*1.2)}if(s.x*r>30&&Math.abs(s.z)>13&&(d.k===9||d.k===7||d.k===6||(s.z>0?d.k===8:d.k===10))){let p={9:[8,-1.5],7:[13,3],6:[15,-4],8:[7,-5],10:[7,5]}[d.k];v=Math.min(dt-p[0],Math.max(f,s.x*r-1)),g=p[1]+Math.sin(this.t*.7+d.k)*2}}d.gx=At(v,-48,dt-3)*r,d.gz=At(g,-32.5,32.5)}if(!a){if(e){let g=-r*dt,p=l.filter(R=>(!this.human(R.i)||this.human(R.i).auto)&&R.act!=="fall").map(R=>[H(R.x-s.x-e.vx*.4,R.z-s.z-e.vz*.4)+(Math.abs(R.x-g)>Math.abs(s.x-g)+1?5:0),R]).sort((R,S)=>R[0]-S[0]),_=this.H.some(R=>R.team===t&&!R.auto&&H(n[R.c].x-s.x,n[R.c].z-s.z)<7),y=s.x*r>34&&!this.aiTeam(t)?0:1,M=this.H.some(R=>R.team===t&&R.pr>1);p[0]&&(y||M||p[0][0]<8)&&(p[0][1].press=M?1:_?2:1),M&&p[0]&&(p[0][1].hard=this.t+.4,p[1]&&p[1][0]<24&&(p[1][1].press=2,p[1][1].hard=this.t+.4)),p[1]&&p[1][0]<16&&o.press>1&&!M&&(p[1][1].press=2)}let d=new Set,m=-r*dt,v=c.filter(g=>g.k&&g!==e&&H(g.x-m,g.z)<36).sort((g,p)=>H(g.x-m,g.z)-H(p.x-m,p.z));for(let g of v.slice(0,6)){let p=null,_=8.5;for(let y of l){if(y.press||d.has(y.i)||y.role==="F"||this.human(y.i))continue;let M=H(y.gx-g.x,y.gz-g.z)*.6+H(y.x-g.x,y.z-g.z)*.4;M<_&&(_=M,p=y)}if(p){d.add(p.i);let y=m-g.x,M=-g.z,R=H(y,M)||1,S=1.3+Math.min(3,H(g.x-s.x,g.z-s.z)*.07),x=At(1.25-(H(g.x-m,g.z)-12)/24,.25,1),b=(this.aiTeam(t)?.35+o.mark:.8)*x;p.gx=p.gx*(1-b*.8)+(g.x+y/R*S+g.vx*.3)*b*.8,p.gz=p.gz*(1-b)+(g.z+M/R*S+g.vz*.3)*b}}}}lineX(t){let e=this.dir[t],n=-99,s=-99;for(let r of this.P)if(r.team!==t){let a=r.x*e;a>n?(s=n,n=a):a>s&&(s=a)}return Math.max(0,s)}carry(t,e,n,s){let r=!!this.human(t.i),a=this.b,o=this.dir[t.team],l=this.P;t.nx-=n;let c=t.x*o,f=H(dt-c,t.z),h=99,u=null;for(let v of l)if(v.team!==t.team){let g=H(v.x-t.x,v.z-t.z);g<h&&(h=g,u=v)}if(h<3&&t.nx>.14&&this.t-(t.gain||0)>.3&&(t.nx=Math.min(t.nx,.1+e.think*.3)),t.nx<=0&&!t.kick){t.nx=e.think*(.9+this.r()*.8),(t.hold===void 0||t.hold<this.t-6)&&(t.hold=this.t);let v=this.t-(t.gain||this.t);if(!r&&c>24&&f<29){let T=Math.abs(Math.atan2(si+t.z,dt-c)+Math.atan2(si-t.z,dt-c)),I=0;for(let L of l)L.team!==t.team&&L.k&&this.lane(t.x,t.z,o*dt,t.z*.2,L.x,L.z)<1.2&&I++;if(T*1.5+(f<12?.4:f<18?.2:0)-I*.16+(h<2?.08:0)+(t.sh-.6)*.2>.22+this.r()*.3*(1.6-e.bold)){this.shoot(t,this.r()<.75?null:this.r()*2-1,At(.4+f/60+this.r()*.2,0,.82),!1);return}}if(!r&&c>36&&Math.abs(t.z)>14&&(h<5||c>45)&&this.r()<.6){this.cross(t,.5);return}let g=null,p=-1e9;for(let T of l){if(T.team!==t.team||T===t||T.act==="fall")continue;let I=H(T.x-t.x,T.z-t.z);if(I<5||I>44||this.isOff(T)&&this.r()<.93)continue;let N=14;for(let tt of l)tt.team!==t.team&&(N=Math.min(N,H(tt.x-T.x,tt.z-T.z)));let L=this.safe(t.team,t.x,t.z,T.x+T.vx*.5,T.z+T.vz*.5)+(this.aiTeam(t.team)?(this.r()-.35)*.55*(1.45-e.bold):0),z=I>30||L<.06;if(z&&(I<18||N<4.5))continue;let k=z?1:1.6+L*5,V=T.x*o-c,U=V*(V<0?r?.085:.125:r?.11:.13)+Math.min(N,9)*.15+Math.min(k,4)*.16-I*.012-(T.k===0?1.1:0)-(z?2.5:0)+(T.x*o>30&&Math.abs(T.z)<16?1:0);U+=(this.r()-.5)*.8*(1.5-e.bold),U>p&&(p=U,g=[T,k,z])}let _=null;if(!r)for(let T of l)T.team===t.team&&T.run>.5&&T.k&&!this.isOff(T)&&T.x*o>c-4&&H(T.x-t.x,T.z-t.z)<34&&(_=T);let y=_&&v>.35?this.space(t,_,9):null;if(y&&y.v>-.07){let T=Math.atan2(_.x+o*10-t.x,_.z-t.z);this.through(t,T,this.r()*.3);return}let M=u?((t.x-u.x)*(u.vx-t.vx)+(t.z-u.z)*(u.vz-t.vz))/(h||1):0,R=h-At(M,0,6)*.35,S=R<3.6?At(1-R/3.6,0,1):0,x=(v<.5&&R>2.4?-1.1:0)+.25+S*1.9+Math.min(1.4,v*.4)-(c<-20?-.3:0);if(r&&v<2.2&&(g=null),g&&p+x>1.75+this.r()*.7){g[2]?this.loft(t,g[0].x+g[0].vx*.8,g[0].z+g[0].vz*.8,g[0].i):this.pass(t,g[0]);return}if(!r&&c<-34&&S>.4){this.loft(t,t.x+o*42,t.z*1.1+(this.r()-.5)*20,-1);return}let b=-1e9,C=0;for(let T=-4;T<=4;T++){let I=Math.atan2(o*(dt-c>8?dt-c:8),-t.z*(c>15?1:.25)),N=I+T*.38,L=Math.cos(T*.38)*2.1,z=t.x+Math.sin(N)*5,k=t.z+Math.cos(N)*5;(Math.abs(k)>Ue-1.5||Math.abs(z)>dt-1.5)&&(L-=3);for(let V of l)if(V.team!==t.team){let U=this.lane(t.x,t.z,z,k,V.x+V.vx*.3,V.z+V.vz*.3);U<3&&(L-=(3-U)*.85)}L-=Math.abs(Ze(N-t.h))*.25,L+=this.r()*.3,L>b&&(b=L,C=N)}t.da=C,t.ds=h>5||h>2.4&&u&&(u.x-t.x)*Math.sin(C)+(u.z-t.z)*Math.cos(C)<0?s*.9:5}if(!r&&!t.kick&&(!t.act||t.act==="trap")&&e.bold>.85&&h<2.3&&h>1.1&&u&&this.t>(t.skT||0)+2.5&&Math.abs(Ze(Math.atan2(u.x-t.x,u.z-t.z)-t.h))<.8&&this.r()<n*1.3*e.bold&&this.skill(t,this.r()<.25?null:t.h+(this.lane(t.x,t.z,t.x+Math.sin(t.h+1)*5,t.z+Math.cos(t.h+1)*5,u.x,u.z)>this.lane(t.x,t.z,t.x+Math.sin(t.h-1)*5,t.z+Math.cos(t.h-1)*5,u.x,u.z)?1.1:-1.1))||t.kick)return;let d=t.da===void 0?Math.atan2(o,0):t.da,m=t.ds||5;t.wx=Math.sin(d)*m,t.wz=Math.cos(d)*m,t.th=null}keeper(t,e){let n=this.b,s=this.dir[t.team],r=-s*dt,a=this.P,o=this.own>=0?a[this.own]:null,l=this.aiTeam(t.team)?this.diff(t.team):{gk:1.2,react:.22,dive:1};if(t.th=Math.atan2(n.x-t.x,n.z-t.z),t.ctl=0,t.want=0,t.act.startsWith("dive")||t.act==="high"||t.act==="fall"){t.wx=t.dvx||0,t.wz=t.dvz||0,t.at>.5&&(t.wx=t.wz=0);return}if(this.ph==="set"&&t.i===this.taker){t.wx=t.wz=0;return}if(o===t){if(t.wx=t.wz=0,this.human(t.i)&&this.t-t.gain<5)return;if(!t.kick&&this.t-t.gain>1.3){let p=null,_=-9;for(let y of a)if(y.team===t.team&&y.k){let M=20;for(let x of a)x.team!==t.team&&(M=Math.min(M,H(x.x-y.x,x.z-y.z)));let R=H(y.x-t.x,y.z-t.z);if(R>34)continue;let S=Math.min(M,12)-R*.1+this.r()*2;S>_&&(_=S,p=y)}p&&_>5?this.pass(t,p):this.loft(t,t.x+s*46,(this.r()-.5)*36,-1)}return}let c=this.shot;if(c&&c.team!==t.team&&!c.done&&this.own<0){c.t+=e;let p=this.kind==="penalty",_=n.vx*s;if(!p&&_<-2){let y=(n.x-t.x)/-n.vx;t.wx=0,t.wz=0;let M=Math.min(l.react*(1.3-.5*t.rf)*(c.duo?1.5:1)+(c.scr||0)*.05,.05+c.d0*.0122),R=c.t<M;if(y<0||R&&y>.13){t.vx*=.8,t.vz*=.8;return}let S={...n};for(let I=Math.min(120,Math.round(y/.02));I>0;I--)Us(S,.02);let x={...S};for(let I=0;I<60&&Math.abs(x.x)<dt;I++)Us(x,.02);let b=S.z-t.z;if(Math.abs(x.z)>si+.9||x.y>Cr+.5){t.wz=At(b,-1.5,1.5);return}let C=Math.abs(r-t.x);if(S.y>2.3&&C>1.1&&y>.3){let N=H(r-t.x,x.z-t.z)||1;t.wx=(r+s*.7-t.x)/N*4.8,t.wz=(x.z-t.z)/N*4.8;return}let T=Math.abs(b);if(y>.5){t.wz=Math.sign(b)*Math.min(2.3+t.rf*1.2,T/Math.max(.15,y-.15)*1.1);return}if(T<.6){t.wz=At(b/Math.max(y,.1),-3,3),y<.24&&(S.y>1.75?(t.act="high",t.at=.1,t.dvx=0,t.dvz=b/Math.max(.1,y)):y<.16&&(t.act="gkcatch",t.at=0));return}y<.46||T>1.6?(this.dive(t,b,y,S.y),R&&T>At(1.44-c.d0*.04,.88,1.14)*(.75+.35*t.rf)*(.55+.5*l.dive)&&(t.at=.08,t.done=c)):t.wz=Math.sign(b)*3;return}}if(this.kind==="penalty"&&(this.ph==="set"||this.shot))return;let f=(p,_)=>Math.abs(p-r)<15.5&&Math.abs(_)<19;if(this.own<0&&this.chase[t.team]===t.i&&this.ph==="play"){let p=this.meet(t);if(f(p[0],p[1])&&p[2]<this["ct"+(1-t.team)]-.1){let _=H(p[0]-t.x,p[1]-t.z)||1,y=Math.min(this.top(t),_/Math.max(.1,p[2])*1.2+1);t.wx=(p[0]-t.x)/_*y,t.wz=(p[1]-t.z)/_*y;return}}let[h,u]=this.gkPos(t,n.x,n.z);if(o&&o.team!==t.team&&Math.abs(o.x-r)<19&&Math.abs(o.z)<17){let p=0;for(let _ of a)_.team===t.team&&_.k&&Math.abs(_.x-r)<Math.abs(o.x-r)&&this.lane(o.x,o.z,r,0,_.x,_.z)<2.2&&p++;if(o.kick){t.wx=t.wz=0;return}if(!p){let _=H(n.x-r,n.z),y=Math.min(_-3.4,_<15?5.2:3.4);if(y>1&&(h=r+(n.x-r)/_*y,u=n.z/_*y),H(n.x-t.x,n.z-t.z)<2.6&&!t.act&&t.cool<=0){let M=n.z-t.z;t.cool=1.6,this.r()<.6/l.gk&&this.dive(t,M,.25,.3)}}}let d=h-t.x,m=u-t.z,v=H(d,m)||1,g=v<.2?0:Math.min(v>2.5?5.6:3.3,v*3);t.wx=d/v*g,t.wz=m/v*g}dive(t,e,n,s){t.h=Math.atan2(this.dir[t.team],0);let r=Math.sin(t.h)*-1*1,a=-Math.sin(t.h),o=Math.sign(e)===Math.sign(a)?1:-1;t.act=o>0?"dive":"diveM",t.at=Math.max(0,.34-n),t.dy=s;let l=this.aiTeam(t.team)?this.diff(t.team).dive:1;t.rch=l*(.84+.22*t.rf);{let f=s<.62?"L":s>1.62?"H":"";f&&(t.act="dive"+f+(o>0?"":"M"))}let c=Math.abs(e)-1.25*t.rch;t.dvz=Math.sign(e)*At(c/Math.max(.2,n),-1.2,2.75*t.rch),t.dvx=0,t.busy=1.5,t.dz=Math.sign(e),this.ev("dive",t.i)}move(t,e,n){for(let s of this.P){if(s.ux=s.wx,s.uz=s.wz,this.anim1(s,t),e&&(s.wx=s.vx*.9,s.wz=s.vz*.9),n&&s.i===this.taker){s.vx=s.vz=0;continue}if(this.own===s.i&&!this.hands&&!s.kick&&this.ph==="play"&&!e){let a=this.b,o=a.x+a.vx*.12-s.x,l=a.z+a.vz*.12-s.z,c=H(o,l),f=H(s.wx||0,s.wz||0);if(c>.72){let h=Math.max(5.2,f),u=Math.min(1,(c-.72)*2.2)*(s.tc&&H((s.wx||0)-s.tc.wx,(s.wz||0)-s.tc.wz)<1.5?.3:.85);s.wx=(s.wx||0)*(1-u)+o/c*h*u,s.wz=(s.wz||0)*(1-u)+l/c*h*u}}if(s.sk){let a=s.sk;if(this.own!==s.i||e)s.sk=null;else{a.t+=t;let o=Math.min(1,a.t/a.T),l=o*o*(3-2*o);s.vx=a.vx+(a.ex-a.vx)*o+a.px/a.T,s.vz=a.vz+(a.ez-a.vz)*o+a.pz/a.T,s.h=Ze(a.h0+(a.k==="spin"?Math.sign(a.px*Math.cos(a.h0)-a.pz*Math.sin(a.h0))*-6.2832*l:Ze(a.a-a.h0)*l)),this.integ(s,t),o>=1&&(s.sk=null,s.vx=a.ex,s.vz=a.ez,s.act===a.k&&(s.act="",s.at=0));continue}}if(s.act==="slide"){let a=s.at<.75?.982:.86;s.vx*=a,s.vz*=a}else if(s.act==="fall")s.vx*=.93,s.vz*=.93;else if(s.act.startsWith("dive")||s.act==="high")s.vx=s.wx||0,s.vz=s.wz||0;else if(s.wall>0)s.vx=s.vz=0;else if(s.kick&&s.kp&&!n){let a=Math.max(fn,s.kick.t),o=(s.kp[0]-s.x)/a,l=(s.kp[1]-s.z)/a,c=H(o,l)||1,f=Math.min(1,8/c),h=Math.min(1,t*22+(a<.08?1:0));s.vx+=(o*f-s.vx)*h,s.vz+=(l*f-s.vz)*h}else if(s.busy>0&&(s.kick||s.act))s.vx*=.955,s.vz*=.955;else{let a=s.boost>0?1.12:1;n&&this.kind!=="kickoff"?this.accel(s,(s.wx||0)*.5,(s.wz||0)*.5,t):n?s.vx=s.vz=0:this.accel(s,(s.wx||0)*a,(s.wz||0)*a,t)}if(this.integ(s,t),s.k===0){let a=dt-.25;s.x=At(s.x,-a,a)}let r=H(s.vx,s.vz);s.fit=Math.max(.35,s.fit-(e||n?0:t/(2*this.cfg.half)*(.12+r*.066)*(1.3-s.ph*.5))),s.stam=Math.min(1,s.stam+t*(r<5.5?.018+.016*s.fit:-.004)),!(s.act==="slide"||s.act==="fall"||s.act.startsWith("dive"))&&(s.th!==null&&s.th!==void 0&&(r<5.6||s.kick)?this.face(s,s.th,t,8):r>.6&&this.face(s,Math.atan2(s.vx,s.vz),t,11.5-r*.6))}this.apart(),this.bench()}apart(){let t=this.P;for(let e=0;e<22;e++)for(let n=e+1;n<22;n++){let s=t[e],r=t[n],a=r.x-s.x,o=r.z-s.z,l=a*a+o*o;if(l>.42||l<1e-6||s.act==="slide"||r.act==="slide"||s.act==="fall"||r.act==="fall"||s.wall>0&&r.wall>0)continue;let c=Math.sqrt(l),f=(.65-c)*.5,h=s.i===this.own?.35:.5;s.x-=a/c*f*h*2,s.z-=o/c*f*h*2,r.x+=a/c*f*(1-h)*2,r.z+=o/c*f*(1-h)*2}}touch(t){let e=this.b,n=H(t.ux||0,t.uz||0),s=H(t.vx,t.vz),r=Math.max(0,H(e.vx,e.vz)-s-7),a=n>6||s>6.4;t.gp===void 0&&(t.gp=.97);let o=Math.abs((t.gp-.97+1.5)%1-.5)<.25?0:1,l,c,f,h,u={x:t.x,z:t.z,vx:t.vx,vz:t.vz,ctl:t.ctl};if(n<.6&&s<1.6){l=.2+Math.min(.15,r*.02),c=.6,f=.4,h=o?-.09:.09;let v=Math.round(l/fn);for(let g=0;g<v;g++)this.accel(u,0,0,fn),u.x+=u.vx*fn,u.z+=u.vz*fn;u.h=t.th!==null&&t.th!==void 0?t.th:t.h}else{let v=Ia(Math.max(s,n*.75));t.gp=o?.46:.97;let g=a?1-o:o,p=((g?.46:.97)-t.gp+1)%1;p<.3&&(p+=1),a&&(p+=1),l=p/v,c=a?.36:.42,f=(a?.44+(1-t.dr)*.3:.38+(1-t.dr)*.1)+Math.min(.45,r*.04),h=g?-.1:.1;let _=Math.round(l/fn);for(let y=0;y<_;y++)this.accel(u,t.ux||0,t.uz||0,fn),u.x+=u.vx*fn,u.z+=u.vz*fn;u.h=H(u.vx,u.vz)>.5?Math.atan2(u.vx,u.vz):Math.atan2(t.ux,t.uz)}let d=Math.sin(u.h),m=Math.cos(u.h);t.tc={t:0,T:l,f:c,x0:e.x,z0:e.z,x1:u.x+d*f+m*h,z1:u.z+m*f-d*h,wx:t.ux||0,wz:t.uz||0,spr:a},l>.3&&(e.y=Math.max(e.y,on+.012),e.vy=a?1.3:.75)}dribble(t,e){let n=this.b,s=t.tc;if(t.gp=((t.gp===void 0?.97:t.gp)+e*Ia(H(t.vx,t.vz)))%1,!s||t.kick&&!s.k)if(t.kick){let a=Math.max(.05,t.kick.t),o=t.th===null||t.th===void 0?t.h:t.th,l=(1-Math.pow(.955,a*60))/2.76;s=t.tc={k:1,t:0,T:a,f:0,x0:n.x,z0:n.z,x1:t.kp?t.kp[2]:t.x+t.vx*l+Math.sin(o)*.46,z1:t.kp?t.kp[3]:t.z+t.vz*l+Math.cos(o)*.46}}else this.touch(t),s=t.tc;!t.kick&&s.k&&(this.touch(t),s=t.tc);let r=H(n.x-t.x,n.z-t.z);if(!s.k&&!t.sk&&s.t>.08&&r<(s.spr?1.12:.95)){let a=t.ux||0,o=t.uz||0,l=H(s.wx,s.wz),c=H(a,o);(Math.abs(c-l)>1.8||c>.6&&l>.6&&Math.abs(Ze(Math.atan2(a,o)-Math.atan2(s.wx,s.wz)))>.4)&&(this.touch(t),s=t.tc)}if(!s.k&&s.t>=s.T&&r<.74&&(H(t.vx,t.vz)<.4&&H(t.ux||0,t.uz||0)<.3&&Math.abs(Ze(Math.atan2(n.x-t.x,n.z-t.z)-t.h))<.6?n.vx=n.vz=0:(this.touch(t),s=t.tc)),s.t<s.T){s.t+=e;let a=Math.min(1,s.t/s.T),o=(1+s.f)*a-s.f*a*a,l=s.x0+(s.x1-s.x0)*o,c=s.z0+(s.z1-s.z0)*o;n.vx=(l-n.x)/e,n.vz=(c-n.z)/e,n.x=l,n.z=c}else if(!s.k&&H(n.vx,n.vz)>.05){let a=n.y;n.vy=0,Us(n,e),n.y=a}n.y>on+.01?(n.vy-=9.81*e,n.y+=n.vy*e,n.y<on+.011&&(n.vy=n.vy<-.7?-n.vy*.5:0,n.y=n.vy?on+.012:on)):(n.y=on,n.vy=0),r>1.9&&(this.own=-1,t.tc=null)}ballTick(t,e){let n=this.b,s=n.x,r=this.own>=0?this.P[this.own]:null;if(r&&!e){if(this.hands){n.x=r.x+Math.sin(r.h)*.34,n.z=r.z+Math.cos(r.h)*.34,n.y=1.08,n.vx=r.vx,n.vz=r.vz,n.vy=0;return}if(this.dribble(r,t),this.own<0)return}else{let c=Us(n,t);c>2&&this.ev("bounce",Math.round(c))}if(this.path.length&&this.own<0&&!e){let c=this.path[0]}let a=Math.abs(n.x),o=Math.abs(n.z),l=Math.sign(n.x);if(a>dt-.5&&a<dt+.4&&!this.inNet){let c=(h,u,d,m)=>{let v=n.vx*h+n.vy*u+n.vz*d;n.x+=h*m,n.y+=u*m,n.z+=d*m,v<0&&(n.vx-=1.62*v*h,n.vy-=1.62*v*u,n.vz-=1.62*v*d,v<-3&&this.ev("post",0),this.pathT=-1,this.shot&&this.ph==="play"&&(this.ev("ooh",1),this.shot.done=!0))},f=.06+on;if(n.y<2.55){let h=n.x-l*(dt+.06),u=o-3.72,d=H(h,u);d<f&&d>1e-4&&c(h/d,0,u/d*Math.sign(n.z),f-d)}if(o<3.78){let h=n.x-l*(dt+.06),u=n.y-2.5,d=H(h,u);d<f&&d>1e-4&&c(h/d,u/d,0,f-d)}}if(this.inNet){let c=n.x*this.inNet;c>dt+1.72&&(n.x=this.inNet*(dt+1.72),n.vx*=-.12,n.vz*=.5),c<dt+.2&&(n.x=this.inNet*(dt+.2),n.vx=Math.abs(n.vx)*.2*this.inNet),Math.abs(n.z)>3.5&&(n.z=Math.sign(n.z)*3.5,n.vz*=-.15),n.y>2.3&&(n.y=2.3,n.vy*=-.1),n.vx*=.985,n.vz*=.985;return}if(!e&&this.ph==="play")if(a>dt+on){if(o<si&&n.y<Cr){this.goal(l);return}let c=this.dir[0]===l?0:1;if(this.shot&&this.shot.team===c&&o<9&&n.y<6&&this.ev("ooh",0),this.pens){this.penEnd(!1);return}let f=Math.sign(n.z)||1;this.ev("out",0),this.shot&&this.shot.team===c&&this.human(this.shot.by)&&this.shot.why&&this.ev("why",this.shot.why),this.kind="x",this.last===c?this.dead("goalkick",1-c,l*(dt-5.5),f*5):(this.stats[c].corners++,this.dead("corner",c,l*(dt-.3),f*(Ue-.3)))}else o>Ue+on&&(this.ev("out",0),this.dead("throw",1-this.last,At(n.x,-dt+1,dt-1),Math.sign(n.z)*(Ue+.1),.95))}goal(t){let e=this.dir[0]===t?0:1;if(this.inNet=t,this.ev("net",0),this.tr){this.tr.goal=!0,this.own=-1,this.ev("ooh",0);return}if(this.pens){this.penEnd(!0);return}this.score[e]++;let n=this.lastP;this.shot&&this.shot.team===e&&(n=this.shot.by),this.og=this.P[n].team!==e,this.scorer=this.og?e*11+9:n,this.scorT=e,this.assist=-1,!this.og&&this.asst&&this.asst[0]===n&&this.t-this.asst[2]<9&&(this.assist=this.asst[1]),this.goals.push([e,n,this.min(),this.og?1:0,this.assist,this.P[n].who]),this.stats[e].on<this.score[e]&&this.stats[e].on++,this.celK=this.r()<.5,this.ph="goal",this.pt=0,this.own=-1,this.ev("goal",e);for(let s of this.P)s.kick=null,s.buf=null}min(){return Math.min(90,Math.floor(Math.min(this.clock,this.cfg.half*(this.halfN+1))/this.cfg.half*45)+1)}gainBall(t,e){let n=this.b,s=this.lastK;if(this.off&&this.off.includes(t.i)){this.off=null,this.ev("offside",t.i),this.dead("free",1-t.team,At(t.x,-dt+1,dt-1),At(t.z,-Ue+1,Ue-1),1.7);return}if(this.off=null,s&&!s.done&&s.team===t.team&&s.by!==t.i){this.stats[t.team].ok++,this.asst=[t.i,s.by,this.t];let r=this.human(s.by)||this.H.find(o=>o.team===t.team&&o.last===s.by),a=this.human(t.i);if(this.H.length>1&&this.H[0].team===this.H[1].team&&this.passBy!==void 0){let o=this.H.find(l=>l.id===this.passBy);o&&a&&a!==o&&(this.duo=Math.min(1,this.duo+.25),this.duo>=1&&(this.duoOn=!0),this.ev("duo+",0))}}s&&(s.done=!0);{let r=H(n.vx-t.vx,n.vz-t.vz)+Math.max(0,n.y-.5)*5+(t.stam<.2?2:0),a=12.5+(t.dr*.6+t.pa*.4)*9.5-(t.act?2:0);if(t.k&&!e&&!this.tr&&r>a&&!(t.buf&&this.t-t.buf.at<.9)){let o=r-a,l=H(n.vx,n.vz)||1,c=Math.atan2(n.vx/l+(t.vx||0)*.2,n.vz/l+(t.vz||0)*.2),f=2.4+o*.45;n.vx=Math.sin(c)*f+t.vx*.4,n.vz=Math.cos(c)*f+t.vz*.4,n.vy=0,n.cur=0,this.own=-1,this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.rcv=t.i,t.noball=.16,this.pathT=-1,this.poss=t.team,t.buf=null,t.act||(t.act="trap",t.at=0),this.heavy=(this.heavy||0)+1;return}}if(this.own=t.i,this.hands=!1,this.last=t.team,this.lastP=t.i,this.shot=null,this.rcv=-1,t.gain=this.t,t.tc=null,t.nx=.16,t.k&&!t.act&&H(n.vx,n.vz)>5&&H(t.vx,t.vz)<5.5&&(t.act="trap",t.at=0),this.poss!==t.team&&(this.duo=Math.max(0,this.duo-(this.duo<1?.12:0))),this.poss=t.team,t.buf&&this.t-t.buf.at<.9&&t.buf.h.c===t.i){let r=t.buf,a=r.h;t.buf=null;let o=a.x,l=a.z;H(a.x,a.z)<.2&&(a.x=r.x,a.z=r.z),this.humanKick(a,t,r.t,r.pw),a.x=o,a.z=l}else t.buf=null}contacts(t){if(this.ph!=="play")return;let e=this.b,n=this.P;for(let o of n)if(o.act==="slide"&&o.at>.08&&o.at<.72){let l=o.x+Math.sin(o.h)*.85,c=o.z+Math.cos(o.h)*.85,f=this.own>=0?n[this.own]:null;if(!o.sl.hit&&e.y<.6&&!this.hands&&H(e.x-l,e.z-c)<.8){o.sl.hit=!0,this.stats[o.team].tackles++;let h=o.h+(this.r()-.5)*.9,u=5+this.r()*4;this.own=-1,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,e.vx=Math.sin(h)*u,e.vz=Math.cos(h)*u,e.vy=.8,this.pathT=-1,o.noball=.5,this.ev("tackle",o.i),f&&(f.noball=.6,H(f.x-o.x,f.z-o.z)<1.5&&this.r()<.7&&(f.act="fall",f.at=0,f.busy=1.7))}for(let h of n)if(h.team!==o.team&&h.act!=="fall"&&h.act!=="jump"&&!o.sl.foul&&H(h.x-l,h.z-c)<.55){if(o.sl.hit){this.r()<.3&&(h.act="fall",h.at=0,h.busy=1.6),o.sl.foul=!0;continue}o.sl.foul=!0;let u=Math.abs(Ze(Math.atan2(o.x-h.x,o.z-h.z)-h.h));h.act="fall",h.at=0,h.busy=1.7,this.foul(o,h,.34+(u>2.1?.34:0)+Math.max(0,H(o.vx,o.vz)-7)*.1+At(H(h.x-e.x,h.z-e.z)-1,0,1.5)*.2);return}}if(this.own>=0){let o=n[this.own];if(this.hands||this.bodies(o,t))return;for(let l of n){if(l.team===o.team||l.busy>0||l.cool>0||l.act==="fall"||l.act==="slide")continue;let c=H(l.x-e.x,l.z-e.z),f=H(o.x-e.x,o.z-e.z),h=this.human(l.i);if(!(l.want||h&&c<.75||l.k===0)||c>(l.k===0?1.3:.98))continue;let d=Math.abs(Ze(Math.atan2(l.x-o.x,l.z-o.z)-o.h)),m=this.aiTeam(l.team)?this.diff(l.team).tackle:this.aiTeam(o.team)?.72:.62,v=this.human(o.i),g=this.aiTeam(l.team),p=(f-c)*1.1-.26+(d<1.1?.24:d<2?.02:-.5)+At(l.tk-.62,-.5,.4)*.5-(o.dr-.65)*.35+(m-.5)*.75+(H(o.vx,o.vz)>6?.06:0)-(v&&g?(1-this.diff(l.team).steal)*.5:0)+(this.r()-.5)*.16-(o.sk?.12:0),_=p>0;if(l.k===0)_=this.r()<.5/(g?this.diff(l.team).gk:1);else if(!_){let y=H(l.x-o.x,l.z-o.z);if(d>1.75&&y<.95&&(l.lunge>0?p<-.15:this.r()<.1*(1.4-l.tk))){o.act="fall",o.at=0,o.busy=1.6,this.foul(l,o,.3+(d>2.4?.15:0));return}if(l.lunge>0)l.lunge=0;else{l.cool=d>1.75?.55:p<-.2&&m>.3?.16:.8;continue}}if(_){if(this.stats[l.team].tackles++,this.ev("tackle",l.i),l.k===0&&this.keepBox(l)){this.catchBall(l);return}if(o.noball=.75,o.busy=.22,o.kick=null,this.lastK=null,this.off=null,l.act=l.act||"trap",l.at=0,c<.62)this.gainBall(l,!0),l.nx=.4;else{let y=l.h+(this.r()-.5)*.5;this.own=-1,this.last=l.team,this.lastP=l.i,e.vx=Math.sin(y)*4,e.vz=Math.cos(y)*4,this.rcv=l.i,this.lastK=null,this.pathT=-1}l.cool=.5;return}l.cool=this.aiTeam(l.team)?1.15+(1-m)*.8:.8}return}let s=H(e.vx,e.vy,e.vz),r=null,a=9;for(let o of n){if(o.noball>0||o.act==="fall"||o.act==="slide"||this.ph!=="play")continue;let l=H(o.x-e.x,o.z-e.z);if(o.k===0){if(this.save(o,l,s))return;continue}if(o.busy>0)continue;let c=o.i===this.rcv?.74:this.lastK&&!this.lastK.done&&this.last!==o.team?.56:.66;if(!(l>c+.2)){if(e.y<1.25&&l<c){if(this.last===o.team&&l>.5&&(e.vx-o.vx)*(o.x-e.x)+(e.vz-o.vz)*(o.z-e.z)>l*1.2&&!this.P.some(f=>f.team!==o.team&&H(f.x-e.x,f.z-e.z)<1.5))continue;l<a&&(a=l,r=o)}else if(e.y>=1.25&&e.y<2.6*o.jm&&!o.act&&l<.95){let f=9;for(let d of n)d.team!==o.team&&d.act!=="fall"&&(f=Math.min(f,H(d.x-o.x,d.z-o.z)));let h=o.x*this.dir[o.team];if(h>36&&Math.abs(o.z)<11&&(!this.human(o.i)||o.buf)||f<1.9||o.buf||h<-36&&e.vx*this.dir[o.team]<0){this.header(o);return}if(e.y<1.75&&l<.7){e.vx*=.2,e.vz*=.2,e.vy=Math.min(e.vy,-.5),this.ev("touch",o.i),this.gainBall(o);return}}}}if(r){let o=r,l=this.shot,c=this.last===o.team;if(s>19&&!(o.i===this.rcv&&c)){a<.5&&(!l||this.r()<.8)&&(e.vx*=-.25+(this.r()-.5)*.3,e.vz=e.vz*.3+(this.r()-.5)*7,e.vy=1+this.r()*3,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,l&&(l.done=!0,this.shot=null),this.pathT=-1,o.noball=.3,this.ev("block",o.i));return}if(!c&&this.lastK&&!this.lastK.done&&s>16.5){a<.45&&(e.vx=e.vx*.22+o.vx*.6,e.vz=e.vz*.22+o.vz*.6,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,o.noball=.12,this.rcv=-1,this.pathT=-1,this.ev("block",o.i));return}this.ev("touch",o.i),this.gainBall(o)}}bodies(t,e){let n=this.b,s=this.P,r=!1;for(let a of s){if(a.team===t.team||a.k===0||a.act==="fall"||a.act==="slide"||a.act==="jump")continue;let o=a.x-t.x,l=a.z-t.z,c=H(o,l);if(c>.98||c<.01)continue;let f=o/c,h=l/c,u=Math.abs(Ze(Math.atan2(o,l)-t.h)),d=(t.vx-a.vx)*f+(t.vz-a.vz)*h,m=H(a.x-n.x,a.z-n.z),v=H(t.x-n.x,t.z-n.z),g=u>2.15,p=Math.max(0,-(a.vx*f+a.vz*h));if(t.k&&c<.8&&m>.62&&m>v-.1&&(g?d>3.3&&p>4.6:d>6&&p>4.4&&p>d*.5))return t.act="fall",t.at=0,t.busy=1.6,this.foul(a,t,Math.min(.95,g?.3+(d-3.3)*.13:.42+(d-6)*.14)),!0;if(u<.55||!t.k)continue;r=!0;let _=this.human(a.i),y=this.human(t.i),M=(T,I)=>T&&H(T.x,T.z)>.3?Math.max(0,(T.x*f+T.z*h)*I)*.35:0,R=a.ph+a.stam*.2+M(_,-1)+(g?-.25:0),S=t.ph+t.stam*.2+M(y,1),x=R-S;t.bal-=e*At(1.9+x*3+Math.max(0,d)*.35,.15,4.5);let b=e*7*At(.6+x,.1,1.3),C=e*7*At(.6-x,.1,1.3);if(t.vx-=f*b,t.vz-=h*b,a.vx+=f*C,a.vz+=h*C,t.bal<=0)return t.bal=.7,t.busy=Math.max(t.busy,.28),t.noball=.5,t.kick=null,t.tc=null,this.own=-1,this.lastK=null,this.off=null,n.vx=t.vx*.7+f*.6,n.vz=t.vz*.7+h*.6,this.last=t.team,this.lastP=t.i,this.rcv=-1,this.pathT=-1,this.stats[a.team].tackles++,this.ev("duel",a.i),a.cool=0,!0}return r||(t.bal=Math.min(1,t.bal+e*.7)),!1}keepBox(t){let e=-this.dir[t.team]*dt;return Math.abs(t.x-e)<16.5&&Math.abs(t.z)<20}catchBall(t){if(this.gainBall(t),this.ph!=="play")return;this.hands=!0,t.act||(t.act="gkcatch",t.at=.1),t.kick=null,t.gain=this.t;let e=this.H.filter(n=>n.team===t.team);e.length&&!this.human(t.i)&&(e[0].c=t.i),this.ev("catch",t.i)}save(t,e,n){let s=this.b,r=this.shot,a=this.keepBox(t);if(e>3.2)return!1;let o=this.lastK&&this.lastK.team===t.team&&this.lastK.to===t.i&&this.lastK.type==="pass";if(t.act.startsWith("dive")||t.act==="high"){let l=t.dz||1,c=!1;if(t.act==="high")c=e<.75&&s.y<2.75;else{let u=1.56*(t.rch||1)*At((t.at-.02)/.36,0,1)*At(1.35-(t.at-.42)*.55,.75,1),d=(s.z-t.z)*l;c=Math.abs(s.x-t.x)<.55&&d>-.45&&d<u+.22&&s.y<2.55&&!(s.y>1.95&&d>1.55*(t.rch||1))&&t.at<1.2}if(!c||t.done===r&&r)return!1;r&&this.stats[t.team].saves++;let f=n<11+t.rf*6&&Math.abs(s.z-t.z)<1.5||t.act==="high"&&n<18+t.rf*5;if(r&&(t.done=r),f&&a)return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0;let h=this.dir[t.team];return s.vx=h*(Math.abs(s.z)>2.1?-4:3.5),s.vz=(t.dz||Math.sign(s.z)||1)*(5+n*.14),s.vy=1.6+s.y*.9,s.cur=0,this.last=t.team,this.lastP=t.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,t.noball=.7,this.pathT=-1,this.ev("save",t.i),this.ev("ooh",1),this.pens&&this.penEnd(!1),!0}if(t.noball>0||t.act==="fall"||e>(r&&r.d0<12&&s.y<1.7?.85+.3*t.rf:n>14?.8:1.05)||s.y>2.5)return!1;if(o||!a)return s.y<1&&this.gainBall(t),!0;if(r&&this.stats[t.team].saves++,n>21+t.rf*7||n>14&&e>.75){t.act||(t.act="gkcatch",t.at=0);{let l=Math.sign(s.z-t.z)||1;s.vx=this.dir[t.team]*3.5,s.vz=l*7.5,s.vy=2.2}return this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.off=null,t.noball=.4,this.pathT=-1,this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}header(t){let e=this.b,n=this.P,s=t,r=-1;for(let p of n)if(p.k&&p.noball<=0&&p.busy<=0&&!p.act&&H(p.x-e.x,p.z-e.z)<1.15){let _=p.jm+this.r()*.7+(p.star?.15:0)-H(p.x-e.x,p.z-e.z)*.4;_>r&&(r=_,s=p)}t=s,t.act="jump",t.at=.42,t.nod=1;let a=this.dir[t.team],o=t.x*a,l=H(dt-o,t.z);this.ev("head",t.i);let c=this.human(t.i),f=t.buf?"SFH".includes(t.buf.t):!0;if(this.off&&this.off.includes(t.i)){this.gainBall(t);return}if(this.lastK&&!this.lastK.done&&this.lastK.team===t.team&&(this.stats[t.team].ok++,this.asst=[t.i,this.lastK.by,this.t]),l<15&&Math.abs(t.z)<12&&f){let p=c&&H(c.x,c.z)>.3?At(c.z*1.2,-1,1):null;this.shoot(t,p,.4,!0),t.buf=null;return}let h=null,u=1e9,d=c&&H(c.x,c.z)>.3?Math.atan2(c.x,c.z):o<-25?Math.atan2(a,Math.sign(t.z)*.5):null;for(let p of n)if(p.team===t.team&&p!==t&&p.k){let _=H(p.x-t.x,p.z-t.z);if(_<4||_>18)continue;let y=d===null?0:Math.abs(Ze(Math.atan2(p.x-t.x,p.z-t.z)-d)),M=_*.2+y*6-(p.x-t.x)*a*.1;M<u&&(u=M,h=p)}let m,v;if(h&&!(o<-34))m=h.x+h.vx*.5,v=h.z+h.vz*.5;else{let p=d===null?Math.atan2(a,0):d;m=t.x+Math.sin(p)*14,v=t.z+Math.cos(p)*14,h=null}let g=H(m-e.x,v-e.z);this.launch(t,Ai(e,m+this.err(t,3),.2,v+this.err(t,3),.45+g*.035),"head",h?h.i:-1),this.rx=m,this.rz=v,t.busy=.4,t.buf=null}foul(t,e,n=.4){let s=this.dir[e.team],r=e.x*s,a=r>dt-16.5&&Math.abs(e.z)<20.16;this.stats[t.team].fouls++,t.fc++,this.ev("foul",t.i);let o=0;for(let h of this.P)h.team===t.team&&h!==t&&h.k&&!h.out&&h.x*s>r+.5&&Math.abs(h.z-e.z*.6)<18&&o++;let l=!o&&r>20&&Math.abs(e.z)<16&&Math.abs(e.z)<20&&this.own===e.i,c=!l&&o<2&&r>10&&this.own===e.i,f=n>1.12||l&&!a&&t.k&&r>27?"red":n+(t.fc>3?.3:0)+(c?.15:0)+(l?.5:0)>.7?"yellow":"";f==="yellow"&&t.yel?f="red2":f==="yellow"&&(t.yel=1),t.k===0&&f!=="yellow"&&(f=""),f&&this.ev(f,t.i),f.startsWith("red")&&(this.gone=t.i,this.reds[t.team]++),a?(this.ev("pen",e.team),this.dead("penalty",e.team,s*(dt-11),0,f?3.4:2.4)):this.dead("free",e.team,At(e.x,-dt+2,dt-2),At(e.z,-Ue+1,Ue-1),f?3.2:2.1)}setTick(t){let e=this.P[this.taker],n=this.b,s=this.kind,r=this.dir[e.team];for(let l of this.H){for(let c of l.q)l.c===e.i?!"WLKG".includes(c[1])&&!e.kick&&this.takeSet(e,l,"FH".includes(c[1])?"S":"OU".includes(c[1])?"P":c[1],"OU".includes(c[1])?Math.max(.6,c[2]||0):c[2]||0):s==="penalty"&&l.c===(1-e.team)*11?this.keep=Math.sign(l.z)||(this.r()<.5?-1:1):c[1]==="W"&&l.team!==e.team&&(l.c=this.nextFree(l));l.q.length=0,s==="penalty"&&l.team!==e.team&&l.c===(1-e.team)*11&&(l.kz=l.z)}s==="throw"&&(n.x=e.x+Math.sin(e.h)*.1,n.z=e.z+Math.cos(e.h)*.1,n.y=2.05,e.act="throwin",e.kick||(e.at=0));let a=this.human(e.i);if(a&&s!=="kickoff"&&!e.kick&&H(a.x,a.z)>.3&&s!=="penalty"){let l=Math.atan2(a.x,a.z);if(s==="throw"){let c=n.z>0?Math.PI:0;l=c+At(Ze(l-c),-1.2,1.2)}this.face(e,l,t,4),(s==="free"||s==="goalkick")&&(e.x=n.x-Math.sin(e.h)*1.8,e.z=n.z-Math.cos(e.h)*1.8)}let o=a?s==="penalty"?12:9:s==="kickoff"?1:s==="penalty"?2.2:1.3;if(!e.kick&&this.kt>o&&this.takeSet(e,null,"P",.3),e.kick){if(e.at+=t,e.kick.t-=t,s!=="throw"&&e.kick.run){let l=e.kick.run,c=At(1-e.kick.t/l,0,1),f=e.kick.ox,h=e.kick.oz,u=e.kick.a,d=oc[e.kick.act]||[0,.45],m=e.foot<0?1:-1,v=n.x-Math.sin(u)*d[1]-Math.cos(u)*d[0]*m,g=n.z-Math.cos(u)*d[1]+Math.sin(u)*d[0]*m;e.vx=(v-f)/l,e.vz=(g-h)/l,e.x=f+(v-f)*c,e.z=h+(g-h)*c,e.h=u,e.kick.t<Pr[e.kick.act]&&!e.act&&(e.act=e.kick.act+(e.foot<0?"M":""),e.at=Pr[e.kick.act]-e.kick.t)}if(e.kick.t<=0){let l=e.kick.fn;e.kick=null,this.ph="play",this.pt=0,this.kind0=s,this.own=e.i,this.mk=0,e.busy=.3,e.wx=e.wz=0,l(),s!=="penalty"&&(this.kind="open")}}}nextFree(t){let e=this.b;return this.P.filter(s=>s.team===t.team&&s.k&&!this.human(s.i)).sort((s,r)=>H(s.x-e.x,s.z-e.z)-H(r.x-e.x,r.z-e.z))[0].i}takeSet(t,e,n,s){let r=this.kind,a=this.b,o=this.dir[t.team],l=e?H(e.x,e.z):0,c=l>.25?Math.atan2(e.x,e.z):t.h,f="pass",h,u=c,d=0;this.passBy=e?e.id:void 0;let m=(g,p)=>this.pick(t,c,g,p),v=()=>{let g=null,p=1e9;for(let _ of this.P)if(_.team===t.team&&_!==t&&_.k){let y=9;for(let S of this.P)S.team!==t.team&&(y=Math.min(y,H(S.x-_.x,S.z-_.z)));let M=H(_.x-t.x,_.z-t.z);if(M<4)continue;let R=M-y*2.2-(_.x-t.x)*o*.15+(this.human(_.i)?-2:0);R<p&&(p=R,g=_)}return g};if(r==="kickoff"){let g=this.P[t.team*11+(this.H.filter(_=>_.team===t.team).length>1?8:10)];g.out&&(g=v());let p=e&&l>.3&&m(12)||g;u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,8)}else if(r==="throw"){let g=(e&&l>.3?m(8+s*18):null)||v(),p=g?g.x+g.vx*.5:t.x+o*8,_=g?g.z+g.vz*.5:t.z*.7;t.h=Math.atan2(p-t.x,_-t.z),t.at=0,t.kick={t:Pr.throwin,fn:()=>{let y=Math.min(26,H(p-a.x,_-a.z));this.launch(t,Ai(a,p,.35,_,.45+y*.035),"throw",g?g.i:-1),this.rx=p,this.rz=_}},t.act="throwin";return}else if(r==="penalty"){let g=!e,p=g?(this.r()<.5?-1:1)*(.55+this.r()*.45):l>.2?At(e.z*1.25,-1,1):0,_=g?.3+this.r()*.4:s;f="shot",u=Math.atan2(o*11,p*2.4),h=()=>this.penShot(t,p,_,g)}else if(r==="corner"){f="drive";let p=e&&l>.3&&n==="P"&&s<.15?v():null;if(p)u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,8),f="pass";else{let _=e&&l>.3?At(-Math.sign(a.z)*0+e.z*6,-7,7):(this.r()-.5)*9,y=this.P.filter(x=>x.team===t.team&&x!==t&&x.x*o>33&&Math.abs(x.z)<12).sort((x,b)=>Math.abs(x.z-_)-Math.abs(b.z-_)),M=y[0],R=o*(dt-6.5-this.r()*3),S=M?M.z*.8:_;u=Math.atan2(R-a.x,S-a.z),h=()=>{let x=H(R-a.x,S-a.z),b=this.err(t,2);this.launch(t,Ai(a,R+b,1.8,S+b,.65+x*.028,Math.sign(a.z)*o*.12),"cross",M?M.i:-1),this.rx=R,this.rz=S,M&&(M.run=1)}}}else{let g=H(o*dt-a.x,a.z);if(e&&n==="S"&&g<36||!e&&r==="free"&&g<27&&this.r()<.75){f="shot",u=Math.atan2(o*dt-a.x,-a.z);let _=e&&l>.25?At(e.z*1.25,-1,1):null,y=e?s:.5+this.r()*.2;h=()=>{this.own=t.i,this.freeShot(t,_,y)}}else{let _=r==="goalkick"?e?s>.3:this.r()<.5:s>.5,y=(e&&l>.3?m(10+s*34,_):null)||_&&this.P.filter(M=>M.team===t.team&&[9,6,7,5].includes(M.k)&&!M.out)[Math.floor(this.r()*3)]||v();f=_?"drive":"pass",u=Math.atan2(y.x-a.x,y.z-a.z),h=()=>{if(_){let M=H(y.x-a.x,y.z-a.z);this.launch(t,Ai(a,y.x,.3,y.z,.62+M*.032),"loft",y.i)}else this.rollTo(t,y.x,y.z,y.i,8);this.rx=y.x,this.rz=y.z}}}d=r==="kickoff"?.32:r==="penalty"?.85:.62,t.act="",t.kick={t:d,run:d,act:f,fn:h,ox:t.x,oz:t.z,a:u}}freeShot(t,e,n){let s=this.b,r=this.dir[t.team],a=this.P[(1-t.team)*11];e===null&&(e=s.z>0?-.8:.8);let o=this.aiTeam(t.team),l=(o?this.diff(t.team).shot:.9)*(1.6-t.sh),c=()=>(this.r()+this.r()+this.r()-1.5)/1.5,f=H(r*dt-s.x,s.z),h=e*(si-.55)+c()*1.1*l*f/22,u=1+n*1.35+c()*.55*l*f/22+Math.max(0,n-.85)*6,d=this.duoOn&&!o&&this.duo>=1,m=f/(20+n*5)+.12,v=Ai(s,r*dt,u,h,m,(h>0?1:-1)*r*.42);this.stats[t.team].shots++,this.launch(t,v,"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:h,y:u,on:Math.abs(h)<si&&u<Cr,duo:d,done:!1,d0:f,scr:1},this.shot.on&&this.stats[t.team].on++}penShot(t,e,n,s){let r=this.b,a=this.dir[t.team],o=this.P[(1-t.team)*11],l=()=>(this.r()+this.r()+this.r()-1.5)/1.5,c=(s?this.diff(t.team).shot:.85)*(1.6-t.sh),f=e*(si-.5)+l()*.55*c*(1+n),h=.25+n*1.55+l()*.35*c+Math.max(0,n-.8)*7,u=19+n*9;this.launch(t,Ai(r,a*dt,Math.max(.12,h),f,H(a*dt-r.x,f-r.z)/u),"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:f,y:h,on:Math.abs(f)<si&&h<Cr,done:!1,react:9,e:0},this.pens||(this.stats[t.team].shots++,this.shot.on&&this.stats[t.team].on++);let d=this.human(o.i),m=this.keep;if(d&&!m&&(m=Math.abs(d.kz||0)>.3?Math.sign(d.kz):0),!d){let v=this.aiTeam(o.team)?this.diff(o.team).gk:1;m=this.r()<.52/v?Math.sign(f):this.r()<.2?0:-Math.sign(f)}if(o.dvx=o.dvz=0,m){let v=11/u,g=Math.sign(f)===m;this.dive(o,m*(g?Math.max(1.2,Math.min(2.6,Math.abs(f)+(this.r()-.5)*.8)):2.2),Math.max(.3,v),h),o.at=0}this.keep=null}penMove(t){for(let s of this.P)this.anim1(s,s.i===this.taker?0:t),s.i!==this.taker&&(s.vx=s.vz=0);let e=this.P[(1-this.setTeam)*11],n=this.human(e.i);e.z=At(e.z+(n?At(n.z,-1,1)*.9:Math.sin(this.t*2.2)*.5)*t,-1,1),e.vz=0}startPens(){this.pens={s:[[],[]],n:0,turn:this.r()<.5?0:1,order:[0,0],over:0},this.dir=[1,1],this.ev("pens",0),this.ph="wait",this.pt=0,this.nextPen()}nextPen(){let t=this.pens,e=t.turn,n=[9,8,10,6,7,5,4,1,3,2],r=this.H.filter(o=>o.team===e).map(o=>this.capOf(o)),a=[...r,...n.filter(o=>!r.includes(o))].filter(o=>!this.P[e*11+o].out);t.tk=e*11+a[t.order[e]%a.length],this.inNet=0,this.dir=e===0?[1,-1]:[-1,1],e===1&&(this.dir=[-1,1]);for(let o of this.P)o.done=null;this.setup("penalty",e,this.dir[e]*(dt-11),0)}penEnd(t){let e=this.pens;if(!e||e.wait)return;e.wait=2.6,e.res=t,e.s[e.turn].push(t),e.order[e.turn]++,this.ev(t?"pgoal":"pmiss",e.turn);let n=this.P[this.taker];t?(n.act="win",n.at=0):(n.act="sad",n.at=0),this.shot=null}penWatch(t){let e=this.pens;if(!e.wait&&this.pt>3.2&&this.penEnd(!1),e.wait&&(e.wait-=t,e.wait<=0)){e.wait=0;let n=e.s[0],s=e.s[1],r=n.filter(f=>f).length,a=s.filter(f=>f).length,o=Math.max(0,5-n.length),l=Math.max(0,5-s.length),c=r>a+l||a>r+o;if(n.length>=5&&s.length>=5&&(c=n.length===s.length&&r!==a),c){this.finish();return}e.turn=1-e.turn,this.nextPen()}}},Dr=117;function pc(i){let t=new Float32Array(Dr);for(let n=0;n<22;n++){let s=i.P[n],r=n*5;t[r]=s.x,t[r+1]=s.z,t[r+2]=s.h,t[r+3]=Lr.indexOf(s.act),t[r+4]=s.at}let e=110;return t[e]=i.b.x,t[e+1]=i.b.y,t[e+2]=i.b.z,t[e+3]=i.own,t[e+4]=i.hands?1:0,t[e+5]=i.t,t[e+6]=i.own>=0&&!i.hands&&i.P[i.own].gp||0,t}function ks(i){return{t:i.t,ph:i.ph,pt:i.pt,k:i.kind,tk:i.taker,st:i.setTeam,sc:i.score,cl:i.clock,hn:i.halfN,dir:i.dir,po:i.poss,own:i.own,hands:i.hands,rcv:i.rcv,H:i.H.map(t=>[t.id,t.c,Math.round(i.P[t.c].stam*100),t.aim===void 0?-1:t.aim,t.gz===null||t.gz===void 0?-9:Math.round(t.gz*100)/100,Math.round((t.gs||0)*100)/100,t.auto?1:0]),tg:i.own<0&&i.lastK&&i.rcv>=0&&(i.lastK.type==="loft"||i.lastK.type==="cross")&&i.b.y>.3?[Math.round(i.rx*10)/10,Math.round(i.rz*10)/10,i.lastK.team]:0,ev:i.evs,duo:i.duo,dOn:i.duoOn,dfx:i.duoFx>0,scr:i.scorer,sct:i.scorT,og:i.og,as:i.assist,G:i.goals,S:i.stats,L:{w:i.P.map(t=>t.who),f:i.P.map(t=>Math.round(t.fit*20)*5),y:i.P.map(t=>t.out?2:t.yel?1:0),n:i.subs,u:i.sq.map(t=>t.map(e=>e.used?1:0).join("")),p:i.pend,tac:i.tac,fm:i.frm,r:i.reds},pens:i.pens&&{s:i.pens.s,turn:i.pens.turn,wait:i.pens.wait>0},net:i.inNet||0,bv:[i.b.vx,i.b.vy,i.b.vz]}}var Qu=0,Wc=1,tf=2;var ta=1,ef=2,ur=3,ns=0,mn=1,Ee=2,Ui=0,fr=1,is=2,Xc=3,qc=4,Go=5;var ws=100,nf=101,sf=102,rf=103,af=104,of=200,ea=201,lf=202,cf=203,$c=204,Yc=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,xf=213,vf=214,ho=0,uo=1,fo=2,tr=3,po=4,mo=5,go=6,xo=7,Kc=0,_f=1,yf=2,gi=0,Zc=1,Jc=2,jc=3,Qc=4,th=5,eh=6,nh=7;var ih=300,Fi=301,ss=302,na=303,ia=304,xs=1e3,oi=1001,vo=1002,De=1003,Vo=1004;var sh=1005;var tn=1006,Mf=1007;var ki=1008;var On=1009,rh=1010,ah=1011,dr=1012,Wo=1013,ti=1014,In=1015,ei=1016,Xo=1017,qo=1018,Ts=1020,oh=35902,lh=35899,ch=1021,hh=1022,Bn=1023,ci=1026,xi=1027,uh=1028,$o=1029,rs=1030,Yo=1031;var Ko=1033,sa=33776,ra=33777,aa=33778,oa=33779,Zo=35840,Jo=35841,jo=35842,Qo=35843,tl=36196,el=37492,nl=37496,il=37488,sl=37489,la=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,vl=37820,_l=37821,yl=36492,Ml=36494,bl=36495,Sl=36283,wl=36284,ca=36285,Tl=36286;var kr=2300,_o=2301,oo=2302,kc=2303,Oc=2400,Bc=2401,Hc=2402;var bf=3200;var fh=0,Sf=1,Oi="",ln="srgb",vs="srgb-linear",Or="linear",Te="srgb";var lo=7680;var wf=519,Tf=512,Ef=513,Af=514,dh=515,Rf=516,Cf=517,ph=518,mh=519,gh=35044,El=35048;var bn="300 es",Vn=2e3,Br=2001;function Rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cp.Float16Array=Float16Array);function Pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=er("canvas");return i.style.display="block",i}var Au={},nr=null;function Hr(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function If(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=If(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=If(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in Au||(Au[t]=!0,$t(...i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Df={[ho]:ho,[fo]:go,[po]:po,[tr]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:tr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,yo=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Ip(i,t){return(i%t+t)%t}function gc(i,t,e){return(1-e)*i+e*t}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var Jt=Mh,ui=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||l!==u||c!==d||f!==m){let g=l*u+c*d+f*m+h*v;g<0&&(u=-u,d=-d,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);p=Math.sin(p*_)/y,o=Math.sin(o*_)/y,l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+v*o}else{l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+v*o;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*h+l*d-c*u,t[e+1]=l*m+f*u+c*h-o*d,t[e+2]=c*m+f*d+o*u-l*h,t[e+3]=f*m-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bh=class bh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bh.prototype.isVector3=!0;var G=bh,xc=new G,Ru=new ui,Sh=class Sh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],y=s[4],M=s[7],R=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*g+o*y+l*S,r[6]=a*p+o*M+l*x,r[1]=c*v+f*_+h*R,r[4]=c*g+f*y+h*S,r[7]=c*p+f*M+h*x,r[2]=u*v+d*_+m*R,r[5]=u*g+d*y+m*S,r[8]=u*p+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,m=e*h+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(s*c-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var Yt=Sh,vc=new Yt,Cu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var me=Lp();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=er("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,_s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Np=0,yc=new G,dn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=tn,a=ki,o=Bn,l=On,c=i.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Es(),this.name="",this.source=new _s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ih;dn.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,R=(p+1)/2,S=(f+u)/4,x=(h+v)/4,b=(m+g)/4;return y>M&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var Me=wh,bo=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ho=class Ho{constructor(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g)}set(t,e,n,s,r,a,o,l,c,f,h,u,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=v-u*h,e[8]=m*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+m,e[10]=u-v*h}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Up)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),qi.crossVectors(n,zn),qi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),qi.crossVectors(n,zn)),qi.normalize(),Ua.crossVectors(zn,qi),s[0]=qi.x,s[4]=Ua.x,s[8]=zn.x,s[1]=qi.y,s[5]=Ua.y,s[9]=zn.y,s[2]=qi.z,s[6]=Ua.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],M=n[11],R=n[15],S=s[0],x=s[4],b=s[8],C=s[12],T=s[1],I=s[5],N=s[9],L=s[13],z=s[2],k=s[6],V=s[10],U=s[14],tt=s[3],q=s[7],Y=s[11],it=s[15];return r[0]=a*S+o*T+l*z+c*tt,r[4]=a*x+o*I+l*k+c*q,r[8]=a*b+o*N+l*V+c*Y,r[12]=a*C+o*L+l*U+c*it,r[1]=f*S+h*T+u*z+d*tt,r[5]=f*x+h*I+u*k+d*q,r[9]=f*b+h*N+u*V+d*Y,r[13]=f*C+h*L+u*U+d*it,r[2]=m*S+v*T+g*z+p*tt,r[6]=m*x+v*I+g*k+p*q,r[10]=m*b+v*N+g*V+p*Y,r[14]=m*C+v*L+g*U+p*it,r[3]=_*S+y*T+M*z+R*tt,r[7]=_*x+y*I+M*k+R*q,r[11]=_*b+y*N+M*V+R*Y,r[15]=_*C+y*L+M*U+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15],_=l*d-c*u,y=o*d-c*h,M=o*u-l*h,R=a*d-c*f,S=a*u-l*f,x=a*h-o*f;return e*(v*_-g*y+p*M)-n*(m*_-g*R+p*S)+s*(m*y-v*R+p*x)-r*(m*M-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=e*o-n*a,y=e*l-s*a,M=e*c-r*a,R=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=f*v-h*m,C=f*g-u*m,T=f*p-d*m,I=h*g-u*v,N=h*p-d*v,L=u*p-d*g,z=_*L-y*N+M*I+R*T-S*C+x*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*L-l*N+c*I)*k,t[1]=(s*N-n*L-r*I)*k,t[2]=(v*x-g*S+p*R)*k,t[3]=(u*S-h*x-d*R)*k,t[4]=(l*T-a*L-c*C)*k,t[5]=(e*L-s*T+r*C)*k,t[6]=(g*M-m*x-p*y)*k,t[7]=(f*x-u*M+d*y)*k,t[8]=(a*N-o*T+c*b)*k,t[9]=(n*T-e*N-r*b)*k,t[10]=(m*S-v*M+p*_)*k,t[11]=(h*M-f*S-d*_)*k,t[12]=(o*C-a*I-l*b)*k,t[13]=(e*I-n*C+s*b)*k,t[14]=(v*y-m*R-g*_)*k,t[15]=(f*R-h*y+u*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,m=r*h,v=a*f,g=a*h,p=o*h,_=l*c,y=l*f,M=l*h,R=n.x,S=n.y,x=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+M)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(u+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*x,s[9]=(g-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,f=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Vn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Br)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Vn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Br)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ho.prototype.isMatrix4=!0;var Xe=Ho,Bs=new G,Yn=new Xe,zp=new G(0,0,0),Up=new G(1,1,1),qi=new G,Ua=new G,zn=new G,Iu=new Xe,Lu=new ui,Zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,Du=new G,Hs=new ui,Ri=new Xe,Fa=new G,Nr=new G,kp=new G,Op=new ui,Nu=new G(1,0,0),zu=new G(0,1,0),Uu=new G(0,0,1),Fu={type:"added"},Bp={type:"removed"},Gs={type:"childadded",child:null},Mc={type:"childremoved",child:null},bc=!0,Sc=!0,fi=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Zi,n=new ui,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Yt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Nr,Fa,this.up):Ri.lookAt(Fa,Nr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};fi.DEFAULT_UP=new G(0,1,0);var Qn=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Ip(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return me.workingToColorSpace(yn.copy(this),t),Math.round(ue(yn.r*255,0,255))*65536+Math.round(ue(yn.g*255,0,255))*256+Math.round(ue(yn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=ln){me.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(fs),Kn.s===0&&(Kn.h=fs.h),fs.s===0&&(fs.h=Kn.h);let n=gc(Kn.h,fs.h,e),s=gc(Kn.s,fs.s,e),r=gc(Kn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new fe;fe.NAMES=Uf;var Ji=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new G,Ci=new G,Tc=new G,Pi=new G,Vs=new G,Ws=new G,ku=new G,Ec=new G,Ac=new G,Rc=new G,Cc=new Me,Pc=new Me,Ic=new Me,Wr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),Ci.subVectors(n,e),Tc.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Ci),l=Zn.dot(Tc),c=Ci.dot(Ci),f=Ci.dot(Tc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),Ci.subVectors(t,e),Zn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Zn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Ws.subVectors(r,n),Ec.subVectors(t,n);let l=Vs.dot(Ec),c=Ws.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let f=Vs.dot(Ac),h=Ws.dot(Ac);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Vs,a);Rc.subVectors(t,r);let d=Vs.dot(Rc),m=Ws.dot(Rc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ws,o);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return ku.subVectors(r,s),o=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(ku,o);let p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),Oa.subVectors(this.max,zr),Xs.subVectors(t.a,zr),qs.subVectors(t.b,zr),$s.subVectors(t.c,zr),!Lc(Gp,Xs,qs,$s,Oa)))return!1;$i.subVectors(qs,Xs),Yi.subVectors($s,qs),ds.subVectors(Xs,$s);let e=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return Lc(e,Xs,qs,$s,Oa)?(Ba.crossVectors($i,Yi),e=[Ba.x,Ba.y,Ba.z],Lc(e,Xs,qs,$s,Oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new G,new G,new G,new G,new G,new G,new G,new G],Jn=new G,ka=new ji,Xs=new G,qs=new G,$s=new G,$i=new G,Yi=new G,ds=new G,zr=new G,Oa=new G,Ba=new G,ps=new G,Gp=[1,0,0,0,1,0,0,0,1];function Lc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),f=n.dot(ps);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Je=new G,Ha=new Jt,Vp=0,qe=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.array)}};var Xr=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new ji,Ur=new G,Dc=new G,sr=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Dc)),this.expandByPoint(Ur.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,Gn=new Xe,Nc=new fi,Ys=new G,Un=new ji,Fr=new ji,ri=new G,Ga=new G,Va=new G,Oe=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,Un.min),Va.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ga.addVectors(Un.min,Fr.min),Va.addVectors(Un.max,Fr.max),Un.expandByPoint(Ga),Un.expandByPoint(Va)):(Un.expandByPoint(Fr.min),Un.expandByPoint(Fr.max))}Un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ri.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),ri.add(Ys)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,l[C]=new G;let f=new G,h=new G,u=new G,d=new Jt,m=new Jt,v=new Jt,g=new G,p=new G;function _(C,T,I){c[C]=c[T]=c[I]=1,f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,T),v.fromBufferAttribute(r,I),h.sub(f),u.sub(f),m.sub(d),v.sub(d);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(N),o[C].add(g),o[T].add(g),o[I].add(g),l[C].add(p),l[T].add(p),l[I].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,T=y.length;C<T;++C){let I=y[C],N=I.start,L=I.count;for(let z=N,k=Math.min(t.count,N+L);z<k;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new G,R=new G,S=new G,x=new G;function b(C){S.fromBufferAttribute(s,C),x.copy(S);let T=o[C];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),R.crossVectors(x,T);let N=R.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,T=n.count;C<T;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,h=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new qe(u,f,h)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ou(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new G,Fn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.data.array)}},zc=new G,qp=new G,$p=new Yt,jn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yp=0,ys=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=fr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Yc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new G,Uc=new G,Wa=new G,Xa=new G,wo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),f=Math.abs(1-a*a),h,u,d,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Uc).addScaledVector(Wa,u),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,p=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),R=Math.abs(c),S=Math.abs(f),x,b,C,T,I,N,L,z,k,V,U,tt;if(M>=R&&M>=S?(C=l,N=h,k=m,tt=p,l>=0?(x=c,b=f,T=u,I=d,L=v,z=g,V=_,U=y):(x=f,b=c,T=d,I=u,L=g,z=v,V=y,U=_)):R>=S?(C=c,N=u,k=v,tt=_,c>=0?(x=f,b=l,T=d,I=h,L=g,z=m,V=y,U=p):(x=l,b=f,T=h,I=d,L=m,z=g,V=p,U=y)):(C=f,N=d,k=g,tt=y,f>=0?(x=l,b=c,T=h,I=u,L=m,z=v,V=p,U=_):(x=c,b=l,T=u,I=h,L=v,z=m,V=_,U=p)),C===0)return null;let q=x/C,Y=b/C,it=1/C,ct=T-q*N,Lt=I-Y*N,J=L-q*k,mt=z-Y*k,Mt=V-q*tt,Ct=U-Y*tt,xt=Mt*mt-Ct*J,Bt=ct*Ct-Lt*Mt,Ae=J*Lt-mt*ct;if(s){if(xt<0||Bt<0||Ae<0)return null}else if((xt<0||Bt<0||Ae<0)&&(xt>0||Bt>0||Ae>0))return null;let gt=xt+Bt+Ae;if(gt===0)return null;let Ut=it*(xt*N+Bt*k+Ae*tt);return(gt>0?Ut<0:Ut>0)?null:this.at(Ut/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new Xe,ms=new wo,qa=new sr,Hu=new G,$a=new G,Ya=new G,Ka=new G,Gu=new G,Vu=new G,Wu=new G,Za=new Jt,Ja=new Jt,ja=new Jt,Fc=new Me,Qa=new Me,Xu=new G,to=new G,de=class extends fi{constructor(t=new Oe,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qa.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Fc.fromBufferAttribute(a[c],e),o?Qa.addScaledVector(Fc,h):Qa.addScaledVector(Fc.sub(n),h))}n.add(Qa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(qa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(qa,Hu)===null||ms.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=y;M<R;M+=3){let S=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=eo(this,p,t,n,c,f,h,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=eo(this,a,t,n,c,f,h,_,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=y;M<R;M+=3){let S=M,x=M+1,b=M+2;s=eo(this,p,t,n,c,f,h,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,y=g+1,M=g+2;s=eo(this,a,t,n,c,f,h,_,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Kp(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",l,Ya),i.getVertexAttribute("position",c,Ka);let f=Kp(i,t,e,n,$a,Ya,Ka,Xu);if(f){let h=new G;Wr.getBarycoord(Xu,$a,Ya,Ka,h),s&&(i.getVertexAttribute("uv",o,Za),i.getVertexAttribute("uv",l,Ja),i.getVertexAttribute("uv",c,ja),f.uv=new Jt().addScaledVector(Za,h.x).addScaledVector(Ja,h.y).addScaledVector(ja,h.z)),r&&(i.getVertexAttribute("uv1",o,Za),i.getVertexAttribute("uv1",l,Ja),i.getVertexAttribute("uv1",c,ja),f.uv1=new Jt().addScaledVector(Za,h.x).addScaledVector(Ja,h.y).addScaledVector(ja,h.z)),a&&(i.getVertexAttribute("normal",o,Gu),i.getVertexAttribute("normal",l,Vu),i.getVertexAttribute("normal",c,Wu),f.normal=new G().addScaledVector(Gu,h.x).addScaledVector(Vu,h.y).addScaledVector(Wu,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Wr.getNormal($a,Ya,Ka,u.normal),f.face=u,f.barycoord=h}return f}var rr=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,f=De,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var gs=new sr,Zp=new Jt(.5,.5),no=new G,Ms=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],y=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,d-f,p-m,R-_).normalize(),s[1].setComponents(c+a,d+f,p+m,R+_).normalize(),s[2].setComponents(c+o,d+h,p+v,R+y).normalize(),s[3].setComponents(c-o,d-h,p-v,R-y).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,p-g,R-M).normalize();else if(s[4].setComponents(c-l,d-u,p-g,R-M).normalize(),e===Vn)s[5].setComponents(c+l,d+u,p+g,R+M).normalize();else if(e===Br)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Zp.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new Xe,To=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $r=class extends dn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=De,this.minFilter=De,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this}};var Yr=class extends dn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends dn{constructor(t,e,n=ti,s,r,a,o=De,l=De,c,f=ci,h=1){if(f!==ci&&f!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends zi{constructor(t,e=ti,n=Fi,s,r,a=De,o=De,l,c=ci){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ar=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(h,2));function m(v,g,p,_,y,M,R,S,x,b,C){let T=M/x,I=R/b,N=M/2,L=R/2,z=S/2,k=x+1,V=b+1,U=0,tt=0,q=new G;for(let Y=0;Y<V;Y++){let it=Y*I-L;for(let ct=0;ct<k;ct++){let Lt=ct*T-N;q[v]=Lt*_,q[g]=it*y,q[p]=z,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[p]=S>0?1:-1,f.push(q.x,q.y,q.z),h.push(ct/x),h.push(1-Y/b),U+=1}}for(let Y=0;Y<b;Y++)for(let it=0;it<x;it++){let ct=u+it+k*Y,Lt=u+it+k*(Y+1),J=u+(it+1)+k*(Y+1),mt=u+(it+1)+k*Y;l.push(ct,Lt,mt),l.push(Lt,J,mt),tt+=6}o.addGroup(d,tt,C),d+=tt,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var or=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,v=[],g=n/2,p=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function _(){let M=new G,R=new G,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let C=[],T=b/r,I=T*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,z=L*l+o,k=Math.sin(z),V=Math.cos(z);R.x=I*k,R.y=-T*n+g,R.z=I*V,h.push(R.x,R.y,R.z),M.set(k,x,V).normalize(),u.push(M.x,M.y,M.z),d.push(L,1-T),C.push(m++)}v.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let T=v[C][b],I=v[C+1][b],N=v[C+1][b+1],L=v[C][b+1];(t>0||C!==0)&&(f.push(T,I,L),S+=3),(e>0||C!==r-1)&&(f.push(I,N,L),S+=3)}c.addGroup(p,S,0),p+=S}function y(M){let R=m,S=new Jt,x=new G,b=0,C=M===!0?t:e,T=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let z=N/s*l+o,k=Math.cos(z),V=Math.sin(z);x.x=C*V,x.y=g*T,x.z=C*k,h.push(x.x,x.y,x.z),u.push(0,T,0),S.x=k*.5+.5,S.y=V*.5*T+.5,d.push(S.x,S.y),m++}for(let N=0;N<s;N++){let L=R+N,z=I+N;M===!0?f.push(z,z+1,L):f.push(z+1,z,L),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jr=class i extends Oe{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,h=new G,u=new Jt,d=new G,m=new G,v=new G,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let y=n+_*f*s,M=Math.sin(y),R=Math.cos(y);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*M,h.y=t[S].y,h.z=t[S].x*R,a.push(h.x,h.y,h.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*M,b=l[3*S+1],C=l[3*S+0]*R;c.push(x,b,C)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,R=M,S=M+t.length,x=M+t.length+1,b=M+1;r.push(R,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){let _=p*u-a;for(let y=0;y<c;y++){let M=y*h-r;m.push(M,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+c*p,M=_+c*(p+1),R=_+1+c*(p+1),S=_+1+c*p;d.push(y,M,S),d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var lr=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new G,u=new G,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,M=a+y*o,R=t*Math.cos(M),S=Math.sqrt(t*t-R*R),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,T=s+C*r;h.x=-S*Math.cos(T),h.y=R,h.z=S*Math.sin(T),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(C+x,1-y),_.push(c++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=f[p][_+1],M=f[p][_],R=f[p+1][_],S=f[p+1][_+1];(p!==0||a>0)&&d.push(y,M,S),(p!==n-1||l<Math.PI)&&d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($u(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function $u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Ff={clone:As,merge:Sn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ao=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ro=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,o=2*e-n;break;case Hc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:a=t,l=2*n-e;break;case Hc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,y=(-1-d)*g+(1.5+d)*v+.5*m,M=d*g-d*v;for(let R=0;R!==o;++R)r[R]=p*a[f+R]+_*a[c+R]+y*a[l+R]+M*a[h+R];return r}},Po=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},Io=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lo=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],p=d*u+m*2,_=h[p],y=h[p+1],M=t*u+m*2,R=f[M],S=f[M+1],x=em(n,e,_,R,s);r[m]=kf(x,v,y,S,g)}return r}};function kf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function em(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let v=e[h+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=_o;var ts=class extends kn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=kr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="color";var No=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="number";var zo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends kn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=kr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Zu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Fo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Fo,cr=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,ko=class extends cr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Zs.get(a);h===void 0&&(h=[],Zs.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=er("img");function l(){f(),e&&e(this);let h=Zs.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Zs.delete(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),co.remove(`image:${t}`);let u=Zs.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(h)}Zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ss=class extends cr{constructor(t){super(t)}load(t,e,n,s){let r=new dn,a=new ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var so=new G,ro=new ui,ai=new G,Qr=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(so,ro,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new G,Ju=new Jt,ju=new Jt,Mn=class extends Qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,ju),e.subVectors(ju,Ju)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oo=class extends Qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mi=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Js=-90,js=1,hr=class extends fi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Js,js,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Js,js,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Js,js,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Js,js,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Js,js,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Js,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bo=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",nm=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",im="[^"+vh.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",_h),rm=/(WCOD+)?/.source.replace("WCOD",im),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),lm=new RegExp("^"+sm+rm+am+om+"$"),cm=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=lm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(n)||ao.includes(e.objectIndex)||ao.includes(s)||ao.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Gc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);var Th=class Th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Th.prototype.isMatrix2=!0;var Vc=Th;function yh(i,t,e,n){let s=hm(n);switch(e){case ch:return i*t;case uh:return i*t/s.components*s.byteLength;case $o:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case jo:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:case la:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yl:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(i){switch(i){case On:case rh:return{byteLength:1,components:1};case dr:case ah:case ei:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case ti:case Wo:case In:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function od(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fm(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,h),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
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
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,kg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Em,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:zm,common:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:km,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:Hm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:s0,envmap_vertex:Ym,fog_vertex:Km,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:_0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:E0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:K0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:_g,distance_vert:yg,distance_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:zg,meshphysical_vert:Ug,meshphysical_frag:Fg,meshtoon_vert:kg,meshtoon_frag:Og,points_vert:Bg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Xg},fa=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ui});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=tn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new de(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new fa(i,{minFilter:ki,generateMipmaps:t,type:ei,colorSpace:vs,depthBuffer:e})}function mr(i,t,e){return new Be({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:mn,blending:Ui,depthTest:!1,depthWrite:!1})}function Bf(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qg=256,Gf=256,$g=512,Rh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),qg),o=Math.min(2*a,Gf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ll(a,!1,!1),n.texture.minFilter=tn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yg());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),Gf),$g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yg(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},_i={basic:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Sn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Sn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new fe(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Sn([wt.points,wt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Sn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Sn([wt.common,wt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Sn([wt.sprite,wt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Sn([wt.common,wt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Sn([wt.lights,wt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};_i.physical={uniforms:Sn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Cl={r:0,b:0,g:0},Kg=new Xe,ld=new Yt;ld.set(-1,0,0,0,1,0,0,0,1);function Zg(i,t,e,n,s,r){let a=new fe(0),o=s===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,m=null;function v(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Fi||x===ss||x===na||x===ia)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let b=R.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Rh(i)),x.renderTarget=m.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(R){let S=!1,x=v(R);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new de(new ar(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:As(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=me.getTransfer(x.colorSpace)!==Te,(f!==x||h!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new de(new Pn(2,2),new Be({name:"BackgroundMaterial",uniforms:As(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function y(R,S){R.getRGB(Cl,xh(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,y(a,o)},render:p,addToRenderList:_,dispose:M}}function Jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,N,L,z,k){let V=!1,U=h(I,z,L,N);r!==U&&(r=U,c(r.object)),V=d(I,z,L,k),V&&m(I,z,L,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(I,N,L,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function h(I,N,L,z){let k=z.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let U=I.isInstancedMesh===!0?I.id:0,tt=V[U];tt===void 0&&(tt={},V[U]=tt);let q=tt[L.id];q===void 0&&(q={},tt[L.id]=q);let Y=q[k];return Y===void 0&&(Y=u(l()),q[k]=Y),Y}function u(I){let N=[],L=[],z=[];for(let k=0;k<e;k++)N[k]=0,L[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:z,object:I,attributes:{},index:null}}function d(I,N,L,z){let k=r.attributes,V=N.attributes,U=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let it=k[q],ct=V[q];if(ct===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor)),it===void 0||it.attribute!==ct||ct&&it.data!==ct.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function m(I,N,L,z){let k={},V=N.attributes,U=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let it=V[q];it===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(it=I.instanceColor));let ct={};ct.attribute=it,it&&it.data&&(ct.data=it.data),k[q]=ct,U++}r.attributes=k,r.attributesNum=U,r.index=z}function v(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function g(I){p(I,0)}function p(I,N){let L=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;L[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),k[I]!==N&&(i.vertexAttribDivisor(I,N),k[I]=N)}function _(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,z=N.length;L<z;L++)N[L]!==I[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function y(I,N,L,z,k,V,U){U===!0?i.vertexAttribIPointer(I,N,L,k,V):i.vertexAttribPointer(I,N,L,z,k,V)}function M(I,N,L,z){v();let k=z.attributes,V=L.getAttributes(),U=N.defaultAttributeValues;for(let tt in V){let q=V[tt];if(q.location>=0){let Y=k[tt];if(Y===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let it=Y.normalized,ct=Y.itemSize,Lt=t.get(Y);if(Lt===void 0)continue;let J=Lt.buffer,mt=Lt.type,Mt=Lt.bytesPerElement,Ct=mt===i.INT||mt===i.UNSIGNED_INT||Y.gpuType===Wo;if(Y.isInterleavedBufferAttribute){let xt=Y.data,Bt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ae=Y.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)p(q.location+gt,xt.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let gt=0;gt<q.locationSize;gt++)y(q.location+gt,ct/q.locationSize,mt,it,Bt*Mt,(Ae+ct/q.locationSize*gt)*Mt,Ct)}else{if(Y.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)p(q.location+xt,Y.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let xt=0;xt<q.locationSize;xt++)g(q.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<q.locationSize;xt++)y(q.location+xt,ct/q.locationSize,mt,it,ct*Mt,ct/q.locationSize*xt*Mt,Ct)}}else if(U!==void 0){let it=U[tt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(q.location,it);break;case 3:i.vertexAttrib3fv(q.location,it);break;case 4:i.vertexAttrib4fv(q.location,it);break;default:i.vertexAttrib1fv(q.location,it)}}}}_()}function R(){C();for(let I in n){let N=n[I];for(let L in N){let z=N[L];for(let k in z){let V=z[k];for(let U in V)f(V[U].object),delete V[U];delete z[k]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let L in N){let z=N[L];for(let k in z){let V=z[k];for(let U in V)f(V[U].object),delete V[U];delete z[k]}}delete n[I.id]}function x(I){for(let N in n){let L=n[N];for(let z in L){let k=L[z];if(k[I.id]===void 0)continue;let V=k[I.id];for(let U in V)f(V[U].object),delete V[U];delete k[I.id]}}}function b(I){for(let N in n){let L=n[N],z=I.isInstancedMesh===!0?I.id:0,k=L[z];if(k!==void 0){for(let V in k){let U=k[V];for(let tt in U)f(U[tt].object),delete U[tt];delete k[V]}delete L[z],Object.keys(L).length===0&&delete n[N]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function jg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==On&&x!==In&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&($t("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:R,samples:S}}function tx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,y=_*4,M=p.clippingState||null;l.value=M,M=f(m,u,y,d);for(let R=0;R!==y;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Vf=256,ex=3,nx=20,cd=256,hd=16,ix=3,sx=new G,rx=new fe,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(rx));let g=new hr(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Al(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===ss?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-ex;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ax(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`)}function ox(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function lx(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function cx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===na||d===ia)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new fa(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===na||d===ia,v=d===Fi||d===ss;if(m||v){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Dl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Dl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===na?u.mapping=Fi:d===ia&&(u.mapping=ss),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function hx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,y=g.count>=65535?qr:Xr,M=new y(Math.ceil(_/3)*6,1),R=M.array;if(v!==null){let x=v.array;p=v.version;for(let b=0,C=0;b<_;b+=3){let T=x[b+0],I=x[b+1],N=x[b+2];R[C++]=T,R[C++]=I,R[C++]=I,R[C++]=N,R[C++]=N,R[C++]=T}}else{p=g.version;for(let x=0,b=0;x<_;x+=3){let C=x+0,T=x+1,I=x+2;R[b++]=C,R[b++]=T,R[b++]=T,R[b++]=I,R[b++]=I,R[b++]=C}}M.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function fx(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function px(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*R*4*h),x=new Gr(S,M,R,h);x.type=In,x.needsUpdate=!0;let b=y*4;for(let T=0;T<h;T++){let I=g[T],N=p[T],L=_[T],z=M*R*4*T;for(let k=0;k<I.count;k++){let V=k*b;d===!0&&(s.fromBufferAttribute(I,k),S[z+V+0]=s.x,S[z+V+1]=s.y,S[z+V+2]=s.z,S[z+V+3]=0),m===!0&&(s.fromBufferAttribute(N,k),S[z+V+4]=s.x,S[z+V+5]=s.y,S[z+V+6]=s.z,S[z+V+7]=0),v===!0&&(s.fromBufferAttribute(L,k),S[z+V+8]=s.x,S[z+V+9]=s.y,S[z+V+10]=s.z,S[z+V+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new Jt(M,R)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mx(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var gx={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function xx(i,t,e,n,s,r){let a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Oe;f.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xe([0,2,0,0,2,0],2));let h=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(f,h),d=new Oo(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,_=null,y=[],M=!1,R=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<y.length;b++){let C=y[b];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,b=a.height;y.length>0&&o===null&&(o=new pn(x,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new zi(x,b),r===!0&&(c.format=xi,c.type=Ts)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<y.length;T++){let I=y[T];I.setSize&&I.setSize(x,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===gi&&y.length===0)return!1;if(_=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return M===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,g=!0;let x=performance.now(),b=(x-R)/1e3;R=x;let C=a,T=o;for(let I=0;I<y.length;I++){let N=y[I];N.enabled!==!1&&(N.render(S,T,C,b),N.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,h.defines={},me.getTransfer(m)===Te&&(h.defines.SRGB_TRANSFER="");let I=gx[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var ud=new dn,fd=new zi(1,1),dd=new Kr(1),pd=new Gr,md=new So,gd=new Yr,Wf=[],Xf=[],qf=new Float32Array(16),$f=new Float32Array(9),Yf=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),nn(e,n)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),nn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;qf.set(n),i.uniformMatrix4fv(this.addr,!1,qf),nn(e,n)}}function Tx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function Cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(fd):r=ud,e.setTexture2D(t||r,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||md,s)}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(dd):r=gd,e.setTextureCube(t||r,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pd,s)}function Fx(i){switch(i){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Ux}}function kx(i,t){i.uniform1fv(this.addr,t)}function Ox(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Bx(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hx(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vx(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wx(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xx(i,t){i.uniform1iv(this.addr,t)}function qx(i,t){i.uniform2iv(this.addr,t)}function $x(i,t){i.uniform3iv(this.addr,t)}function Yx(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function Zx(i,t){i.uniform2uiv(this.addr,t)}function Jx(i,t){i.uniform3uiv(this.addr,t)}function jx(i,t){i.uniform4uiv(this.addr,t)}function Qx(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ul(fd):a=ud;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||md,r[a])}function ev(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ul(dd):a=gd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pd,r[a])}function iv(i){switch(i){case 5126:return kx;case 35664:return Ox;case 35665:return Bx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return $x;case 35669:case 35673:return Yx;case 5125:return Kx;case 36294:return Zx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fx(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kf(e,c===void 0?new Ch(o,i,t):new Ph(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Ih(o),Kf(e,h)),e=h}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rv=37297,av=0;function ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jf=new Yt;function lv(i){me._getMatrix(Jf,me.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(t),o)}else return r}function cv(i,t){let e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[Zc]:"Linear",[Jc]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function uv(i,t){let e=hv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new G;function fv(){me.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ua(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(gv,xv)}function xv(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(vv,_v)}function _v(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var yv={[ta]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return yv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[ss]:"ENVMAP_MODE_REFRACTION"};function Sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function Tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ev(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Sv(e),h=Tv(e),u=dv(e),d=pv(r),m=s.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),g.length>0&&(g+=`
`)):(v=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),g=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?re.tonemapping_pars_fragment:"",e.toneMapping!==gi?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=Lh(a),a=Qf(a,e),a=td(a,e),o=Lh(o),o=Qf(o,e),o=td(o,e),a=ed(a),o=ed(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===bn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+v+a,y=p+g+o,M=Zf(s,s.VERTEX_SHADER,_),R=Zf(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(R)||"",z=I.trim(),k=N.trim(),V=L.trim(),U=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let q=jf(s,M,"vertex"),Y=jf(s,R,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+q+`
`+Y)}else z!==""?$t("WebGLProgram: Program Info Log:",z):(k===""||V==="")&&(tt=!1);tt&&(T.diagnostics={runnable:U,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:V,prefix:g}})}s.deleteShader(M),s.deleteShader(R),x=new pr(s,m),b=mv(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,rv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var Av=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}};function Rv(i){return i===rs||i===la||i===ca}function Cv(i,t,e,n,s,r){let a=new Vr,o=new Dh,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,C,T,I,N){let L=T.fog,z=I.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||k,V),tt=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let Y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,it=Y!==void 0?Y.length:0,ct=0;z.morphAttributes.position!==void 0&&(ct=1),z.morphAttributes.normal!==void 0&&(ct=2),z.morphAttributes.color!==void 0&&(ct=3);let Lt,J,mt,Mt;if(tt){let St=_i[tt];Lt=St.vertexShader,J=St.fragmentShader}else{Lt=x.vertexShader,J=x.fragmentShader;let St=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,St,se),mt=St.id,Mt=se.id}let Ct=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,gt=!!x.map,Ut=!!x.matcap,kt=!!U,bt=kt&&U.isPMREMTexture===!0,Gt=!!x.aoMap,Wt=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ve=!!x.displacementMap,be=!!x.emissiveMap,ce=!!x.metalnessMap,we=!!x.roughnessMap,Ce=x.anisotropy>0,O=x.clearcoat>0,Ye=x.diffuseRoughness>0,ye=x.dispersion>0,Qt=x.retroreflectivity>0,ut=x.iridescence>0,Re=x.sheen>0,Ht=x.transmission>0,Dt=Ce&&!!x.anisotropyMap,P=O&&!!x.clearcoatMap,w=O&&!!x.clearcoatNormalMap,B=O&&!!x.clearcoatRoughnessMap,et=Ye&&!!x.diffuseRoughnessMap,Q=ut&&!!x.iridescenceMap,lt=ut&&!!x.iridescenceThicknessMap,ft=Re&&!!x.sheenColorMap,Z=Re&&!!x.sheenRoughnessMap,j=!!x.specularMap,ot=!!x.specularColorMap,Et=!!x.specularIntensityMap,D=Ht&&!!x.transmissionMap,K=Ht&&!!x.thicknessMap,nt=!!x.gradientMap,at=!!x.alphaMap,pt=x.alphaTest>0,vt=!!x.alphaHash,Vt=!!x.extensions,rt=gi;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(rt=i.toneMapping);let jt=bt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Nt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:J,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:Ut,envMap:kt,envMapMode:kt&&U.mapping,envMapPMREM:bt,envMapMaxLod:bt?jt.length-1:null,envMapSize:bt?jt[0].width:null,aoMap:Gt,lightMap:Wt,bumpMap:le,normalMap:ge,displacementMap:Ve,emissiveMap:be,normalMapObjectSpace:ge&&x.normalMapType===Sf,normalMapTangentSpace:ge&&x.normalMapType===fh,packedNormalMap:ge&&x.normalMapType===fh&&Rv(x.normalMap.format),metalnessMap:ce,roughnessMap:we,anisotropy:Ce,anisotropyMap:Dt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:Ye,diffuseRoughnessMap:et,dispersion:ye,retroreflection:Qt,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:Re,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ot,specularIntensityMap:Et,transmission:Ht,transmissionMap:D,thicknessMap:K,gradientMap:nt,opaque:x.transparent===!1&&x.blending===fr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:pt,alphaHash:vt,combine:x.combine,mapUv:gt&&d(x.map.channel),aoMapUv:Gt&&d(x.aoMap.channel),lightMapUv:Wt&&d(x.lightMap.channel),bumpMapUv:le&&d(x.bumpMap.channel),normalMapUv:ge&&d(x.normalMap.channel),displacementMapUv:Ve&&d(x.displacementMap.channel),emissiveMapUv:be&&d(x.emissiveMap.channel),metalnessMapUv:ce&&d(x.metalnessMap.channel),roughnessMapUv:we&&d(x.roughnessMap.channel),anisotropyMapUv:Dt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ot&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:at&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ge||Ce),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(gt||at),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:be&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],C;if(b){let T=_i[b];C=Ff.clone(T.uniforms)}else C=x.uniforms;return C}function y(x,b){let C=f.get(b);return C!==void 0?++C.usedTimes:(C=new Ev(i,b,x,s),c.push(C),f.set(b,C)),C}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:S}}function Pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function id(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,v,g,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=p),t++,_}function l(u,d,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);let y=o(u,d,m,v,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(u,d,m,v,g,p){let _=o(u,d,m,v,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||Iv),n.length>1&&n.sort(d||id),s.length>1&&s.sort(d||id)}function h(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function Lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sd,i.set(n,[a])):s>=r.length?(a=new sd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new fe};break;case"SpotLight":e={position:new G,direction:new G,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zv=0;function Uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fv(i){let t=new Dv,e=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Xe,a=new Xe;function o(c){let f=0,h=0,u=0,d=0,m=0,v=0,g=0,p=0,_=0,y=0,M=0,R=0,S=0,x=0,b=0,C=0;c.sort(Uv);for(let I=0,N=c.length;I<N;I++){let L=c[I],z=L.color,k=L.intensity,V=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rs?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=z.r*k,h+=z.g*k,u+=z.b*k;else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Y=e.get(L);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=U;let it=q.getViewportCount();for(let ct=0;ct<it;ct++)n.sunShadowMatrix[v+ct]=q.getMatrix(ct),n.sunShadowCascade[v+ct]=q._cascadeData[ct];v+=it,m++}n.sun[d]=tt,d++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Y=e.get(L);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=tt,g++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(z).multiplyScalar(k),tt.distance=V,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,n.spot[_]=tt;let q=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=q.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=U,x++}_++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(z).multiplyScalar(k),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=tt,y++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let q=L.shadow,Y=e.get(L);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=tt,p++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(k),tt.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[M]=tt,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==y||T.hemiLength!==M||T.numSunShadows!==m||T.numDirectionalShadows!==R||T.numPointShadows!==S||T.numSpotShadows!==x||T.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,T.sunLength=d,T.directionalLength=g,T.pointLength=p,T.spotLength=_,T.rectAreaLength=y,T.hemiLength=M,T.numSunShadows=m,T.numDirectionalShadows=R,T.numPointShadows=S,T.numSpotShadows=x,T.numSpotMaps=b,n.version=zv++)}function l(c,f){let h=0,u=0,d=0,m=0,v=0,g=0,p=f.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function rd(i){let t=new Fv(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rd(i),t.set(s,[o])):r>=a.length?(o=new rd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Gv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ad=new Xe,ha=new G,Ah=new G;function Vv(i,t,e){let n=new Ms,s=new Jt,r=new Jt,a=new Me,o=new Ao,l=new Ro,c={},f=e.maxTextureSize,h={[ns]:mn,[mn]:ns,[Ee]:Ee},u=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Ov,fragmentShader:Bv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Oe;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new de(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let p=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===ef&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ui),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==this.type;L&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=S.length;z<k;z++){let V=S[z],U=V.shadow;if(U===void 0){$t("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let tt=U.getFrameExtents();s.multiply(tt),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/tt.x),s.x=r.x*tt.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/tt.y),s.y=r.y*tt.y,U.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=q,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ur){if(V.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pn(s.x,s.y,{format:rs,type:ei,minFilter:tn,magFilter:tn,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new zi(s.x,s.y,In),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=ci,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De}else V.isPointLight?(U.map=new fa(s.x),U.map.depthTexture=new Kr(s.x,ti)):(U.map=new pn(s.x,s.y),U.map.depthTexture=new zi(s.x,s.y,ti)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=ci,this.type===ta?(U.map.depthTexture.compareFunction=q?ph:dh,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,b);let it=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let ct=0;ct<Y;ct++){let Lt=U.getCamera(ct);if(V.isPointLight){let J=U.camera,mt=U.matrix,Mt=V.distance||J.far;Mt!==J.far&&(J.far=Mt,J.updateProjectionMatrix()),ha.setFromMatrixPosition(V.matrixWorld),J.position.copy(ha),Ah.copy(J.position),Ah.add(Hv[ct]),J.up.copy(Gv[ct]),J.lookAt(Ah),J.updateMatrixWorld(),mt.makeTranslation(-ha.x,-ha.y,-ha.z),ad.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ad,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(ct);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}n=U.getFrustum(ct),M(x,b,Lt,V,it,this.type)}U.isPointLightShadow!==!0&&this.type===ur&&_(U,b),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,I)};function _(S,x){let b=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:rs,type:ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,d,v,null)}function y(S,x,b,C){let T=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=T.uuid,L=x.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let k=z[L];k===void 0&&(k=T.clone(),z[L]=k,x.addEventListener("dispose",R)),T=k}if(T.visible=x.visible,T.wireframe=x.wireframe,C===ur?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:h[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=b}return T}function M(S,x,b,C,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ur)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let z=t.update(S),k=S.material;if(Array.isArray(k)){let V=z.groups;for(let U=0,tt=V.length;U<tt;U++){let q=V[U],Y=k[q.materialIndex];if(Y&&Y.visible){let it=y(S,Y,C,I);S.onBeforeShadow(i,S,x,b,z,it,q),i.renderBufferDirect(b,null,z,it,S,q),S.onAfterShadow(i,S,x,b,z,it,q)}}}else if(k.visible){let V=y(S,k,C,I);S.onBeforeShadow(i,S,x,b,z,V,null),i.renderBufferDirect(b,null,z,V,S,null),S.onAfterShadow(i,S,x,b,z,V,null)}}let L=S.children;for(let z=0,k=L.length;z<k;z++)M(L[z],x,b,C,T,I)}function R(S){S.target.removeEventListener("dispose",R);for(let b in c){let C=c[b],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function Wv(i,t){function e(){let D=!1,K=new Me,nt=null,at=new Me(0,0,0,0);return{setMask:function(pt){nt!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){D=pt},setClear:function(pt,vt,Vt,rt,jt){jt===!0&&(pt*=rt,vt*=rt,Vt*=rt),K.set(pt,vt,Vt,rt),at.equals(K)===!1&&(i.clearColor(pt,vt,Vt,rt),at.copy(K))},reset:function(){D=!1,nt=null,at.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,nt=null,at=null,pt=null;return{setReversed:function(vt){if(K!==vt){let Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let rt=pt;pt=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(vt){vt?xt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!D&&(i.depthMask(vt),nt=vt)},setFunc:function(vt){if(K&&(vt=Df[vt]),at!==vt){switch(vt){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=vt}},setLocked:function(vt){D=vt},setClear:function(vt){pt!==vt&&(pt=vt,K&&(vt=1-vt),i.clearDepth(vt))},reset:function(){D=!1,nt=null,at=null,pt=null,K=!1}}}function s(){let D=!1,K=null,nt=null,at=null,pt=null,vt=null,Vt=null,rt=null,jt=null;return{setTest:function(Nt){D||(Nt?xt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Nt){K!==Nt&&!D&&(i.stencilMask(Nt),K=Nt)},setFunc:function(Nt,St,se){(nt!==Nt||at!==St||pt!==se)&&(i.stencilFunc(Nt,St,se),nt=Nt,at=St,pt=se)},setOp:function(Nt,St,se){(vt!==Nt||Vt!==St||rt!==se)&&(i.stencilOp(Nt,St,se),vt=Nt,Vt=St,rt=se)},setLocked:function(Nt){D=Nt},setClear:function(Nt){jt!==Nt&&(i.clearStencil(Nt),jt=Nt)},reset:function(){D=!1,K=null,nt=null,at=null,pt=null,vt=null,Vt=null,rt=null,jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,R=null,S=null,x=null,b=new fe(0,0,0),C=0,T=!1,I=null,N=null,L=null,z=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,tt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=tt>=2);let Y=null,it={},ct=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),J=new Me().fromArray(ct),mt=new Me().fromArray(Lt);function Mt(D,K,nt,at){let pt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(D,vt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<nt;Vt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(K+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return vt}let Ct={};Ct[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(tr),ge(!1),Ve(Wc),xt(i.CULL_FACE),Wt(Ui);function xt(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Bt(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function Ae(D,K){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(i.bindFramebuffer(D,K),u[D]=K,!0)}function gt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Ut(D,K){let nt=m,at=!1;if(D){nt=d.get(K),nt===void 0&&(nt=[],d.set(K,nt));let pt=D.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=pt.length;vt<Vt;vt++)nt[vt]=i.COLOR_ATTACHMENT0+vt;nt.length=pt.length,at=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,at=!0);at&&i.drawBuffers(nt)}function kt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let bt={[ws]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};bt[rf]=i.MIN,bt[af]=i.MAX;let Gt={[of]:i.ZERO,[ea]:i.ONE,[lf]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(D,K,nt,at,pt,vt,Vt,rt,jt,Nt){if(D===Ui){g===!0&&(Bt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),D!==Go){if(D!==p||Nt!==T){if((_!==ws||R!==ws)&&(i.blendEquation(i.FUNC_ADD),_=ws,R=ws),Nt)switch(D){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",D);break}else switch(D){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,b.set(0,0,0),C=0,p=D,T=Nt}return}pt=pt||K,vt=vt||nt,Vt=Vt||at,(K!==_||pt!==R)&&(i.blendEquationSeparate(bt[K],bt[pt]),_=K,R=pt),(nt!==y||at!==M||vt!==S||Vt!==x)&&(i.blendFuncSeparate(Gt[nt],Gt[at],Gt[vt],Gt[Vt]),y=nt,M=at,S=vt,x=Vt),(rt.equals(b)===!1||jt!==C)&&(i.blendColor(rt.r,rt.g,rt.b,jt),b.copy(rt),C=jt),p=D,T=!1}function le(D,K){D.side===Ee?Bt(i.CULL_FACE):xt(i.CULL_FACE);let nt=D.side===mn;K&&(nt=!nt),ge(nt),D.blending===fr&&D.transparent===!1?Wt(Ui):Wt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let at=D.stencilWrite;o.setTest(at),at&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ce(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function Ve(D){D!==Qu?(xt(i.CULL_FACE),D!==N&&(D===Wc?i.cullFace(i.BACK):D===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),N=D}function be(D){D!==L&&(U&&i.lineWidth(D),L=D)}function ce(D,K,nt){D?(xt(i.POLYGON_OFFSET_FILL),(z!==K||k!==nt)&&(z=K,k=nt,a.getReversed()&&(K=-K,nt=-nt),i.polygonOffset(K,nt))):Bt(i.POLYGON_OFFSET_FILL)}function we(D){D?xt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Ce(D){D===void 0&&(D=i.TEXTURE0+V-1),Y!==D&&(i.activeTexture(D),Y=D)}function O(D,K,nt){nt===void 0&&(Y===null?nt=i.TEXTURE0+V-1:nt=Y);let at=it[nt];at===void 0&&(at={type:void 0,texture:void 0},it[nt]=at),(at.type!==D||at.texture!==K)&&(Y!==nt&&(i.activeTexture(nt),Y=nt),i.bindTexture(D,K||Ct[D]),at.type=D,at.texture=K)}function Ye(){let D=it[Y];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function ut(){try{i.texSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Re(){try{i.texSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function P(){try{i.texStorage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function B(){try{i.texImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Q(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function lt(D,K){h[D]!==K&&(i.pixelStorei(D,K),h[D]=K)}function ft(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Z(D){mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function j(D,K){let nt=c.get(K);nt===void 0&&(nt=new WeakMap,c.set(K,nt));let at=nt.get(D);at===void 0&&(at=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,at,at),nt.set(D,at))}function ot(D,K,nt){let pt=c.get(K).get(D);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},Y=null,it={},u={},l={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,R=null,S=null,x=null,b=new fe(0,0,0),C=0,T=!1,I=null,N=null,L=null,z=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Bt,bindFramebuffer:Ae,getBoundFramebuffer:gt,drawBuffers:Ut,useProgram:kt,setBlending:Wt,setMaterial:le,setFlipSided:ge,setCullFace:Ve,setLineWidth:be,setPolygonOffset:ce,setScissorTest:we,activeTexture:Ce,bindTexture:O,unbindTexture:Ye,compressedTexImage2D:ye,compressedTexImage3D:Qt,texImage2D:B,texImage3D:et,pixelStorei:lt,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ot,texStorage2D:P,texStorage3D:w,texSubImage2D:ut,texSubImage3D:Re,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Dt,scissor:ft,viewport:Z,reset:Et}}function Xv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,h=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return g?new OffscreenCanvas(P,w):er("canvas")}function _(P,w,B){let et=1,Q=Dt(P);if((Q.width>B||Q.height>B)&&(et=B/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let lt=Math.floor(et*Q.width),ft=Math.floor(et*Q.height);u===void 0&&(u=p(lt,ft));let Z=w?p(lt,ft):u;return Z.width=lt,Z.height=ft,Z.getContext("2d").drawImage(P,0,0,lt,ft),$t("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+ft+")."),Z}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function y(P){return P.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,w,B,et,Q,lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ft;et&&(ft=t.get("EXT_texture_norm16"),ft||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),B===i.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),w===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),B===i.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),B===i.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let j=lt?Or:me.getTransfer(Q);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=j===Te?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),B===i.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(P,w){let B;return P?w===null||w===ti||w===Ts?B=i.DEPTH24_STENCIL8:w===In?B=i.DEPTH32F_STENCIL8:w===dr&&(B=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ti||w===Ts?B=i.DEPTH_COMPONENT24:w===In?B=i.DEPTH_COMPONENT32F:w===dr&&(B=i.DEPTH_COMPONENT16),B}function b(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==De&&P.minFilter!==tn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);n.get(P).__ref=w,m.add(w),v.register(P,w,w)}function T(P){let w=n.get(P).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function I(P){L(P.target)}function N(P){z(P.target)}function L(P){P.removeEventListener("dispose",I),T(P),V(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&h.delete(P)}function z(P){P.removeEventListener("dispose",N),T(P),tt(P)}function k(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):L(w))}m.clear(),h.clear()}function V(P){let w=n.get(P);if(w.__webglInit===void 0)return;let B=P.source,et=d.get(B);if(et){let Q=et[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(P),Object.keys(et).length===0&&d.delete(B)}n.remove(P)}function U(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let B=P.source,et=d.get(B);delete et[w.__cacheKey],a.memory.textures--}function tt(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let B=P.depthTexture;if(B&&B.renderTarget===P&&L(B),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let lt=0;lt<w.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=P.textures;for(let Q=0,lt=et.length;Q<lt;Q++){let ft=n.get(et[Q]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(P)}let q=0;function Y(){q=0}function it(){return q}function ct(P){q=P}function Lt(){let P=q;return P>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,P}function J(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function mt(P,w){let B=n.get(P);if(P.isVideoTexture&&Re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let et=P.image;if(et===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(B,P,w);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function Mt(P,w){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Wt(B,P,w);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function Ct(P,w){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Wt(B,P,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function xt(P,w){let B=n.get(P);if(P.version>0&&B.__version!==P.version){le(B,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}let Bt={[xs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},Ae={[De]:i.NEAREST,[Vo]:i.NEAREST_MIPMAP_NEAREST,[sh]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},gt={[Tf]:i.NEVER,[mh]:i.ALWAYS,[Ef]:i.LESS,[dh]:i.LEQUAL,[Af]:i.EQUAL,[ph]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function Ut(P,w){let B=w.magFilter,et=w.minFilter;if(w.type===In&&w.format!==ci&&w.format!==xi&&t.has("OES_texture_float_linear")===!1&&((B!==De||et!==De&&et!==Vo)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=De,et=et!==De&&et!==tn&&w.mipmaps.length>0?Vo:De),i.texParameteri(P,i.TEXTURE_WRAP_S,Bt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Bt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Bt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ae[B]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ae[et]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===De||w.minFilter!==sh&&w.minFilter!==ki||w.type===In&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function kt(P,w){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),C(w));let et=w.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let lt=J(w);if(lt!==P.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[lt].usedTimes++;let ft=Q[P.__cacheKey];ft!==void 0&&(Q[P.__cacheKey].usedTimes--,ft.usedTimes===0&&U(w)),P.__cacheKey=lt,P.__webglTexture=Q[lt].texture}return B}function bt(P,w,B){return Math.floor(Math.floor(P/B)/w)}function Gt(P,w,B,et){let lt=P.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,et,w.data);else{lt.sort((Et,D)=>Et.start-D.start);let ft=0;for(let Et=1;Et<lt.length;Et++){let D=lt[ft],K=lt[Et],nt=D.start+D.count,at=bt(K.start,w.width,4),pt=bt(D.start,w.width,4);K.start<=nt+1&&at===pt&&bt(K.start+K.count-1,w.width,4)===at?D.count=Math.max(D.count,K.start+K.count-D.start):(++ft,lt[ft]=K)}lt.length=ft+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Et=0,D=lt.length;Et<D;Et++){let K=lt[Et],nt=Math.floor(K.start/4),at=Math.ceil(K.count/4),pt=nt%w.width,vt=Math.floor(nt/w.width),Vt=at,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,pt,vt,Vt,rt,B,et,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Wt(P,w,B){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let Q=kt(P,w),lt=w.source;e.bindTexture(et,P.__webglTexture,i.TEXTURE0+B);let ft=n.get(lt);if(lt.version!==ft.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let rt=me.getPrimaries(me.workingColorSpace),jt=w.colorSpace===Oi?null:me.getPrimaries(w.colorSpace),Nt=w.colorSpace===Oi||rt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,s.maxTextureSize);j=Ht(w,j);let ot=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),D=S(w.internalFormat,ot,Et,w.normalized,w.colorSpace,w.isVideoTexture);Ut(et,w);let K,nt=w.mipmaps,at=w.isVideoTexture!==!0,pt=ft.__version===void 0||Q===!0,vt=lt.dataReady,Vt=b(w,j);if(w.isDepthTexture)D=x(w.format===xi,w.type),pt&&(at?e.texStorage2D(i.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,ot,Et,null));else if(w.isDataTexture)if(nt.length>0){at&&pt&&e.texStorage2D(i.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let rt=0,jt=nt.length;rt<jt;rt++)K=nt[rt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ot,Et,K.data):e.texImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,ot,Et,K.data);w.generateMipmaps=!1}else at?(pt&&e.texStorage2D(i.TEXTURE_2D,Vt,D,j.width,j.height),vt&&Gt(w,j,ot,Et)):e.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,ot,Et,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,D,nt[0].width,nt[0].height,j.depth);for(let rt=0,jt=nt.length;rt<jt;rt++)if(K=nt[rt],w.format!==Bn)if(ot!==null)if(at){if(vt)if(w.layerUpdates.size>0){let Nt=yh(K.width,K.height,w.format,w.type);for(let St of w.layerUpdates){let se=K.data.subarray(St*Nt/K.data.BYTES_PER_ELEMENT,(St+1)*Nt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,St,K.width,K.height,1,ot,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,ot,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,j.depth,0,K.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,ot,Et,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,j.depth,0,ot,Et,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{at&&pt&&e.texStorage2D(i.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let rt=0,jt=nt.length;rt<jt;rt++)K=nt[rt],w.format!==Bn?ot!==null?at?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ot,K.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,K.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ot,Et,K.data):e.texImage2D(i.TEXTURE_2D,rt,D,K.width,K.height,0,ot,Et,K.data)}else if(w.isDataArrayTexture)if(at){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,D,j.width,j.height,j.depth),vt)if(w.layerUpdates.size>0){let rt=yh(j.width,j.height,w.format,w.type);for(let jt of w.layerUpdates){let Nt=j.data.subarray(jt*rt/j.data.BYTES_PER_ELEMENT,(jt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,j.width,j.height,1,ot,Et,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ot,Et,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ot,Et,j.data);else if(w.isData3DTexture)at?(pt&&e.texStorage3D(i.TEXTURE_3D,Vt,D,j.width,j.height,j.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ot,Et,j.data)):e.texImage3D(i.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ot,Et,j.data);else if(w.isFramebufferTexture){if(pt)if(at)e.texStorage2D(i.TEXTURE_2D,Vt,D,j.width,j.height);else{let rt=j.width,jt=j.height;for(let Nt=0;Nt<Vt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,D,rt,jt,0,ot,Et,null),rt>>=1,jt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),h.add(w),rt.onpaint=se=>{let Ke=se.changedElements;for(let qn of h)Ke.includes(qn.image)&&(qn.needsUpdate=!0)},rt.requestPaint();return}let jt;try{jt=rt.getElementImageDefaultSize(j)}catch(se){if(se.name!=="InvalidStateError")throw se;rt.requestPaint();return}let Nt=Math.ceil(jt.width),St=Math.ceil(jt.height);if(Nt===0||St===0)return;(pt||P.__width!==Nt||P.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Nt,P.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(at&&pt){let rt=Dt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,D,rt.width,rt.height)}for(let rt=0,jt=nt.length;rt<jt;rt++)K=nt[rt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ot,Et,K):e.texImage2D(i.TEXTURE_2D,rt,D,ot,Et,K);w.generateMipmaps=!1}else if(at){if(pt){let rt=Dt(j);e.texStorage2D(i.TEXTURE_2D,Vt,D,rt.width,rt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Et,j)}else e.texImage2D(i.TEXTURE_2D,0,D,ot,Et,j);y(w)&&w.mipmapsAutoUpdate===!0&&M(et),ft.__version=lt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function le(P,w,B){if(w.image.length!==6)return;let et=kt(P,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);let lt=n.get(Q);if(Q.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+B);let ft=me.getPrimaries(me.workingColorSpace),Z=w.colorSpace===Oi?null:me.getPrimaries(w.colorSpace),j=w.colorSpace===Oi||ft===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,Et=w.image[0]&&w.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!ot&&!Et?D[St]=_(w.image[St],!0,s.maxCubemapSize):D[St]=Et?w.image[St].image:w.image[St],D[St]=Ht(w,D[St]);let K=D[0],nt=r.convert(w.format,w.colorSpace),at=r.convert(w.type),pt=S(w.internalFormat,nt,at,w.normalized,w.colorSpace),vt=w.isVideoTexture!==!0,Vt=lt.__version===void 0||et===!0,rt=Q.dataReady,jt=b(w,K);Ut(i.TEXTURE_CUBE_MAP,w);let Nt;if(w.isDepthTexture){if(pt=x(w.format===xi,w.type),Vt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,K.width,K.height,0,nt,at,null)}else if(ot){vt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,pt,K.width,K.height);for(let St=0;St<6;St++){Nt=D[St].mipmaps;for(let se=0;se<Nt.length;se++){let Ke=Nt[se];w.format!==Bn?nt!==null?vt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,0,0,Ke.width,Ke.height,nt,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,pt,Ke.width,Ke.height,0,Ke.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,0,0,Ke.width,Ke.height,nt,at,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,pt,Ke.width,Ke.height,0,nt,at,Ke.data)}}}else{if(Nt=w.mipmaps,vt&&Vt){Nt.length>0&&jt++;let St=Dt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,pt,St.width,St.height)}for(let St=0;St<6;St++)if(Et){vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,nt,at,D[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,D[St].width,D[St].height,0,nt,at,D[St].data);for(let se=0;se<Nt.length;se++){let qn=Nt[se].image[St].image;vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,0,0,qn.width,qn.height,nt,at,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,pt,qn.width,qn.height,0,nt,at,qn.data)}}else{vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,at,D[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,nt,at,D[St]);for(let se=0;se<Nt.length;se++){let Ke=Nt[se];vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,0,0,nt,at,Ke.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,pt,nt,at,Ke.image[St])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ge(P,w,B,et,Q,lt){let ft=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),j=S(B.internalFormat,ft,Z,B.normalized,B.colorSpace),ot=n.get(w),Et=n.get(B);if(Et.__renderTarget=w,!ot.__hasExternalTextures){let D=Math.max(1,w.width>>lt),K=Math.max(1,w.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,j,D,K,w.depth,0,ft,Z,null):e.texImage2D(Q,lt,j,D,K,0,ft,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Et.__webglTexture,0,Qt(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Et.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(P,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let et=w.depthTexture,Q=et&&et.isDepthTexture?et.type:null,lt=x(w.stencilBuffer,Q),ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(w),lt,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(w),lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,P)}else{let et=w.textures;for(let Q=0;Q<et.length;Q++){let lt=et[Q],ft=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),j=S(lt.internalFormat,ft,Z,lt.normalized,lt.colorSpace);ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(w),j,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(P,w,B){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(w.depthTexture);Q.__renderTarget=w;let lt=et?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),et?xt(w.depthTexture,0):mt(w.depthTexture,0);let ft=Q.__webglTexture,Z=Qt(w),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ot=w.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ci)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,j,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,j,ft,0);else if(w.depthTexture.format===xi)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,j,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(P){let w=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=et}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)be(w.__webglFramebuffer[et],P,et);else P.texture.mipmaps.length>0?be(w.__webglFramebuffer[0],P,0):be(w.__webglFramebuffer,P,0);else if(B){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),Ve(w.__webglDepthbuffer[et],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ve(w.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(P,w,B){let et=n.get(P);w!==void 0&&ge(et.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ce(P)}function Ce(P){let w=P.texture,B=n.get(P),et=n.get(w);P.addEventListener("dispose",N),C(P);let Q=P.textures,lt=P.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let j=0;j<w.mipmaps.length;j++)B.__webglFramebuffer[Z][j]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Z=0,j=Q.length;Z<j;Z++){let ot=n.get(Q[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ut(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let j=Q[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ot=r.convert(j.format,j.colorSpace),Et=r.convert(j.type),D=S(j.internalFormat,ot,Et,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),K=Qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ge(B.__webglFramebuffer[Z][j],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else ge(B.__webglFramebuffer[Z],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,j=Q.length;Z<j;Z++){let ot=Q[Z],Et=n.get(ot),D=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Et.__webglTexture),Ut(D,ot),ge(B.__webglFramebuffer,P,ot,i.COLOR_ATTACHMENT0+Z,D,0),y(ot)&&M(D)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Ut(Z,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ge(B.__webglFramebuffer[j],P,w,i.COLOR_ATTACHMENT0,Z,j);else ge(B.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Z,0);y(w)?M(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ce(P)}function O(P){let w=P.textures;for(let B=0,et=w.length;B<et;B++){let Q=w[B];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let lt=R(P),ft=n.get(Q).__webglTexture;e.bindTexture(lt,ft),M(lt),e.unbindTexture()}}}let Ye=[];function ye(P){if(P.samples>0){if(ut(P)===!1){let w=P.textures,B=P.width,et=P.height,Q=i.COLOR_BUFFER_BIT,lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(P),Z=w.length>1;if(Z)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let Et=n.get(w[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,B,et,0,0,B,et,Q,i.NEAREST),l===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+ot),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ye.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let Et=n.get(w[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Qt(P){return Math.min(s.maxSamples,P.samples)}function ut(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(P){let w=a.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Ht(P,w){let B=P.colorSpace,et=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==vs&&B!==Oi&&(me.getTransfer(B)===Te?(et!==Bn||Q!==On)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",B)),w}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=Y,this.getTextureUnits=it,this.setTextureUnits=ct,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=Ct,this.setTextureCube=xt,this.rebindTextures=we,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ut,this.dispose=k}function qv(i,t){function e(n,s=Oi){let r,a=me.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Bn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===uh)return i.RED;if(n===$o)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===sa||n===ra||n===aa||n===oa)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===la||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===wl||n===ca||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:$v,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new zh,p={},_=e.getContextAttributes(),y=null,M=null,R=[],S=[],x=new Jt,b=null,C=null,T=new Mn;T.viewport=new Me;let I=new Mn;I.viewport=new Me;let N=[T,I],L=new Bo,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=R[J];return mt===void 0&&(mt=new ir,R[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=R[J];return mt===void 0&&(mt=new ir,R[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=R[J];return mt===void 0&&(mt=new ir,R[J]=mt),mt.getHandSpace()};function V(J){let mt=S.indexOf(J.inputSource);if(mt===-1)return;let Mt=R[mt];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,c||a),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",tt);for(let J=0;J<R.length;J++){let mt=S[J];mt!==null&&(S[J]=null,R[J].disconnect(mt))}z=null,k=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(y),d=null,u=null,h=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ct=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?xi:ci,Ct=_.stencil?Ts:ti);let Bt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new pn(u.textureWidth,u.textureHeight,{format:Bn,type:On,depthTexture:new zi(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new pn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(J){for(let mt=0;mt<J.removed.length;mt++){let Mt=J.removed[mt],Ct=S.indexOf(Mt);Ct>=0&&(S[Ct]=null,R[Ct].disconnect(Mt))}for(let mt=0;mt<J.added.length;mt++){let Mt=J.added[mt],Ct=S.indexOf(Mt);if(Ct===-1){for(let Bt=0;Bt<R.length;Bt++)if(Bt>=S.length){S.push(Mt),Ct=Bt;break}else if(S[Bt]===null){S[Bt]=Mt,Ct=Bt;break}if(Ct===-1)break}let xt=R[Ct];xt&&xt.connect(Mt)}}function q(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,Mt=J.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),L.near=I.near=T.near=mt,L.far=I.far=T.far=Mt,(z!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,k=L.far),L.layers.mask=J.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Ct=J.parent,xt=L.cameras;q(L,Ct);for(let Bt=0;Bt<xt.length;Bt++)q(xt[Bt],Ct);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,L,Ct)};function Y(J,mt,Mt){Mt===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=yo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let it=null;function ct(J,mt){if(f=mt.getViewerPose(c||a),m=mt,f!==null){let Mt=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ct=!1;Mt.length!==L.cameras.length&&(L.cameras.length=0,Ct=!0);for(let gt=0;gt<Mt.length;gt++){let Ut=Mt[gt],kt=null;if(d!==null)kt=d.getViewport(Ut);else{let Gt=h.getViewSubImage(u,Ut);kt=Gt.viewport,gt===0&&(t.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(M))}let bt=N[gt];bt===void 0&&(bt=new Mn,bt.layers.enable(gt),bt.viewport=new Me,N[gt]=bt),bt.matrix.fromArray(Ut.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Ut.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(kt.x,kt.y,kt.width,kt.height),gt===0&&(L.matrix.copy(bt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ct===!0&&L.cameras.push(bt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let gt=h.getDepthInformation(Mt[0]);gt&&gt.isValid&&gt.texture&&g.init(gt,s.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let gt=0;gt<Mt.length;gt++){let Ut=Mt[gt].camera;if(Ut){let kt=p[Ut];kt||(kt=new Zr,p[Ut]=kt);let bt=h.getCameraImage(Ut);kt.sourceTexture=bt}}}}for(let Mt=0;Mt<R.length;Mt++){let Ct=S[Mt],xt=R[Mt];Ct!==null&&xt!==void 0&&xt.update(Ct,mt,c||a)}it&&it(J,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}let Lt=new od;Lt.setAnimationLoop(ct),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},Kv=new Xe,xd=new Yt;xd.set(-1,0,0,0,1,0,0,0,1);function Zv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,xh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(_,R);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),M=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let C=0,T=b.length;C<T;C++)f(b[C],S,C,R);else f(b,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,M,R){if(u(_,y,M,R)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let T=x[C],I=v(T,!0);h(T,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,R){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){R[x]===void 0&&(R[x]=[]);let b=R[x],C=!1;for(let T=0;T<S.length;T++)d(S[T],b,T)===!0&&(C=!0);return C}return d(S,R,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let R=y[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,R=16;for(let x=0,b=y.length;x<b;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,I=C.length;T<I;T++){let N=C[T],L=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(y[x])||Array.isArray(N.value),k=M;for(let U=0,tt=L.length;U<tt;U++){let q=L[U],Y=v(q,z),it=M%R,ct=it%Y.boundary,Lt=it+ct;M+=ct,Lt!==0&&R-Lt<Y.storage&&(M+=R-Lt),U===0&&(k=M),M+=Y.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((M-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let S=M%R;return S>0&&(M+=R-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Qv(){return vi===null&&(vi=new rr(jv,16,16,rs,ei),vi.name="DFG_LUT",vi.minFilter=tn,vi.magFilter=tn,vi.wrapS=oi,vi.wrapT=oi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Nl=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=On}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,g=new Set([Ko,Yo,$o]),p=new Set([On,ti,dr,Ts,Xo,qo]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,N=null,L=null,z=null,k=null;this._outputColorSpace=ln;let V=0,U=0,tt=null,q=-1,Y=null,it=new Me,ct=new Me,Lt=null,J=new fe(0),mt=0,Mt=e.width,Ct=e.height,xt=1,Bt=null,Ae=null,gt=new Me(0,0,Mt,Ct),Ut=new Me(0,0,Mt,Ct),kt=!1,bt=new Ms,Gt=new To,Wt=!1,le=!1,ge=new Xe,Ve=new G,be=new Me,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ce(){return tt===null?xt:1}let O=n;function Ye(E,F){return e.getContext(E,F)}let ye,Qt,ut,Re,Ht,Dt,P,w,B,et,Q,lt,ft,Z,j,ot,Et,D,K,nt,at,pt,vt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let F="webgl2";if(O=Ye(F,E),O===null)throw Ye(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Xt("WebGLRenderer: "+E.message),E}function Vt(){ye=new hx(O),ye.init(),at=new qv(O,ye),Qt=new Qg(O,ye,t,at),ut=new Wv(O,ye),Qt.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),L=O.createFramebuffer(),z=O.createFramebuffer(),k=O.createFramebuffer(),Re=new dx(O),Ht=new Pv,Dt=new Xv(O,ye,ut,Ht,Qt,at,Re),P=new cx(T),w=new fm(O),pt=new Jg(O,w),B=new ux(O,w,Re,pt),et=new mx(O,B,w,pt,Re),D=new px(O,Qt,Dt),j=new tx(Ht),Q=new Cv(T,P,ye,Qt,pt,j),lt=new Zv(T,Ht),ft=new Lv,Z=new kv(ye),Et=new Zg(T,P,ut,et,m,l),ot=new Vv(T,et,Qt),vt=new Jv(O,Re,Qt,ut),K=new jg(O,ye,Re),nt=new fx(O,ye,Re),Re.programs=Q.programs,T.capabilities=Qt,T.extensions=ye,T.properties=Ht,T.renderLists=ft,T.shadowMap=ot,T.state=ut,T.info=Re}v!==On&&(C=new xx(v,e.width,e.height,o,s,r));let rt=new Uh(T,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E===void 0||E===xt||(xt=E,this.setSize(Mt,Ct,!1))},this.getSize=function(E){return E.set(Mt,Ct)},this.setSize=function(E,F,$=!0){if(rt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,Ct=F,e.width=Math.floor(E*xt),e.height=Math.floor(F*xt),$===!0&&(e.style.width=E+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Mt*xt,Ct*xt).floor()},this.setDrawingBufferSize=function(E,F,$){Mt=E,Ct=F,xt=$,e.width=Math.floor(E*$),e.height=Math.floor(F*$),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(v===On){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(gt)},this.setViewport=function(E,F,$,W){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,F,$,W),ut.viewport(it.copy(gt).multiplyScalar(Ce()).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,F,$,W){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,F,$,W),ut.scissor(ct.copy(Ut).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(E){ut.setScissorTest(kt=E)},this.setOpaqueSort=function(E){Bt=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,$=!0){let W=0;if(E){let X=!1;if(tt!==null){let _t=tt.texture.format;X=g.has(_t)}if(X){let _t=tt.texture.type,Pt=p.has(_t),yt=Et.getClearColor(),Tt=Et.getClearAlpha(),Ot=yt.r,qt=yt.g,pe=yt.b;Pt?(_[0]=Ot,_[1]=qt,_[2]=pe,_[3]=Tt,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Ot,y[1]=qt,y[2]=pe,y[3]=Tt,O.clearBufferiv(O.COLOR,0,y))}else W|=O.COLOR_BUFFER_BIT}F&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),Et.dispose(),ft.dispose(),Z.dispose(),Dt.dispose(),Ht.dispose(),P.dispose(),et.dispose(),B.dispose(),pt.dispose(),vt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",mu),rt.removeEventListener("sessionend",gu),cs.stop()};function jt(E){E.preventDefault(),Hr("WebGLRenderer: Context Lost."),I=!0}function Nt(){Hr("WebGLRenderer: Context Restored."),I=!1;let E=Re.autoReset,F=ot.enabled,$=ot.autoUpdate,W=ot.needsUpdate,X=ot.type;Vt(),Re.autoReset=E,ot.enabled=F,ot.autoUpdate=$,ot.needsUpdate=W,ot.type=X}function St(E){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let F=E.target;F.removeEventListener("dispose",se),Ke(F)}function Ke(E){qn(E),Ht.remove(E)}function qn(E){let F=Ht.get(E).programs;F!==void 0&&(F.forEach(function($){Q.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,$,W,X,_t){F===null&&(F=ce);let Pt=X.isMesh&&X.matrixWorld.determinantAffine()<0,yt=yp(E,F,$,W,X);ut.setMaterial(W,Pt);let Tt=$.index,Ot=1;if(W.wireframe===!0){if(Tt=B.getWireframeAttribute($),Tt===void 0)return;Ot=2}let qt=$.drawRange,pe=$.attributes.position,zt=qt.start*Ot,he=(qt.start+qt.count)*Ot;_t!==null&&(zt=Math.max(zt,_t.start*Ot),he=Math.min(he,(_t.start+_t.count)*Ot)),Tt!==null?(zt=Math.max(zt,0),he=Math.min(he,Tt.count)):pe!=null&&(zt=Math.max(zt,0),he=Math.min(he,pe.count));let We=he-zt;if(We<0||We===1/0)return;pt.setup(X,W,yt,$,Tt);let Ne,Le=K;if(Tt!==null&&(Ne=w.get(Tt),Le=nt,Le.setIndex(Ne)),X.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*Ce()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(X.isLine){let xn=W.linewidth;xn===void 0&&(xn=1),ut.setLineWidth(xn*Ce()),X.isLineSegments?Le.setMode(O.LINES):X.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else X.isPoints?Le.setMode(O.POINTS):X.isSprite&&Le.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let xn=X._multiDrawStarts,It=X._multiDrawCounts,An=X._multiDrawCount,Se=Tt?w.get(Tt).bytesPerElement:1,hs=Ht.get(W).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)hs.setValue(O,"_gl_DrawID",vn),Le.render(xn[vn]/Se,It[vn])}else if(X.isInstancedMesh)Le.renderInstances(zt,We,X.count);else if($.isInstancedBufferGeometry){let xn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,xn);Le.renderInstances(zt,We,It)}else Le.render(zt,We)};function pu(E,F,$,W){N!==null&&E.isNodeMaterial&&N.setObject(W,E),Wt===!0&&j.setState(E,$,!1),E.transparent===!0&&E.side===Ee&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Rr(E,F,W),E.side=ns,E.needsUpdate=!0,Rr(E,F,W),E.side=Ee):Rr(E,F,W)}this.compile=function(E,F,$=null){$===null&&($=E),N!==null&&N.renderStart(E,F,$),S=Z.get($),S.init(F),b.push(S),$.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),E!==$&&E.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),le=this.localClippingEnabled,Wt=j.init(this.clippingPlanes,le),Wt===!0&&j.setGlobalState(this.clippingPlanes,F),N!==null&&ot.render(S.state.shadowsArray,$,F);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){let yt=_t[Pt];pu(yt,$,F,X),W.add(yt)}else pu(_t,$,F,X),W.add(_t)}),S=b.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(E,F,$=null){let W=this.compile(E,F,$);return new Promise(X=>{function _t(){if(W.forEach(function(Pt){let Tt=Ht.get(Pt).currentProgram;(Tt===void 0||Tt.isReady())&&W.delete(Pt)}),W.size===0){X(E);return}setTimeout(_t,10)}ye.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let rc=null;function vp(E){rc&&rc(E)}function mu(){cs.stop()}function gu(){cs.start()}let cs=new od;cs.setAnimationLoop(vp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(E){rc=E,rt.setAnimationLoop(E),E===null?cs.stop():cs.start()},rt.addEventListener("sessionstart",mu),rt.addEventListener("sessionend",gu),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,F);let $=rt.enabled===!0&&rt.isPresenting===!0,W=C!==null&&(tt===null||$)&&C.begin(T,tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,F,tt),S=Z.get(E,b.length),S.init(F),S.state.textureUnits=Dt.getTextureUnits(),b.push(S),ge.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Gt.setFromArrayCamera(F):bt.setFromProjectionMatrix(ge,Vn,F.reversedDepth),le=this.localClippingEnabled,Wt=j.init(this.clippingPlanes,le),R=ft.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Pt=T.xr.getDepthSensingMesh();Pt!==null&&ac(Pt,F,-1/0,T.sortObjects)}ac(E,F,0,T.sortObjects),R.finish(),N!==null&&N.updateLights(S.state.lightsArray),T.sortObjects===!0&&R.sort(Bt,Ae),we=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,we&&Et.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&j.beginShadows();let X=S.state.shadowsArray;if(ot.render(X,E,F),Wt===!0&&j.endShadows(),(W&&C.hasRenderPass())===!1){let Pt=R.opaque,yt=R.transmissive;if(S.setupLights(),F.isArrayCamera){let Tt=F.cameras;if(yt.length>0)for(let Ot=0,qt=Tt.length;Ot<qt;Ot++){let pe=Tt[Ot];vu(Pt,yt,E,pe)}we&&Et.render(E);for(let Ot=0,qt=Tt.length;Ot<qt;Ot++){let pe=Tt[Ot];xu(R,E,pe,pe.viewport)}}else yt.length>0&&vu(Pt,yt,E,F),we&&Et.render(E),xu(R,E,F)}tt!==null&&U===0&&(Dt.updateMultisampleRenderTarget(tt),Dt.updateRenderTargetMipmap(tt)),W&&C.end(T),E.isScene===!0&&E.onAfterRender(T,E,F),pt.resetDefaultState(),q=-1,Y=null,b.pop(),b.length>0?(S=b[b.length-1],Dt.setTextureUnits(S.state.textureUnits),Wt===!0&&j.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function ac(E,F,$,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Pt=F.isArrayCamera?Gt:bt;if(!E.frustumCulled||E.intersectsFrustum(Pt)){W&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let yt=et.update(E),Tt=E.material;Tt.visible&&R.push(E,yt,Tt,$,be.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Pt=F.isArrayCamera?Gt:bt;if(!E.frustumCulled||E.intersectsFrustum(Pt)){let yt=et.update(E),Tt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),be.copy(yt.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Tt)){let Ot=yt.groups;for(let qt=0,pe=Ot.length;qt<pe;qt++){let zt=Ot[qt],he=Tt[zt.materialIndex];he&&he.visible&&R.push(E,yt,he,$,be.z,zt,F)}}else Tt.visible&&R.push(E,yt,Tt,$,be.z,null,F)}}}let _t=E.children;for(let Pt=0,yt=_t.length;Pt<yt;Pt++)ac(_t[Pt],F,$,W)}function xu(E,F,$,W){let{opaque:X,transmissive:_t,transparent:Pt}=E;S.setupLightsView($),Wt===!0&&j.setGlobalState(T.clippingPlanes,$),W&&ut.viewport(it.copy(W)),X.length>0&&Ra(X,F,$),_t.length>0&&Ra(_t,F,$),Pt.length>0&&Ra(Pt,F,$),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function vu(E,F,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let zt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new pn(1,1,{generateMipmaps:!0,type:zt?ei:On,minFilter:ki,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let _t=S.state.transmissionRenderTarget[W.id],Pt=W.viewport||it;_t.setSize(Pt.z*T.transmissionResolutionScale,Pt.w*T.transmissionResolutionScale);let yt=T.getRenderTarget(),Tt=T.getActiveCubeFace(),Ot=T.getActiveMipmapLevel();T.setRenderTarget(_t),T.getClearColor(J),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),we&&Et.render($);let qt=T.toneMapping;T.toneMapping=gi;let pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Wt===!0&&j.setGlobalState(T.clippingPlanes,W),Ra(E,$,W),Dt.updateMultisampleRenderTarget(_t),Dt.updateRenderTargetMipmap(_t),ye.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let he=0,We=F.length;he<We;he++){let Ne=F[he],{object:Le,geometry:xn,material:It,group:An}=Ne;if(It.side===Ee&&Le.layers.test(W.layers)){let Se=It.side;It.side=mn,It.needsUpdate=!0,_u(Le,$,W,xn,It,An),It.side=Se,It.needsUpdate=!0,zt=!0}}zt===!0&&(Dt.updateMultisampleRenderTarget(_t),Dt.updateRenderTargetMipmap(_t))}T.setRenderTarget(yt,Tt,Ot),T.setClearColor(J,mt),pe!==void 0&&(W.viewport=pe),T.toneMapping=qt}function Ra(E,F,$){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,_t=E.length;X<_t;X++){let Pt=E[X],{object:yt,geometry:Tt,group:Ot}=Pt,qt=Pt.material;qt.allowOverride===!0&&W!==null&&(qt=W),yt.layers.test($.layers)&&_u(yt,F,$,Tt,qt,Ot)}}function _u(E,F,$,W,X,_t){N!==null&&X.isNodeMaterial&&N.setObject(E,X),E.onBeforeRender(T,F,$,W,X,_t),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(T,F,$,W,E,_t),X.transparent===!0&&X.side===Ee&&X.forceSinglePass===!1?(X.side=mn,X.needsUpdate=!0,T.renderBufferDirect($,F,W,X,E,_t),X.side=ns,X.needsUpdate=!0,T.renderBufferDirect($,F,W,X,E,_t),X.side=Ee):T.renderBufferDirect($,F,W,X,E,_t),E.onAfterRender(T,F,$,W,X,_t)}function yu(E){let F=0;for(let $ of E)$.texture!==null&&F++;return F}function Rr(E,F,$){F.isScene!==!0&&(F=ce);let W=Ht.get(E),X=S.state.lights,_t=S.state.shadowsArray,Pt=X.state.version,yt=Q.getParameters(E,X.state,_t,F,$,S.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(yt),Ot=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=P.get(E.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",se),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let pe=Ot.get(Tt);if(pe!==void 0){if(W.currentProgram===pe&&W.lightsStateVersion===Pt)return bu(E,yt),pe}else yt.uniforms=Q.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,$,yt),E.onBeforeCompile(yt,T),pe=Q.acquireProgram(yt,Tt),Ot.set(Tt,pe),W.uniforms=yt.uniforms;let zt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=j.uniform),bu(E,yt),W.needsLights=bp(E),W.lightsStateVersion=Pt,W.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=yu(S.state.lightProbeGridArray),W.currentProgram=pe,W.uniformsList=null,pe}function _p(E,F,$,W,X){let _t=Ht.get(E),Pt=_t.currentProgram.id+","+W+","+X,yt=_t.programVariants.get(Pt);return yt===void 0?(yt=Rr(E,F,$),_t.programVariants.set(Pt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=X),yt}function Mu(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function bu(E,F){let $=Ht.get(E);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function yp(E,F,$,W,X){F.isScene!==!0&&(F=ce),Dt.resetTextureUnits();let _t=F.fog,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,yt=tt===null?T.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:me.workingColorSpace,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=P.get(W.envMap||Pt,Tt),qt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pe=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),zt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,We=!!$.morphAttributes.color,Ne=gi;W.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ne=T.toneMapping);let Le=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xn=Le!==void 0?Le.length:0,It=Ht.get(W),An=S.state.lights;if(Wt===!0&&(le===!0||E!==Y)){let ze=E===Y&&W.id===q;j.setState(W,E,ze)}let Se=!1,hs=!1;W.version===It.__version?It.needsLights&&It.lightsStateVersion!==An.state.version||X.isBatchedMesh&&It.batching===!1||!X.isBatchedMesh&&It.batching===!0||X.isBatchedMesh&&It.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&It.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&It.instancing===!1||!X.isInstancedMesh&&It.instancing===!0||X.isSkinnedMesh&&It.skinning===!1||!X.isSkinnedMesh&&It.skinning===!0||X.isInstancedMesh&&It.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&It.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&It.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&It.instancingMorph===!1&&X.morphTexture!==null||It.envMap!==Ot||W.fog===!0&&It.fog!==_t||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==j.numPlanes||It.numIntersection!==j.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==pe||It.morphTargets!==zt||It.morphNormals!==he||It.morphColors!==We||It.morphTargetsCount!==xn||It.numLightProbeGrids!==yu(S.state.lightProbeGridArray)?Se=!0:(It.outputColorSpace!==yt||It.toneMapping!==Ne)&&(hs=!0):(Se=!0,It.__version=W.version);let vn=It.currentProgram;(Se===!0||hs===!0)&&(vn=hs===!0?_p(W,F,X,yt,Ne):Rr(W,F,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,vn,It));let Ca=!1,Xi=!1,us=!1,ve=vn.getUniforms(),an=It.uniforms;if(ut.useProgram(vn.program)&&(Ca=!0,Xi=!0,us=!0),W.id!==q&&(q=W.id,Xi=!0),Ca||Y!==E){ut.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",E.projectionMatrix),ve.setValue(O,"viewMatrix",E.matrixWorldInverse);let Qe=ve.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,Ve.setFromMatrixPosition(E.matrixWorld)),Qt.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,Xi=!0,us=!0)}if(It.needsLights&&(An.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",An.state.sunShadowMap,Dt),An.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",An.state.directionalShadowMap,Dt),An.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",An.state.spotShadowMap,Dt),An.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",An.state.pointShadowMap,Dt)),X.isSkinnedMesh){ve.setOptional(O,X,"bindMatrix"),ve.setOptional(O,X,"bindMatrixInverse");let ze=X.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ve.setValue(O,"boneTexture",ze.boneTexture,Dt))}X.isBatchedMesh&&(ve.setOptional(O,X,"batchingTexture"),ve.setValue(O,"batchingTexture",X._matricesTexture,Dt),ve.setOptional(O,X,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",X._indirectTexture,Dt),ve.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",X._colorsTexture,Dt));let $n=$.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&D.update(X,$,vn),(Xi||It.receiveShadow!==X.receiveShadow)&&(It.receiveShadow=X.receiveShadow,ve.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Qv()),Xi){if(ve.setValue(O,"toneMappingExposure",T.toneMappingExposure),It.needsLights&&Mp(an,us),_t&&W.fog===!0&&lt.refreshFogUniforms(an,_t),lt.refreshMaterialUniforms(an,W,xt,Ct,S.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){let ze=M,Qe=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(ze.textures[Qe]=ii.texture,ze.min[Qe]=ii.boundingBox.min,ze.max[Qe]=ii.boundingBox.max,ze.resolution[Qe]=ii.resolution,ze.intensity[Qe]=ii.intensity,Qe++);for(let ii in ze)ze[ii].length=Qe;an.probesSH.value=ze.textures,an.probesMin.value=ze.min,an.probesMax.value=ze.max,an.probesResolution.value=ze.resolution,an.probesIntensity.value=ze.intensity}pr.upload(O,Mu(It),an,Dt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(pr.upload(O,Mu(It),an,Dt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(O,"center",X.center),ve.setValue(O,"modelViewMatrix",X.modelViewMatrix),ve.setValue(O,"normalMatrix",X.normalMatrix),ve.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ze=W.uniformsGroups;for(let Qe=0,ii=ze.length;Qe<ii;Qe++){let wu=ze[Qe];vt.update(wu,vn),vt.bind(wu,vn)}}return vn}function Mp(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function bp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(E,F,$){let W=Ht.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=F,Ht.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let $=Ht.get(E);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,$=0){tt=E,V=F,U=$;let W=null,X=!1,_t=!1;if(E){let yt=Ht.get(E);if(yt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(O.FRAMEBUFFER,yt.__webglFramebuffer),it.copy(E.viewport),ct.copy(E.scissor),Lt=E.scissorTest,ut.viewport(it),ut.scissor(ct),ut.setScissorTest(Lt),q=-1;return}else if(yt.__webglFramebuffer===void 0)Dt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Dt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let Ot=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?W=Ot[F][$]:W=Ot[F],X=!0):E.samples>0&&Dt.useMultisampledRTT(E)===!1?W=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[$]:W=Ot,it.copy(E.viewport),ct.copy(E.scissor),Lt=E.scissorTest}else it.copy(gt).multiplyScalar(xt).round(),ct.copy(Ut).multiplyScalar(xt).round(),Lt=kt;if($!==0&&(W=L),ut.bindFramebuffer(O.FRAMEBUFFER,W)&&ut.drawBuffers(E,W),ut.viewport(it),ut.scissor(ct),ut.setScissorTest(Lt),X){let yt=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,$)}else if(_t){let yt=F;for(let Tt=0;Tt<E.textures.length;Tt++){let Ot=Ht.get(E.textures[Tt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,$,yt)}}else if(E!==null&&$!==0){let yt=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,$)}q=-1};function Su(E){let F=Ht.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Qt.textureFormatReadable(E.format),F.__typeReadable=Qt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,$,W,X,_t,Pt,yt=0){if(!(E&&E.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ot=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Tt);try{let qt=E.textures[yt],pe=qt.format,zt=qt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+yt);let he=Su(qt);if(he.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&$>=0&&$<=E.height-X&&O.readPixels(F,$,W,X,at.convert(pe),at.convert(zt),_t)}finally{ut.bindFramebuffer(O.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,F,$,W,X,_t,Pt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(F>=0&&F<=E.width-W&&$>=0&&$<=E.height-X){let Ot=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Tt);let qt=E.textures[yt],pe=qt.format,zt=qt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+yt);let he=Su(qt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),O.readPixels(F,$,W,X,at.convert(pe),at.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(O.READ_FRAMEBUFFER,Ot);let Ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lf(O,Ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(We),O.deleteSync(Ne),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,$=0){let W=Math.pow(2,-$),X=Math.floor(E.image.width*W),_t=Math.floor(E.image.height*W),Pt=F!==null?F.x:0,yt=F!==null?F.y:0;Dt.setTexture2D(E,0),ut.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Pt,yt,X,_t),ut.unbindTexture()},this.copyTextureToTexture=function(E,F,$=null,W=null,X=0,_t=0){let Pt,yt,Tt,Ot,qt,pe,zt,he,We,Ne=E.isCompressedTexture?E.mipmaps[_t]:E.image;if($!==null)Pt=$.max.x-$.min.x,yt=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,qt=$.min.y,pe=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-X);Pt=Math.floor(E.width*ve),yt=Math.floor(E.height*ve),E.isDataArrayTexture?Tt=Ne.depth:E.isData3DTexture?Tt=Math.floor(Ne.depth*ve):Tt=1,Ot=0,qt=0,pe=0}W!==null?(zt=W.x,he=W.y,We=W.z):(zt=0,he=0,We=0);let Le=at.convert(F.format),xn=at.convert(F.type),It;F.isData3DTexture?(Dt.setTexture3D(F,0),It=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Dt.setTexture2DArray(F,0),It=O.TEXTURE_2D_ARRAY):(Dt.setTexture2D(F,0),It=O.TEXTURE_2D),ut.activeTexture(O.TEXTURE0),ut.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let An=ut.getParameter(O.UNPACK_ROW_LENGTH),Se=ut.getParameter(O.UNPACK_IMAGE_HEIGHT),hs=ut.getParameter(O.UNPACK_SKIP_PIXELS),vn=ut.getParameter(O.UNPACK_SKIP_ROWS),Ca=ut.getParameter(O.UNPACK_SKIP_IMAGES);ut.pixelStorei(O.UNPACK_ROW_LENGTH,Ne.width),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ne.height),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),ut.pixelStorei(O.UNPACK_SKIP_ROWS,qt),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,pe);let Xi=E.isDataArrayTexture||E.isData3DTexture,us=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ve=Ht.get(E),an=Ht.get(F),$n=Ht.get(ve.__renderTarget),ze=Ht.get(an.__renderTarget);ut.bindFramebuffer(O.READ_FRAMEBUFFER,$n.__webglFramebuffer),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Qe=0;Qe<Tt;Qe++)Xi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,X,pe+Qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,_t,We+Qe)),O.blitFramebuffer(Ot,qt,Ot+Pt,qt+yt,zt,he,zt+Pt,he+yt,O.DEPTH_BUFFER_BIT,O.NEAREST);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ht.has(E)){let ve=Ht.get(E),an=Ht.get(F);ut.bindFramebuffer(O.READ_FRAMEBUFFER,z),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let $n=0;$n<Tt;$n++)Xi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,X,pe+$n):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,X),us?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,_t,We+$n):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,_t),X!==0?O.blitFramebuffer(Ot,qt,Ot+Pt,qt+yt,zt,he,zt+Pt,he+yt,O.COLOR_BUFFER_BIT,O.NEAREST):us?O.copyTexSubImage3D(It,_t,zt,he,We+$n,Ot,qt,Pt,yt):O.copyTexSubImage2D(It,_t,zt,he,Ot,qt,Pt,yt);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else us?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(It,_t,zt,he,We,Pt,yt,Tt,Le,xn,Ne.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(It,_t,zt,he,We,Ne.width,Ne.height,Tt,Le,Ne.data):O.texSubImage3D(It,_t,zt,he,We,Pt,yt,Tt,Le,xn,Ne):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,zt,he,Pt,yt,Le,xn,Ne.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,zt,he,Ne.width,Ne.height,Le,Ne.data):O.texSubImage2D(O.TEXTURE_2D,_t,zt,he,Pt,yt,Le,xn,Ne);ut.pixelStorei(O.UNPACK_ROW_LENGTH,An),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,hs),ut.pixelStorei(O.UNPACK_SKIP_ROWS,vn),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,Ca),_t===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(It),ut.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&Dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Dt.setTextureCube(E,0):E.isData3DTexture?Dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Dt.setTexture2DArray(E,0):Dt.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){V=0,U=0,tt=null,ut.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Fl=[-.6603,.5002,-.5602],Xn=`
precision highp float;
uniform float uExp;
const vec3 SD=vec3(-0.6603,0.5002,-0.5602),SC=vec3(3.15,2.22,1.28),SK=vec3(.47,.50,.62);
float sunAt(vec3 p){vec2 q=abs(p.xz+SD.xz*(32.8-p.y)*.62)-vec2(56.,37.5);float d=length(max(q,0.))+min(max(q.x,q.y),0.);return smoothstep(9.9,9.1,d);} // ظل السقف
// هوا الملعب: غبار ناعم بيضوّي جهة الشمس، وأشعة بتبيّن من تحت السقف
vec3 air(vec3 c,vec3 p){vec3 r=p-cameraPosition;float d=length(r);r/=d;float g=pow(.5+.5*dot(r,normalize(vec3(SD.x,.12,SD.z))),3.5);float a=(1.-exp(-max(d-20.,0.)*mix(.0022,.0052,g)))*mix(.85,.22,smoothstep(5.,18.,cameraPosition.y)); if(a<.004)return c; // من فوق طبقة الغبار أخفّ
 float L=.75; if(cameraPosition.y<14.){L=0.;for(int i=0;i<3;i++)L+=sunAt(cameraPosition+r*d*(.42+.24*float(i)));L/=3.;}
 return mix(c,mix(vec3(.30,.31,.38),vec3(1.55,.98,.50),g)*(.40+.75*L),a);}
vec3 tone(vec3 c){c*=uExp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(c,0.,1.);float l_=dot(c,vec3(.3,.6,.1));c=mix(vec3(l_),c,1.10);c*=mix(vec3(.90,.97,1.12),vec3(1.05,1.,.93),smoothstep(.0,.45,l_));c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
`,yi={uExp:{value:1},uTime:{value:0}},kl=82,os=22,sn,kh,vr,vd,Wn={},Ft={},_d={};async function Md(i,t=()=>{}){let e=async a=>{let o=await fetch(i+a+"?v="+(window.__v||""));if(!o.ok)throw new Error(a);return t(),o},n=new Ss,s=a=>new Promise((o,l)=>n.load(i+a+"?v="+(window.__v||""),c=>{c.colorSpace=ln,c.flipY=!1,c.anisotropy=4,t(),o(c)},void 0,l)),r;[sn,vr,kh,vd,...r]=await Promise.all([e("people.json").then(a=>a.json()),e("people.bin").then(a=>a.arrayBuffer()),e("anim.json").then(a=>a.json()),e("anim.bin").then(a=>a.arrayBuffer()),s("m.webp"),s("f.webp"),s("mh.webp"),s("fh.webp")]),sn.tex={m:r[0],f:r[1],mh:r[2],fh:r[3]},sn.bones.forEach((a,o)=>Ft[a]=o),sn.bones.forEach((a,o)=>_d[o]=Ft[a.endsWith("_l")?a.slice(0,-1)+"r":a.endsWith("_r")?a.slice(0,-1)+"l":a]);for(let a in kh){let[o,l,c,f]=kh[a],h=new Int16Array(vd,o,l*91),u=new Float32Array(l*91);for(let m=0;m<u.length;m++)u[m]=m%91<3?h[m]/8e3:h[m]/32767;Wn[a]={n:a,f:l,loop:!!c,ev:f,d:u,dur:(c?l:l-1)/30};let d=new Float32Array(u.length);for(let m=0;m<l;m++){let v=m*91;d[v]=-u[v],d[v+1]=u[v+1],d[v+2]=u[v+2];for(let g=0;g<os;g++){let p=v+3+_d[g]*4,_=v+3+g*4;d[_]=u[p],d[_+1]=-u[p+1],d[_+2]=-u[p+2],d[_+3]=u[p+3]}}Wn[a+"M"]={n:a+"M",f:l,loop:!!c,ev:f,d,dur:Wn[a].dur}}for(let a of"mf"){let o=sn[a].heads;sn[a].off=sn.parents.map((l,c)=>l<0?o[c]:[o[c][0]-o[l][0],o[c][1]-o[l][1],o[c][2]-o[l][2]]),sn[a].leg=o[Ft.pelvis][1]/.94234}return sn}var wn=Ft;var t_=new Set(["spine_02","spine_03","neck_01","head","clavicle_l","upperarm_l","lowerarm_l","hand_l","clavicle_r","upperarm_r","lowerarm_r","hand_r"]),Bi=new Float32Array(91),as=new Float32Array(os*4),xr=new Float32Array(os*3);function Ol(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Math.max(0,Math.min(i.f-1,n));let s=Math.floor(n),r=n-s,a=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),o=s*91,l=a*91,c=i.d;for(let f=0;f<91;f++)e[f]=c[o+f]+(c[l+f]-c[o+f])*r}function Bl(i,t,e,n){if(!(e<=0)){if(!n)for(let s=0;s<3;s++)i[s]+=(t[s]-i[s])*e;for(let s=0;s<os;s++){if(n&&!n[s])continue;let r=3+s*4,a=i[r]*t[r]+i[r+1]*t[r+1]+i[r+2]*t[r+2]+i[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)i[r+l]=i[r+l]*(1-e)+t[r+l]*o}}}function e_(i){for(let t=0;t<os;t++){let e=3+t*4,n=1/(Math.hypot(i[e],i[e+1],i[e+2],i[e+3])||1);i[e]*=n,i[e+1]*=n,i[e+2]*=n,i[e+3]*=n}}function te(i,t,e,n){let s=3+t*4,r=Math.sin(n/2),a=Math.cos(n/2),o=e===0?r:0,l=e===1?r:0,c=e===2?r:0,f=i[s],h=i[s+1],u=i[s+2],d=i[s+3];i[s]=a*f+o*d+l*u-c*h,i[s+1]=a*h-o*u+l*d+c*f,i[s+2]=a*u+o*h-l*f+c*d,i[s+3]=a*d-o*f-l*h-c*u}var n_=.48,Oh={shot:.345,pass:.3,drive:.3},Bh=null,Rs=null,i_=[0,.18,0,.8,0,0],_r=class{constructor(t,e=1){this.k=t,this.scale=e,this.o=new Float32Array(91),this.ph=Math.random(),this.idt=Math.random()*3,this.w=[1,0,0,0,0,0],this.act=null,this.aw=0,this.at=0,this.old=null,this.ow=0,this.lean=0,this.pitch=0,this.look=0,this.up=0,this.upc=null,this.bones=new Float32Array(os*12),this.joint=new Float32Array(os*3),this.lv=0;let n=()=>Math.random()-.5;if(this.sty=[n()*.7+.1,n()*.3+.08,n()*.6,n()*.16],!Rs){Rs=sn.bones.map(()=>-1);for(let s of["_l","_r"])Rs[Ft["upperarm"+s]]=Ft["lowerarm"+s],Rs[Ft["lowerarm"+s]]=Ft["hand"+s]}Bh||(Bh=sn.bones.map(s=>t_.has(s)))}update(t,e){let n=this.o,s=Math.hypot(t.vx,t.vz),r=Math.sin(t.h),a=Math.cos(t.h),o=t.vx*r+t.vz*a,l=t.vx*a-t.vz*r,c=1-Math.exp(-e*11),f=this.w,h=[0,0,0,0,0,0],u=s>.5?Math.abs(l)/s:0,d=o<-.35*s&&s>.5;if(s<.35)h[0]=1;else if(u>.72&&s<5.2)h[l>0?4:5]=Math.min(1,s/1.6),h[0]=1-Math.min(1,s/1.6);else if(s<1.7){let x=(s-.35)/1.35;h[0]=1-x,h[1]=x}else if(s<3.6){let x=(s-1.7)/1.9;h[1]=1-x,h[2]=x}else{let x=Math.min(1,(s-3.6)/2.6);h[2]=1-x,h[3]=x}let m=0;for(let x=0;x<6;x++)f[x]+=(h[x]-f[x])*c,m+=f[x];if(this.ph+=(d?-1:1)*e*Ia(s)*(s>.2?1:0),t.gp>=0&&s>.6){let x=t.gp-this.ph;x-=Math.round(x),this.ph+=x*Math.min(1,e*15)}this.ph-=Math.floor(this.ph),this.idt+=e;let v=!0,g=0,p=[Wn.idle,Wn.walk,Wn.jog,Wn.run,Wn.side,Wn.sideM];for(let x=0;x<6;x++){let b=f[x]/m;b<.01||(Ol(t.idle&&x===0?Wn[t.idle]:p[x],x?(this.ph+i_[x])%1*p[x].dur:this.idt,Bi),g+=b,v?(n.set(Bi),v=!1):Bl(n,Bi,b/g))}if(t.act!==(this.act&&this.act.n)&&(this.act&&this.aw>.05&&(this.old=this.act,this.ot=this.at,this.ow=this.aw),this.act=t.act?Wn[t.act]:null,this.act?this.aw=0:this.aw=0),this.old&&(this.ow-=e*5,this.ow<=0?this.old=null:(Ol(this.old,this.ot+=e,Bi),Bl(n,Bi,Math.min(1,this.ow)))),this.act){this.at=t.at||0;let x=this.act,b=x.loop?1:Math.min(1,Math.max(0,(x.dur+.02-this.at)/.2));this.aw=Math.min(1,this.aw+e*(t.snap?60:13)),Ol(x,this.at,Bi),Bl(n,Bi,this.aw*(x.n[0]==="f"?1:b)),!x.loop&&x.n[0]!=="f"&&(this.aw=Math.min(this.aw,Math.max(b,.001)))}t.up&&(this.upc=Wn[t.up]),this.up+=((t.up?1:0)-this.up)*(1-Math.exp(-e*9)),this.up>.02&&this.upc&&(Ol(this.upc,this.idt,Bi),Bl(n,Bi,this.up*.92,Bh)),e_(n);{let x=(1-this.aw*(this.act?1:0))*(f[1]+f[2]+f[3])/m,b=x*Math.max(0,Math.min(1,(s-2.6)/4.4)),C=this.sty;if(b>.01){let T=[Ft.thigh_l,Ft.thigh_r].map(I=>2*Math.atan2(n[3+I*4],n[6+I*4]));this.tm=(this.tm??-.3)+((T[0]+T[1])/2-(this.tm??-.3))*(1-Math.exp(-e*5)),["_l","_r"].forEach((I,N)=>{let L=(T[N]-this.tm)*b*n_;te(n,Ft["thigh"+I],0,L),te(n,Ft["foot"+I],0,-L*.45);let z=N?-1:1,k=Ft["upperarm"+I],V=2*Math.atan2(n[3+k*4],n[6+k*4]);te(n,k,0,V*b*C[0]),te(n,k,2,z*C[1]*b),te(n,Ft["lowerarm"+I],0,C[2]*b)}),te(n,Ft.spine_01,0,C[3]*b)}}if(this.act&&Oh[this.act.n.replace(/M$/,"")]){let x=this.act.n,b=x.endsWith("M")&&Oh[x.slice(0,-1)],C=Oh[b?x.slice(0,-1):x],T=b?"_l":"_r",I=(this.at-C+.16)/.16,N=(this.at-C)/.3,L=this.aw;if(I>0&&I<1){let z=Math.sin(I*Math.PI)*L;te(n,Ft["thigh"+T],0,.42*z),te(n,Ft["calf"+T],0,.75*z),te(n,Ft.spine_01,0,-.08*z)}else if(N>0&&N<1){let z=Math.sin(N*Math.PI)*L;te(n,Ft["thigh"+T],0,(x[0]==="p"?-.12:-.32)*z),te(n,Ft.spine_01,0,.14*z)}}let _=e>0?(s-this.lv)/e:0;this.lv=s;let y=1-this.aw*(this.act?1:0),M=this.ph0===void 0?0:Math.atan2(Math.sin(t.h-this.ph0),Math.cos(t.h-this.ph0))/Math.max(e,.004);this.ph0=t.h;let R=1-Math.exp(-e*7);this.lean+=(Math.max(-.44,Math.min(.44,-M*s*.0155))-this.lean)*R,this.pitch+=(Math.max(-.16,Math.min(.2,_*.016+s*.009))-this.pitch)*R;let S=Math.max(-1.15,Math.min(1.15,t.look||0));if(this.look+=(S-this.look)*(1-Math.exp(-e*8)),(y>.1||t.lookAlways)&&(te(n,Ft.head,1,this.look*.55),te(n,Ft.neck_01,1,this.look*.3),te(n,Ft.spine_03,1,this.look*.15)),t.nod&&(te(n,Ft.head,0,t.nod*.5),te(n,Ft.spine_02,0,t.nod*.5),te(n,Ft.spine_01,0,t.nod*.3)),t.idle==="stand"||t.calm){let x=y*this.w[0];te(n,Ft.thigh_l,2,-.16*x),te(n,Ft.thigh_r,2,.16*x)}{let x=t.jk&&!t.act&&!t.sk?t.jk:0;this.jk=(this.jk||0)+(x-(this.jk||0))*(1-Math.exp(-e*8));let b=this.jk*y;if(t.dn=0,b>.02){let C=.36*b;for(let T of["_l","_r"]){let I=T==="_l"?1:-1;te(n,Ft["thigh"+T],0,-C),te(n,Ft["calf"+T],0,C*2),te(n,Ft["foot"+T],0,-C),te(n,Ft["thigh"+T],2,-.13*I*b),te(n,Ft["upperarm"+T],2,.34*I*b)}te(n,Ft.spine_01,0,.2*b),te(n,Ft.head,0,-.16*b),t.dn=-.84*(1-Math.cos(C))*this.scale-.008*b}}if(t.sk==="trap"){let x=Math.sin(t.sku*Math.PI);te(n,Ft.thigh_r,0,-.5*x),te(n,Ft.calf_r,0,.42*x),te(n,Ft.spine_01,0,.12*x),te(n,Ft.upperarm_l,2,.3*x),te(n,Ft.upperarm_r,2,-.3*x)}else if(t.sk){let x=t.sku,b=Math.sin(Math.min(1,x*1.15)*Math.PI),C=t.sk==="stepM"?-1:1,T=C>0?"_l":"_r",I=C>0?"_r":"_l";if(t.sk==="spin")te(n,Ft.thigh_r,0,-.55*b),te(n,Ft.calf_r,0,.8*b);else if(t.sk==="drag")te(n,Ft.thigh_r,0,-.7*b),te(n,Ft.calf_r,0,.5*b);else{let N=Math.sin(Math.min(1,x*1.8)*Math.PI);te(n,Ft["thigh"+T],0,-.6*N),te(n,Ft["thigh"+T],2,.5*C*Math.sin(Math.min(1,x*1.8)*6.283)),te(n,Ft.spine_02,2,-.22*C*N)}te(n,Ft.upperarm_l,2,.5*b),te(n,Ft.upperarm_r,2,-.5*b),te(n,Ft.spine_01,0,.16*b)}t.ik&&(this.ik=t.ik);{let x=t.ik?1:0;this.ikw=t.snap?x:(this.ikw||0)+(x-(this.ikw||0))*(1-Math.exp(-e*(x?22:7)))}if(t.lw=0,t.tap>0&&!t.sk&&t.bl){t.lw=t.tap;let x=t.tapS;t.lt=Ft["thigh"+x],t.lc=Ft["calf"+x],t.lf=Ft["foot"+x]}if(t.sk&&t.bl){let x=t.sku,b=(T,I)=>x<=T||x>=I?0:Math.min(1,Math.sin((x-T)/(I-T)*Math.PI)*1.8),C="_r";if(t.sk==="trap")t.lw=b(-.35,.8);else if(t.sk==="drag")t.lw=b(.02,.75);else if(t.sk==="spin"){t.lw=b(0,.48);let T=b(.46,.95);T>t.lw&&(t.lw=T,C="_l")}t.lt=Ft["thigh"+C],t.lc=Ft["calf"+C],t.lf=Ft["foot"+C]}if(t.roll=0,t.dv){let x=(T,I,N)=>(N=Math.max(0,Math.min(1,(N-T)/(I-T))),N*N*(3-2*N)),b=x(.08,.3,t.at)*(1-x(.62,.95,t.at)),C=n[1]*sn[this.k].leg*this.scale;t.dv<0?t.y=-Math.max(0,C-.26)*.85*b:(t.y=.3*b,t.roll=.55*b*t.ds)}t.dn&&!t.dv&&(t.y=(t.y||0)+t.dn),this.solve(t,y)}solve(t,e=1){let n=this.ikw>.01?this.ik:null,s=this.ikw,r=this.o,a=sn[this.k].off,o=sn[this.k].heads,l=this.scale,c=sn.parents,f=this.bones,h=this.joint,u=this.lean*e+(t.roll||0),d=this.pitch*e,m=Math.sin(t.h/2),v=Math.cos(t.h/2),g=Math.sin(u/2),p=Math.cos(u/2),_=Math.sin(d/2),y=Math.cos(d/2),M=_*p,R=_*-g*0,S=y*g,x=y*p,b=1/Math.hypot(M,R,S,x);M*=b,S*=b,x*=b;let C=v*M+m*S,T=v*R+m*x,I=v*S-m*M,N=v*x-m*R;for(let L=0;L<os;L++){let z=3+L*4,k=r[z],V=r[z+1],U=r[z+2],tt=r[z+3],q=c[L],Y=L*4,it,ct,Lt,J,mt,Mt,Ct,xt,Bt,Ae;if(q<0)it=C,ct=T,Lt=I,J=N,mt=t.x,Mt=t.y||0,Ct=t.z,xt=r[0]*l,Bt=r[1]*sn[this.k].leg*l,Ae=r[2]*l;else{let Dt=q*4;it=as[Dt],ct=as[Dt+1],Lt=as[Dt+2],J=as[Dt+3],mt=xr[q*3],Mt=xr[q*3+1],Ct=xr[q*3+2];let P=a[L];xt=P[0]*l,Bt=P[1]*l,Ae=P[2]*l}let gt=2*(ct*Ae-Lt*Bt),Ut=2*(Lt*xt-it*Ae),kt=2*(it*Bt-ct*xt);mt+=xt+J*gt+ct*kt-Lt*Ut,Mt+=Bt+J*Ut+Lt*gt-it*kt,Ct+=Ae+J*kt+it*Ut-ct*gt,xr[L*3]=h[L*3]=mt,xr[L*3+1]=h[L*3+1]=Mt,xr[L*3+2]=h[L*3+2]=Ct;let bt=J*k+it*tt+ct*U-Lt*V,Gt=J*V-it*U+ct*tt+Lt*k,Wt=J*U+it*V-ct*k+Lt*tt,le=J*tt-it*k-ct*V-Lt*U,ge=n&&Rs[L]>0&&(!t.one||L===Ft.upperarm_r||L===Ft.lowerarm_r)?n:null,Ve=s;if(t.lw>.02&&(L===t.lt||L===t.lc)){let Dt=t.lc,P=t.lf,w=Math.hypot(...a[Dt])*l,B=Math.hypot(...a[P])*l,et=[t.bl[0],t.bl[1]+.2,t.bl[2]];if(Ve=t.lw,L===t.lt){let Q=et[0]-mt,lt=et[1]-Mt,ft=et[2]-Ct,Z=Math.hypot(Q,lt,ft)||1,j=Math.min(Z,(w+B)*.985);t.lk=Math.max(0,Math.min(1,(w+B+.22-Z)/.2)),Q/=Z,lt/=Z,ft/=Z;let ot=Math.max(-1,Math.min(1,(w*w+j*j-B*B)/(2*w*j))),Et=Math.sqrt(1-ot*ot),D=Math.sin(t.h),K=Math.cos(t.h),nt=0,at=D*Q+K*ft;D-=Q*at,nt-=lt*at,K-=ft*at;let pt=Math.hypot(D,nt,K)||1;ge=[mt+(Q*ot+D/pt*Et)*w,Mt+(lt*ot+nt/pt*Et)*w,Ct+(ft*ot+K/pt*Et)*w]}else ge=et;Ve*=t.lk}if(ge){let Dt=a[Rs[L]>0?Rs[L]:L===t.lt?t.lc:t.lf],P=2*(Gt*Dt[2]-Wt*Dt[1]),w=2*(Wt*Dt[0]-bt*Dt[2]),B=2*(bt*Dt[1]-Gt*Dt[0]),et=Dt[0]+le*P+Gt*B-Wt*w,Q=Dt[1]+le*w+Wt*P-bt*B,lt=Dt[2]+le*B+bt*w-Gt*P,ft=Math.hypot(et,Q,lt)||1;et/=ft,Q/=ft,lt/=ft;let Z=ge[0]-mt,j=ge[1]-Mt,ot=ge[2]-Ct,Et=Math.hypot(Z,j,ot)||1;Z=et+(Z/Et-et)*Ve,j=Q+(j/Et-Q)*Ve,ot=lt+(ot/Et-lt)*Ve;let D=Math.hypot(Z,j,ot)||1;Z/=D,j/=D,ot/=D;let K=Q*ot-lt*j,nt=lt*Z-et*ot,at=et*j-Q*Z,pt=1+et*Z+Q*j+lt*ot,vt=Math.hypot(K,nt,at,pt);if(vt>1e-4){K/=vt,nt/=vt,at/=vt,pt/=vt;let Vt=pt*bt+K*le+nt*Wt-at*Gt,rt=pt*Gt-K*Wt+nt*le+at*bt,jt=pt*Wt+K*Gt-nt*bt+at*le,Nt=pt*le-K*bt-nt*Gt-at*Wt;bt=Vt,Gt=rt,Wt=jt,le=Nt}}as[Y]=bt,as[Y+1]=Gt,as[Y+2]=Wt,as[Y+3]=le;let be=o[L],ce=L*12,we=(1-2*(Gt*Gt+Wt*Wt))*l,Ce=2*(bt*Gt-Wt*le)*l,O=2*(bt*Wt+Gt*le)*l,Ye=2*(bt*Gt+Wt*le)*l,ye=(1-2*(bt*bt+Wt*Wt))*l,Qt=2*(Gt*Wt-bt*le)*l,ut=2*(bt*Wt-Gt*le)*l,Re=2*(Gt*Wt+bt*le)*l,Ht=(1-2*(bt*bt+Gt*Gt))*l;f[ce]=we,f[ce+1]=Ce,f[ce+2]=O,f[ce+3]=mt-(we*be[0]+Ce*be[1]+O*be[2]),f[ce+4]=Ye,f[ce+5]=ye,f[ce+6]=Qt,f[ce+7]=Mt-(Ye*be[0]+ye*be[1]+Qt*be[2]),f[ce+8]=ut,f[ce+9]=Re,f[ce+10]=Ht,f[ce+11]=Ct-(ut*be[0]+Re*be[1]+Ht*be[2])}}},yd=`
precision highp sampler2D;
uniform sampler2D uB; in float row; in float part; in vec4 bj; in vec4 bw;
vec4 B(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(out vec3 wp,out vec3 wn){
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<.0005)continue; int j=int(bj[i]+.5)*3; a+=B(j)*w; b+=B(j+1)*w; c+=B(j+2)*w;}
  vec4 p=vec4(position*2.0479375,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
}`,s_=`
vec3 lit(vec3 n,float sun,vec3 wrap){ // شمس + سما + ارتداد من العشب
  vec3 r=mix(vec3(.20,.25,.10),SK,smoothstep(-1.,.9,n.y))*(1.+.55*(1.-sun));
  return r+SC*sun*max(vec3(0.),(dot(n,SD)+wrap)/(1.+wrap));
}`,Hl=class{constructor(t,e,n=2){this.max=e,this.data=new Float32Array(kl*e*4);let s=this.tex=new rr(this.data,kl,e,Bn,In);s.minFilter=s.magFilter=De,s.needsUpdate=!0,this.kit=document.createElement("canvas"),this.kit.width=1024,this.kit.height=1024,this.kt=new bs(this.kit),this.kt.flipY=!1,this.kt.anisotropy=4,this.people=[],this.group=new Qn,t.add(this.group),this.batches={},this.shScene=new Ji,this.shU={uR:{value:new Me(0,0,40,24)}},this.feet(e),this.uni={uB:{value:s},uKit:{value:this.kt},uExp:yi.uExp,uM:{value:new Me}}}batch(t,e,n,s){let r=t+e+n+(s?"S":"");if(this.batches[r])return this.batches[r];let[a,o,l,c]=sn[t].meshes[e+"_"+n],f=new di(new Int16Array(vr,a,o*12),12),h=new mi,u=new di(new Uint8Array(vr,a,o*24),24),d=new di(new Int8Array(vr,a,o*24),24),m=new di(new Uint16Array(vr,a,o*12),12);h.setAttribute("position",new Fn(f,3,0,!0)),h.setAttribute("part",new Fn(u,1,6,!1)),h.setAttribute("normal",new Fn(d,3,8,!0)),h.setAttribute("uv",new Fn(m,2,6,!0)),h.setAttribute("bj",new Fn(u,4,16,!1)),h.setAttribute("bw",new Fn(u,4,20,!0)),h.setIndex(new qe(new Uint16Array(vr,l,c),1));let v=new pi(new Float32Array(this.max),1);v.setUsage(El),h.setAttribute("row",v),h.instanceCount=0;let g=e!=="body",p=new de(h,this.mat(t,g));p.frustumCulled=!1,p.renderOrder=5,this.group.add(p);let _={g:h,row:v,m:p,n:0,only:s};return s&&(this.group.remove(p),p.material=this.smat(),this.shScene.add(p)),this.batches[r]=_}smat(){return this.sm||(this.sm=new Be({glslVersion:bn,uniforms:{...this.uni,...this.shU},depthTest:!1,depthWrite:!1,side:Ee,vertexShader:"uniform vec4 uR;"+yd+`void main(){vec3 p,n;skin(p,n);p.xz-=vec2(${(Fl[0]/Fl[1]*1).toFixed(4)},${(Fl[2]/Fl[1]*1).toFixed(4)})*max(p.y,0.);gl_Position=vec4((p.xz-uR.xy)/uR.zw,0.,1.);}`,fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(1.,0.,0.,1.);}"}))}feet(t){let e=new mi;e.setAttribute("position",new xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.fa=new pi(new Float32Array(t*12),4),this.fa.setUsage(El),e.setAttribute("f",this.fa),e.instanceCount=0,this.fm=new de(e,new Be({glslVersion:bn,uniforms:this.shU,depthTest:!1,depthWrite:!1,transparent:!0,side:Ee,blending:Go,blendSrc:ea,blendDst:ea,vertexShader:"uniform vec4 uR;in vec4 f;out vec3 v;void main(){v=vec3(position.xy,f.w);gl_Position=vec4((f.xy+position.xy*f.z-uR.xy)/uR.zw,0.,1.);}",fragmentShader:"precision mediump float;in vec3 v;out vec4 o;void main(){float a=max(0.,1.-dot(v.xy,v.xy));o=vec4(0.,a*a*v.z,0.,0.);}"})),this.fm.frustumCulled=!1,this.fm.renderOrder=9,this.shScene.add(this.fm)}mat(t,e){let n=sn[t];return new Be({glslVersion:bn,side:Ee,uniforms:{...this.uni,uT:{value:sn.tex[t+(e?"h":"")]},uD:{value:new Me(n.knee,n.short,n.top,n.sleeve)},uE:{value:new Me(n.wrist,n.ankle,n.hem,n.height)}},vertexShader:yd+"out vec2 vU;out vec3 vN;out vec3 vR;out vec3 vP;out vec3 vRn;flat out int vPart;flat out int vRow;void main(){vec3 p,n;skin(p,n);vU=uv;vN=n;vP=p;vR=position*2.0479375;vRn=normal;vPart=int(part+.5);vRow=int(row+.5);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Xn+s_+`precision highp sampler2D;uniform sampler2D uB,uT,uKit;uniform vec4 uD,uE;in vec2 vU;in vec3 vN,vR,vP,vRn;flat in int vPart,vRow;out vec4 o;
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
  if(!gl_FrontFacing&&${!e})c*=.55; c=c*l*ao+s*SC*.5+rim*SK*(c+.10)+bk*SC*(c*.9+.16); if(skin>0.)c+=vec3(.34,.07,.03)*pow(max(0.,1.-abs(dot(n,SD))),3.)*sun*.35; c=mix(c,I(8).rgb,I(8).w); o=vec4(tone(air(c,vP)),1.); }`})}add(t){return t.row=this.people.length,t.an=new _r(t.k,t.scale||1),this.people.push(t),this.paint(t),t}clear(){this.people.length=0}paint(t){let e=a=>{let o=new fe(a);return[o.r,o.g,o.b]},n=(t.row*kl+66)*4,s=(a,o,l)=>{this.data.set(typeof o=="string"?e(o):o,n+a*4),this.data[n+a*4+3]=l},r=t.kit;s(0,r.a,r.p),s(1,r.b,t.row%32),s(2,r.s,t.gk?1:0),s(3,r.o,0),s(4,r.n,0),s(5,t.skin,t.beard||0),s(6,t.hc,0),s(7,r.shoe||"#ffffff",0),s(8,[0,0,0],0)}names(t){let e=this.kit.getContext("2d");e.clearRect(0,0,1024,1024),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let n of this.people){let s=n.row%32,r=s%8*128,a=(s>>3)*128;e.font=`700 ${n.num>9?104:118}px ${t}`,e.save(),e.translate(r+64,a+70),e.scale(n.num>9?.92:1,1),e.fillText(n.num,0,0),e.restore();let o=s%4*256,l=512+(s>>2)*64;e.font=`700 46px ${t}`,e.fillText(n.name,o+128,l+33,240)}this.kt.needsUpdate=!0}draw(t,e=16,n=90){let s=this.fa.array,r=0,a=0;for(let l in this.batches)this.batches[l].n=0;let o=(l,c,f,h,u)=>{let d=this.batch(l,c,f,u);d.row.array[d.n++]=h};for(let l of this.people){if(l.hide)continue;this.data.set(l.an.bones,l.row*kl*4);let c=l.an.joint,f=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),h=f<e?"hi":f<n?"mid":"low";o(l.k,"body",h,l.row),l.hair&&o(l.k,l.hair,h,l.row),l.lod=h,o(l.k,"body",f<e?"mid":"low",l.row,!0),l.hair&&o(l.k,l.hair,"low",l.row,!0);for(let u of[wn.foot_l,wn.foot_r,wn.pelvis]){let d=u*3,m=Math.max(0,c[d+1]-(u===wn.pelvis?.9:.09)),v=u===wn.pelvis?.62:.3;s.set([c[d],c[d+2],v*(1+m),(u===wn.pelvis?.42:.85)/(1+m*5)],a++*4)}}for(let l in this.batches){let c=this.batches[l];c.g.instanceCount=c.n,c.m.visible=c.n>0,c.row.needsUpdate=c.n>0}this.fa.needsUpdate=!0,this.fm.geometry.instanceCount=a,this.tex.needsUpdate=!0}};var Hh="out vec3 vP;out vec2 vU;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}",ni=i=>new Be({glslVersion:bn,...i,uniforms:{uExp:yi.uExp,uTime:yi.uTime,...i.uniforms||{}}}),cn=i=>{let t=new fe(i);return new G(t.r,t.g,t.b)};async function bd(i,t,e,n=()=>{}){let s=new Ss,r=(gt,Ut)=>new Promise((kt,bt)=>s.load(t+gt,Gt=>{Gt.flipY=!1,Ut&&(Gt.colorSpace=ln),n(),kt(Gt)},void 0,bt)),a={uS:{value:null},uR:{value:null},uAd:{value:null}},[o,l,c,f]=await Promise.all([fetch(t+"stadium.json").then(gt=>gt.json()),fetch(t+"stadium.bin").then(gt=>(n(),gt.arrayBuffer())),r("grass.webp"),r("crowd.webp",!0)]),h={meta:o,SH:a};c.wrapS=c.wrapT=xs,c.anisotropy=e>0?8:4;let u=new de(new Pn(150,118).rotateX(-Math.PI/2),ni({uniforms:{uG:{value:c},uAd:a.uAd,uS:a.uS,uR:a.uR},vertexShader:Hh,fragmentShader:Xn+`uniform sampler2D uG,uS,uAd;uniform float uTime;uniform vec4 uR;in vec3 vP;out vec4 o;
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
  float edge=smoothstep(57.6,60.,a.x)+smoothstep(39.2,41.5,a.y); c*=vec3(.90,1.,1.02); c=mix(c,vec3(.050,.052,.056)*lt,clamp(edge,0.,1.)); o=vec4(tone(air(c,vP)),1.); }`}));u.renderOrder=0,i.add(u);let[d,m]=o.stand,v=0,g=new Oe;g.setAttribute("position",new qe(new Float32Array(l,0,d*3),3)),v+=d*12,g.setAttribute("col",new qe(new Uint8Array(l,v,d*4),4,!0)),v+=d*4,g.setIndex(new qe(new Uint32Array(l,v,m),1)),v+=m*4;let p=new de(g,ni({side:Ee,vertexShader:"in vec4 col;out vec3 vC,vP;void main(){vC=col.rgb*col.rgb;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Xn+"in vec3 vC,vP;out vec4 o;void main(){o=vec4(tone(air(vC*vec3(.95,.80,.62)*mix(vec3(.33,.36,.45),vec3(1.05,.80,.55),sunAt(vP))+vec3(.006,.008,.011),vP)),1.);}"}));p.frustumCulled=!1,i.add(p);let[_,y]=o.crowd,M=new di(new Float32Array(l,v,_*7),7);v+=_*28;let R=new Oe;R.setAttribute("position",new Fn(M,3,0)),R.setAttribute("d",new Fn(M,4,3)),R.setIndex(new qe(new Uint32Array(l,v,y),1));let S=h.crowdU={uC:{value:f},uA:{value:cn("#0f4fc4")},uB2:{value:cn("#e8357f")},uA2:{value:cn("#ffffff")},uB3:{value:cn("#ffffff")},uMood:{value:new Jt(.15,.15)}};f.anisotropy=2,f.generateMipmaps=!0;let x=new de(R,ni({side:Ee,alphaToCoverage:!0,uniforms:S,vertexShader:"in vec4 d;out vec4 vD;out vec3 vP;void main(){vD=d;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Xn+`uniform sampler2D uC;uniform vec3 uA,uB2,uA2,uB3;uniform vec2 uMood;uniform float uTime;in vec4 vD;in vec3 vP;out vec4 o;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){ float W=.52; float u=vD.x/W+mod(vD.z,2.)*.5,id=floor(u),f=fract(u); vec2 k=vec2(id,vD.z); float r=h(k),r2=h(k+7.7),r3=h(k+19.1); if(r3<.025)discard; float al=abs(fract(vD.x/19.)-.5)*19.; if(al<.62)discard;
  float side=smoothstep(-16.,16.,vP.x+(r-.5)*26.); float mood=mix(uMood.x,uMood.y,step(.5,side)); float wave=sin(uTime*(3.4+r*2.6)+r2*40.);
  float up=step(1.-mood,r2*.75+.25*(wave*.5+.5)); float y=vD.y*1.95+.50*(1.-up)-abs(wave)*.20*mood*up-(r-.5)*.12-.10; if(y>2.25||y<0.)discard;
  float cell=floor(r*15.99); vec2 cs=vec2(mod(cell,8.),floor(cell/8.)*2.+up); vec2 q=vec2(.5+(f-.5)*.50,1.-y/2.28); vec2 uv=(cs+q)/vec2(8.,4.); vec2 dx=vec2(dFdx(vD.x)/W*.50/8.,-dFdx(vD.y)*1.95/2.28/4.),dy=vec2(dFdy(vD.x)/W*.50/8.,-dFdy(vD.y)*1.95/2.28/4.);
  vec4 t=textureGrad(uC,uv,dx*.8,dy*.8); float cv=clamp((t.a-.30)*2.6,0.,1.); if(cv<.08)discard; vec3 c=t.rgb; if(t.a<.86){ vec3 tc=side<.5?(r2<.62?uA:uA2):(r2<.62?uB2:uB3); vec3 nt=r3<.4?vec3(.55):r3<.6?vec3(.05,.06,.09):r3<.8?vec3(.30,.06,.05):vec3(.05,.12,.25); c=t.r*mix(nt,tc,step(.36,fract(r3*7.3))*.86+.02); }
  float b=clamp(vD.w,.25,1.6)*.52; b*=.45+.55*smoothstep(.05,1.0,vD.y*1.95); c*=b*mix(vec3(.60,.64,.78),vec3(2.35,1.75,1.10),sunAt(vP)); float fl=step(.99935,h(k+floor(uTime*7.)))*step(.35,vD.y)*step(vD.y,.6); c=air(c,vP)+fl*vec3(1.6); o=vec4(tone(c),cv); }`}));x.frustumCulled=!1,i.add(x),h.crowd=x;let b=document.createElement("canvas");b.width=1024,b.height=768;let C=new bs(b);C.wrapS=xs,C.flipY=!0,C.colorSpace=ln,C.anisotropy=4,h.ads={cv:b,at:C};let T=h.adM=ni({side:Ee,uniforms:{uT:{value:C},uF:{value:0},uFc:{value:new G(1,.8,.2)}},vertexShader:Hh,fragmentShader:Xn+"uniform sampler2D uT;uniform float uTime,uF;uniform vec3 uFc;in vec2 vU;in vec3 vP;out vec4 o;void main(){float pg=floor(uTime/9.),k=fract(uTime/9.)*9.;float s=(dFdx(vU.x)<0.?-vU.x:vU.x)*2.;float y=1.-vU.y;float sl=smoothstep(8.4,9.,k);float yy=y+sl,row=mod(pg+floor(yy),6.);vec2 uv=vec2(s,1.-(row+clamp(fract(yy),.03,.97))/6.);vec3 c=textureGrad(uT,uv,dFdx(vec2(s,-y/6.)),dFdy(vec2(s,-y/6.))).rgb;float w=smoothstep(.55,0.,abs(fract(vU.x*.5)-fract(uTime*.9)));c=mix(c,uFc*(.35+1.2*w),uF);vec2 px=abs(fract(vec2(vU.x*1024.,vU.y*32.))-.5);o=vec4(tone(air(c*1.15+.012,vP)),1.);}"});a.uAd.value=C,C.generateMipmaps=!0,C.minFilter=ki;let I=[],N=[],L=[],z=(gt,Ut,kt,bt,Gt,Wt)=>{let le=I.length/3;I.push(gt[0],kt,gt[1],Ut[0],kt,Ut[1],Ut[0],bt,Ut[1],gt[0],bt,gt[1]),N.push(Gt,0,Wt,0,Wt,1,Gt,1),L.push(le,le+1,le+2,le,le+2,le+3)};z([-56,-38.6],[56,-38.6],.05,.98,0,3.5),z([56,38.6],[-56,38.6],.05,.98,0,3.5),z([-57.4,37],[-57.4,5.4],.05,.98,0,1),z([-57.4,-5.4],[-57.4,-37],.05,.98,.5,1.5),z([-57.4,5.4],[-57.4,-5.4],.05,.98,0,.34),z([57.4,-37],[57.4,37],.05,.98,0,2.3);let k=0,V=o.led;for(let gt=0;gt<V.p.length;gt++){let Ut=V.p[gt],kt=V.p[(gt+1)%V.p.length],bt=Math.hypot(Ut[0]-kt[0],Ut[1]-kt[1])/44;z(kt,Ut,V.y0,V.y1,40+k+bt,40+k),k+=bt}let U=new Oe;U.setAttribute("position",new xe(I,3)),U.setAttribute("uv",new xe(N,2)),U.setIndex(L);let tt=new de(U,T);tt.frustumCulled=!1,i.add(tt);let q=[],Y=[],it=[];o.lamps.forEach((gt,Ut)=>{let kt=q.length/3;for(let[bt,Gt]of[[-1,-1],[1,-1],[1,1],[-1,1]])q.push(gt[0],gt[1],gt[2]),Y.push(bt,Gt);it.push(kt,kt+1,kt+2,kt,kt+2,kt+3)});let ct=new Oe;ct.setAttribute("position",new xe(q,3)),ct.setAttribute("uv",new xe(Y,2)),ct.setIndex(it);let Lt=new de(ct,ni({transparent:!0,depthWrite:!1,blending:is,vertexShader:"out vec2 vU;void main(){vU=uv;vec4 p=viewMatrix*vec4(position,1.);p.xy+=uv*3.4;gl_Position=projectionMatrix*p;}",fragmentShader:"precision mediump float;in vec2 vU;out vec4 o;void main(){float d=length(vU*vec2(.75,1.));float c=smoothstep(.17,.10,abs(vU.x)*.8)*smoothstep(.12,.06,abs(vU.y));float g=pow(max(0.,1.-d),3.2);float s=pow(max(0.,1.-abs(vU.y)*7.),2.)*pow(max(0.,1.-abs(vU.x)),2.)*.35;o=vec4(vec3(.92,.96,1.)*(c*.7+g*.07+s*.1),1.);}"}));Lt.frustumCulled=!1,Lt.renderOrder=8,i.add(Lt),h.lamps=Lt;let J=new de(new lr(300,24,12),ni({side:mn,depthWrite:!1,vertexShader:Hh,fragmentShader:Xn+"in vec3 vP;out vec4 o;void main(){float y=normalize(vP).y;vec3 d=normalize(vP);float sd=max(0.,dot(d,SD)); vec3 c=mix(vec3(1.05,.72,.46),vec3(.20,.29,.52),smoothstep(0.,.62,y)); c+=vec3(1.5,.75,.25)*pow(sd,6.)*.6+vec3(3.,2.2,1.2)*pow(sd,90.)+vec3(9.)*smoothstep(.9985,.9992,sd); if(d.y<-.12){o=vec4(.035,.04,.045,1.);return;}vec2 q=d.xz/(y+.12)*1.4;float f=0.,a=.5;for(int i=0;i<4;i++){f+=a*(sin(q.x*1.7+sin(q.y*1.3+float(i)))*sin(q.y*1.9+sin(q.x*1.1)));q=q*2.03+3.1;a*=.5;}c=mix(c,mix(vec3(.62,.50,.52),vec3(1.8,1.2,.72),pow(sd,2.)),smoothstep(.05,.5,f)*.55);o=vec4(tone(c),1.);}"}));J.renderOrder=-1,J.frustumCulled=!1,i.add(J);let mt=ni({vertexShader:"out vec3 vN;void main(){vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Xn+"in vec3 vN;out vec4 o;void main(){vec3 n=normalize(vN);o=vec4(tone(vec3(.72)*(SK+SC*.8*max(0.,dot(n,SD)))),1.);}"});h.nets=[];for(let gt of[-1,1]){let Ut=new Qn;Ut.position.x=gt*52.56,Ut.scale.x=gt;let kt=(ce,we,Ce,O,Ye,ye)=>{let Qt=new de(new or(Ye,Ye,O,10),mt);Qt.position.set(ce,we,Ce),ye==="z"&&(Qt.rotation.x=Math.PI/2),ye==="x"&&(Qt.rotation.z=Math.PI/2),Ut.add(Qt)};kt(0,1.25,3.72,2.5,.06),kt(0,1.25,-3.72,2.5,.06),kt(0,2.5,0,7.56,.06,"z");for(let ce of[-1,1])kt(.95,2.46,ce*3.72,1.9,.025,"x"),kt(1.9,.02,0,7.4,.025,"z");let bt={uHit:{value:new Me(0,0,0,0)}},Gt=[],Wt=[],le=[],ge=(ce,we,Ce,O,Ye)=>{let ye=Gt.length/3;for(let Qt=0;Qt<=we;Qt++)for(let ut=0;ut<=Ce;ut++)Gt.push(...ce(Qt/we,ut/Ce)),Wt.push(Qt/we*O,ut/Ce*Ye);for(let Qt=0;Qt<we;Qt++)for(let ut=0;ut<Ce;ut++){let Re=ye+Qt*(Ce+1)+ut;le.push(Re,Re+1,Re+Ce+2,Re,Re+Ce+2,Re+Ce+1)}};ge((ce,we)=>[1.9+.22*Math.sin(we*Math.PI)*.6+0,(1-we)*2.44,(ce-.5)*7.4],24,9,7.4,2.44),ge((ce,we)=>[we*1.9,2.46-.12*Math.sin(we*Math.PI),(ce-.5)*7.4],24,6,7.4,1.9);for(let ce of[-1,1])ge((we,Ce)=>[we*1.9,(1-Ce)*2.44,ce*3.7],6,8,1.9,2.44);let Ve=new Oe;Ve.setAttribute("position",new xe(Gt,3)),Ve.setAttribute("uv",new xe(Wt,2)),Ve.setIndex(le);let be=new de(Ve,ni({side:Ee,transparent:!0,depthWrite:!1,uniforms:bt,vertexShader:"uniform vec4 uHit;uniform float uTime;out vec2 vU;void main(){vU=uv;vec3 p=position;float d=length((p-uHit.xyz)*vec3(.6,1.,1.));float k=uHit.w*exp(-d*d*1.1);float e=smoothstep(0.,.5,p.x)*smoothstep(0.,.25,p.y);p.x+=k*e*1.0;p.y+=sin(d*5.-uTime*18.)*abs(uHit.w)*.05*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Xn+"in vec2 vU;out vec4 o;void main(){vec2 q=vU/.125;q=vec2(q.x+q.y,q.x-q.y)*.5;vec2 w=fwidth(q);vec2 d=abs(fract(q)-.5);vec2 l=smoothstep(vec2(.43)-w*.8,vec2(.47),d);float a=max(l.x,l.y)*min(1.,.16/max(w.x,w.y)+.12);o=vec4(tone(vec3(.75)),a*.85);}"}));be.renderOrder=6,be.frustumCulled=!1,Ut.add(be),i.add(Ut),h.nets.push(bt.uHit.value)}for(let gt of[-1,1])for(let Ut of[-1,1]){let kt=new de(new or(.02,.02,1.5,6),mt);kt.position.set(gt*52.5,.75,Ut*34),i.add(kt);let bt=new de(new Pn(.45,.3,6,1),ni({side:Ee,uniforms:{uC:{value:cn("#ffc42e")}},vertexShader:"uniform float uTime;void main(){vec3 p=position;p.z+=sin(p.x*9.-uTime*7.)*.05*(p.x+.22);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Xn+"uniform vec3 uC;out vec4 o;void main(){o=vec4(tone(uC*.9),1.);}"}));bt.position.set(gt*52.5+.23,1.33,Ut*34),i.add(bt)}let Mt=new mi,Ct=new Pn(1,1,8,3);Mt.index=Ct.index,Mt.attributes.position=Ct.attributes.position,Mt.attributes.uv=Ct.attributes.uv;let xt=[],Bt=new Float32Array(l,d*16+m*4,_*7);for(let gt=0;gt<46;gt++){let Ut,kt,bt=0;do Ut=Math.floor(_/2*((gt*.6180339+bt*.137)%1))*2,kt=Bt[Ut*7],bt++;while(Math.abs(kt)<22&&bt<9);xt.push(kt,Bt[Ut*7+1]+2.1,Bt[Ut*7+2],gt*1.7)}Mt.setAttribute("ins",new pi(new Float32Array(xt),4)),Mt.instanceCount=46;let Ae=new de(Mt,ni({side:Ee,uniforms:{uA:S.uA,uB2:S.uB2,uA2:S.uA2,uB3:S.uB3,uMood:S.uMood},vertexShader:"in vec4 ins;uniform float uTime;uniform vec2 uMood;out vec2 vU;out float vS;out float vL;void main(){vU=uv;vS=ins.x;float m=ins.x<0.?uMood.x:uMood.y;float a=sin(uTime*(1.1+m*2.)+ins.w)*.75;vec2 p=vec2((position.x+.5)*2.6,position.y*1.7+1.2);float r=sin(p.x*3.-uTime*6.+ins.w)*.16*p.x;vL=.8+r*.9;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vec3 t=normalize(vec3(-ins.z,0.,ins.x));vec3 w=ins.xyz+t*p.x+vec3(0.,p.y+.4,0.)+vec3(0.,0.,r);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Xn+"uniform vec3 uA,uB2,uA2,uB3;in vec2 vU;in float vS,vL;out vec4 o;void main(){vec3 a=vS<0.?uA:uB2,b=vS<0.?uA2:uB3;vec3 c=abs(vU.y-.5)<.17?b:a;o=vec4(tone(c*c*vec3(1.5,1.2,.9)*vL+c*.42*vL),1.);}"}));return Ae.frustumCulled=!1,i.add(Ae),h}function Sd(i,t,e,n,s){let{cv:r,at:a}=i.ads,o=r.getContext("2d"),l=s.length,c=r.width;o.textAlign="center",o.textBaseline="middle",s.forEach((f,h)=>{let[u,d,m]=f;o.fillStyle=d,o.fillRect(0,h*128,c,128),o.fillStyle=m,o.font=`700 74px ${t}`,o.direction="rtl";for(let v of[.25,.75])o.fillText(u,c*v,h*128+66,c*.42)}),a.needsUpdate=!0}function wd(i){let t=(1+Math.sqrt(5))/2,e=[];for(let a of[-1,1])for(let o of[-t,t])e.push([0,a,o],[a,o,0],[o,0,a]);let n=e.map(a=>new G(...a).normalize()),s=new de(new lr(.125,28,18),ni({uniforms:{uV:{value:n},uK:{value:cn("#101426")},uK2:{value:cn("#ff9d1e")}},vertexShader:"out vec3 vO,vN,vP;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Xn+"uniform vec3 uV[12],uK,uK2;in vec3 vO,vN,vP;out vec4 o;void main(){vec3 q=normalize(vO);float a=-1.,b=-1.;for(int i=0;i<12;i++){float d=dot(q,uV[i]);if(d>a){b=a;a=d;}else if(d>b)b=d;}float w=fwidth(a)+.002;float pn=smoothstep(.885-w,.885+w,a-.35*(b-.45)*(1.));float rg=smoothstep(.862-w,.862+w,a-.35*(b-.45))-pn;float sm=1.-smoothstep(.004,.012+w,abs(a-b));vec3 c=mix(vec3(.93),uK,pn);c=mix(c,uK2,rg*.9);c*=1.-sm*.35;vec3 n=normalize(vN),v=normalize(cameraPosition-vP);vec3 l=mix(vec3(.24,.29,.14),SK,n.y*.5+.5)+SC*sunAt(vP)*max(0.,(dot(n,SD)+.1)/1.1);float s=pow(max(0.,dot(n,normalize(v+SD))),50.)*.5;float rm=pow(1.-max(0.,dot(n,v)),3.)*max(0.,dot(n,SD)*.7+.4)*sunAt(vP);o=vec4(tone(air(c*.82*l+s*SC*.5+rm*SC*.5,vP)),1.);}"}));return s.renderOrder=5,i.add(s),s.frustumCulled=!1,{m:s,sh:[]}}var Tn=(i,t,e)=>i<t?t:i>e?e:i,yr=i=>Math.atan2(Math.sin(i),Math.cos(i));var Gl=class{constructor(t,e){this.level=e;let n=this.r=new Nl({canvas:t,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=vs,n.setClearColor(329487),this.scene=new Ji,this.cam=new Mn(28,2,.4,700),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.7,2,2.5][e]||1),this.cp=new G(0,20,50),this.cl=new G,this.cf=28,this.mode="menu",this.t=0,this.prev=null,this.vel=new Float32Array(44),this.shake=0,this.fr=0,this.ft=0,this.goalN=0}async load(t,e){await Md(t,e),this.S=await bd(this.scene,t,this.level,e),this.squad=new Hl(this.scene,32);{let n=[1536,2048,2048][this.level]||1536;this.srt=new pn(n,n*.625,{depthBuffer:!1,magFilter:tn,minFilter:tn}),this.S.SH.uS.value=this.srt.texture,this.S.SH.uR.value=this.squad.shU.uR.value}this.ball=wd(this.scene),this.marks(),this.confetti()}size(t,e){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}marks(){let t=(l,c)=>{let f=new de(new Pn(c,c).rotateX(-Math.PI/2),new Be({glslVersion:bn,transparent:!0,depthWrite:!1,uniforms:{uC:{value:new G(1,1,1)},uA:{value:1},uTime:yi.uTime},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform vec3 uC;uniform float uA,uTime;out vec4 o;void main(){"+l+"}"}));return f.renderOrder=3,f.frustumCulled=!1,this.scene.add(f),f},e="float d=length(v);float w=fwidth(d);float a=smoothstep(.98,.98-w*1.5,d)*smoothstep(.72-w,.72+w,d);float an=atan(v.x,v.y);a+=smoothstep(.72,.3,d)*.16;o=vec4(uC,a*uA*(.8+.2*sin(uTime*6.)));";this.rings=[t(e,1.75),t(e,1.75)],this.rings.forEach(l=>l.visible=!1);{let l=new Oe;l.setAttribute("position",new xe([-.24,.36,0,.24,.36,0,0,0,0,-.13,.3,0,.13,.3,0,0,.1,0],3)),l.setIndex([0,3,5,0,5,2,1,5,4,1,2,5,0,1,4,0,4,3]),this.tgt=new de(l,new Ni({color:"#fff",depthTest:!1,transparent:!0,opacity:.9,side:Ee})),this.tgt.renderOrder=9,this.tgt.frustumCulled=!1,this.scene.add(this.tgt)}this.tgt.visible=!1,this.ret=new de(new Pn(1,1),new Be({glslVersion:bn,transparent:!0,depthWrite:!1,depthTest:!1,side:Ee,uniforms:{uA:{value:1},uC:{value:new G(1,.78,.1)}},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform float uA;uniform vec3 uC;out vec4 o;void main(){float d=length(v),w=fwidth(d);float a=smoothstep(1.,1.-w*1.5,d)*smoothstep(.72-w,.72+w,d)+smoothstep(.24+w,.24,d);o=vec4(uC,a*uA);}"})),this.ret.rotation.y=Math.PI/2,this.ret.renderOrder=9,this.ret.frustumCulled=!1,this.ret.visible=!1,this.scene.add(this.ret),this.bsh=t("float d=length(v);o=vec4(0.,.02,.01,smoothstep(1.,.62,d)*uA);",.3),this.bsh.rotation.y=-Math.atan2(1.12,1.32),this.bco=t("float d=length(v);o=vec4(0.,.015,.01,smoothstep(1.,.15,d)*uA);",.34),this.land=t("float d=length(v);float w=fwidth(d);float a=smoothstep(1.,1.-w*2.,d)*smoothstep(.8-w,.8+w,d);o=vec4(uC,a*uA);",1.6),this.land.visible=!1;{let l=new Oe;l.setAttribute("position",new xe([-.27,0,-.16,.27,0,-.16,0,0,.34,0,0,-.04],3)),l.setIndex([0,3,2,3,1,2]),this.dirA=new de(l,new Ni({color:"#fff",side:Ee,transparent:!0,depthWrite:!1})),this.dirA.renderOrder=2,this.dirA.visible=!1,this.dirA.frustumCulled=!1,this.scene.add(this.dirA)}this.aim=t("o=vec4(uC,smoothstep(1.,.2,abs(v.x))*smoothstep(1.,-.6,-v.y)*uA);",1),this.aim.visible=!1;let n=new Oe;n.setAttribute("position",new xe([-.24,.36,0,.24,.36,0,0,0,0],3)),this.arrows=[0,1].map(()=>{let l=new de(n,new Ni({color:"#fff",depthTest:!1,transparent:!0,side:Ee}));return l.renderOrder=9,l.visible=!1,l.frustumCulled=!1,this.scene.add(l),l}),this.crd=new de(new Pn(.1,.145),new Ni({color:"#ffd400",side:Ee})),this.crd.visible=!1,this.crd.renderOrder=6,this.scene.add(this.crd);let s=18;this.trN=s,this.trP=new Float32Array(s*6);let r=new Oe;r.setAttribute("position",new qe(this.trP,3)),r.setAttribute("a",new qe(new Float32Array(Array.from({length:s*2},(l,c)=>1-(c>>1)/(s-1))),1));let a=[];for(let l=0;l<s-1;l++)a.push(l*2,l*2+1,l*2+3,l*2,l*2+3,l*2+2);r.setIndex(a),this.trail=new de(r,new Be({glslVersion:bn,transparent:!0,depthWrite:!1,blending:is,side:Ee,uniforms:{uC:{value:new G(1,1,1)},uA:{value:0}},vertexShader:"in float a;out float vA;void main(){vA=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in float vA;uniform vec3 uC;uniform float uA;out vec4 o;void main(){o=vec4(uC,vA*vA*uA);}"})),this.trail.frustumCulled=!1,this.trail.renderOrder=7,this.scene.add(this.trail),this.hist=[];let o=[[0,0],[.16,0],[.17,.03],[.07,.07],[.04,.16],[.06,.22],[.17,.32],[.2,.46],[.18,.5],[.16,.46],[0,.36]].map(l=>new Jt(...l));this.cup=new de(new Jr(o,28),new Be({glslVersion:bn,side:Ee,vertexShader:"out vec3 n;out vec3 p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision mediump float;in vec3 n;in vec3 p;out vec4 o;void main(){vec3 v=normalize(cameraPosition-p),m=normalize(n);if(dot(m,v)<0.)m=-m;vec3 r=reflect(-v,m);float s=pow(max(0.,r.y),2.)*.7+pow(max(0.,dot(r,normalize(vec3(.5,.6,.6)))),24.)*1.3+.22+.18*sin(r.x*9.);o=vec4(vec3(1.,.76,.28)*s+vec3(.12,.06,.0),1.);}"})),this.cup.visible=!1,this.cup.renderOrder=5,this.scene.add(this.cup)}confetti(){let e=new mi;e.setAttribute("position",new xe([-.06,-.035,0,.06,-.035,0,.06,.035,0,-.06,.035,0],3)),e.setIndex([0,1,2,0,2,3]);let n=new Float32Array(420*4);for(let s=0;s<420*4;s++)n[s]=Math.random();e.setAttribute("s",new pi(n,4)),e.instanceCount=420,this.conf=new de(e,new Be({glslVersion:bn,side:Ee,uniforms:{uT:{value:0},uO:{value:new G},uA:{value:new G(1,.8,.2)},uB:{value:new G(1,1,1)}},vertexShader:"in vec4 s;uniform float uT;uniform vec3 uO;out float vK;void main(){vK=s.w;float t=mod(uT*(.22+s.z*.12)+s.y,1.);vec3 c=uO+vec3((s.x-.5)*16.+sin(uT*2.+s.w*30.)*.5,9.*(1.-t),(s.z*7.13-floor(s.z*7.13)-.5)*13.);float a=uT*(3.+s.x*5.)+s.y*20.;vec3 p=position;p=vec3(p.x*cos(a),p.y,p.x*sin(a));p=vec3(p.x,p.y*cos(a*1.3)-p.z*sin(a*1.3),p.y*sin(a*1.3)+p.z*cos(a*1.3));gl_Position=projectionMatrix*viewMatrix*vec4(c+p,1.);}",fragmentShader:"precision mediump float;in float vK;uniform vec3 uA,uB;out vec4 o;void main(){o=vec4(vK<.45?uA:vK<.8?uB:vec3(1.,.8,.25),1.);}"})),this.conf.frustumCulled=!1,this.conf.visible=!1,this.conf.renderOrder=7,this.scene.add(this.conf)}swap(t,e,n){let s=this.squad,r=s.people[t];this.squad.people[t]={...e,row:t,an:new _r(e.k,e.scale||1)},s.paint(s.people[t]),s.names(n)}teams(t,e,n,s,r,a){let o=this.squad;o.clear(),[...n.slice(0,11),...s.slice(0,11)].forEach(c=>o.add({...c}));{let c={a:"#17191d",b:"#e9e4d2",p:0,s:"#17191d",o:"#17191d",n:"#e9e4d2",shoe:"#17191d"},f={num:"",name:"",kit:c,gk:!1,beard:0};this.refs=[o.add({...f,k:"m",skin:"#dcb08a",hc:"#1d120c",hair:"short01",beard:.3,scale:.98}),o.add({...f,k:"f",skin:"#f2cfae",hc:"#1d120c",hair:"ponytail01",scale:1})],this.refs.forEach(h=>h.hide=!0),this.bk=null}o.names(r);let l=this.S.crowdU;l.uA.value.copy(cn(t.fan[0])),l.uA2.value.copy(cn(t.fan[1])),l.uB2.value.copy(cn(e.fan[0])),l.uB3.value.copy(cn(e.fan[1])),Sd(this.S,r,t,e,a),this.fans=[t.fan,e.fan],this.prev=null,this.hist.length=0}flip(t){let e=this.S.crowdU,[n,s]=t>0?this.fans:[this.fans[1],this.fans[0]];e.uA.value.copy(cn(n[0])),e.uA2.value.copy(cn(n[1])),e.uB2.value.copy(cn(s[0])),e.uB3.value.copy(cn(s[1])),this.fside=t}frame(t,e,n){this.t+=n,yi.uTime.value=this.t;let s=this.squad.people,r=this.prev,a=t[113],o=t[110],l=t[111],c=t[112],f=t[115]-(this.pt===void 0?t[115]:this.pt);this.pt=t[115];let h=e.dt===void 0?n:e.dt;for(let C=0;C<22;C++){let T=s[C],I=C*5,N=C*2,L=t[I],z=t[I+1];if(r&&!e.cut&&h>0){let Y=(L-r[I])/h,it=(z-r[I+1])/h;Math.hypot(Y,it)>14&&(Y=it=0);let ct=1-Math.exp(-h*16);this.vel[N]+=(Y-this.vel[N])*ct,this.vel[N+1]+=(it-this.vel[N+1])*ct}else e.cut&&(this.vel[N]=this.vel[N+1]=0);let k=Lr[t[I+3]]||"",V=t[I+2],U=T.st||(T.st={});if(U.x=L,U.z=z,U.y=0,U.h=V,U.vx=this.vel[N],U.vz=this.vel[N+1],U.sk=Da[k]?k:null,U.bl=a===C||k==="trap"&&Math.hypot(o-L,c-z)<1.1?[o,l,c]:null,U.tap=0,a===C&&!t[114]){if(this.tapI!==C&&(this.tapI=C,this.tapT=0),h>0){let Y=(o-(this.bx0??o))/h,it=(c-(this.bz0??c))/h;Math.hypot(Y-(this.bvx||0),it-(this.bvz||0))>1.6&&this.tapT<=0&&!e.cut&&(this.tapT=.16,this.tapP=[this.bx0??o,l,this.bz0??c],this.tapS=(o-L)*Math.cos(V)-(c-z)*Math.sin(V)>0?"_l":"_r"),this.bvx=Y,this.bvz=it,this.tapT-=h}if(this.tapT>0&&!k){let Y=this.tapT/.16,it=(1-Y)*.32;U.tap=Math.min(1,Y*1.5),U.tapS=this.tapS,U.bl=[this.tapP[0]+U.vx*(.16-this.tapT)*.9+Math.sin(V)*it,.11+(1-Y)*.16,this.tapP[2]+U.vz*(.16-this.tapT)*.9+Math.cos(V)*it]}else if(!k&&Math.hypot(U.vx,U.vz)>1){let Y=(o-L)*Math.cos(V)-(c-z)*Math.sin(V)>0,it=yr((t[116]-(Y?.97:.46))*Math.PI*2)/(Math.PI*2),ct=Math.hypot(o-L,c-z);if(it<.02&&it>-.16&&ct<.85){let Lt=Tn((it+.16)/.13,0,1);U.tap=Lt*Lt*(3-2*Lt)*Tn((.85-ct)/.15,0,1),U.tapS=Y?"_l":"_r"}}}U.sku=U.sk?Math.min(1,t[I+4]/Da[k]):0,U.sk&&(k="");{let Y=/^dive([LH])/.exec(k);U.dv=Y?Y[1]==="L"?-1:1:0,Y&&(U.ds=k.endsWith("M")?1:-1,k=k.replace(/^dive[LH]/,"dive"))}U.ik=null,T.gk&&!t[114]&&(k.startsWith("dive")||k==="high"||k==="gkcatch")&&t[I+4]<1.1&&Math.hypot(o-L,l-1.1,c-z)<3.4&&(U.ik=[o,l,c]);{let Y=a>=0&&!t[114]?a:-1,it=Math.hypot(U.vx,U.vz);if(U.one=!1,U.jk=0,Y>=0&&!k&&!T.gk){let ct=Math.hypot(o-L,c-z),Lt=Math.abs(yr(Math.atan2(o-L,c-z)-V));Y>10!=C>10?ct<6.5&&Lt<.7&&(U.jk=Tn((6.5-ct)/2,0,1)*Tn((5.8-it)/2,0,1)):Y!==C&&ct>9&&ct<30&&it>4.4&&e.ref&&(T.cw=(T.cw??Math.random()*6)-Math.max(0,h),T.cw<0&&(T.cw<-.9&&(T.cw=5+Math.random()*9),U.ik=[L+Math.sin(V)*.45-Math.cos(V)*.12,2.25,z+Math.cos(V)*.45+Math.sin(V)*.12],U.one=!0))}e.sad===C&&!k&&it<2.2&&(k="sad",t[I+4]=Math.min(1.9,e.sadT))}U.act=k===""?null:k,U.at=t[I+4],U.snap=e.cut,U.gp=a===C&&!t[114]&&k===""?t[116]:-1,U.up=null,U.idle=null,U.nod=0;let tt=Math.hypot(U.vx,U.vz)<.5;(e.calm&&tt||tt&&(Math.hypot(o-L,c-z)>7||a===C))&&(U.idle="stand"),T.gk&&!e.calm&&!k&&Math.hypot(U.vx,U.vz)<1.4&&(U.idle="gkset"),a===C&&t[114]&&(U.up="hold",U.idle=null),k==="jump"&&(U.nod=Math.max(0,1-Math.abs(U.at-.55)*5)),e.wide===C&&!k&&(U.up="wide");let q=yr(Math.atan2(o-L,c-z)-V);U.look=Math.abs(q)<2?q:0,(k==="arms"||k==="win"||k==="lift")&&(U.look=0),T.hide=e.hide&&e.hide(C),T.hide||T.an.update(U,Math.max(h,0))}this.bx0=o,this.bz0=c,this.prev=this.prev||new Float32Array(t.length),this.prev.set(t),this.judge(t,e,h);let u=this.ball.m,d=o,m=l,v=c;if(a>=0&&t[114]){let C=s[a].an.joint,T=0,I=this.hl||(this.hl=wn.hand_l),N=this.hr||(this.hr=wn.hand_r);d=(C[I*3]+C[N*3])/2,m=(C[I*3+1]+C[N*3+1])/2+.04,v=(C[I*3+2]+C[N*3+2])/2;let L=Math.sin(t[a*5+2])*.1,z=Math.cos(t[a*5+2])*.1;d+=L,v+=z}if(e.throwin>=0){let C=s[e.throwin].an.joint,T=this.hl||(this.hl=wn.hand_l),I=this.hr||(this.hr=wn.hand_r);d=(C[T*3]+C[I*3])/2,m=(C[T*3+1]+C[I*3+1])/2,v=(C[T*3+2]+C[I*3+2])/2}let g=d-u.position.x,p=v-u.position.z,_=Math.hypot(g,p);_>1e-4&&_<2&&u.rotateOnWorldAxis(new G(p/_,0,-g/_),Math.min(_/(.125*u.scale.x),Math.max(h,0)*36)),u.position.set(d,Math.max(.115,m),v),u.visible=!e.noball;{let C=e.cam&&e.cam.m==="tele"&&!t[114]&&!(e.throwin>=0)?1.32:1;u.scale.setScalar(C),C>1&&(u.position.y=Math.max(.125*C,m))}{let C=.125*u.scale.x,T=Math.max(0,u.position.y-C),I=1+T*.12,N=C+T;this.bsh.position.set(d+1.32*N,.017,v+1.12*N),this.bsh.visible=this.bco.visible=!e.noball,this.bsh.scale.set(C/.125*2*I,1,C/.125*I),this.bsh.material.uniforms.uA.value=.8/I;let L=Math.max(0,1-T*2.2);this.bco.position.set(d,.018,v),this.bco.scale.setScalar(C/.125*(1+T)),this.bco.material.uniforms.uA.value=.85*L*L}let y=h>0?Math.hypot(g,p)/h:0;this.hist.unshift([d,m,v]),this.hist.length>this.trN&&this.hist.pop(),(e.cut||_>4)&&(this.hist=[[d,m,v]]);let M=this.trail.material.uniforms;M.uA.value+=((y>17||e.duo?e.duo?.75:.3:0)-M.uA.value)*Math.min(1,n*7),e.duo?M.uC.value.set(1,.72,.2):M.uC.value.set(.9,.95,1);let R=this.hist;for(let C=0;C<this.trN;C++){let T=R[Math.min(C,R.length-1)],I=.1*(1-C/this.trN);this.trP.set([T[0],Math.max(.03,T[1]-I),T[2],T[0],T[1]+I,T[2]],C*6)}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.visible=M.uA.value>.02;for(let C=0;C<2;C++){let T=e.ctl&&e.ctl[C],I=this.rings[C],N=this.arrows[C];if(I.visible=!1,N.visible=!!T,!T)continue;let L=s[T[0]],z=L.an.joint;I.position.set(z[0],.02,z[2]),I.material.uniforms.uC.value.copy(cn(T[1])),I.material.uniforms.uA.value=T[2]?.95:.55,N.position.set(z[0],t[T[0]*5+3]?2.15:2.12,z[2]),N.quaternion.copy(this.cam.quaternion);let k=(T[2]?1.25:.9)*Tn(this.cam.position.distanceTo(N.position)/34,.4,1.5);N.scale.setScalar(k),N.material.color.set(T[1]).convertLinearToSRGB(),N.material.color.set(T[1])}if(this.land.visible=!!e.spot,e.spot){this.land.position.set(e.spot[0],.02,e.spot[1]);let C=e.spotW?.85+Math.sin(this.t*7)*.07:1.7+Math.sin(this.t*5)*.15;this.land.material.uniforms.uA.value=e.spotW?.7:1,this.land.scale.set(C,1,C),e.spotW?this.land.material.uniforms.uC.value.set(1,1,1):this.land.material.uniforms.uC.value.set(1,.75,.1)}{let C=e.ctl&&e.ctl.find(I=>I[2]),T=this.dirA;if(T.visible=!!(C&&e.stick),T.visible){let I=s[C[0]].an.joint,N=Math.atan2(e.stick[0],e.stick[1]);T.position.set(I[0]+e.stick[0]*1.15,.03,I[2]+e.stick[1]*1.15),T.rotation.y=N,T.scale.setScalar(Tn(this.cam.position.distanceTo(T.position)/46,.7,1.4))}}if(this.ret.visible=!!e.shoot,e.shoot){let[C,T,I,N,L]=e.shoot,z=this.ret,k=Math.min(1,n*16);z.position.set(C,z.position.y+(T-z.position.y)*k,z.position.z+(I-z.position.z)*k);{let V=Tn(e.shoot[5]||1,.55,3.4);z.scale.setScalar(z.scale.x+(V-z.scale.x)*k)}z.quaternion.copy(this.cam.quaternion),z.material.uniforms.uA.value=N?1:.45,L?z.material.uniforms.uC.value.set(1,.15,.08):z.material.uniforms.uC.value.set(1,.72,.08)}let S=this.tgt,x=e.aim>=0&&s[e.aim];if(S.visible=!!x,x){let C=s[e.aim].an.joint;S.position.set(C[0],2.12,C[2]),S.quaternion.copy(this.cam.quaternion),S.scale.setScalar(.95*Tn(this.cam.position.distanceTo(S.position)/34,.4,1.5))}let b=e.ctl&&e.ctl.find(C=>C[2]);if(b){this.lastMe!==b[0]&&(this.lastMe=b[0],this.pulse=1),this.pulse=Math.max(0,(this.pulse||0)-n*1.8);let C=1+this.pulse*1.6;this.rings[e.ctl.indexOf(b)].scale.set(C,1,C)}for(let C=0;C<2;C++){let T=this.S.nets[C];e.net===(C?1:-1)?Math.abs(d)-52.56>.9&&(T.x=1.9,T.y=m,T.z=v,T.w+=(.55-T.w)*Math.min(1,n*14)):T.w*=Math.exp(-n*3)}this.camera(t,e,n);{let C=Math.max(1,29/this.cam.fov);this.squad.draw(this.cam.position,(this.level>0?22:13)*C,95*C)}this.conf.visible=!!e.conf,e.conf&&(this.conf.material.uniforms.uT.value=this.t,this.conf.material.uniforms.uO.value.set(...e.conf)),this.render(n)}book(t,e){this.bk={i:t,c:e,t:0}}judge(t,e,n){let s=this.refs;if(!s)return;let r=t[110],a=t[112],o=this.bk;o&&(o.t+=n)>3.6&&(this.bk=null),this.crd.visible=!1;for(let l=0;l<2;l++){let c=s[l];if(c.hide=!e.ref,c.hide){c.st=null;continue}let f,h,u=6.8,d=1.6;if(l){let g=this.fside>0?11:0,p=[];for(let _=g;_<g+11;_++)t[_*5+1]<60&&p.push(t[_*5]);p.sort((_,y)=>y-_),f=Tn(Math.max(p[1]||0,r,0),0,52),h=-35.3,d=.5,u=7.4}else if(o){let g=o.i*5,p=(c.st?c.st.x:0)-t[g],_=(c.st?c.st.z:0)-t[g+1],y=Math.hypot(p,_)||1;f=t[g]+p/y*1.9,h=t[g+1]+_/y*1.9,d=.3,u=8.4}else f=r*.88-Math.sign(r)*3,h=a+(a>0?-10:10);let m=c.st;if((!m||e.cut)&&(m=c.st={...m||{},x:f,z:h,y:0,h:l?0:Math.atan2(r-f,a-h),vx:0,vz:0,act:null,at:0,go:!1}),n>0){let g=f-m.x,p=h-m.z,_=Math.hypot(g,p);_>d*2.2&&(m.go=!0),_<d&&(m.go=!1);let y=m.go?Math.min(u,_*.9+.6):0,M=g/(_||1)*y,R=p/(_||1)*y;if(!l&&!o){let T=m.x-r,I=m.z-a,N=Math.hypot(T,I)||1;N<5&&(M+=T/N*(5-N)*1.6,R+=I/N*(5-N)*1.6)}let S=1-Math.exp(-n*3.2);m.vx+=(M-m.vx)*S,m.vz+=(R-m.vz)*S,m.x+=m.vx*n,m.z+=m.vz*n;let x=Math.hypot(m.vx,m.vz),b=Math.atan2((o&&!l?t[o.i*5]:r)-m.x,(o&&!l?t[o.i*5+1]:a)-m.z),C=l?0:x>3.4?Math.atan2(m.vx,m.vz):b;m.h=yr(m.h+Tn(yr(C-m.h),-5*n,5*n))}let v=yr(Math.atan2(r-m.x,a-m.z)-m.h);if(m.look=Math.abs(v)<2?v:0,m.idle="stand",m.snap=e.cut,m.ik=null,m.one=!1,!l&&o&&o.t>1.1&&o.t<3.2&&(m.ik=[m.x+Math.sin(m.h)*.22,2.6,m.z+Math.cos(m.h)*.22],m.one=!0,m.look=0),c.an.update(m,Math.max(n,0)),m.ik){let g=c.an.joint,p=wn.hand_r*3,_=wn.lowerarm_r*3;this.crd.visible=!0,this.crd.position.set(g[p]*1.5-g[_]*.5,g[p+1]*1.5-g[_+1]*.5+.03,g[p+2]*1.5-g[_+2]*.5),this.crd.rotation.y=m.h,this.crd.material.color.set(o.c==="r"?"#e0141e":"#ffd400")}}}face(t,e){let n=this.fc||(this.fc=new Map),s=[t.k,t.skin,t.hc,t.hair,t.beard,t.kit.a,t.kit.b,t.kit.p].join();if(n.has(s))return n.get(s);if(e)return null;let r=this.squad,a=r.people,o=352,l=416,c=this.frt||(this.frt=new pn(o,l,{samples:4})),f=Math.atan2(-.18,-.98),h={...t,row:31,num:"",name:"",scale:1,hide:!1,an:new _r(t.k,1)},u={x:0,z:0,y:0,h:f-.6,vx:0,vz:0,act:null,at:0,idle:"stand",look:t.k==="f"?-.12:.35,snap:!0};h.an.idt=.4;for(let C=0;C<12;C++)h.an.update(u,.05);let d=this.fcam||(this.fcam=new Mn(10.4,o/l,.3,40)),m=h.an.joint,v=wn.head*3;d.position.set(m[v]+Math.sin(f)*2.6,m[v+1]+.1,m[v+2]+Math.cos(f)*2.6),d.lookAt(m[v],m[v+1]-.005,m[v+2]),d.updateMatrixWorld();let g=this.r;r.people=[h],r.paint(h),r.draw(d.position,99,99),g.setRenderTarget(c),g.setClearColor(0,0),g.clear(),r.group.updateMatrixWorld(!0);let p=yi.uExp.value;yi.uExp.value=p*.6,g.render(r.group,d),yi.uExp.value=p;let _=new Uint8Array(o*l*4);g.readRenderTargetPixels(c,0,0,o,l,_),g.setRenderTarget(null),g.setClearColor(329487,1),r.people=a;let y=document.createElement("canvas");y.width=o,y.height=l;let M=y.getContext("2d"),R=M.createImageData(o,l);for(let C=0;C<l;C++)R.data.set(_.subarray((l-1-C)*o*4,(l-C)*o*4),C*o*4);M.putImageData(R,0,0);let S=document.createElement("canvas");S.width=o/2,S.height=l/2;let x=S.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(y,0,0,o/2,l/2);let b=S.toDataURL("image/webp",.86);return n.set(s,b),b}camera(t,e,n){let s=e.cam||{m:"tele"},r=t[110],a=t[111],o=t[112],l,c,f,h,u,d,m=28,v=3.2;if(s.m==="tele"){let _=Tn((s.vx||0)*.5,-5.5,5.5),y=Tn(r+_,-43,43),M=o*.56+4;s.p&&(y=y*.72+Tn(s.p[0],y-16,y+16)*.28,M=M*.8+(s.p[1]*.56+4)*.2),s.tg&&(y=y*.6+Tn(s.tg[0],y-20,y+20)*.4,M=M*.45+(s.tg[1]*.56+5)*.55),s.shot&&(y=y*.4+s.shot*43*.6,M=M*.7+1),s.goal&&(y=Tn(y+s.goal,-46,46));let R=(s.zoom||1)*(1+Math.abs(s.goal||0)*.006);l=y*.93,c=17.5*R,f=M+46.5*R,s.low&&(M+=2.5),h=y,u=0,d=M,m=18.5,v=2.3}else s.m==="fixed"&&([l,c,f]=s.p,[h,u,d]=s.l,m=s.f||30,v=s.k||99);(e.cut||s.cut)&&(v=1e3);let g=1-Math.exp(-n*v);this.cp.x+=(l-this.cp.x)*g,this.cp.y+=(c-this.cp.y)*g,this.cp.z+=(f-this.cp.z)*g,this.cl.x+=(h-this.cl.x)*g,this.cl.y+=(u-this.cl.y)*g,this.cl.z+=(d-this.cl.z)*g,this.cf+=(m-this.cf)*g,this.shake*=Math.exp(-n*5);let p=this.cam;p.position.copy(this.cp),this.shake>.01&&(p.position.x+=Math.sin(this.t*61)*this.shake*.22,p.position.y+=Math.sin(this.t*53)*this.shake*.16),p.lookAt(this.cl);{let _=s.m==="tele"&&!s.cut?Math.max(.4,((this.cp.z-39.6)*(this.cp.z-this.cl.z)+this.cp.y*this.cp.y)/Math.hypot(this.cp.z-this.cl.z,this.cp.y)):.4;Math.abs(_-p.near)>.3&&(p.near=_,this.asp=0)}(Math.abs(p.fov-this.cf)>.01||this.asp!==p.aspect)&&(p.fov=this.cf,this.asp=p.aspect,p.updateProjectionMatrix()),this.yaw=Math.atan2(this.cl.x-this.cp.x,this.cl.z-this.cp.z)}shadows(){let t=this.cp,e=this.cl,n=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),s=Tn(n*1.15,9,62),r=this.squad.shU.uR.value,a=e.x-t.x,o=e.z-t.z,l=Math.hypot(a,o)||1,c=s*.18;r.set(e.x+a/l*c,e.z+o/l*c,s,s*.625);let f=this.r,h=this.squad.shScene;f.setRenderTarget(this.srt),f.setClearColor(0,0),f.clear(!0,!1,!1),f.render(h,this.cam),f.setRenderTarget(null),f.setClearColor(329487,1)}glow(){let t=this.r,e=t.domElement.width,n=t.domElement.height,s=this.gl;if(!s){let o=(c,f)=>new Be({glslVersion:bn,depthTest:!1,depthWrite:!1,transparent:!!f,blending:f?is:Ui,uniforms:{t:{value:null},d:{value:new Jt}},vertexShader:"out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision mediump float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){"+c+"}"}),l=()=>new pn(4,4,{depthBuffer:!1});s=this.gl={a:l(),b:l(),q:new de(new Pn(2,2)),s:new Ji,pick:o("vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=texture(t,v+d*(vec2(i&1,i>>1)*2.-1.)).rgb;c*=.25;float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b));o=vec4(c*smoothstep(.80,1.,m)*smoothstep(.25,.8,n+.1),1.);"),blur:o("vec3 c=texture(t,v).rgb*.2;for(int i=1;i<5;i++){float w=.4*exp(-float(i*i)*.11)*.62;c+=(texture(t,v+d*float(i)*1.5).rgb+texture(t,v-d*float(i)*1.5).rgb)*w*.55;}o=vec4(c,1.);"),put:o("o=vec4(texture(t,v).rgb*vec3(.42,.36,.28),1.);",1)},s.q.frustumCulled=!1,s.s.add(s.q)}(s.w!==e||s.h!==n)&&(s.w=e,s.h=n,s.f&&s.f.dispose(),s.f=new $r(e,n),s.f.minFilter=s.f.magFilter=tn,s.a.setSize(e>>3,n>>3),s.b.setSize(e>>3,n>>3));let r=(o,l,c,f,h)=>{o.uniforms.t.value=l,o.uniforms.d.value.set(c,f),s.q.material=o,t.setRenderTarget(h),t.render(s.s,this.cam)},a=t.autoClear;t.copyFramebufferToTexture(s.f),t.autoClear=!1,r(s.pick,s.f,2/e,2/n,s.a);for(let o of[1,2])r(s.blur,s.a.texture,o*8/e,0,s.b),r(s.blur,s.b.texture,0,o*8/n,s.a);r(s.put,s.a.texture,0,0,null),t.autoClear=a}render(t){if(this.shadows(),this.r.render(this.scene,this.cam),this.level>0&&!this.noglow&&this.glow(),!(this.fixed||!(t>0)||t>.25)&&(this.ft+=t,this.fr++,this.ft>1.6)){let e=this.fps=this.fr/this.ft;this.ft=this.fr=0;let n=this.pr;e<40&&n<=this.want*.75&&(this.noglow=1),e<40&&n>.8?n=Math.max(.8,n*.86):e>57&&n<this.want&&(n=Math.min(this.want,n*1.07)),Math.abs(n-this.pr)>.02&&(this.pr=n,this.size(this.w,this.h))}}color(t){return cn(t)}project(t,e,n){let s=new G(t,e,n).project(this.cam);return[(s.x*.5+.5)*this.w,(-s.y*.5+.5)*this.h,s.z<1]}};var r_="https://uitwqjlrogdzrbtygcaa.supabase.co",a_="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",Vl=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(r_,a_,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("koora-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&this.send("ping",performance.now())},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",e);return}if(t==="pong"){this.rtt=this.rtt*.6+(performance.now()-e)/1e3*.4;return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};function Td(i){let e=new Uint8Array(189),n=new DataView(e.buffer);for(let r=0;r<22;r++){let a=r*5,o=r*8;n.setInt16(o,Math.round(i[a]*500)),n.setInt16(o+2,Math.round(i[a+1]*500)),n.setInt16(o+4,Math.round(i[a+2]*1e4)),n.setUint8(o+6,i[a+3]),n.setUint8(o+7,Math.min(255,Math.round(i[a+4]%4*60)))}n.setInt16(176,Math.round(i[110]*500)),n.setInt16(178,Math.round(i[111]*500)),n.setInt16(180,Math.round(i[112]*500)),n.setInt8(182,i[113]),n.setUint8(183,i[114]),n.setFloat32(184,i[115]),n.setUint8(188,Math.round(i[116]*255));let s="";for(let r=0;r<189;r++)s+=String.fromCharCode(e[r]);return btoa(s)}function Ed(i){let t=atob(i),e=new Uint8Array(t.length);for(let r=0;r<e.length;r++)e[r]=t.charCodeAt(r);let n=new DataView(e.buffer),s=new Float32Array(117);for(let r=0;r<22;r++){let a=r*5,o=r*8;s[a]=n.getInt16(o)/500,s[a+1]=n.getInt16(o+2)/500,s[a+2]=n.getInt16(o+4)/1e4,s[a+3]=n.getUint8(o+6),s[a+4]=n.getUint8(o+7)/60}return s[110]=n.getInt16(176)/500,s[111]=n.getInt16(178)/500,s[112]=n.getInt16(180)/500,s[113]=n.getInt8(182),s[114]=n.getUint8(183),s[115]=n.getFloat32(184),s[116]=e.length>188?e[188]/255:0,s}var Pe,Hi,da,pa,Mr={},Gh=!1,ma=null,o_=["crowd","goal","ooh","chant","kick","net","post","w1","w2"],Kt={async prep(i){ma={},await Promise.all(o_.map(async t=>{try{ma[t]=await(await fetch(i+t+".mp3")).arrayBuffer()}catch{}})),Pe&&this.decode()},unlock(){if(Pe){Pe.state==="suspended"&&Pe.resume();return}try{Pe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Hi=Pe.createGain(),Hi.gain.value=Gh?0:.8;let i=Pe.createDynamicsCompressor();i.threshold.value=-14,Hi.connect(i).connect(Pe.destination),da=Pe.createGain(),da.gain.value=0,da.connect(Hi),pa=Pe.createGain(),pa.gain.value=0,pa.connect(Hi),this.decode()},async decode(){if(!ma||!Pe)return;let i=ma;ma=null;for(let t in i)try{Mr[t]=await Pe.decodeAudioData(i[t])}catch{}for(let[t,e]of[["crowd",da],["chant",pa]])if(Mr[t]){let n=Pe.createBufferSource();n.buffer=Mr[t],n.loop=!0,n.loopStart=.03,n.loopEnd=Mr[t].duration-.06,n.connect(e),n.start()}},play(i,t=1,e=1,n=0){if(!Pe||!Mr[i])return;let s=Pe.createBufferSource(),r=Pe.createGain();s.buffer=Mr[i],s.playbackRate.value=e,r.gain.value=t;let a=s.connect(r);if(n&&Pe.createStereoPanner){let o=Pe.createStereoPanner();o.pan.value=Math.max(-.8,Math.min(.8,n)),a=a.connect(o)}a.connect(Hi),s.start()},mood(i,t){Pe&&(da.gain.setTargetAtTime(i,Pe.currentTime,.5),pa.gain.setTargetAtTime(t,Pe.currentTime,1.2))},tick(i,t=.1){if(!Pe)return;let e=Pe.createOscillator(),n=Pe.createGain();e.type="triangle",e.frequency.value=i;let s=Pe.currentTime;n.gain.setValueAtTime(t,s),n.gain.exponentialRampToValueAtTime(.001,s+.12),e.connect(n).connect(Hi),e.start(s),e.stop(s+.13)},mute(i){Gh=i,Hi&&(Hi.gain.value=i?0:.8)},get muted(){return Gh}};document.addEventListener("visibilitychange",()=>{Pe&&(document.hidden?Pe.suspend():Pe.resume())});var rn=[{id:"gaza",name:"غزة",k:{a:"#1450c8",b:"#ffffff",p:6,s:"#0c2f82",o:"#1450c8",n:"#ffffff"},fan:["#1450c8","#f4f6ff"],say:"موج البحر"},{id:"jericho",name:"أريحا",k:{a:"#e8357f",b:"#ffffff",p:1,s:"#ffffff",o:"#e8357f",n:"#1b1033"},fan:["#e8357f","#fff0f6"],say:"مدينة القمر"},{id:"jaffa",name:"يافا",k:{a:"#f4700f",b:"#fff6e6",p:7,s:"#1b1b26",o:"#f4700f",n:"#1b1b26"},fan:["#f4700f","#fff3dd"],say:"البرتقالة"},{id:"quds",name:"القدس",k:{a:"#f2b81c",b:"#15151d",p:3,s:"#15151d",o:"#f2b81c",n:"#15151d"},fan:["#f2b81c","#1a1a22"],say:"القبة الذهبية"},{id:"nablus",name:"نابلس",k:{a:"#c4172a",b:"#ffffff",p:2,s:"#ffffff",o:"#c4172a",n:"#10121c"},fan:["#c4172a","#ffffff"],say:"جبل النار"},{id:"amman",name:"عمّان",k:{a:"#f5f5f2",b:"#0e6b46",p:5,s:"#0e6b46",o:"#f5f5f2",n:"#0e6b46"},fan:["#0e8a58","#f5f5f2"],say:"السبع جبال"},{id:"beirut",name:"بيروت",k:{a:"#0f8f8a",b:"#0b1f3f",p:4,s:"#0b1f3f",o:"#0f8f8a",n:"#ffffff"},fan:["#12a39d","#0b1f3f"],say:"ست الدنيا"},{id:"sham",name:"الشام",k:{a:"#5a1836",b:"#ecd9a8",p:6,s:"#ecd9a8",o:"#5a1836",n:"#ecd9a8"},fan:["#7a2048","#ecd9a8"],say:"الياسمين"}],l_=[{a:"#c8f02c",b:"#12240a",p:0,s:"#12240a",o:"#c8f02c",n:"#12240a"},{a:"#22d3ee",b:"#06222b",p:0,s:"#06222b",o:"#22d3ee",n:"#06222b"}],c_=["سامي","خالد","عمر","يزن","كرم","آدم","رامي","زيد","مجد","وسيم","فارس","نور","إياد","تامر","باسل","ليث","هادي","طارق","مالك","جاد","أنس","براء"],h_=["سلمى","ريم","دانا","يارا","هلا","جنى","ميار","تالا","رنا","لين","مايا","سما","نادين","جود","شهد","رغد","سارة","ليان","بيسان","حلا","فرح","نغم"],u_=[1,2,4,5,3,6,8,14,11,9,17,12,15,13,16,18,19,20],ga={G:"حارس",FB:"ظهير",CB:"دفاع",DM:"ارتكاز",CM:"وسط",W:"جناح",ST:"مهاجم"},Ad={G:"حارس",FB:"ظهير",CB:"قلب دفاع",DM:"ارتكاز",CM:"وسط",W:"جناح",ST:"مهاجم"},Vh=["سرعة","تسديد","تمرير","مراوغة","دفاع","بدن","ردة فعل"],Wl=["#fff4ea","#f2cfae","#dcb08a","#c08d66","#8f5f40","#6b4329"],Xl=["#120b08","#1d120c","#2c1a10","#3d2616","#0c0908","#5a3a20"];function br(i,t,e,n,s){let r=s*7919+13;for(let f=0;f<3;f++)r=r*48271%2147483647;let a=()=>(r=r*48271%2147483647)/2147483647,o=[],l=[...c_].sort(()=>a()-.5),c=[...h_].sort(()=>a()-.5);for(let f=0;f<18;f++){let h=n[f],u=h?h==="h"?"m":"f":e==="x"?f%2?"f":"m":e,d={k:u,num:u_[f],name:u==="m"?l.pop():c.pop(),skin:Wl[Math.floor(a()*Wl.length)],hc:Xl[Math.floor(a()*Xl.length)],hair:u==="m"?["short02","short01","short03"][Math.floor(a()*3)]:["ponytail01","braid01","ponytail01","afro01"][Math.floor(a()*4)],beard:u==="m"&&a()<.45?.35+a()*.5:0,scale:(u==="m"?.97:.985)+a()*.05,kit:f&&f!==11?t.k:l_[i],gk:f===0||f===11,pos:f<11?Fs[f]:Na[f-11]};d.a=h?dc[h]:za(d.pos,a,f>10?-4:0),d.shoe=["#ffffff","#ffe14a","#ff5a7a","#8affd0","#1b1b22"][Math.floor(a()*5)],h==="h"&&Object.assign(d,{name:"حمود",num:7,skin:"#f0cdb0",hc:"#1c110b",hair:"short02",beard:.5,scale:1,shoe:"#ffd23e"}),h==="l"&&Object.assign(d,{name:"لولو",num:10,skin:"#ffeee2",hc:"#4a2a18",hair:"ponytail01",beard:0,scale:1,shoe:"#ff7ab0"}),o.push(d)}return o}function Rd(i,t,e){let n=(t*48271+11)%2147483647,s=()=>(n=n*48271%2147483647)/2147483647;for(let o=0;o<4;o++)s();let r=s()<.5?"m":"f",a=r==="m"?f_:d_;return{k:r,name:a[Math.floor(s()*a.length)],pos:i,skin:Wl[Math.floor(s()*Wl.length)],hc:Xl[Math.floor(s()*Xl.length)],hair:r==="m"?["short02","short01","short03"][Math.floor(s()*3)]:["ponytail01","braid01","afro01"][Math.floor(s()*3)],beard:r==="m"&&s()<.5?.35+s()*.5:0,scale:(r==="m"?.98:.985)+s()*.05,a:za(i,s,e)}}var f_=["صقر","نمر","غيث","سيف","بدر","عاصم","رعد","شادي","منير","يونس","حازم","لؤي","قصي","عدي","مهند","أيهم"],d_=["نجمة","لمار","جمان","ورد","شمس","تولين","ميس","ندى","غزل","رهف","أسيل","وتين","زينة","هيا","لانا","ديما"],Wh=[["حمود ❤ لولو","#f4f5f2","#16213a"],["قهوة الدار","#1d1613","#e9d3b0"],["كلاسيكو","#12214a","#ffffff"],["شاي بالنعنع","#0d3d2b","#eef4e6"],["سوا للنهاية","#f4f5f2","#b3224f"],["كنافة نابلسية","#a3410f","#fff1da"]],ql=["سهل","وسط","صعب","أسطوري"],xa=["ربع النهائي","نصف النهائي","النهائي"];var va=8;var ke={c:600,t:{},b:""},Cd=()=>{};function Pd(i,t){Cd=t;try{let e=JSON.parse(i||"null");e&&e.c>=0&&Object.assign(ke,{c:Math.floor(e.c),t:e.t||{},b:e.b||""})}catch{}}var Xh=()=>Cd(JSON.stringify(ke)),qh=i=>ke.t[i];function $l(i,t){if(!t||typeof t!="object")return i;for(let e in t){let n=i[e],s=t[e];if(!(!n||!s)){if(s.p&&Array.isArray(s.p.a)&&!n.gk==(s.p.pos!=="G")){let{name:r,k:a,skin:o,hc:l,hair:c,beard:f,scale:h,a:u}=s.p;Object.assign(n,{name:r,k:a==="f"?"f":"m",skin:o,hc:l,hair:c,beard:f,scale:h,a:u.map(d=>Math.max(0,Math.min(95,+d||0))),bought:!0})}n.up=Math.max(0,Math.min(va,s.u|0)),n.up&&(n.a=n.a.map(r=>r?Math.min(97,r+n.up):0))}}return i}var p_=i=>Math.round((60+Math.max(0,i-70)**2*7)/10)*10,Yl=i=>80+i*60,Id=(i,t,e)=>Math.round((i>0?300:i===0?150:80)*(.8+e*.25)/10)*10+t*20,Ld=i=>{ke.c+=i,Xh()};function Dd(i,t,e){let n=Yl(e);if(e>=va||ke.c<n)return!1;ke.c-=n;let s=ke.t[i]=ke.t[i]||{};return(s[t]=s[t]||{}).u=e+1,Xh(),!0}var Nd=i=>Math.floor(Date.now()/864e5)*100+Math.floor(i/3)%100;function zd(i){let t=ke.b.startsWith(i+":")?ke.b.slice(String(i).length+1).split(""):[];return["ST","CB","W","CM","FB","G","DM",["ST","W","CB","CM"][i%4]].map((e,n)=>{let s=Rd(e,i*11+n*131+5,[2,9,5,0,7,4,10,6][(i+n)%8]);return s.o=Nn(s.a,e),s.cost=p_(s.o),s.sold=t.includes(String(n)),s.id=n,s})}function Ud(i,t){let e=-1;return i.forEach((n,s)=>{n.pos===t&&s!==8&&s!==9&&(e<0||Nn(n.a,t)<Nn(i[e].a,t))&&(e=s)}),e}function Fd(i,t,e,n){if(e.sold||ke.c<e.cost||t<0)return!1;ke.c-=e.cost;let{name:s,k:r,skin:a,hc:o,hair:l,beard:c,scale:f,a:h,pos:u}=e;return(ke.t[i]=ke.t[i]||{})[t]={p:{name:s,k:r,skin:a,hc:o,hair:l,beard:+c.toFixed(2),scale:+f.toFixed(3),a:h,pos:u}},ke.b=(ke.b.startsWith(n+":")?ke.b:n+":")+e.id,Xh(),!0}function kd(i,t,e){let n=Array(11).fill(-1),s=new Set;for(let o in e)n[o]=+o,s.add(+o);let r=Nn(i[0].a,"G")>=Nn(i[11].a,"G")?0:11;n[0]=r,s.add(0),s.add(11);let a=[];for(let o=1;o<11;o++)n[o]<0&&i.forEach((l,c)=>{s.has(c)||a.push([Nn(l.a,Hn(t,o))+(l.pos===Hn(t,o)?6:0),o,c])});a.sort((o,l)=>l[0]-o[0]);for(let[,o,l]of a)n[o]<0&&!s.has(l)&&(n[o]=l,s.add(l));return n}var g_=i=>wn[i],ht=i=>document.querySelector(i),Ma=new URLSearchParams(location.search),oe={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}},je=(i,t,e)=>i<t?t:i>e?e:i,Xd=i=>Math.atan2(Math.sin(i),Math.cos(i)),hn=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),nu="Plex",wa=Ma.has("test"),Zt=(i,t)=>ht(i).classList.toggle("hide",!t),ne=oe.get("mk_me")==="l"?"l":"h",bi=oe.get("mk_room"),x_=!!oe.get("mk_me"),Wi={h:"حمود",l:"لولو"},Ln=()=>ne==="h"?"l":"h",un=(i,t)=>ne==="h"?i:t,Is=(i,t)=>ne==="h"?t:i,iu=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches,Ei=Ma.has("q")?+Ma.get("q"):oe.get("koora_g")!==null?+oe.get("koora_g"):iu?0:1;oe.get("koora_try")!==null&&!Ma.has("q")&&(Ei=Math.max(0,+oe.get("koora_try")-1),oe.set("koora_g",Ei));var Kl=12;Ma.has("q")||oe.set("koora_try",Ei);var zs=()=>oe.set("koora_try",null);addEventListener("pagehide",zs);document.addEventListener("visibilitychange",()=>{document.hidden&&zs()});var Rt=new Gl(ht("#c"),Ei),_a=!1,Zl=0,Jl=0;ht("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),oe.set("koora_g",Math.max(0,Ei-1)),zs(),window.__diag("koora","context lost lvl "+Ei),location.reload()});function qd(){let i=innerWidth,t=innerHeight;_a=t>i*1.05;let e=ht("#app").style;Zl=_a?t:i,Jl=_a?i:t,e.width=Zl+"px",e.height=Jl+"px",e.transformOrigin="0 0",e.transform=_a?`translateX(${i}px) rotate(90deg)`:"",Rt.size(Zl,Jl)}addEventListener("resize",qd);var jl=i=>_a?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY],st={mode:"solo",t:{h:0,l:1},ai:3,diff:1,half:180,bet:"",ready:{h:0,l:0},v:0,ln:{}};try{let i=JSON.parse(oe.get("koora_cfg")||"{}");rn[i.a]&&(st.t[ne]=i.a),i.diff>=0&&(st.diff=i.diff),i.hv&&i.half&&(st.half=i.half)}catch{}var A=null,ae=null,En="load",Ti=!1,ls={h:0,l:0,d:0},ee=null;try{ee=JSON.parse(oe.get("koora_cup")||"null")}catch{}var gn=()=>st.mode==="vs"||st.mode==="coop"||st.mode==="cup2",su=()=>st.mode==="cup"||st.mode==="cup2",ic=()=>{let i=[{},{}];return st.mode==="vs"?(i[0][9]="h",i[1][9]="l"):st.mode==="coop"||st.mode==="cup2"?(i[0][9]="h",i[0][8]="l"):(i[0][9]=ne,i[0][8]=Ln()),i},v_=()=>oe.set("koora_cfg",JSON.stringify({a:st.t[ne],diff:st.diff,half:st.half,hv:1})),ya={};try{ya=JSON.parse(oe.get("koora_ln")||"{}")||{}}catch{}var Zh=i=>100+i*17,$d=(i,t)=>Array.isArray(i)&&i.length===11&&new Set(i).size===11&&i.every((e,n)=>e>=0&&e<18&&n===0==(e===0||e===11))&&Object.keys(t).every(e=>i[e]===+e);Pd(oe.get("koora_club"),i=>oe.set("koora_club",i));var Yd=()=>{let i=rn[st.t[ne]].id,t=qh(i),e=ya[i]||{o:null,t:0};return t?{...e,x:t}:e};function Jh(i,t,e,n){for(let s=0;s<2;s++)for(let r=1;r<11;r++){let a=Hn(e,r);if(n[r]||t[i[r]].pos===a)continue;let o=i.findIndex((c,f)=>f&&!n[f]&&t[c].pos===a&&Hn(e,f)!==a);if(o>0){[i[r],i[o]]=[i[o],i[r]];continue}let l=t.findIndex((c,f)=>c.pos===a&&!i.includes(f));l>=0&&(i[r]=l)}return i}function Ta(){let i={mode:st.mode,diff:st.diff,half:st.half,bet:st.bet,seed:Math.floor(Math.random()*1e6)+1,id:Date.now()};if(st.mode==="vs")i.a=st.t.h,i.b=st.t.l;else if(i.a=gn()?st.t.h:st.t[ne],su())i.a=ee.team,i.b=ee.opp[ee.round],i.diff=je(ee.round+(ee.hard?1:0),0,3),i.round=ee.round;else{do i.b=st.ai;while(!1);i.b===i.a&&(i.b=(i.a+1)%rn.length)}i.a===i.b&&(i.b=(i.b+1)%rn.length);let t=st.mode==="vs";return st.ln[ne]=Yd(),i.la=(t||gn()?st.ln.h:st.ln[ne])||{},i.lb=t?st.ln.l||{}:{f:[0,2,1,3,0,2,4,1][i.b]||0},i}function Ar(i,t){let e=rn[i.a],n=rn[i.b],s=ic(),r=i.mode==="vs",a=br(0,e,r?"m":"x",s[0],Zh(i.a)),o=br(1,n,r?"f":"x",s[1],Zh(i.b));$l(a,i.la&&i.la.x),r&&$l(o,i.lb&&i.lb.x),Rt.teams(e,n,a,o,nu,Wh);let l=[...a.slice(0,11),...o.slice(0,11)],c=(h,u,d)=>({diff:i.diff,sq:h.map(m=>({pos:m.pos,a:m.a})),ord:$d(u&&u.o,d)?u.o:u&&u.f?Jh([0,1,2,3,4,5,6,7,8,9,10],h,u.f,d):null,tac:u&&u.t||0,f:u&&u.f||0});if(A={n:0,c:i,host:t,A:e,B:n,R:l,SQ:[a,o],w:l.map((h,u)=>u%11),sim:null,t:0,acc:0,cur:null,prv:null,buf:[],ring:[],seen:0,m:null,slow:{},off:null,intro:0,camCut:!0,cid:ae&&ae.partner?ae.partner.cid:null,begun:!1,tips:+(oe.get("koora_n")||0)<1,rep:null,lastPh:"",inp:{ev:[],id:0},pred:null,over:!1,snt:0,myTeam:r&&ne==="l"?1:0,lag:.1,res:!1},t){let h=r?[{id:"h",team:0,cap:9},{id:"l",team:1,cap:9}]:i.mode==="coop"||i.mode==="cup2"?[{id:"h",team:0,cap:9},{id:"l",team:0,cap:8}]:[{id:ne,team:0,cap:9}];A.sim=new La({half:i.half,teams:[c(a,i.la,s[0]),c(o,i.lb,s[1])],humans:h,cup:i.mode.startsWith("cup")}),A.cur=pc(A.sim),A.prv=A.cur,Kd(ks(A.sim))}let f=document.documentElement.style;f.setProperty("--A",e.k.a),f.setProperty("--A2",e.k.b),f.setProperty("--B",n.k.a),f.setProperty("--B2",n.k.b),ht("#tA").textContent=e.name,ht("#tB").textContent=n.name,ht("#intro .v").innerHTML=`<div>${e.name}<small>${r?"فريق حمود":e.say}</small></div><span>${i.round!==void 0?xa[i.round]:"ضد"}</span><div>${n.name}<small>${r?"فريق لولو":ql[i.diff]}</small></div>`,Dn("match"),Zt("#hud",!1),Zt("#intro",!0),Ti=!1,__(),Rt.cp.set(-70,34,60),window.__diag("koora","start v"+window.__v+" "+i.mode+" lvl "+Ei)}function Kd(i){if(!i.L)return;for(let e=0;e<22;e++){let n=i.L.w[e];n!==A.w[e]&&(A.w[e]=n,A.R[e]=A.SQ[e>10?1:0][n],Rt.swap(e,A.R[e],nu))}let t=i.L.r.join();if(t!==A.rd){A.rd=t;for(let e of[0,1])ht(e?"#tB":"#tA").innerHTML=hn((e?A.B:A.A).name)+'<i class="rc"></i>'.repeat(i.L.r[e])}}function __(){if(!(!iu||wa))try{let i=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var ie={x:0,z:0,s:!1,down:{},keys:{}},Sr=null,Vi=[0,0],wr=()=>{let i=A&&A.m;return i?i.po===A.myTeam:!0},Tr=(i,t=0)=>{if(!A)return;let e=A.inp.ev;e.push([++A.inp.id,i,Math.round(t*100)/100]),e.length>6&&e.shift()},Ea=()=>{let i=A&&A.m&&A.m.H.find(t=>t[0]===ne);return i?i[1]:-1};function ru(i){if(ie.down[i]||!A)return;Kt.unlock();let t=A.m,e=wr()||t&&t.ph==="set"&&t.tk===Ea();ie.down[i]={t:performance.now(),a:e,sw:""},i!=="C"&&!e&&performance.now()-(A.flip||0)>380&&(i==="A"&&Tr("W"),i==="D"&&Tr("L"))}function y_(i,t,e){let n=ie.down[i];if(!(!n||n.sw||Math.hypot(t,e)<26))if(n.ts=performance.now(),n.sw=Math.abs(e)>Math.abs(t)?e<0?"up":"dn":"sd",i==="C"){if(wr()){let s=ep(t,e);Tr("K",Math.atan2(s[0],s[1]))}}else navigator.vibrate&&navigator.vibrate(12)}function au(i){let t=ie.down[i];if(t){if(delete ie.down[i],i==="C"){!t.sw&&performance.now()-t.t<210&&Tr(wr()?"K":"G",9);return}t.a&&Tr(i==="A"?t.sw==="up"?"O":"P":i==="B"?t.sw==="up"?"U":"T":t.sw==="up"?"H":t.sw==="dn"?"F":"S",ou(t))}}var ou=i=>je((performance.now()-i.t-60)/640,0,1);for(let i of"ABCD"){let t=ht("#b"+i);t.addEventListener("pointerdown",n=>{n.preventDefault();try{t.setPointerCapture(n.pointerId)}catch{}t.classList.add("dn"),ru(i),t.p0=jl(n),t.t0=performance.now()}),t.addEventListener("pointermove",n=>{if(ie.down[i]&&t.p0){let s=jl(n),r=performance.now(),a=ie.down[i];if(i==="C"&&r-t.t0>150){t.t0=r,a.sw&&r-a.ts>450&&(a.sw=""),a.sw||(t.p0=s);return}y_(i,s[0]-t.p0[0],s[1]-t.p0[1])}});let e=n=>{t.classList.remove("dn"),au(i)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}var ba=ht("#lz"),Cs=ht("#joy"),Zd=ht("#joy i");ba.addEventListener("pointerdown",i=>{if(Sr!==null)return;Kt.unlock(),Sr=i.pointerId;try{ba.setPointerCapture(Sr)}catch{}let[t,e]=jl(i);Vi=[je(t,70,Zl*.44),je(e,90,Jl-66)],Cs.style.left=Vi[0]-64+"px",Cs.style.top=Vi[1]-64+"px",Cs.style.bottom="auto",Cs.classList.add("on"),Jd(t,e)});function Jd(i,t){let e=i-Vi[0],n=t-Vi[1],s=Math.hypot(e,n),r=50;s>r&&(s>r*1.5&&(Vi[0]+=e/s*(s-r*1.5),Vi[1]+=n/s*(s-r*1.5),Cs.style.left=Vi[0]-64+"px",Cs.style.top=Vi[1]-64+"px"),e*=r/s,n*=r/s),Zd.style.transform=`translate(${e}px,${n}px)`,ie.x=e/r,ie.z=n/r,Math.hypot(ie.x,ie.z)<.16&&(ie.x=ie.z=0)}ba.addEventListener("pointermove",i=>{i.pointerId===Sr&&Jd(...jl(i))});var jd=i=>{i.pointerId===Sr&&(Sr=null,ie.x=ie.z=0,Zd.style.transform="",Cs.classList.remove("on"))};ba.addEventListener("pointerup",jd);ba.addEventListener("pointercancel",jd);var Ql={KeyJ:"A",KeyK:"B",KeyL:"D",ShiftLeft:"C",ShiftRight:"C",Space:"D"},tc={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};addEventListener("keydown",i=>{i.target.tagName==="INPUT"||i.repeat||(Ql[i.code]&&(ru(Ql[i.code]),A&&i.preventDefault()),tc[i.code]&&(ie.keys[i.code]=1,Qd()),i.code==="Escape"&&A&&uu(),i.code==="Enter"&&A&&lu())});addEventListener("keyup",i=>{Ql[i.code]&&au(Ql[i.code]),tc[i.code]&&(delete ie.keys[i.code],Qd())});var Qd=()=>{let i=0,t=0;for(let n in ie.keys)i+=tc[n][0],t+=tc[n][1];let e=Math.hypot(i,t)||1;ie.x=i/e,ie.z=t/e};addEventListener("contextmenu",i=>i.preventDefault());var tp=()=>ep(ie.x,ie.z);function ep(i,t){let e=Rt.yaw||Math.PI,n=Math.sin(e),s=Math.cos(e);return A&&A.camK?[-s*i-n*t,n*i-s*t]:[i,t]}function np(){let i=tp();return{x:Math.round(i[0]*100)/100,z:Math.round(i[1]*100)/100,s:ie.down.C?1:0,p:ie.down.B&&!ie.down.B.a?ie.down.B.sw==="up"?2:1:0,e:A.inp.ev}}function lu(){if(!A)return;if(A.intro<90&&A.intro>.4){A.host?A.intro=99:ae.send("skip",1);return}let i=A.m;i&&(i.ph==="replay"||i.ph==="goal")&&(A.host?A.sim.skip():ae.send("skip",1))}ht("#app").addEventListener("pointerdown",i=>{Kt.unlock(),A&&!i.target.closest("button,.sc,.pop")&&lu()});var Mi=un("","ي"),Ds=[{t:`حرّك${Mi} العصا، ووصّل${Mi} الكورة للدايرة`,s:"العصا عالشمال، حط إصبعك واسحب",on:{9:[-14,4,1.57]},b:[-13.4,4,9],spot:[-2,-5]},{t:`ضل${Mi} كابس${un("","ة")} جري وروح${Mi} للدايرة`,s:"بالركض بتدفش الكورة أبعد، وبدون سرعة بتضل قريبة من رجلك",on:{9:[-4,-4,1.57]},b:[-3.4,-4,9],spot:[22,6],tip:"C"},{t:`اسحب${Mi} زر الجري لفوق أو لتحت`,s:"هاي مهارة بتغيّر اتجاهك فجأة. وكبسة سريعة عليه بتلفّ حوالين الكورة",on:{9:[-6,0,1.57],16:[4,0,-1.57]},b:[-5.4,0,9],tip:"C",sk:1},{t:`وجّه${Mi} العصا على زميلك واكبس${Mi} تمرير`,s:"السهم الأبيض بيبيّن لمين رايحة. وبعدها بتصير إنت اللي استلم",on:{9:[0,9,1.57],10:[13,-5,-1.57]},b:[.6,9,9],tip:"A",n:2},{t:`سدّد${Mi} عالمرمى`,s:"العصا لفوق أو لتحت بتختار الزاوية، والعلامة عالمرمى بتبيّن وين رايحة",on:{9:[33,5,1.57],11:[51,0,-1.57]},b:[33.6,5,9],tip:"D",sh:1},{t:`ضل${Mi} كابس${un("","ة")} ضغط لتاخد${Mi} الكورة`,s:"لما الكورة مع الخصم، ضغط بيلاحقه وبيفتك لحاله",on:{9:[-9,3,1.57],20:[6,-2,-1.57]},b:[5.4,-2,20],tip:"B",tk:1}];function jh(){st.mode="solo";let i=Ta();i.diff=0,Ar(i,!0),A.tr={i:0,w:0,n:0},rp(),Zt("#sb",!1),Zt("#tr",!0),Qh()}function Qh(){let i=A.tr,t=Ds[i.i],e=A.sim;e.train(t.on,...t.b),i.n=0,i.w=0,i.e0=e.evn,i.l=e.own,i.shot=0,i.ok=!1,A.pred=null,A.camCut=!0,ht("#tr").innerHTML=`<b>${t.t}</b><span>${t.s}</span><i>${Ds.map((n,s)=>`<u class="${s<=i.i?"y":""}"></u>`).join("")}</i>`;for(let n of"ABCD")ht("#b"+n).classList.toggle("tip",t.tip===n)}function M_(i){let t=A.tr,e=Ds[t.i],n=A.sim,s=n.P[n.H[0].c];if(t.ok){if((t.w+=i)>1.3){if(++t.i>=Ds.length){b_();return}Qh()}return}let r=!1;if(e.spot?r=n.own===s.i&&Math.hypot(s.x-e.spot[0],s.z-e.spot[1])<2.2:e.sk?r=n.evs.some(o=>o[1]==="skill"&&o[2]===s.i&&o[0]>t.e0)&&!s.sk:e.n?(n.own>=0&&n.own!==t.l&&(t.l=n.own,t.n++),r=t.n>=e.n):e.sh?r=n.tr.goal:r=n.own===9,r){t.ok=!0,t.w=0,He(un("ممتاز!","ممتازة!"),"",1e3,"#5fe08a"),Kt.tick(880);return}let a=n.tr.out||e.sh&&n.hands||e.tk&&n.b.x<-44||!e.tk&&n.own>10||!e.tk&&n.own<0&&Math.hypot(n.b.vx,n.b.vz)<.3;t.w=a?t.w+i:0,t.w>1.1&&(He("كمان مرة","",800),Qh())}function b_(){oe.set("koora_tr",1),ip(),Dn("menu"),Er(`<h2>${un("صرت جاهز","صرتي جاهزة")}</h2><p class="sub">باقي زرين: بينية بتمرّر بالمساحة قدام زميلك، وزحلقة للحظة الأخيرة بس. واسحب تمرير أو بينية لفوق للكورة العالية.</p><button class="b p" id="x1"><span>${un("العب","العبي")} ماتش سهل</span></button><button class="b" id="x"><span>القائمة</span></button>`),ht("#x").onclick=sc(),ht("#x1").onclick=()=>{Zt("#pop",!1),st.mode="solo",st.diff=0,Ar(Ta(),!0)}}function ip(){Zt("#tr",!1),Zt("#sb",!0);for(let i of"ABCD")ht("#b"+i).classList.remove("tip")}function cu(i,t,e,n){for(let r=0;r<22;r++){let a=r*5,o=t[a]-i[a],l=t[a+1]-i[a+1],c=Math.abs(o)+Math.abs(l)>3;n[a]=c?t[a]:i[a]+o*e,n[a+1]=c?t[a+1]:i[a+1]+l*e,n[a+2]=c?t[a+2]:i[a+2]+Xd(t[a+2]-i[a+2])*e,n[a+3]=t[a+3],n[a+4]=i[a+3]===t[a+3]&&t[a+4]>=i[a+4]?i[a+4]+(t[a+4]-i[a+4])*e:t[a+4]}let s=Math.abs(t[110]-i[110])+Math.abs(t[112]-i[112])>7;for(let r=110;r<113;r++)n[r]=s?t[r]:i[r]+(t[r]-i[r])*e;n[113]=t[113],n[114]=t[114],n[115]=i[115]+(t[115]-i[115])*e;{let r=t[116]-i[116];r<-.5?r+=1:r>.5&&(r-=1),n[116]=i[113]===t[113]?(i[116]+r*e+1)%1:t[116]}return n}var $e=new Float32Array(Dr),S_=i=>({ph:i.ph,pt:+i.pt.toFixed(2),k:i.k,tk:i.tk,st:i.st,sc:i.sc,cl:+i.cl.toFixed(2),hn:i.hn,dir:i.dir,po:i.po,own:i.own,rcv:i.rcv,H:i.H,tg:i.tg,ev:i.ev.slice(-8),duo:i.duo,dOn:i.dOn,dfx:i.dfx,net:i.net,bv:i.bv.map(t=>+t.toFixed(1))}),w_=i=>({G:i.G,S:i.S,pens:i.pens,scr:i.scr,sct:i.sct,og:i.og,as:i.as,L:i.L});function T_(i){let t=A.sim;for(t.input(ne,np()),A.acc=Math.min(.12,A.acc+i);A.acc>=fn;)A.acc-=fn,t.step(),A.prv=A.cur,A.cur=pc(t),++A.n%2===0&&sp(A.cur);if(A.m=ks(t),cu(A.prv,A.cur,A.acc/fn,$e),t.ph==="half"&&t.pt>6.5&&t.second(),ae&&gn()){A.snt+=i;let e=ae.direct()?1/30:1/16;if(A.snt>=e){A.snt=Math.min(e,A.snt-e);let n=w_(A.m),s=JSON.stringify(n);A.fc=(A.fc||0)+1;let r={a:Td(A.cur),m:S_(A.m)};(s!==A.sj||A.fc%12===0)&&(r.s=n,A.sj=s),ae.send("f",r,!0)}}}function sp(i){A.ring.push(i.slice()),A.ring.length>420&&A.ring.shift()}function E_(i){if(!A||A.host)return;let t=Ed(i.a);i.s&&Object.assign(A.slow,i.s);let e=performance.now()/1e3,n=A.buf;if(n.length&&t[115]<=n[n.length-1].a[115])return;let s=t[115]-e;A.off===null||Math.abs(s-A.off)>1.5?A.off=s:s>A.off?A.off+=(s-A.off)*.3:A.off+=(s-A.off)*.015,A.lag+=(je(A.off-s+.055,.05,.3)-A.lag)*(A.off-s+.055>A.lag?.25:.02),A.intro<90&&i.m.ph!=="intro"&&(A.intro=99),n.push({a:t,m:i.m}),n.length>40&&n.shift(),A.got=e}function A_(i){let t=performance.now()/1e3;A.snt+=i,A.snt>1/22&&(A.snt=0,ae.send("i",np(),!0));let e=A.buf;if(!e.length)return!1;let n=t+A.off-A.lag,s=e.length-1;for(;s>0&&e[s].a[115]>n;)s--;let r=e[s],a=e[Math.min(s+1,e.length-1)],o=a.a[115]-r.a[115];cu(r.a,a.a,o>0?je((n-r.a[115])/o,0,1):1,$e),A.m={...A.slow,...e[e.length-1].m,hands:$e[114]>0,duo:a.m.duo,ph:a.m.ph,pt:a.m.pt,own:a.m.own},(A.rt=(A.rt||0)+i)>1/30&&(A.rt=0,sp($e));let l=Ea(),c=A.m;if(l>=0&&c.ph==="play"){let f=l*5,h=e[e.length-1],u=e[Math.max(0,e.length-3)],d=h.a[115]-u.a[115]||1,m=(h.a[f]-u.a[f])/d,v=(h.a[f+1]-u.a[f+1])/d,g=Math.min(.25,ae.rtt*.5+.03),p=A.pred;(!p||p.c!==l)&&(p=A.pred={c:l,x:$e[f],z:$e[f+1],vx:m,vz:v,k:0}),p.k=Math.min(1,p.k+i*3);let _=tp(),y=Math.hypot(..._),M=h.a[f+3],R=m,S=v;if(y>.2&&!M){let z=ie.down.C?7.9:5.1;R=_[0]/y*z*.75+m*.25,S=_[1]/y*z*.75+v*.25}let x=1-Math.exp(-i*12);p.vx+=(R-p.vx)*x,p.vz+=(S-p.vz)*x,p.x+=p.vx*i,p.z+=p.vz*i;let b=h.a[f]+m*g,C=h.a[f+1]+v*g,T=Math.hypot(b-p.x,C-p.z),I=1-Math.exp(-i*(T>1.6||M?9:3.2));T>5&&(p.x=b,p.z=C),p.x+=(b-p.x)*I,p.z+=(C-p.z)*I;let N=(p.x-$e[f])*p.k,L=(p.z-$e[f+1])*p.k;$e[f]+=N,$e[f+1]+=L,y>.2&&!M&&Math.hypot(p.vx,p.vz)>1&&($e[f+2]+=Xd(Math.atan2(p.vx,p.vz)-$e[f+2])*.7),$e[113]===l&&!$e[114]&&($e[110]+=N,$e[112]+=L)}else A.pred=null;return!0}var Ge=new Float32Array(Dr),wi=(i,t,e,n,s="",r=0)=>{let a=i*5;Ge[a]=t,Ge[a+1]=e,Ge[a+2]=n,Ge[a+3]=Lr.indexOf(s),Ge[a+4]=r};function R_(i){let t=A.intro+=i,e=[3.4,7.4];ht("#intro .v").style.opacity=t<7.2?1:0;let n;Ge.fill(0),Ge[113]=-1,Ge[111]=.11,Ge[115]=Rt.t;for(let l=0;l<22;l++){let c=l>10;wi(l,(c?1:-1)*(1.4+l%11*1.15),-3,0,"stand",l*.37)}let s=ic(),r=9,a=A.c.mode==="vs"?20:8;if(wi(r,-.62,1,.12,"arms",t),wi(a,.62,1,-.12,"arms",t+.7),A.c.mode!=="vs"&&wi(10,-11.7,-3,0,"stand"),Ge[110]=0,Ge[112]=6,t<e[0]){let l=t/e[0],c=-2.3+l*.55;n={m:"fixed",p:[Math.sin(c)*60,21-l*5,Math.cos(c)*-42],l:[0,4,0],f:58}}else if(t<e[1]){let l=(t-e[0])/(e[1]-e[0]);n={m:"fixed",p:[1.3-l*2.6,1.55,5.6-l*.5],l:[0,1.22,0],f:34}}else t<90&&(A.intro=99);let o=Math.abs(t-e[0])<i||t<=i;return A.intro<90?(Rt.frame(Ge,{cam:{...n,k:99},cut:o,dt:i,noball:!0},i),!0):!1}function rp(){A.intro=99,A.begun=!0,Ns(),Zt("#intro",!1),Zt("#hud",!0),A.host&&A.sim.start(),A.camCut=!0}function C_(i){let t=Rt.t;Ge.fill(0),Ge[113]=-1,Ge[111]=.11,Ge[110]=-2.55,Ge[112]=1.35,Ge[115]=t,wi(9,-1.75,0,.34,"stand",t%3),wi(8,-.62,.15,.12,"stand",(t+1.2)%3);let e=Math.sin(t*.12)*.5;Rt.frame(Ge,{cam:{m:"fixed",p:[1.1+e,1.45,5.9],l:[.72,1.08,0],f:31,k:3},hide:n=>n!==9&&n!==8,dt:i,cut:Rt.first!==!1},i),Rt.first=!1}var Od="";function tu(){let i=rn[st.t[ne]],t=rn[st.mode==="vs"?st.t[Ln()]:st.t[ne]],e=[st.t[ne],st.t[Ln()],st.mode].join();if(e===Od)return;Od=e;let n=st.mode==="vs",s=n?rn[st.t.h]:i,r=br(0,s,"x",{9:"h",8:"l"},5);n&&(r[8].kit=rn[st.t.l].k);let a=n?rn[st.t.l]:rn[(st.t[ne]+1)%8];Rt.teams(s,a,r,br(1,a,"x",{},9),nu,Wh)}function Bd(i){if(A.tr&&(M_(i),!A))return;if(A.intro<90&&R_(i)){A.host&&ae&&gn()&&(A.snt+=i,A.snt>.5&&(A.snt=0,ae.send("go",{...A.c,r:1}))),A.host||(A.m=null);return}if(A.begun||rp(),A.host)T_(i);else if(!A_(i)){Rt.frame(Ge,{cam:{m:"tele"},dt:i,noball:!0},i);return}if(A.m.ph==="goal"&&A.m.scr===void 0){Rt.frame($e,{cam:{m:"tele",zoom:oe.zoom},dt:i},i);return}let t=A.m,e=$e;Kd(t),D_(t);let n={hide:f=>e[f*5+1]>60,dt:i,ref:!A.tr&&!t.pens&&t.k!=="penalty"&&t.ph!=="full",ctl:[],net:t.net,duo:t.dfx,calm:t.ph==="dead"||t.ph==="half"||t.ph==="set"&&t.k!=="penalty"},s=t.ph!==A.lastPh&&(t.ph==="set"||t.ph==="full"||t.ph==="half");if(t.ph!==A.lastPh&&L_(t,A.lastPh),t.pens&&t.ph==="set"&&A.lastTk!==t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length&&(A.lastTk=t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length,n.cut=!0),(s||A.camCut)&&(n.cut=!0,A.camCut=!1),A.lastPh=t.ph,Rt.fside!==t.dir[0]&&!t.pens&&Rt.flip(t.dir[0]),t.ph==="replay"&&A.goalT!==void 0&&A.ring.length>1){I_(i,t);return}let r={[ne]:"#ffe14a",[Ln()]:ne==="h"?"#ff6fae":"#4da3ff"};for(let f of t.H)["play","set","dead"].includes(t.ph)&&!(t.k==="penalty"||A.camK)&&n.ctl.push([f[1],r[f[0]],f[0]===ne]);let a=Ea();A.camK=!1;let o=e[110],l=e[112],c={m:"tele",vx:t.bv?t.bv[0]:0,p:a>=0&&t.ph==="play"?[e[a*5],e[a*5+1]]:null,zoom:oe.zoom||1,low:t.ph==="set"&&l>20};{let f=Math.abs(o),h=t.bv?t.bv[0]*Math.sign(o):0,u=t.ph==="play"&&f>28&&h>13&&t.own<0;A.hot=u?.7:Math.max(0,(A.hot||0)-i),A.hot>0&&(c.zoom*=.88,c.shot=Math.sign(o))}if(n.cam=c,A.tr?(n.spot=Ds[A.tr.i].spot,n.hide=f=>!Ds[A.tr.i].on[f]):t.tg&&t.ph==="play"&&t.tg[2]===A.myTeam?(n.spot=c.tg=t.tg,n.spotW=1):t.tg&&t.ph==="play"&&(c.tg=t.tg),t.ph==="play"&&!A.tr){let f=Math.hypot(ie.x,ie.z);f>.2&&(n.stick=[ie.x/f,ie.z/f])}t.k==="throw"&&t.ph==="set"&&(n.throwin=t.tk);{let f=t.H.find(h=>h[0]===ne);if(A.wasA!==wr()&&(A.wasA=wr(),A.flip=performance.now()),f&&t.ph==="play"&&t.own===a&&!t.hands&&!A.camK){let h=t.dir[A.myTeam],u=e[a*5]*h;if(u>10&&(c.goal=h*je((u-12)*.5,0,9)),f[4]>-5){let d=ie.down.D&&ie.down.D.a,m=d?ou(ie.down.D):.25,v=Math.hypot(dt-u,e[a*5+1]);n.shoot=[h*dt,Math.max(.35,.25+Math.pow(m,1.4)*1.5+Math.max(0,m-.85)*v*.11),f[4]*3.04,!!d,m>.85,(f[5]||.4)*2.3*(1+Math.max(0,m-.8)*2.6)]}}n.aim=f&&t.ph==="play"&&!A.camK&&f[3]!==a?f[3]:-1}if(t.ph==="dead"&&A.lsh>=0&&A.sadT<2.2?(n.sad=A.lsh,n.sadT=A.sadT+=i):t.ph!=="dead"&&(A.sadT=0),t.k==="penalty"&&(t.ph==="set"||t.ph==="play"||t.pens&&t.ph!=="full")){let f=t.dir[t.st];n.cam={m:"fixed",p:[f*31.5,3,1.9],l:[f*52.5,1.15,0],f:31,k:6},A.camK=!0}else if(t.k==="free"&&t.ph==="set"&&Math.hypot(t.dir[t.st]*dt-o,l)<34){let f=t.dir[t.st],h=f*dt-o,u=-l,d=Math.hypot(h,u);n.cam={m:"fixed",p:[o-h/d*8.5,3.3,l-u/d*8.5],l:[o+h/d*14,.9,l+u/d*14],f:40,k:9},A.camK=!0,A.fkc=.7}else if(t.k==="corner"&&t.ph==="set"&&l>0){let f=Math.sign(o);n.cam={m:"fixed",p:[o+f*3.5,6.2,l+10.5],l:[o-f*5,.2,l-14],f:42,k:9},A.camK=!0,A.fkc=.5}else A.fkc>0&&t.ph==="play"&&(A.fkc-=i,n.cam={m:"fixed",p:[Rt.cp.x,Rt.cp.y,Rt.cp.z],l:[o,1.2,l],f:36,k:6});if(t.ph==="goal"){let f=t.scr*5,h=Math.sign(e[f])||1,u=Math.sign(e[f+1])||1;t.pt>1.1&&(n.cam={m:"fixed",p:[je(e[f]+Math.sin(e[f+2]+.5)*5.4,-56,56),1.55,je(e[f+1]+Math.cos(e[f+2]+.5)*5.4,-37,37)],l:[e[f],.85,e[f+1]],f:36,k:3.2,cut:!A.gc},A.gc=!0),n.wide=t.scr}else A.gc=!1;if(t.ph==="half"){let f=t.pt;n.cam={m:"fixed",p:[-40+f*4,17,46],l:[0,2,0],f:48}}t.ph==="full"&&P_(e,n,t,i),n.cam.m==="tele"&&n.cut&&(n.cam.cut=!0),Rt.frame(e,n,i),N_(t,e,i);{let f=ht("#tag"),h=a>=0&&["play","set"].includes(t.ph)&&!A.camK;if(h){let u=Rt.squad.people[a].an.joint,d=Rt.project(u[0],0,u[2]);f.style.transform=`translate(${d[0].toFixed(1)}px,${(d[1]+5).toFixed(1)}px) translate(-50%,0)`}_e.tg!==h&&(_e.tg=h,Zt("#tag",h)),Ps("tgn",ht("#tgn"),a>=0?A.R[a].name:"");{let u=-1,d=1e9;if(a>=0){let p=t.own>=0&&Math.floor(t.own/11)!==A.myTeam?t.own:-1;for(let _=(1-A.myTeam)*11,y=_+11;_<y;_++){let M=Math.hypot(e[_*5]-e[a*5],e[_*5+1]-e[a*5+1])-(_===p?60:0)-(_===A.fo?1.5:0);M<d&&e[_*5+1]<60&&(d=M,u=_)}}A.fo=u;let m=ht("#tag2"),v=h&&u>=0&&!A.tr&&!t.H.some(p=>p[1]===u);if(v){let p=Rt.squad.people[u].an.joint,_=Rt.project(p[0],0,p[2]),y=Rt.squad.people[a].an.joint,M=Math.abs(p[0]-y[0])<3.4&&p[2]-y[2]<2.4&&p[2]-y[2]>-1.2;m.style.transform=`translate(${_[0].toFixed(1)}px,${(_[1]+(M?24:4)).toFixed(1)}px) translate(-50%,0)`}_e.tg2!==v&&(_e.tg2=v,Zt("#tag2",v));let g=u>=0?A.R[u].name:"";Ps("tg2n",m,g),Ps("nbA",ht("#nbA"),a>=0?A.R[a].name:""),Ps("nbB",ht("#nbB"),g),_e.nbs!==A.myTeam&&(_e.nbs=A.myTeam,ht("#nb").classList.toggle("sw",A.myTeam===1))}{let u=t.H.find(m=>m[1]===a),d=u?u[2]:100;if(_e.tgw!==d){_e.tgw=d;let m=ht("#tgs");m.style.width=d+"%",m.style.background=d>55?"#6be38a":d>28?"#ffd23d":"#ff5a4d"}}}}function P_(i,t,e,n){let s=hu(e);if(A.ft=(A.ft||0)+n,t.noball=!0,s<0){t.cam={m:"fixed",p:[Math.sin(A.ft*.12)*14,5,22],l:[0,1,0],f:34,k:3};return}let r=A.c.round===2&&s===0;Ge.set(i),Ge[115]=Rt.t;let a=s*11+9,o=A.c.mode==="vs",l=0;for(let h=0;h<22;h++){if(Math.floor(h/11)!==s){wi(h,(h%11-5)*2+1,-13,0,"sad",(A.ft+h*.37)%2.1);continue}if(h===a||!o&&h===8)continue;let u=l%2?1:-1;wi(h,u*(1.5+(l>>1)*.95),-1.6-l%3*.8,-u*.15,"win",(A.ft+h*.21)%1.3),l++}wi(a,o?0:-.55,.4,.05,r||o?"lift":"win",A.ft%1),o||wi(8,.55,.4,-.05,r?"lift":"win",(A.ft+.4)%1),i.set(Ge),(r||o)&&(Rt.cup.visible=!0,Rt.cup.position.set(0,(o?1.98:1.95)+Math.sin(A.ft*6.28)*.02,.52)),t.conf=[0,0,0];let c=A.ft;t.cam={m:"fixed",p:[2.2-Math.min(c,9)*.42,1.7+Math.min(c,6)*.06,6.8],l:[0,1.45,0],f:36,k:4,cut:A.ft<=n};let f=s?A.B.fan:A.A.fan;Rt.conf.material.uniforms.uA.value.copy(Rt.color(f[0])),Rt.conf.material.uniforms.uB.value.copy(Rt.color(f[1]))}function I_(i,t){let e=A.ring,n=A.goalT;if(!A.rep){let g=e.length-1;for(;g>0&&e[g][115]>n+1.1;)g--;let p=g;for(;p>0&&e[p][115]>n-5&&!(Math.abs(e[p][110]-e[p-1][110])+Math.abs(e[p][112]-e[p-1][112])>6);)p--;let _=g;for(;_>p&&e[_][115]>n-.02;)_--;for(;_>p&&e[_][113]<0;)_--;let y=e[p][115],M=je(e[_][115],Math.max(y,n-2.2),n-.15),R=e[_][113],S=Math.sign(e[g][110]),x=R>=0?e[_][R*5+1]:e[_][112],b=R>=0?e[_][R*5]:e[_][110],C=null,T=1e9;for(let I of[1,-1])for(let N of[2.4,-1.5,4.5]){let L=je(b+S*N,-51,51),z=je(x+I*6.2,-36,36),k=b-L,V=x-z,U=k*k+V*V,tt=x*I>0?.5:0;for(let q=p;q<=g;q+=3){let Y=e[q];if(!(Y[115]<M-.8||Y[115]>M+.3)){for(let it=0;it<22;it++)if(it!==R){let ct=Y[it*5]-L,Lt=Y[it*5+1]-z,J=je((ct*k+Lt*V)/U,0,.9);Math.hypot(ct-k*J,Lt-V*J)<1.1&&tt++}}}tt<T&&(T=tt,C=[L,.75,z])}A.rep={s:p,e:g,i:p,n:-1,sg:S,x:b,z:x,cp:C,S:[[Math.max(y,M-3.2),Math.min(M+.6,n+.1),.95],[Math.max(y,M-.8),Math.min(M+.45,n+.2),.42],[Math.max(y,M-.1),Math.min(e[g][115],n+.75),.5]]},Ns(),Zt("#rep",!0),Zt("#hud",!1)}let s=A.rep,r=!1;if(s.n<0||s.t>s.S[s.n][1]){if(s.n<2)s.n++,s.t=s.S[s.n][0],s.i=s.s,r=!0,s.n&&Ns();else if(s.t=s.S[2][1],A.host&&!s.done){s.done=!0;let g=A.sim;setTimeout(()=>g===(A&&A.sim)&&g.skip(),250)}}else s.t+=i*s.S[s.n][2];for(;s.i<s.e-1&&e[s.i+1][115]<s.t;)s.i++;let a=e[s.i],o=e[Math.min(s.e,s.i+1)],l=o[115]-a[115],c=new Float32Array(Dr);cu(a,o,l>0?je((s.t-a[115])/l,0,1):1,c);let f=c[110],h=c[112],u=c[111],d=s.sg,m=s.z>0?-1:1,v=[{p:[je(f-d*15,-46,46),9.5,je(h+m*9,-30,30)],l:[f+d*4,.6,h],f:36,k:3},{p:s.cp,l:[f*.6+s.x*.4,.95+u*.25,h*.6+s.z*.4],f:34,k:7},{p:[d*57.4,2.9,m*4.6],l:[f,.8+u*.4,h],f:44,k:6}][s.n];Rt.frame(c,{cam:{m:"fixed",...v},cut:r,ref:!0,hide:g=>c[g*5+1]>60||Math.hypot(c[g*5]-v.p[0],c[g*5+1]-v.p[2])<2.3,dt:r?0:i*s.S[s.n][2],net:s.t>n-.02?d:0},i)}var hu=i=>{let[t,e]=i.sc;return i.pens&&(t=i.pens.s[0].filter(n=>n).length,e=i.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1};function Ns(){let i=ht("#wipe");i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),clearTimeout(Ns.t),Ns.t=setTimeout(()=>i.classList.remove("on"),800)}function He(i,t="",e=1500,n="",s=""){let r=ht("#cap");r.innerHTML=(s?`<i class="cd ${s}"></i>`:"")+hn(i)+(t?`<small>${hn(t)}</small>`:""),r.style.color=n,r.classList.add("on"),clearTimeout(He.t),He.t=setTimeout(()=>r.classList.remove("on"),e)}function L_(i,t){if(i.ph==="set"&&t&&t!=="intro"&&Ns(),i.ph!=="replay"&&Zt("#rep",!1),(t==="replay"||i.ph==="set")&&Zt("#hud",!0),ht("#goal").classList.remove("on"),Rt.cup.visible=!1,i.ph==="goal"){A.goalT=$e[115];let e=i.sct,n=A.R[i.scr],s=(e?A.B:A.A).k,r=ht("#goal");r.style.setProperty("--gc",s.a),r.style.setProperty("--gt",eu(s.a)>.5?"#0e1210":"#fff");let a=i.G&&i.G[i.G.length-1],o=(e?A.B:A.A).name,l=a?a[2]:"";r.innerHTML=(i.og?"":`<div class="pc"><b>${Nn(n.a,n.pos)}<small>${ga[n.pos]}</small></b><img alt="" src="${Rt.face(n)}"></div>`)+`<div class="tx"><em>${i.og?"هدف عكسي":"هدف"}</em><h3>${i.og?o:hn(n.name)}</h3><p>${i.og?"":o+" · "}الدقيقة ${l}${i.as>=0&&!i.og?" · صناعة "+hn(A.R[i.as].name):""}</p></div><div class="rs"><b>${i.sc[0]} - ${i.sc[1]}</b></div>`,r.classList.add("on"),Zt("#hud",!1),Rt.shake=.8,Rt.S.adM.uniforms.uFc.value.copy(Rt.color(eu(s.a)<.12?s.b:s.a)),navigator.vibrate&&e===A.myTeam&&navigator.vibrate([60,40,160])}if(i.ph==="half"){let e=i.S,n=e[0].poss+e[1].poss||1,s=(r,a,o)=>`<div><b>${a}</b><span>${r}</span><b>${o}</b></div>`;ht("#half").innerHTML=`<h3>نهاية الشوط الأول</h3><div class="r"><i style="background:var(--A)"></i><span>${A.A.name}</span><b>${i.sc[0]} - ${i.sc[1]}</b><span>${A.B.name}</span><i style="background:var(--B)"></i></div>${s("الاستحواذ",Math.round(e[0].poss/n*100)+"%",Math.round(e[1].poss/n*100)+"%")}${s("تسديدات",e[0].shots,e[1].shots)}${s("عالمرمى",e[0].on,e[1].on)}`}Zt("#half",i.ph==="half"),i.ph==="half"?Zt("#hud",!1):t==="half"&&Zt("#hud",!0),i.ph==="set"&&i.k==="kickoff"&&i.hn===1&&t==="half"&&He("الشوط الثاني","",1500),i.ph==="full"&&(Ns(),A.ft=0,Zt("#hud",!1),setTimeout(()=>A&&A.m&&A.m.ph==="full"&&pp(),wa?300:4200))}var eu=i=>{let t=parseInt(i.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255};function D_(i){for(let[t,e,n]of i.ev){if(t<=A.seen)continue;A.seen=t;let s=A.R[n]||{},r=($e[110]-Rt.cl.x)/24,a=n>=0&&Math.floor(n/11)===A.myTeam;if(e==="pass")Kt.play("kick",.35,1.15,r);else if(e==="kick")Kt.play("kick",.6,.95,r);else if(e==="touch"||e==="bounce")Kt.play("kick",.13,1.5,r);else if(e==="head"||e==="block")Kt.play("kick",.4,1.35,r);else if(e==="tackle")Kt.play("kick",.5,.8,r);else if(e==="shot"||e==="duo")A.lsh=n,Kt.play("kick",1,.82,r),Rt.shake=e==="duo"?.5:.15,A.exc=1,e==="duo"&&He("تسديدة الثنائي","حمود ولولو",1300,"#f6e04a");else if(e==="post")Kt.play("post",.8,1,r),He("بالقائم!","",1200);else if(e==="net")Kt.play("net",.9,1,r);else if(e==="goal")Kt.play("goal",1),A.exc=3;else if(e==="ooh")A.sadT=0,Kt.play("ooh",.7),A.exc=1.4;else if(e==="save")Kt.play("kick",.6,.7,r),(i.ph==="play"||i.pens)&&He("تصدّي!",s.name||"",1100);else if(e==="whistle")Kt.play(n?"w2":"w1",.5);else if(e==="foul")Kt.play("w1",.55),He("خطأ",s.name||"",1300),navigator.vibrate&&n===Ea()&&navigator.vibrate(50);else if(e==="yellow")Rt.book(n,"y"),setTimeout(()=>He("إنذار",s.name||"",1900,"","y"),750);else if(e==="red"||e==="red2")Rt.book(n,"r"),Kt.play("ooh",.8),setTimeout(()=>He("طرد",(s.name||"")+(e==="red2"?"، إنذار تاني":""),2300,"","r"),750);else if(e==="why")setTimeout(()=>He(["","المسافة بعيدة","قوية زيادة","سدّد تحت الضغط","جسمه مش باتجاه المرمى","التسديد مش قوته"][n]||"","",1300),250);else if(e==="duel")Kt.play("kick",.3,.55,r);else if(e==="sub"){let o=Math.floor(n/1e4),l=A.SQ[o>10?1:0],c=l[Math.floor(n/100)%100],f=l[n%100];A.sbq=(A.sbq||0)+1,setTimeout(()=>He("تبديل "+(o>10?A.B:A.A).name,"دخل "+f.name+"، طلع "+c.name,1700),(A.sbq-1)*1700),clearTimeout(A.sbt),A.sbt=setTimeout(()=>A&&(A.sbq=0),2500)}else e==="pen"?setTimeout(()=>He("ضربة جزاء","",1500,"#f6e04a"),900):e==="offside"?(Kt.play("w1",.5),He("تسلل",s.name||"",1400)):e==="out"?i.k!=="penalty"&&(A.exc=Math.max(A.exc||0,.3)):e==="full"?(Kt.play("w2",.55),Kt.play("goal",.7)):e==="pgoal"?(Kt.play("goal",.8),He("دخلت!","",1500,"#5fe08a")):e==="pmiss"?(Kt.play("ooh",.8),He("ضاعت!","",1500,"#ff6a5a")):e==="pens"?He("ركلات الترجيح","",2200,"#f6e04a"):e==="duo+"&&(i.duo>=1&&He("التفاهم كامل","سدّدوا هلأ!",1300,"#f6e04a"),Kt.tick(520+i.duo*500))}}var Gi=i=>`<svg viewBox="0 0 32 32">${i}</svg>`,ec={تمرير:Gi('<circle class="f" cx="7" cy="22" r="3.6"/><path d="M12.5 19.5L26 11M18.5 10H26.5V17.5"/>'),بينية:Gi('<circle class="f" cx="6.5" cy="24" r="3.4"/><path d="M8 17C10 9 17 6 25.5 8.5M20 4.5L26 8.7L21 14M17 25V18M22.5 25V18" />'),تشتيت:Gi('<circle cx="8" cy="24" r="3.4" fill="currentColor" stroke="none"/><path d="M11 19C14 9 20 6 27 7M22 3L27.500 7L23.500 12"/>'),تسديد:Gi('<path d="M4 25V6H28V25M4 12H28M10 6V25M16 6V14M22 6V25" stroke-width="1.2" opacity=".75"/><circle class="f" cx="16" cy="22" r="5"/>'),جري:Gi('<path d="M7 7L16 16L7 25M16 7L25 16L16 25"/>'),بدّل:Gi('<path d="M6 12H25M20 7L25.5 12L20 17M26 21H7M12 16L6.5 21L12 26"/>'),ضغط:Gi('<circle class="f" cx="16" cy="16" r="3.6"/><path d="M16 3V9M16 23V29M3 16H9M23 16H29M13.5 6.8L16 9.3L18.500 6.8M13.5 25.2L16 22.7L18.5 25.2M6.8 13.5L9.3 16L6.8 18.5M25.2 13.5L22.7 16L25.2 18.5"/>'),زحلقة:Gi('<circle class="f" cx="8" cy="9" r="3.2"/><path d="M10 14L15 20L27 22M15 20L8 25M11 14.500L19 13M4 28H28"/>'),غطسة:Gi('<path d="M9 27V17L6.500 12.5a1.800 1.800 0 0 1 3-1.800L11.500 13V6.5a1.700 1.700 0 0 1 3.400 0V12V5a1.700 1.700 0 0 1 3.400 0V12V6.5a1.700 1.700 0 0 1 3.400 0V13.500V10a1.700 1.700 0 0 1 3.400 0V19C25 23 23 25 22.500 27ZM9 23.500H22.800"/>')};ec["ضغط ٢"]=ec.ضغط;var _e={},$h=(i,t,e)=>{_e[i]!==e&&(_e[i]=e,t.innerHTML=ec[e]+`<span>${e}</span>`)},Ps=(i,t,e)=>{_e[i]!==e&&(_e[i]=e,t.textContent=e)},Ie=ht("#radar").getContext("2d"),Yh=0;function N_(i,t,e){Ps("sc",ht("#sc"),i.sc[0]+" - "+i.sc[1]);let n=i.cl/A.c.half*2700,s=2700*(i.hn+1),r=`${String(Math.floor(Math.min(n,s)/60)).padStart(2,"0")}:${String(Math.floor(Math.min(n,s)%60)).padStart(2,"0")}`;n>s&&(r=(i.hn+1)*45+"+"+Math.ceil((n-s)/60)),Ps("ck",ht("#ck"),r);let a=Ea(),o=wr()||i.ph==="set"&&i.tk===a,l=i.k==="penalty"&&i.ph==="set",c=l&&i.tk!==a;$h("bA",ht("#bA"),c?"غطسة":o?"تمرير":"بدّل"),$h("bB",ht("#bB"),o?"بينية":ie.down.B&&ie.down.B.sw==="up"?"ضغط ٢":"ضغط"),$h("bD",ht("#bD"),c?"غطسة":o?i.ph==="play"&&a>=0&&t[a*5]*i.dir[A.myTeam]<0?"تشتيت":"تسديد":"زحلقة");{let _=i.H.find(M=>M[0]===ne),y=!!(_&&_[6]&&i.ph==="play");_e.au!==y&&(_e.au=y,ht("#joy").classList.toggle("au",y))}{let _=o?"مهارة":"افتكاك";_e.bC!==_&&(_e.bC=_,ht("#bC").innerHTML=ec.جري+`<span>جري</span><small>${_}</small>`)}if(_e.sw!==!o&&(_e.sw=!o,ht("#bB").classList.toggle("up",!o)),a>=0){Ps("nm",ht("#me span"),A.R[a].num+" "+A.R[a].name);let _=i.H.find(M=>M[0]===ne),y=_?_[2]:100;if(_e.st!==y){_e.st=y;let M=ht("#me b").style;M.width=y+"%",M.background=y>45?"#6be38a":y>20?"#ffd23d":"#ff5a4d"}}let f=null;for(let _ of"ABD")ie.down[_]&&ie.down[_].a&&(f=ie.down[_]);!!f!==_e.pw&&(_e.pw=!!f,Zt("#pw",!!f)),f&&(ht("#pw b").style.width=ou(f)*100+"%");let h=A.c.mode==="coop"||A.c.mode==="cup2";_e.co!==h&&(_e.co=h,Zt("#duo",h)),h&&_e.du!==i.duo&&(_e.du=i.duo,ht("#duo b").style.width=i.duo*100+"%",ht("#duo").classList.toggle("on",i.duo>=1),ht("#duot").textContent=i.duo>=1?"سدّدوا!":"التفاهم");let u="";if(i.ph==="set"){let _=i.tk===a,y=Math.floor(i.tk/11)===A.myTeam;u=i.k==="penalty"?_?"حدّد الزاوية بالعصا، واكبس تسديد":a===(1-i.st)*11?"العصا لجهة الغطسة":"":_?{kickoff:"مرّر لتبدأ",throw:"حدّد الاتجاه ومرّر",corner:"اكبس تمرير لترفعها",free:"سدّد أو مرّر",goalkick:"مرّر، وطوّل الكبسة للبعيد"}[i.k]:y?"":{corner:"ركنية عليكم",free:"ركلة حرة عليكم"}[i.k]||"",ne==="l"&&(u=u.replace("حدّد","حدّدي").replace("اكبس","اكبسي").replace("مرّر","مرّري").replace("سدّد أو مرّر","سدّدي أو مرّري").replace("وطوّل","وطوّلي").replace("سدّد أو","سدّدي أو"))}if(i.ph==="play"&&!A.tr&&A.tips&&a>=0){let _=i.dir[A.myTeam]*t[a*5],y=99;for(let M=0;M<22;M++)Math.floor(M/11)!==A.myTeam&&(y=Math.min(y,Math.hypot(t[M*5]-t[a*5],t[M*5+1]-t[a*5+1])));i.own===a&&!i.hands?u=Math.hypot(dt-_,t[a*5+1])<21?un("سدّد","سدّدي")+"، المرمى قريب":y<2.6?un("مرّر","مرّري")+"، الخصم لازق فيك":"":i.own>=0&&Math.floor(i.own/11)!==A.myTeam&&!ie.down.B&&(u=un("ضل كابس","ضلي كابسة")+" ضغط، واسحب"+un("","ي")+"ه لفوق ليضغطوا اتنين"),u!==A.hiN&&(A.hiN=u,A.hiT=0),A.hiT+=e,A.hiT<.35&&(u=_e.hi||"")}_e.hi!==u&&(_e.hi=u,Zt("#hint",!!u),ht("#hint").textContent=u);let d=i.pens?JSON.stringify(i.pens.s)+i.pens.turn:"";if(_e.ps!==d&&(_e.ps=d,Zt("#pens",!!d),d&&(ht("#pens").innerHTML=[0,1].map(_=>{let y=i.pens.s[_],M=Math.max(5,i.pens.s[0].length,i.pens.s[1].length);return`<div><b>${(_?A.B:A.A).name}</b>${Array.from({length:M},(R,S)=>`<i class="${y[S]===void 0?"":y[S]?"y":"n"}"></i>`).join("")}</div>`}).join(""))),ae&&gn()){let _=Math.round(ae.rtt*1e3);(A.pgt===void 0||(A.pgt+=e)>1)&&(A.pgt=0,ht("#ping").textContent=_+" ms")}if(_e.ck!==A.camK&&(_e.ck=A.camK,Zt("#radar",!A.camK),Zt("#nb",!A.camK)),Yh+=e,Yh<.05)return;Yh=0;let m=300,v=194,g=_=>(_/105+.5)*(m-24)+12,p=_=>(_/68+.5)*(v-20)+10;Ie.clearRect(0,0,m,v),Ie.fillStyle="#0e12108c",Ie.fillRect(0,0,m,v),Ie.strokeStyle="#ffffff50",Ie.lineWidth=1.5,Ie.strokeRect(12,10,m-24,v-20),Ie.beginPath(),Ie.moveTo(m/2,10),Ie.lineTo(m/2,v-10),Ie.stroke(),Ie.beginPath(),Ie.arc(m/2,v/2,25,0,7),Ie.stroke();for(let _ of[0,1])Ie.strokeRect(_?m-55:12,v/2-50,43,100);for(let _=0;_<22;_++){if(A.tr&&!Ds[A.tr.i].on[_]||t[_*5+1]>60)continue;let y=_>10,M=(y?A.B:A.A).k;Ie.fillStyle=M.a,Ie.strokeStyle=_===a?"#ffffff":eu(M.a)>.5?"#0009":"#fff9",Ie.lineWidth=_===a?4:1.5,Ie.beginPath(),Ie.arc(g(t[_*5]),p(t[_*5+1]),_===a?8:6,0,7),Ie.fill(),Ie.stroke()}Ie.fillStyle="#fff",Ie.strokeStyle="#000",Ie.lineWidth=2,Ie.beginPath(),Ie.arc(g(t[110]),p(t[112]),4.5,0,7),Ie.fill(),Ie.stroke()}var z_=i=>{let t="s"+Math.random().toString(36).slice(2,7),e={0:"",1:[6,16,26].map(n=>`<rect x="${n+2}" y="0" width="5" height="40" fill="${i.b}"/>`).join(""),2:[8,18,28].map(n=>`<rect y="${n}" width="40" height="5" fill="${i.b}"/>`).join(""),3:`<path d="M6 4L34 36h-9L-3 4z" fill="${i.b}"/>`,4:`<rect x="20" width="20" height="40" fill="${i.b}"/>`,5:[11,15,19,23,27].map(n=>`<rect x="${n}" width="1.4" height="40" fill="${i.b}"/>`).join(""),6:`<path d="M8 19h24M8 27h24" stroke="${i.b}" stroke-width="1.3" stroke-dasharray="1.6 1.2"/><path d="M9 23l3-3 3 3-3 3zM17 23l3-3 3 3-3 3zM25 23l3-3 3 3-3 3z" fill="${i.b}"/>`,7:`<rect width="40" height="13" fill="${i.b}"/>`}[i.p];return`<svg viewBox="0 0 40 36"><clipPath id="${t}"><path d="M13 3q7 5 14 0l10 6-4 8-4-2v19H11V15l-4 2-4-8z"/></clipPath><g clip-path="url(#${t})"><rect width="40" height="40" fill="${i.a}"/>${e}</g></svg>`};function Dn(i){En=i;for(let t of["menu","set","end"])Zt("#"+t,i===t);Zt("#top",i!=="load"),Zt("#ps",i==="match"),Zt("#lu",i==="match"),i!=="match"&&(Zt("#hud",!1),Zt("#intro",!1),Zt("#rep",!1),Zt("#half",!1),ht("#goal").classList.remove("on"),Rt.cup.visible=!1,ht("#ping").textContent=""),i!=="match"&&ip(),i==="menu"&&nc(),i==="set"&&Sa(),(i==="menu"||i==="set")&&(A=null,Rt.first=!0)}function nc(){setTimeout(du,300),tu();let i=ae&&ae.online(),t=Wi[Ln()];ht("#menu").innerHTML=`<div><h1>كلاسيكو</h1><p class="sub">${bi?`<span class="dot ${i?"on":""}"></span>${i?t+Is(" فاتح اللعبة هلأ"," فاتحة اللعبة هلأ"):t+Is(" مش فاتح اللعبة هلأ"," مش فاتحة اللعبة هلأ")}`:"لتلعبوا سوا، كل واحد يفتح رابطه الخاص مرة وحدة."}</p>
  <button class="b ${bi?"p":""}" data-m="vs" ${bi?"":"disabled"}><span>حمود ضد لولو</span><small>${ls.h+ls.l+ls.d?`حمود ${ls.h} · لولو ${ls.l}`:"كل واحد بفريقه"}</small></button><button class="b" data-m="coop" ${bi?"":"disabled"}><span>سوا بنفس الفريق</span><small>ضد الكمبيوتر</small></button><button class="b" data-m="${bi&&i?"cup2":"cup"}"><span>الكاس</span><small>${ee&&ee.round<3&&ee.team>=0?"وصلت "+xa[ee.round]:"ثلاث أدوار للكاس"}${bi&&i?" · سوا":""}</small></button><button class="b ${bi?"":"p"}" data-m="solo"><span>العب ${un("لحالك","لحالك")}</span><small>تدريب وماتش</small></button><button class="b" id="clb"><span>فريقي</span><small>${rn[st.t[ne]].name} · ${ke.c} نقطة</small></button><div class="ft" style="margin-top:8px"><button class="b" id="trn"><span>تدريب دقيقة</span></button><button class="b" id="opt"><span>الإعدادات</span></button></div><div class="ft" style="margin-top:8px"><button class="b" id="how"><span>طريقة اللعب</span></button><button class="b" id="all"><span>كل الألعاب</span></button><i class="vr">نسخة 14</i></div></div>`,document.querySelectorAll("#menu [data-m]").forEach(e=>e.onclick=()=>{Kt.unlock(),Kt.tick(620),ap(e.dataset.m),Ls()}),ht("#clb").onclick=()=>{Kt.unlock(),Kt.tick(620),st.mode="solo",up()},ht("#how").onclick=dp,ht("#trn").onclick=()=>{Kt.unlock(),jh()},ht("#all").onclick=()=>{zs(),location.href="../"},ht("#opt").onclick=fu}function ap(i){st.mode=i,st.ready={h:0,l:0},i.startsWith("cup")&&(!ee||ee.round>2)&&(ee={team:-1,round:0,opp:[],hard:!!(ee&&ee.won),won:ee&&ee.won}),Dn("set")}function Sa(){tu();let i=gn(),t=st.mode,e=t==="vs",n=su(),s=Ln(),r=n&&ee.team>=0,a=n&&r?ee.team:i&&!e?st.t.h:st.t[ne];n&&r&&(st.t[ne]=ee.team,tu());let o=(h,u,d)=>h.map(([m,v])=>`<button class="ch ${m===u?"me":""}" data-${d}="${m}">${v}</button>`).join(""),l=e?st.t[s]:t==="solo"||t==="coop"?st.ai:-1;ht("#set").innerHTML=`<div class="w"><h2>${{vs:"حمود ضد لولو",coop:"سوا بنفس الفريق",cup:"الكاس",cup2:"الكاس، سوا",solo:un("العب لحالك","العبي لحالك")}[t]}</h2>${r?`<p class="sub" style="margin:0">${xa[ee.round]} ضد <b style="color:#fff">${rn[ee.opp[ee.round]].name}</b> · ${ql[je(ee.round+(ee.hard?1:0),0,3)]}</p>`:""}
  <div class="tg">${rn.map((h,u)=>`<button class="tm ${u===a?"me":""} ${u===l&&u!==a?"ot":""} ${r&&u!==a?"no":""} ${e&&u===l?"no":""}" data-o="${e?Wi[s]:"الخصم"}" data-t="${u}">${z_(h.k)}${h.name}</button>`).join("")}</div>
  ${t==="solo"||t==="coop"?`<div class="ln"><span>الصعوبة</span>${o(ql.map((h,u)=>[u,h]),st.diff,"d")}</div>`:""}<div class="ln"><span>الشوط</span>${o([[120,"دقيقتين"],[180,"3 دقايق"],[300,"5 دقايق"]],st.half,"h")}${t==="solo"||t==="coop"?'<button class="ch" id="rnd">غيّر الخصم</button>':""}</div>
  ${i&&!e&&ne==="l"?"":'<div class="ln"><span>الفريق</span><button class="ch" id="sq">التشكيلة والسوق</button></div>'}${e?`<div class="ln"><span>الرهان</span><input type="text" id="bet" maxlength="60" placeholder="شو على الخسران؟" value="${hn(st.bet)}">${["عزومة كنافة","أغنية بالصوت"].map(h=>`<button class="ch" data-b="${h}">${h}</button>`).join("")}</div>`:""}
  <div class="ft"><button class="b bk" id="bk">رجوع</button><button class="b p" id="go" ${i&&!ae.online()?"disabled":""}><span>${i?st.ready[ne]?"جاهز، بنستنى "+Wi[s]:un("أنا جاهز","أنا جاهزة"):"ابدأ الماتش"}</span><small>${i?ae.online()?Wi[s]+(st.ready[s]?Is(" جاهز"," جاهزة"):Is(" عم يختار"," عم تختار")):Is("لازم يفتح "+Wi[s]+" اللعبة","لازم تفتح "+Wi[s]+" اللعبة"):""}</small></button></div></div>`;let c=(h,u)=>document.querySelectorAll("#set "+h).forEach(d=>d.onclick=()=>{Kt.tick(560),u(d)}),f=()=>{st.ready={h:0,l:0},v_(),Sa(),Ls()};c("[data-t]",h=>{let u=+h.dataset.t;r||e&&u===st.t[s]||(i&&!e?st.t.h=st.t.l=u:st.t[ne]=u,st.ai===u&&(st.ai=(u+1)%8),f())}),c("[data-d]",h=>{st.diff=+h.dataset.d,f()}),c("[data-h]",h=>{st.half=+h.dataset.h,f()}),c("[data-b]",h=>{st.bet=h.dataset.b,f()}),c("#rnd",()=>{do st.ai=(st.ai+1)%8;while(st.ai===a);f()}),ht("#bet")&&(ht("#bet").onchange=h=>{st.bet=h.target.value.trim(),f()}),ht("#sq")&&(ht("#sq").onclick=up),ht("#bk").onclick=()=>{st.ready={h:0,l:0},st.v++,i&&ae.send("lb",{...st,leave:1}),Dn("menu")},ht("#go").onclick=()=>{if(Kt.unlock(),ht("#bet")&&(st.bet=ht("#bet").value.trim()),n&&!r){let h=i?st.t.h:st.t[ne];ee.team=h,ee.round=0,ee.opp=rn.map((u,d)=>d).filter(u=>u!==h).sort(()=>Math.random()-.5).slice(0,3),op()}if(!i){Ar(Ta(),!0);return}st.ready[ne]=st.ready[ne]?0:1,Sa(),Ls(),lp()}}var op=()=>{oe.set("koora_cup",JSON.stringify(ee))};function Ls(){ae&&gn()&&ae.online()&&(st.v++,ae.send("lb",{mode:st.mode,t:st.t,ai:st.ai,diff:st.diff,half:st.half,bet:st.bet,ln:(st.ln[ne]=Yd(),st.ln),ready:st.ready,v:st.v,cup:su()?ee:null}))}function lp(){if(ne==="h"&&!A&&gn()&&st.ready.h&&st.ready.l){let i=Ta();Ar(i,!0),ae.send("go",i)}}function Hd(i,t){if(i==="f"){E_(t);return}if(i==="i"){A&&A.host&&A.sim.input(Ln(),t);return}if(i==="lb"){if(En==="match")return;if(t.leave){En==="set"&&gn()&&(st.ready={h:0,l:0},Sa());return}st.v=Math.max(st.v,t.v),st.mode=t.mode;let e=st.t[ne];Object.assign(st,{t:t.t,ai:t.ai,diff:t.diff,half:t.half,bet:t.bet,ready:t.ready}),t.ln&&t.ln[Ln()]&&(st.ln[Ln()]=t.ln[Ln()]),t.cup&&(ee=t.cup),document.activeElement===ht("#bet")&&ht("#bet").blur(),Dn("set"),lp();return}if(i==="go"){if(ne==="h"||A&&A.c.id===t.id)return;st.mode=t.mode,Ar(t,!1);return}if(i==="skip"){lu();return}if(i==="sb"){A&&A.host&&cp(A.c.mode==="vs"?1:0,t);return}if(i==="pz"){Aa(t,!0);return}if(i==="quit"){A&&(He(Wi[Ln()]+Is(" طلع من الماتش"," طلعت من الماتش"),"",2500),Zt("#pop",!1),Dn("menu"));return}if(i==="again"){A&&A.over&&(st.ready={h:0,l:0},Dn("set"));return}i==="st"&&(ls=t,En==="menu"&&nc())}function Aa(i,t){A&&(Ti=i,i?(Er(`<h2>${t?Wi[Ln()]+Is(" وقّف اللعب"," وقّفت اللعب"):"توقيف"}</h2><button class="b p" id="res"><span>كمّل</span></button><button class="b" id="ln2"><span>التشكيلة والتبديلات</span></button><button class="b" id="how2"><span>طريقة اللعب</span></button><button class="b" id="opt2"><span>الإعدادات</span></button><button class="b" id="out"><span>اطلع من الماتش</span></button>`),ht("#res").onclick=()=>{Aa(!1),gn()&&ae.send("pz",!1)},ht("#ln2").onclick=hp,ht("#how2").onclick=()=>dp(!0),ht("#opt2").onclick=()=>fu(!0),ht("#out").onclick=()=>{gn()&&ae.send("quit",1),Zt("#pop",!1),Ti=!1,Dn("menu")}):Zt("#pop",!1))}function uu(){!A||A.over||En!=="match"||(Aa(!Ti),gn()&&ae.send("pz",Ti))}ht("#ps").onclick=uu;ht("#lu").onclick=()=>{!A||A.over||A.tr||En!=="match"||A.intro<90||(Ti||uu(),hp())};ht("#mu").onclick=()=>{Kt.unlock(),Kt.mute(!Kt.muted),ht("#muw").style.display=Kt.muted?"none":"",oe.set("koora_mute",Kt.muted?1:null)};function Er(i){ht("#pop").innerHTML=`<div>${i}</div>`,Zt("#pop",!0)}var sc=i=>()=>{i?Aa(!0):Zt("#pop",!1)};function cp(i,t){t[0]==="f"?A.sim.form(i,+t[1],!0):t[0]==="t"?A.sim.tac[i]=je(+t[1]||0,-1,1):A.sim.order(i,+t[0],+t[1]),A.m=ks(A.sim)}function hp(){let i=A.myTeam,t=A.SQ[i],e=-1,n=ic()[i],s=a=>{if(A.host)cp(i,a);else{ae.send("sb",a);let o=A.slow.L;o&&(a[0]==="t"?o.tac[i]=a[1]:a[0]==="f"?o.fm[i]=a[1]:o.p[i].push(a))}},r=()=>{let a=(A.host?ks(A.sim):A.slow).L;if(!a)return;let o=a.w.slice(i*11,i*11+11),l=a.p[i],c=l.filter(u=>u[1]>=100),f=a.n[i]+c.length,h={};for(let[u,d]of l)d>=100?(o[u]=d-100,h[d-100]=1):[o[u],o[d]]=[o[d],o[u]];fp({sq:t,w:o,C:n,sel:e,fit:u=>a.w[i*11+u]===o[u]?a.f[i*11+u]:100,y:u=>a.w[i*11+u]===o[u]?a.y[i*11+u]:0,used:u=>a.u[i][u]==="1"||h[u],note:`تبديلات ${f} من 5${l.length?"، بتتنفّذ أول ما اللعب يوقف":""}`,fm:a.fm[i],onFm:u=>{s(["f",u]),r()},tac:a.tac[i],onTac:u=>{s(["t",u]),r()},pick:u=>{e>=0&&e!==u&&u&&e&&!n[u]&&!n[e]&&a.y[i*11+u]!==2&&a.y[i*11+e]!==2?(s([e,u]),e=-1):e=e===u?-1:u,r()},sub:u=>{e<0||n[e]||f>=5||a.y[i*11+e]===2||(s([e,100+u]),e=-1,r())},close:()=>Aa(!0)})};r()}function up(){let i=st.t[ne],t=st.mode==="vs",e=t&&ne==="l"?1:0,n=ic()[e],s=rn[i].id,r=()=>$l(br(e,rn[i],t?e?"f":"m":"x",n,Zh(i)),qh(s)),a=r(),o=ya[s]||{o:null,t:0},l=$d(o.o,n)?o.o.slice():Jh([0,1,2,3,4,5,6,7,8,9,10],a,o.f||0,n),c=o.t||0,f=o.f||0,h=-1,u=()=>{ya[s]={o:l,t:c,f},oe.set("koora_ln",JSON.stringify(ya)),Ls()},d=()=>Jh(l,a,f,n),m=()=>fp({sq:a,w:l,C:n,sel:h,fit:()=>100,y:()=>0,used:v=>l.includes(v),all:!0,note:"اضغط لاعب بالملعب، وبعده بديل أو لاعب تاني",fm:f,onFm:v=>{f=v,d(),u(),m()},tac:c,onTac:v=>{c=v,u(),m()},pick:v=>{h>=0&&h!==v&&v&&h&&!n[v]&&!n[h]?([l[v],l[h]]=[l[h],l[v]],u(),h=-1):h=h===v?-1:v,m()},sub:v=>{h<0||n[h]||h===0!=(a[v].pos==="G")||(l[h]=v,u(),h=-1,m())},close:()=>Zt("#pop",!1),best:()=>{l=kd(a,f,n),h=-1,u(),m(),He("هاي أقوى تشكيلة","",1100)},up:v=>{Dd(s,v,a[v].up||0)&&(Kt.tick(880),a=r(),Ls(),m())},shop:()=>F_(s,()=>a,()=>{a=r(),Ls()},()=>{h=-1,m()})});m()}function Si(){if(clearTimeout(Si.t),!Si.L)return;document.querySelectorAll("#pop img[data-n]").forEach(e=>{let n=Si.L[+e.dataset.n],s=n&&Rt.face(n,!0);s&&(e.src=s,e.removeAttribute("data-n"))});let i=document.querySelector("#pop img[data-n]");if(!i)return;let t=Si.L[+i.dataset.n];i.removeAttribute("data-n"),t&&(i.src=Rt.face(t)),Si.t=setTimeout(Si,24)}var U_=(i,t,e)=>Math.round(t.reduce((n,s,r)=>n+Nn(i[s].a,Hn(e,r)),0)/11);function fp(i){let t=i.fm||0,e=Array.from({length:11},(u,d)=>Hn(t,d)),n=i.sq,s={0:[50,88],1:[13,64],2:[37,68],3:[63,68],4:[87,64],5:[50,48],6:[26,38],7:[74,38],8:[15,14],9:[50,10],10:[85,14]},r=i.sel>=0?n[i.w[i.sel]]:null,a=r&&i.C[i.sel];for(let u in Cn[t].o)s[u]=Cn[t].o[u].y;Si.L=n;let o=u=>{let d=n[i.w[u]],m=i.y(u),v=i.fit(u),g=Nn(d.a,e[u]);return`<button class="pl ${u===i.sel?"me":""} ${m===2?"out":""}" data-k="${u}" style="left:${s[u][0]}%;top:${Math.max(10,Math.min(89,s[u][1]))}%"><img alt="" data-n="${i.w[u]}"><b class="${d.pos!==e[u]?"bad":""}">${g}<small>${ga[e[u]]}</small></b><span>${hn(d.name)}</span>${m?`<i class="cd ${m===2?"r":"y"}"></i>`:""}<u><i style="width:${v}%;background:${v>75?"#6be38a":v>58?"#ffd23d":"#ff5a4d"}"></i></u></button>`},l=r&&(r.up||0),c=r?`<div class="ab"><img alt="" data-n="${i.w[i.sel]}"><h3>${hn(r.name)} <small>${Ad[r.pos]}${i.C[i.sel]?"، الكابتن":""}${l?"، تطوير "+l:""}</small></h3><div class="gr">${r.a.map((u,d)=>u&&(r.pos!=="G"?d<6:d>4||d===2)?`<div><span>${Vh[d]}</span><u><i style="width:${u}%"></i></u><b>${u}</b></div>`:"").join("")}</div>${i.up?`<button class="tr" id="up" ${l>=va||ke.c<Yl(l)?"disabled":""}>${l>=va?"وصل أعلى تطوير":`طوّر${un("","ي")}${r.k==="f"?"ها":"ه"} <b>+1</b> بـ ${Yl(l)} نقطة`}</button>`:""}</div>`:`<div class="ab no"><h3>${Cn[t].n} <small>قوة الفريق ${U_(n,i.w,t)}</small></h3><p class="sub">${Cn[t].s}</p><p class="sub" style="color:#fff">${i.note}</p></div>`,f=n.map((u,d)=>[u,d]).filter(([,u])=>!i.w.includes(u)).map(([u,d])=>{let m=!i.all&&i.used(d),v=r&&!a&&!m&&i.sel===0==(u.pos==="G");return`<button class="bn ${v?"ok":""}" data-i="${d}" ${m?"disabled":""}><img alt="" data-n="${d}"><b>${Nn(u.a,v?e[i.sel]:u.pos)}</b>${hn(u.name)}<small>${m?"طلع":ga[u.pos]}</small></button>`}).join("");ht("#pop").innerHTML=`<div class="lu"><div class="pt">${e.map((u,d)=>o(d)).join("")}</div><div class="sd">${i.shop?`<div class="cl"><span><b>${ke.c}</b> نقطة</span><button id="bst">أقوى تشكيلة</button><button id="shp">السوق</button></div>`:""}${c}<div class="bs">${f}</div><div class="ln fm">${Cn.map((u,d)=>`<button class="ch ${d===t?"me":""}" data-f="${d}" dir="ltr">${u.n}</button>`).join("")}</div><div class="ln fm">${[[-1,"دفاعية"],[0,"متوازنة"],[1,"هجومية"]].map(([u,d])=>`<button class="ch ${u===i.tac?"me":""}" data-v="${u}">${d}</button>`).join("")}<button class="b p" id="x"><span>تمام</span></button></div></div></div>`,Zt("#pop",!0),Si();let h=(u,d)=>document.querySelectorAll("#pop "+u).forEach(m=>m.onclick=()=>{Kt.tick(560),d(m)});h(".pl",u=>i.pick(+u.dataset.k)),h(".bn",u=>i.sub(+u.dataset.i)),h("[data-v]",u=>i.onTac(+u.dataset.v)),h("[data-f]",u=>i.onFm(+u.dataset.f)),h("#up",()=>i.up(i.w[i.sel])),h("#bst",i.best),h("#shp",i.shop),ht("#x").onclick=i.close}function F_(i,t,e,n){let s=Nd(+(oe.get("koora_n")||0)),r=0,a="",o=null,l=()=>{let c=zd(s),f=t(),h=c[r],u=Ud(f,h.pos),d=h.sold&&o||f[u],m=f[5].kit,v=f[0].kit;c.forEach(y=>y.kit=y.pos==="G"?v:m),Si.L=[...c,d];let g=Nn(d.a,d.pos),p=!h.sold&&ke.c>=h.cost;ht("#pop").innerHTML=`<div class="lu mk"><div class="gd">${c.map((y,M)=>`<button class="cr ${M===r?"me":""} ${y.sold?"out":""}" data-i="${M}"><img alt="" data-n="${M}"><b>${y.o}<small>${ga[y.pos]}</small></b><span>${hn(y.name)}</span><em>${y.sold?"صار معك":y.cost}</em></button>`).join("")}</div><div class="sd"><div class="cl"><span><b>${ke.c}</b> نقطة</span><button id="x">رجوع للفريق</button></div>
    <div class="vs"><div><img alt="" data-n="${r}"><b>${h.o}</b><span>${hn(h.name)}</span></div><i>${h.sold?"مكان":"بدل"}</i><div><img alt="" data-n="8"><b>${g}</b><span>${hn(d.name)}</span></div></div>
    <div class="cm">${h.a.map((y,M)=>y&&(h.pos!=="G"?M<6:M>4||M===2)?`<div><b class="${y>d.a[M]?"up":""}">${y}</b><span>${Vh[M]}</span><b class="${d.a[M]>y?"up":""}">${d.a[M]}</b></div>`:"").join("")}</div>
    <button class="b p" id="by" ${p?"":"disabled"}><span>${h.sold?h.k==="f"?"صارت بفريقك":"صار بفريقك":"ضمّ"+un("","ي")+" "+hn(h.name)}</span><small>${h.sold?"":h.cost+" نقطة"}</small></button><p class="sub">${a||(p||h.sold?`${h.k==="f"?"بتاخد":"بياخد"} مكان ${hn(d.name)} بالفريق. السوق بيتغيّر كل يوم وكل 3 ماتشات.`:`ناقصك ${h.cost-ke.c} نقطة. الفوز بيعطيك أكتر شي.`)}</p></div></div>`,Zt("#pop",!0),Si();let _=(y,M)=>document.querySelectorAll("#pop "+y).forEach(R=>R.onclick=()=>{Kt.tick(560),M(R)});_(".cr",y=>{r=+y.dataset.i,a="",o=null,l()}),_("#x",n),_("#by",()=>{Fd(i,u,h,s)&&(o=d,Kt.tick(880),a=`${hn(h.name)} ${h.k==="f"?"انضمت":"انضم"} لفريقك مكان ${hn(d.name)}. رتّب${un("","ي")} التشكيلة إذا بدك ${h.k==="f"?"ياها أساسية":"ياه أساسي"}.`,e(),l())})};l()}function dp(i){Er(`<h2>طريقة اللعب</h2><div class="how"><b>جري</b><span>ضل كابس للركض. كبسة سريعة: لفّة حوالين الكورة. سحبة لجنب اللاعب: تمويه وقطع. لقدامه: دفشة طويلة. لوراه: سحب الكورة ولفّة</span><b>تسديد</b><span>العصا بتختار الزاوية، وطول الكبسة القوة. اسحبه لتحت للمقوّسة، ولفوق للساقطة فوق الحارس</span><b>بينية</b><span>تمريرة بالمساحة. اسحبها لفوق لتطلع عالية</span><b>تمرير</b><span>طوّل الكبسة للأبعد. اسحبه لفوق للكورة العالية، وعالجناح بترفعها قدام المرمى</span><b>بدون كورة</b><span>ضغط: بيلاحق حامل الكورة، واسحبه لفوق ليضغطوا اتنين. بدّل: لاعب تاني. كبسة على جري: افتكاك. زحلقة: بس إذا متأكد</span><b>الالتحام</b><span>كتف بكتف مسموح، والأقوى بدنياً بيكسب. دفش من ورا أو دخلة على الرجل خطأ، والقوية عليها كرت</span><b>سوا</b><span>كل تمريرة بين حمود ولولو بتعبّي "التفاهم"، ولما يكمل بتطلع تسديدة الثنائي</span></div>${iu?"":'<p class="sub">كيبورد: الأسهم، J تمرير، K بينية وضغط، L تسديد وزحلقة، Shift جري</p>'}<button class="b p" id="x"><span>تمام</span></button>`),ht("#x").onclick=sc(i===!0)}function fu(i){Er(`<h2>الإعدادات</h2><div class="ln" style="margin:10px 0"><span>الرسم</span>${["خفيف","متوسط","عالي"].map((t,e)=>`<button class="ch ${e===Ei?"me":""}" data-g="${e}">${t}</button>`).join("")}</div><div class="ln" style="margin:10px 0"><span>الكاميرا</span>${[[.92,"قريبة"],[1.06,"عادية"],[1.26,"بعيدة"]].map(([t,e])=>`<button class="ch ${t===oe.zoom?"me":""}" data-z="${t}">${e}</button>`).join("")}</div><p class="sub">تغيير الرسم بيعيد فتح اللعبة.${Rt.fps?" السرعة هلأ "+Math.round(Rt.fps)+" صورة بالثانية.":""}</p><button class="b p" id="x"><span>تمام</span></button>`),ht("#x").onclick=sc(i===!0),document.querySelectorAll("[data-g]").forEach(t=>t.onclick=()=>{+t.dataset.g!==Ei&&(A&&gn()&&ae.send("quit",1),oe.set("koora_g",t.dataset.g),zs(),location.reload())}),document.querySelectorAll("[data-z]").forEach(t=>t.onclick=()=>{oe.zoom=+t.dataset.z,oe.set("koora_z8",oe.zoom),fu(i)})}oe.zoom=+(oe.get("koora_z8")||1.06);function pp(){let i=A.m,t=hu(i),e=i.S,n=A.c,s=n.mode==="vs",r=n.round!==void 0;A.over=!0,A.res||(A.pts=Id(t<0?0:t===A.myTeam?1:-1,i.sc[A.myTeam],s?1:n.diff),Ld(A.pts)),A.res||oe.set("koora_n",+(oe.get("koora_n")||0)+1);let a=e[0].poss+e[1].poss||1,o="",l=t===A.myTeam;s?o=t<0?"تعادل!":t?"لولو كسبت":"حمود كسب":r?o=t===0?n.round===2?"الكاس إلكم!":"تأهلتوا على "+xa[n.round+1]:"خسرتوا هالمرة":o=t<0?"تعادل":l?"فوز!":"خسارة",A.res||(A.res=!0,s&&A.host&&(async()=>{let h=await ae.load("koora/stats")||{h:0,l:0,d:0};t<0?h.d++:h[t?"l":"h"]++,h.last={sc:i.sc,bet:n.bet,at:Date.now()},ls=h,ae.save("koora/stats",h),ae.send("st",h)})(),r&&t===0&&(ee.round++,ee.round>2&&(ee.won=(ee.won||0)+1),op()));let c=(h,u,d,m=v=>v)=>{let v=u+d||1;return`<div class="st"><b>${m(u)}</b><u class="l"><i style="width:${u/v*100}%;background:var(--A)"></i></u><span>${h}</span><u><i style="width:${d/v*100}%;background:var(--B)"></i></u><b>${m(d)}</b></div>`},f=h=>(i.G||[]).filter(u=>u[0]===h).map(u=>`${hn((A.SQ[u[1]>10?1:0][u[5]]||A.R[u[1]]).name)} ${u[2]}'${u[3]?" (عكسي)":""}`).join("، ");ht("#end").innerHTML=`<div><h2>${o}</h2><div class="r"><span>${A.A.name}</span><b>${i.sc[0]} - ${i.sc[1]}</b><span>${A.B.name}</span></div>${i.pens?`<p class="sub" style="margin:0">بركلات الترجيح ${i.pens.s[0].filter(h=>h).length} - ${i.pens.s[1].filter(h=>h).length}</p>`:""}<div class="gl"><span dir="rtl">${f(0)}</span><span dir="rtl">${f(1)}</span></div>${s&&n.bet&&t>=0?`<div id="bet2">${t?"على حمود":"على لولو"}: ${hn(n.bet)}</div>`:""}
  <div class="pts">+${A.pts} نقطة لناديك <small>صار معك ${ke.c}</small></div>${c("الاستحواذ",Math.round(e[0].poss/a*100),Math.round(e[1].poss/a*100),h=>h+"%")}${c("تسديدات",e[0].shots,e[1].shots)}${c("عالمرمى",e[0].on,e[1].on)}${c("تمريرات صح",e[0].ok,e[1].ok)}${c("تصدّيات",e[0].saves,e[1].saves)}${c("أخطاء",e[0].fouls,e[1].fouls)}<div class="ft" style="max-width:460px;margin:10px auto 0"><button class="b" id="hm">القائمة</button><button class="b p" id="ag"><span>${r?t===0?n.round===2?"كاس جديد":"الدور الجاي":un("جرّب","جرّبي")+" كمان مرة":"كمان ماتش"}</span></button></div></div>`,En="end",Zt("#end",!0),ht("#hm").onclick=()=>{gn()&&ae.send("again",1),Dn("menu")},ht("#ag").onclick=()=>{gn()&&ae.send("again",1),r&&ee.round>2&&(ee={team:-1,round:0,opp:[],hard:!0,won:ee.won}),st.ready={h:0,l:0},Dn("set")}}var Gd=0;async function du(){if(!(wa||Date.now()-Gd<2e4||document.hidden)){Gd=Date.now();try{let i=await(await fetch(location.pathname,{cache:"no-store"})).text(),t=(i.match(/__v='([^']+)'/)||[])[1];if(!t||t===window.__v||sessionStorage.getItem("koora_rl")===t||En!=="menu"||!ht("#pop").classList.contains("hide"))return;await fetch(location.pathname,{cache:"reload"}),sessionStorage.setItem("koora_rl",t),zs(),location.reload()}catch{}}}addEventListener("visibilitychange",du);addEventListener("pageshow",du);var Vd=0,mp=wa;function gp(i){Kl>0&&(Kl-=i,Kl<=0&&zs());let t=.12,e=.12,n=.12,s=.1;if(A&&(En==="match"||En==="end")){let a=gn()&&En==="match"&&A.intro>90&&(!ae.online()||!A.host&&A.got&&performance.now()/1e3-A.got>3&&!Ti);a!==A.wt&&(A.wt=a,a?He("النت مقطوع","بنستنى "+Wi[Ln()],9e5):ht("#cap").classList.remove("on")),!Ti&&!(a&&A.host)||!A.host&&!Ti?Bd(i):Rt.render(0);let o=A&&A.m;if(o&&o.bv){A.exc=Math.max(0,(A.exc||0)-i*.45);let l=Math.abs($e[110]);t=.16+je((l-22)/40,0,.3)+je(A.exc,0,1)*.4;let c=o.dir[0]>0?0:1,f=o.ph==="goal"||o.ph==="replay"?o.sct:o.ph==="full"?hu(o):-1;e=f===c?.95:f>=0?.03:t,n=f===1-c?.95:f>=0?.03:t,s=o.ph==="play"?.13:.2}}else En!=="load"&&C_(i);let r=Rt.S.crowdU.uMood.value;r.x+=(e-r.x)*Math.min(1,i*3),r.y+=(n-r.y)*Math.min(1,i*3),Rt.S.adM.uniforms.uF.value+=((A&&A.m&&A.m.ph==="goal"?1:0)-Rt.S.adM.uniforms.uF.value)*Math.min(1,i*5),Kt.mood(A?.28+t*.5:.14,A?s:.05)}function xp(i){if(requestAnimationFrame(xp),mp)return;let t=Math.min(.1,(i-Vd)/1e3||.016);Vd=i,gp(t)}var Wd=0,Kh=0;setInterval(()=>{if(Rt.fps&&A&&Kl<=0){if(Rt.fps<26&&Rt.pr<=.75&&Rt.squad.shadowN>0){if(++Kh>3){Kh=0,Rt.squad.shadowN=0;for(let i in Rt.squad.batches)i.endsWith("S")&&Rt.squad.batches[i].sh.forEach(t=>t.removeFromParent());Rt.squad.batches=Object.fromEntries(Object.entries(Rt.squad.batches).filter(([i])=>!i.endsWith("S")))}}else Kh=0;Wd||(Wd=1,window.__diag("koora","fps "+Math.round(Rt.fps)+" pr "+Rt.pr.toFixed(2)+" lvl "+Ei+(ae&&ae.direct()?" p2p":"")))}},3e3);async function k_(){qd();let i=0,t=()=>{ht("#ld b").style.width=Math.min(100,++i/13*100)+"%"};oe.get("koora_mute")&&(Kt.mute(!0),ht("#muw").style.display="none");try{await Promise.all([Rt.load("assets/",t),Promise.all(["500","700"].flatMap(e=>[document.fonts.load(e+" 40px Plex","حمود"),document.fonts.load(e+" 40px Plex","10")])).then(t)])}catch(e){throw ht("#ldm").textContent="ما قدرنا نحمّل ملفات اللعبة. تأكد من النت وافتحها من جديد.",window.__diag("koora-err","load "+e.message),e}Kt.prep("assets/"),bi&&window.supabase&&(ae=new Vl(bi,ne,{msg:Hd,online:(e,n,s)=>{A&&e&&gn()&&s.cid!==A.cid&&(A.cid?(A.cid=s.cid,A.host&&!A.over?ae.send("go",{...A.c,r:1}):!A.host&&!A.over&&(He("انقطع الماتش","",2500),Zt("#pop",!1),Ti=!1,Dn("menu"))):A.cid=s.cid),En==="menu"?nc():En==="set"&&(e||(st.ready[Ln()]=0),document.activeElement!==ht("#bet")&&Sa(),e&&!n&&Ls())}}),ae.load("koora/stats").then(e=>{e&&(ls=e,En==="menu"&&nc())})),Zt("#ld",!1),bi&&!x_?(Dn("menu"),Er('<h2>مين معنا؟</h2><button class="b" data-w="h"><span>حمود</span></button><button class="b" data-w="l"><span>لولو</span></button>'),document.querySelectorAll("[data-w]").forEach(e=>e.onclick=()=>{oe.set("mk_me",e.dataset.w),location.reload()})):(Dn("menu"),!oe.get("koora_tr")&&!wa&&(oe.set("koora_tr",1),Er(`<h2>أول مرة؟</h2><p class="sub">ست خطوات قصيرة بتعلّمك الأزرار.</p><button class="b p" id="x1"><span>${un("ابدأ","ابدئي")} التدريب</span></button><button class="b" id="x"><span>بعدين</span></button>`),ht("#x").onclick=sc(),ht("#x1").onclick=()=>{Zt("#pop",!1),Kt.unlock(),jh()})),requestAnimationFrame(xp),window.__k={LS:oe,bones:Rt.squad&&Object.fromEntries(["ball_l","ball_r"].map(e=>[e,g_(e)])),view:Rt,get M(){return A},cfg:st,begin:Ar,plan:Ta,tick:gp,screen:Dn,setMode:ap,got:Hd,get net(){return ae},out:$e,inp:ie,emit:Tr,press:ru,rel:au,get scr(){return En},endScreen:pp,train:jh,run:e=>{mp=!e},meta:ks,set cup(e){ee=e},get cup(){return ee}},window.__ready=1}k_();})();
