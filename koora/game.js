(()=>{var Sp=Object.defineProperty;var wp=(s,t,e)=>t in s?Sp(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Tu=(s,t,e)=>wp(s,typeof t!="symbol"?t+"":t,e);var cn=.016666666666666666,pt=52.5,Ue=34,si=3.66,Pr=2.44,tn=.11,Dr=["","shot","shotM","pass","passM","drive","driveM","jump","fall","slide","dive","diveM","high","gkcatch","throwin","win","knees","sad","lift","arms","stand","spin","step","stepM","drag","diveL","diveLM","diveH","diveHM","trap","fake","fakeM","fshot","fshotM","heart","crun","cfly"];var Tp={shot:.93,pass:.9,drive:.86,jump:1.1,fall:1.85,slide:1.6,dive:1.9,diveL:1.9,diveH:1.9,high:.75,gkcatch:.62,throwin:.85,spin:.56,step:.5,drag:.46,trap:.32,fake:.44,fshot:.54},Os={spin:.56,step:.5,stepM:.5,drag:.46,trap:.32,fake:.44,fakeM:.44,fshot:.54,fshotM:.54},Ir={shot:.345,pass:.3,drive:.3,throwin:.64},lc={shot:[.58,.5],pass:[.62,.48],drive:[.58,.56]},Ia=[[-50,-46,0,"G"],[-37,14,-24,"D"],[-41,2,-8,"D"],[-41,2,8,"D"],[-37,14,24,"D"],[-30,17,0,"M"],[-26,30,-13,"M"],[-26,30,13,"M"],[-12,42,-25,"F"],[-6,44,0,"F"],[-12,42,25,"F"]],Bs=["G","FB","CB","CB","FB","DM","CM","CM","W","ST","W"],za=["G","CB","FB","DM","CM","W","ST"],Cn=[{n:"4-3-3",s:"جناحين عالخط ومهاجم واحد. قوية بالهجوم من الأطراف.",o:{}},{n:"4-4-2",s:"مهاجمين اتنين وأربع لاعبين بالوسط. بسيطة وبتسكّر الأطراف، بس الوسط بيضل ناقص لاعب.",o:{5:{p:"CM",r:"M",a:["x",-5,7,.2],d:[13,6],k:[-22,7],y:[60,41]},6:{p:"CM",r:"M",a:["x",1,-8,.2],d:[13,-6],k:[-22,-7],y:[40,41]},7:{p:"ST",r:"F",a:["x",21,8,.15],d:[29,6],k:[-8,6],y:[62,12]},8:{p:"W",r:"M",a:["x",9,-26,0],d:[14,-19],k:[-16,-24],y:[15,35]},9:{p:"ST",r:"F",a:["x",23,-7,.15],d:[30,-5],k:[-6,-5],y:[38,12]},10:{p:"W",r:"M",a:["x",9,26,0],d:[14,19],k:[-16,24],y:[85,35]}}},{n:"4-2-3-1",s:"لاعبين بيحموا الدفاع وصانع لعب ورا المهاجم. متوازنة وأصعب ينفتح وسطها.",o:{5:{p:"DM",r:"M",a:["b",11,7,.15],d:[11,6],k:[-28,7],y:[62,50]},6:{p:"CM",r:"M",a:["b",14,-7,.15],d:[11,-6],k:[-28,-7],y:[38,50]},7:{p:"CM",r:"M",a:["x",11,0,.5],d:[20,0],k:[-16,0],y:[50,30]},8:{p:"W",r:"F",a:["x",15,-26,0],d:[17,-19],k:[-16,-23],y:[15,25]},10:{p:"W",r:"F",a:["x",15,26,0],d:[17,19],k:[-16,23],y:[85,25]}}},{n:"3-5-2",s:"خمسة بالوسط ومهاجمين. بتسيطر عالكورة، بس الأطراف ورا بتضل مفتوحة.",o:{1:{p:"FB",r:"M",a:["x",7,-28,0],d:[6,-21],k:[-22,-25],y:[12,44]},2:{p:"CB",r:"D",a:["b",0,-13,.12],d:[0,-9],k:[-37,-12],y:[27,68]},3:{p:"CB",r:"D",a:["b",0,13,.12],d:[0,9],k:[-37,12],y:[73,68]},4:{p:"FB",r:"M",a:["x",7,28,0],d:[6,21],k:[-22,25],y:[88,44]},5:{p:"CB",r:"D",a:["b",-1.5,0,.14],d:[-1,0],k:[-40,0],y:[50,70]},6:{p:"CM",r:"M",a:["x",5,-11,.15],d:[15,-9],k:[-20,-11],y:[33,36]},7:{p:"CM",r:"M",a:["x",5,11,.15],d:[15,9],k:[-20,11],y:[67,36]},8:{p:"ST",r:"F",a:["x",21,-8,.15],d:[28,-6],k:[-8,-6],y:[37,11]},9:{p:"ST",r:"F",a:["x",23,7,.15],d:[30,5],k:[-6,5],y:[63,11]},10:{p:"DM",r:"M",a:["b",12,0,.22],d:[10,0],k:[-28,0],y:[50,50]}}},{n:"5-4-1",s:"خمسة بالدفاع وأربعة قدامهم. لتحافظ عالنتيجة وتضرب بالمرتدة.",o:{1:{p:"FB",r:"D",a:["b",8,-25,0],d:[1,-20],k:[-36,-23],y:[11,62]},2:{p:"CB",r:"D",a:["b",0,-12,.12],d:[0,-9.5],k:[-39,-11],y:[30,68]},3:{p:"CB",r:"D",a:["b",0,12,.12],d:[0,9.5],k:[-39,11],y:[70,68]},4:{p:"FB",r:"D",a:["b",8,25,0],d:[1,20],k:[-36,23],y:[89,62]},5:{p:"CB",r:"D",a:["b",-1.5,0,.14],d:[-1,0],k:[-41,0],y:[50,70]},6:{p:"CM",r:"M",a:["x",-5,-8,.2],d:[12,-6],k:[-26,-8],y:[38,42]},7:{p:"CM",r:"M",a:["x",1,8,.2],d:[12,6],k:[-26,8],y:[62,42]},8:{p:"W",r:"M",a:["x",12,-26,0],d:[13,-18],k:[-20,-23],y:[14,34]},10:{p:"W",r:"M",a:["x",12,26,0],d:[13,18],k:[-20,23],y:[86,34]}}}],Hn=(s,t)=>(Cn[s]&&Cn[s].o[t]||{p:Bs[t]}).p,Ep={G:[48,30,58,45,32,74,81],CB:[63,42,64,57,83,83,0],FB:[82,52,72,72,75,70,0],DM:[68,62,78,72,78,79,0],CM:[72,74,84,80,62,68,0],W:[89,76,75,85,40,60,0],ST:[81,86,67,78,36,79,0]};function Ua(s,t,e=0){return Ep[s].map((n,i)=>n?Math.round(Math.max(30,Math.min(95,n+e+(t()-.5)*13))):0)}var dc={h:[90,91,84,90,52,80,0],l:[92,88,90,92,50,74,0]},Ap={G:[0,0,1,0,0,2,9],CB:[2,0,1.5,.5,6,4,0],FB:[3,.3,2,2,4,2,0],DM:[1,.7,3,2,4,3,0],CM:[1.5,2,4,3,1.5,1.5,0],W:[3,2.5,2,4,.2,.8,0],ST:[2.5,5,1,2.5,.2,2,0]},Nn=(s,t)=>{let e=Ap[t],n=0,i=0;return e.forEach((r,a)=>{n+=r*s[a],i+=r}),Math.round(n/i)},La=[{think:.5,pass:1.1,shot:1.4,tackle:.24,press:1,gk:2,run:.9,bold:.45,react:.34,dive:.78,mark:.16,steal:.5},{think:.4,pass:.85,shot:1.2,tackle:.3,press:1,gk:1.6,run:.96,bold:.86,react:.26,dive:.94,mark:.26,steal:.62},{think:.32,pass:.72,shot:1.02,tackle:.38,press:2,gk:1.45,run:1,bold:.92,react:.235,dive:.97,mark:.38,steal:.74},{think:.2,pass:.42,shot:.6,tackle:.6,press:2,gk:1.05,run:1.04,bold:1,react:.215,dive:1,mark:.5,steal:.82}],Da=s=>Math.max(.62,Math.min(1.98,s<1.7?.85+(s-.35)*.2:1.12+(s-1.7)*.13))/.95,H=Math.hypot,At=(s,t,e)=>s<t?t:s>e?e:s,Oe=s=>Math.atan2(Math.sin(s),Math.cos(s));function ks(s,t){let e=H(s.vx,s.vy,s.vz);if(s.y>tn+.02||s.vy>.6){let i=.0095*e;if(s.vx-=s.vx*i*t,s.vz-=s.vz*i*t,s.vy-=(s.vy*i+9.81)*t,s.cur){let r=H(s.vx,s.vz)||1,a=s.cur*r*t,o=s.vx;s.vx+=-s.vz/r*a,s.vz+=o/r*a}}else{let i=H(s.vx,s.vz);if(i>0){let r=Math.max(0,i-(1+.22*i)*t)/i;s.vx*=r,s.vz*=r}s.cur=0,s.y=tn,s.vy=0}s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let n=0;if(s.y<tn)if(s.y=tn,s.vy<-.7){n=-s.vy;let i=1-Math.min(.2,n*.055);s.vy*=-.56,s.vx*=i,s.vz*=i,s.cur*=.4}else s.vy=0;return n}var uc=9.6,Eu=s=>s/.22-Math.log(1+.22*s)/.0484;function fc(s,t){let e=t,n=40,i=s+Eu(t);for(let r=0;r<18;r++){let a=(e+n)/2;Eu(a)<i?e=a:n=a}return e}var cc=[],Lr=[0];for(let s=0;s<=70;s++)cc.push(fc(s,uc)),s&&Lr.push(Lr[s-1]+2/(cc[s]+cc[s-1]));var hc=s=>{s=At(s,0,69.9);let t=Math.floor(s);return Lr[t]+(Lr[t+1]-Lr[t])*(s-t)};function Ai(s,t,e,n,i,r=0){let a=(t-s.x)/i,o=(e-s.y)/i+4.905*i,l=(n-s.z)/i;for(let c=0;c<5;c++){let f={x:s.x,y:s.y+50,z:s.z,vx:a,vy:o,vz:l,cur:r},h=Math.max(4,Math.round(i/.025)),u=i/h;for(let d=0;d<h;d++)ks(f,u);a+=(t-f.x)/i,o+=(e+50-f.y)/i,l+=(n-f.z)/i}return{vx:a,vy:o,vz:l,cur:r}}var Na=class{constructor(t){Tu(this,"chase",[-1,-1]);this.cfg=t,this.r=t.rng||Math.random,this.t=0,this.clock=0,this.halfN=0,this.score=[0,0],this.dir=[1,-1],this.ph="intro",this.pt=0,this.kind="kickoff",this.kt=0,this.taker=-1,this.evs=[],this.evn=0,this.poss=0,this.duo=0,this.duoOn=!1,this.pens=null,this.scorer=-1,this.scorT=0,this.assist=-1,this.extra=0,this.b={x:0,y:tn,z:0,vx:0,vy:0,vz:0,cur:0},this.own=-1,this.hands=!1,this.last=0,this.lastK=null,this.shot=null,this.path=[],this.pathT=-1,this.off=null,this.goals=[],this.stats=[0,1].map(()=>({poss:0,shots:0,on:0,pass:0,ok:0,corners:0,fouls:0,saves:0,tackles:0})),this.subs=[0,0],this.pend=[[],[]],this.tac=[t.teams[0].tac||0,t.teams[1].tac||0],this.frm=[Cn[t.teams[0].f]?t.teams[0].f:0,Cn[t.teams[1].f]?t.teams[1].f:0],this.reds=[0,0],this.sq=t.teams.map((e,n)=>(e.sq||[...Bs,...za].map((i,r)=>{let a=t.humans.find(o=>o.team===n&&(o.cap===void 0?9:o.cap)===r);return{pos:i,a:a?dc[a.id==="l"?"l":"h"]:Ua(i,this.r)}})).map(i=>({pos:i.pos,a:i.a,used:!1,fit:1,yel:0}))),this.ord=t.teams.map(e=>e.ord&&e.ord.length===11?e.ord.slice():[0,1,2,3,4,5,6,7,8,9,10]),this.P=[];for(let e=0;e<22;e++){let n=e<11?0:1,i=e%11,r=Ia[i][3];this.P.push({i:e,team:n,k:i,role:r,x:0,z:0,vx:0,vz:0,h:0,act:"",at:0,stam:1,busy:0,cool:0,noball:0,tx:0,tz:0,ts:1,th:null,nx:this.r()*.4,run:0,kick:null,buf:null,yel:0,fc:0,bal:1,tkc:0,foot:this.r()<.2?-1:1}),this.wear(this.P[e],this.ord[n][i])}this.form(0,this.frm[0]),this.form(1,this.frm[1]),this.H=t.humans.map(e=>({id:e.id,team:e.team,cap:e.cap===void 0?9:e.cap,c:e.team*11+(e.cap===void 0?9:e.cap),x:0,z:0,s:!1,pr:!1,seen:0,q:[],idle:0,sw:0}));for(let e of this.H){let n=this.P[e.c];n.star=!0}this.setup("kickoff",this.first=this.r()<.5?0:1,0,0),this.ph="intro",this.pt=0}ev(t,e){this.evs.push([++this.evn,t,e]),this.evs.length>14&&this.evs.shift()}input(t,e){let n=this.H.find(r=>r.id===t);if(!n)return;n.x=At(+e.x||0,-1,1),n.z=At(+e.z||0,-1,1);let i=H(n.x,n.z);if(i>1&&(n.x/=i,n.z/=i),n.s=!!e.s,n.pr=+e.p||0,e.e)for(let r of e.e)r[0]>n.seen&&(n.seen=r[0],n.q.push(r))}human(t){for(let e of this.H)if(e.c===t)return e;return null}diff(t){return La[this.cfg.teams[t].diff]}form(t,e,n){if(Cn[e]){this.frm[t]=e;for(let i of this.P)if(i.team===t){let r=Cn[e].o[i.k];i.role=r?r.r:Ia[i.k][3],i.sx=void 0}if(n){let i=this.P.filter(o=>o.team===t),r=i.map(o=>this.sq[t][o.who].pos),a=o=>o&&o!==8&&o!==9&&!i[o].out&&!this.H.some(l=>l.team===t&&l.cap===o);this.pend[t]=this.pend[t].filter(o=>o[1]>=100);for(let o=1;o<11;o++){let l=Hn(e,o);if(!a(o)||r[o]===l)continue;let c=r.findIndex((f,h)=>a(h)&&f===l&&Hn(e,h)!==l);c>0&&this.order(t,o,c)&&([r[o],r[c]]=[r[c],r[o]])}}}}aiTeam(t){return!this.H.some(e=>e.team===t)}top(t){let e=this.aiTeam(t.team)?this.diff(t.team).run:1;return(6.4+t.pace*1.6)*e*(.85+.15*t.stam)*(.9+.1*t.fit)}wear(t,e){let n=this.sq[t.team][e],i=a=>At((a-48)/45,.02,1),r=n.a;t.who=e,n.used=!0,t.pace=i(r[0]),t.sh=i(r[1]),t.pa=i(r[2]),t.dr=i(r[3]),t.tk=i(r[4]),t.ph=i(r[5]),t.rf=i(r[6]),t.jm=.9+t.ph*.2,t.fit=n.fit,t.stam=Math.min(1,.5+n.fit*.5),t.yel=n.yel,t.fc=n.fc||0}order(t,e,n){let i=this.P,r=i[t*11+e];if(!r||r.out)return!1;let a=this.pend[t],o=l=>this.H.some(c=>c.team===t&&c.cap===l);if(n>=100){let l=n-100,c=this.sq[t][l];if(!c||c.used||o(e)||Bs[e]==="G"!=(c.pos==="G"))return!1;let f=a.findIndex(h=>h[1]===n||h[0]===e&&h[1]>=100);if(f>=0&&a.splice(f,1),this.subs[t]+a.filter(h=>h[1]>=100).length>=5)return!1;a.push([e,n])}else{if(e===n||!e||!n||o(e)||o(n)||i[t*11+n].out)return!1;a.push([e,n])}return!0}swapIn(){for(let t of[0,1])for(let[e,n]of this.pend[t].splice(0)){let i=this.P[t*11+e];if(i.out)continue;let r=a=>{let o=this.sq[t][a.who];o.fit=a.fit,o.yel=a.yel,o.fc=a.fc};if(n>=100){if(this.sq[t][n-100].used||this.subs[t]>=5)continue;r(i);let a=i.who;this.wear(i,n-100),this.subs[t]++,this.ev("sub",i.i*1e4+a*100+i.who)}else{let a=this.P[t*11+n];if(a.out)continue;r(i),r(a);let o=i.who;this.wear(i,a.who),this.wear(a,o)}}}coach(){let t=this.min();if(!(t<55||this.pens))for(let e of[0,1]){if(!this.aiTeam(e)||this.subs[e]>(t<65?0:t<75?2:4))continue;let n=this.P.filter(r=>r.team===e&&r.k&&!r.out).map(r=>[r.fit-(r.yel?.12:0),r]).sort((r,a)=>r[0]-a[0]),i=0;for(let[r,a]of n){if(i>=2||r>.74)break;let o=this.sq[e].findIndex(l=>!l.used&&(l.pos===Hn(this.frm[e],a.k)||l.pos==={DM:"CM",CM:"DM",W:"ST",ST:"W",CB:"FB",FB:"CB"}[Hn(this.frm[e],a.k)]));o>=0&&this.order(e,a.k,100+o)&&i++}}}bench(){for(let t of this.P)t.out&&(t.x=0,t.z=72+t.k,t.vx=t.vz=t.wx=t.wz=0,t.act="fall",t.at=0,t.kick=null,t.press=0,t.run=0,t.busy=1)}capOf(t){let e=this.P,n=t.team*11;if(e[n+t.cap].out){let i=this.H.filter(r=>r!==t&&r.team===t.team).map(r=>r.cap);for(let r of[9,8,10,6,7,5,4,1,2,3])if(!e[n+r].out&&!i.includes(r)){t.cap=r;break}}return t.cap}setup(t,e,n,i){this.kind=t,this.kt=0,this.ph="set",this.inNet=0,this.pt=0;let r=this.b;Object.assign(r,{x:n,y:tn,z:i,vx:0,vy:0,vz:0,cur:0}),this.own=-1,this.hands=!1,this.shot=null,this.off=null,this.poss=e,this.last=e,this.setTeam=e,this.rcv=-1,this.lastK=null,t!=="penalty"&&(this.coach(),this.swapIn());for(let h of this.H)this.capOf(h);let a=this.dir[e],o=this.P;for(let h of o){h.act="",h.at=0,h.kick=null,h.bal=1,h.buf=null,h.tc=null,h.sk=null,h.lunge=0,h.busy=0,h.noball=0,h.vx=h.vz=0,h.run=0,h.cool=0;let u=this.anchor(h,n,i,h.team===e);h.x=u[0],h.z=u[1],h.h=Math.atan2(n-h.x,i-h.z)}let l=-1,c=h=>{let u=-1,d=1e9;for(let m of o)if(m.team===e&&!m.out&&h(m)){let v=H(m.x-n,m.z-i);v<d&&(d=v,u=m.i)}return u},f=this.H.filter(h=>h.team===e);if(t==="kickoff"){for(let u of o){let d=Ia[u.k],m=this.dir[u.team],v=Cn[this.frm[u.team]].o[u.k];if(u.x=m*(u.k===0?-48:v?Math.min(-1.2,v.k[0]*.72):Math.min(-1.2,d[0]*.62-(u.role==="F"?3:0))),u.z=v?v.k[1]:d[2]*.95,u.team!==e&&H(u.x,u.z)<10){let g=H(u.x,u.z)||1;u.x=-Math.sqrt(Math.max(0,100-Math.min(99,u.z*u.z)))*m*-1*-1,Math.abs(u.z)<1&&(u.x=-m*10.2)}u.h=Math.atan2(-u.x,-u.z)}l=e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out),o[l].x=-a*.55,o[l].z=.3,o[l].h=Math.atan2(a,0);let h=o[e*11+(f.length>1?8:10)];h.x=-a*3.5,h.z=f.length>1?-6:6}else if(t==="throw"){l=c(u=>u.k!==0),o[l].x=n,o[l].z=Math.sign(i)*(Ue+.35),o[l].h=i>0?Math.PI:0,o[l].act="throwin",o[l].at=0;let h=o.filter(u=>u.team===e&&u.k&&!u.out&&u.i!==l).sort((u,d)=>H(u.x-n,u.z-i)-H(d.x-n,d.z-i));[[7,6],[-6,8],[2,13]].forEach((u,d)=>{h[d]&&(h[d].x=At(n+a*u[0],-50,50),h[d].z=i-Math.sign(i)*u[1])})}else if(t==="goalkick"){l=e*11,o[l].x=n-a*1.6,o[l].z=i,o[l].h=Math.atan2(a,0);for(let h of o)h.team!==e&&h.x*-a>34&&(h.x=-a*(32-this.r()*5)),h.team===e&&(h.k===2||h.k===3)&&(h.x=-a*42,h.z=h.k===2?-15:15)}else if(t==="corner"){l=c(p=>p.k!==0&&p.role!=="D"&&(f.length<2||!p.star));let h=Math.sign(i);o[l].x=n+a*.5,o[l].z=i+h*.7,o[l].h=Math.atan2(-a*.4,-h);let u=[[8,-3],[10.5,1.5],[6.5,3.5],[12,5],[15,-5],[19,2]],d=0;for(let p of[9,8,10,2,3,6,7]){let _=o[e*11+p];_.i===l||_.out||d>=u.length||(_.x=a*(pt-u[d][0]),_.z=u[d][1]*h,_.h=Math.atan2(0,h),d++)}let m=[[5,3.4],[5.5,0],[7,-3],[9.4,1.9],[6,4.4],[11,5],[14,-4],[17,3],[22,0],[32,-6]],v=0;for(let p=1;p<11;p++){let _=o[(1-e)*11+p];_.x=a*(pt-m[v][0]),_.z=m[v][1]*h,_.h=Math.atan2(0,h),v++}let g=o[(1-e)*11];g.x=a*(pt-1),g.z=-h*.4,g.h=Math.atan2(-a,h)}else if(t==="free"){l=c(m=>m.k!==0);let h=a*pt,u=H(h-n,i),d=Math.atan2(h-n,-i);if(f.length&&u<32){let m=f[Math.floor(this.r()*f.length)];l=e*11+m.cap}if(o[l].x=n-Math.sin(d)*2,o[l].z=i-Math.cos(d)*2+.4,o[l].h=d,u<31){let m=0;for(let v of[5,6,7,2]){let g=o[(1-e)*11+v],p=(m-1.5)*.62;g.x=n+Math.sin(d)*9.2+Math.cos(d)*p,g.z=i+Math.cos(d)*9.2-Math.sin(d)*p,g.h=d+Math.PI,g.wall=1.6,m++}}for(let m of o)if(m.team!==e&&!m.wall){let v=H(m.x-n,m.z-i);v<9.2&&(m.x=n+(m.x-n)/(v||1)*9.3,m.z=i+(m.z-i)/(v||1)*9.3)}}else if(t==="penalty"){l=this.pens?this.pens.tk:f.length?e*11+f[Math.floor(this.r()*f.length)].cap:e*11+[9,10,8,7,6].find(u=>!o[e*11+u].out);let h=0;for(let u of o)if(u.i!==l){if(u.k===0&&u.team!==e){u.x=a*(pt-.35),u.z=0,u.h=Math.atan2(-a,0);continue}this.pens?(u.x=u.team===e?-4*a:4*a,u.z=-10+u.k*1.5,u.k===0&&(u.x=a*44,u.z=26),u.x=u.k===0?u.x:u.team?3:-3,u.z=-9+u.k*1.4,u.h=Math.atan2(a,0)):(u.x=a*(pt-17.5-h%4*1.7),u.z=-16+h++*1.65,H(u.x-n,u.z)<9.6&&(u.x=n-a*10),u.h=Math.atan2(a,0))}o[l].x=n-a*3.4,o[l].z=i+1.1,o[l].h=Math.atan2(a,-.3),this.keep=null,this.shot=null}for(let h of o)h.x=At(h.x,-pt-1,pt+1),h.z=At(h.z,-Ue-.8,Ue+.8);if(this.taker=l,f.length){let h=f.find(u=>u.c===l||u.team*11+u.cap===l)||f[Math.floor(this.r()*f.length)];h.c=l;for(let u of f)u!==h&&((u.c===l||o[u.c].k===0)&&(u.c=e*11+u.cap),u.c===l&&(u.c=this.free(u,n,i)))}for(let h of this.H)h.q.length=0,h.team!==e&&(h.c=t==="penalty"?h.team*11:this.free(h,n,i));if(t==="penalty"){let h=!1;for(let u of this.H)u.team!==e&&(h&&(u.c=u.team*11+u.cap),h=!0)}this.setX=n,this.setZ=i,this.bench()}free(t,e,n){let i=t.c,r=1e9;for(let a of this.P){if(a.team!==t.team||a.k===0||a.act==="fall"||this.H.some(l=>l!==t&&l.c===a.i))continue;let o=H(a.x-e,a.z-n);o<r&&(r=o,i=a.i)}return i}anchor(t,e,n,i){let r=Ia[t.k],a=this.dir[t.team],o=e*a,l=At((o+pt)/(2*pt),0,1);if(t.k===0)return this.gkPos(t,e,n);let c=t.k,f=Math.sign(r[2]),h=Cn[this.frm[t.team]].o[c],u=t.role==="D",d,m;if(i){let v=At(o-19,-40,6),g=f*n>4;if(h){let[p,_,y,M]=h.a,R=Math.abs(y)>20&&y*n>0;d=p==="b"?Math.max(v+_,u?-99:o-12)+(R&&u?5:0):o+_+(R?3:0),m=y+n*M,h.r==="M"&&p==="x"&&Math.abs(m-n)<6&&Math.abs(d-o)<7&&(d+=7)}else c===2||c===3?(d=v,m=f*9.5+n*.14):c===1||c===4?(d=v+(g?13:5),m=f*(g?25:21)+n*.06):c===5?(d=Math.max(v+10,o-9),m=n*.22):t.role==="M"?(d=o+(g?6:3),m=f*13+n*.15,Math.abs(m-n)<6&&Math.abs(d-o)<7&&(d+=7)):c===9?(d=o+22,m=At(n*.22,-7,7)):(d=o+(g?17:19),m=f*(g?28.5:24));d=At(d+this.tac[t.team]*(u?3:2),-44,u?20:47)}else{let v=At(o-18-At(o,0,30)*.35+this.tac[t.team]*4,-40,-3+this.tac[t.team]*3),g=At(n*.5,-14,14);h?(d=v+h.d[0],h.r==="F"&&h.d[0]>25?d=Math.max(v+h.d[0]*.85,o-8):u||(d=v+h.d[0]*.88),m=g*(h.r==="F"?.8:1)+h.d[1]*.84):t.role==="D"?(d=v,m=g+(c===2||c===3?f*4.8:f*14.5)):t.role==="M"?(d=v+(c===5?9.5:13),m=g*1.05+f*10):c===9?(d=Math.max(v+25,o-8),m=n*.3):(d=v+17,m=g*.85+f*18),t.role!=="F"&&(d=Math.min(d,Math.max(o+3,-44+(t.role==="M"?6:0)))),t.role==="D"&&(d=Math.max(d,-46))}return[At(d,-47,49)*a,At(m,-31,31)]}gkPos(t,e,n){let i=this.dir[t.team],r=-i*pt,a=e-r,o=H(a,n)||1,l=o>36?Math.min(6,2.4+(o-36)*.13):At(.7+o*.055,.9,2.4);return[r+a/o*l,At(n/o*l,-2.9,2.9)]}train(t,e,n,i){this.dir=[1,-1],this.setup("kickoff",0,0,0),this.ph="play",this.kind="open",this.taker=-1,this.tr={on:t,out:!1,goal:!1},this.off=null;for(let r of this.P){let a=t[r.i];r.vx=r.vz=0,a&&(r.x=a[0],r.z=a[1],r.h=a[2]||0,r.act="")}Object.assign(this.b,{x:e,z:n,y:tn,vx:0,vy:0,vz:0,cur:0}),this.own=i,this.poss=i>10?1:0,i>=0&&(this.P[i].gain=this.t),this.H[0].c=9,this.park()}park(){for(let t of this.P)this.tr.on[t.i]||(t.x=t.team?60:-60,t.z=0,t.vx=t.vz=0,t.act="fall",t.at=0,t.kick=null)}step(){if(this.tr&&(this.clock=0,this.park(),this.tr.out||this.tr.goal)){this.t+=cn,this.move(cn,!0),this.ballTick(cn,!0);return}let t=cn;this.t+=t,this.pt+=t,this.duoFx>0&&(this.duoFx-=t);let e=this.ph;if(e==="intro"){this.anims(t);return}if(e==="half"||e==="full"||e==="wait"){this.anims(t);return}if(e==="goal"){this.celebrate(t),this.ballTick(t,!0),this.pt>5.2&&(this.ph="replay",this.pt=0);return}if(e==="replay"){this.pt>13&&this.afterGoal();return}if(e==="dead"){this.move(t,!0),this.ballTick(t,!0),this.pt>this.deadT&&this.nextSet();return}if(e==="set"){this.kt+=t,this.setTick(t),this.kind!=="penalty"?(this.brains(t),this.move(t,!1,!0)):this.penMove(t);return}this.bench(),this.clock+=t;let n=this.stats;if(n[this.own>=0?this.P[this.own].team:this.poss].poss+=t,this.humans(t),this.brains(t),this.move(t),this.kicks(t),this.ballTick(t),this.contacts(t),this.ph==="play"&&this.kind!=="penalty"){let i=this.cfg.half;if(this.clock>=i*(this.halfN+1)){let r=this.dir[this.poss];(this.b.x*r<22&&!this.shot||this.clock>i*(this.halfN+1)+9)&&this.whistleHalf()}}else this.ph==="play"&&this.kind==="penalty"&&this.pens&&this.penWatch(t)}whistleHalf(){this.ev("whistle",2),this.halfN===0?(this.ph="half",this.pt=0):this.finish()}finish(){if(this.cfg.cup&&this.score[0]===this.score[1]&&!this.pens){this.startPens();return}this.ph="full",this.pt=0;let t=this.winner();for(let e of this.P)e.kick=null,e.vx=e.vz=0,e.act=t<0?"":e.team===t?"win":"sad",e.at=this.r();this.ev("full",t)}winner(){let[t,e]=this.score;return this.pens&&(t=this.pens.s[0].filter(n=>n).length,e=this.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1}second(){if(this.ph==="half"){for(let t of this.P)t.fit=Math.min(1,t.fit+.06);this.halfN=1,this.clock=this.cfg.half,this.dir=[-1,1],this.setup("kickoff",1-this.first,0,0)}}start(){this.ph==="intro"&&(this.setup("kickoff",this.first,0,0),this.ev("whistle",0))}skip(){(this.ph==="replay"||this.ph==="goal"&&this.pt>1.5)&&this.afterGoal()}afterGoal(){this.pens||(this.setup("kickoff",1-this.scorT,0,0),this.clock>=this.cfg.half*(this.halfN+1)&&this.whistleHalf())}dead(t,e,n,i,r=1.25){if(this.ph==="play"){if(this.tr){this.tr.out=!0;return}this.ph="dead",this.pt=0,this.deadT=r,this.next=[t,e,n,i],this.shot=null;for(let a of this.P)a.kick=null,a.buf=null;this.own>=0&&t!=="penalty"&&(this.own=-1),this.hands=!1}}nextSet(){if(this.gone>=0){let r=this.P[this.gone];this.gone=-1,r.out=!0,r.yel=2;for(let a of this.H)this.capOf(a),a.c===r.i&&(a.c=a.team*11+a.cap);this.bench()}let[t,e,n,i]=this.next;if(this.clock>=this.cfg.half*(this.halfN+1)&&t!=="penalty"&&t!=="free"&&t!=="corner"){this.whistleHalf();return}this.setup(t,e,n,i)}celebrate(t){let e=this.P[this.scorer],n=this.scorT;for(let i of this.P){if(i.act==="fall"||i.act.startsWith("dive")||i.act==="slide"||i.act==="high"){this.anim1(i,t),i.vx*=.92,i.vz*=.92,this.integ(i,t);continue}if(i.team===n&&e&&i.k)if(i===e){let r=["knees","win","heart","arms"][this.cel||0];this.pt<.35&&(i.act="");let a=this.b.x>0?45:-45,o=(i.z>=0?1:-1)*31,l=H(a-i.x,o-i.z);if(this.pt<(this.cel?1.9:1.7)&&l>2.5&&i.act!==r)this.steer(i,a,o,6.8,t),this.pt>.35&&!["cfly","crun"].includes(i.act)&&(i.act=this.cel===1||this.cel===0?"cfly":"crun",i.at=0);else{i.act!==r&&(i.act=r,i.at=0,i.cf=Math.atan2(a-i.x,o-i.z)),this.cel?this.face(i,Math.atan2(-.35*Math.sign(a),Math.sign(o)),t,7):i.h=i.cf;let c=r==="knees"?.955:.88;i.vx*=c,i.vz*=c}}else{let r=H(e.x-i.x,e.z-i.z),a=i.k*2.4,o=1.25+i.k%3*.45,l=e.x+Math.sin(a)*o,c=e.z+Math.cos(a)*o;r>o+.9&&(i.act!=="win"||r>o+2)?(i.act=i.k%2&&r<16?"crun":"",this.steer(i,l,c,7.2,t)):(i.vx*=.85,i.vz*=.85,i.act!=="win"&&(i.act="win",i.at=this.r()*1.4),i.h=Math.atan2(e.x-i.x,e.z-i.z))}else this.pt>.4&&i.act!=="sad"&&(i.act="sad",i.at=this.r()*2),i.vx*=.9,i.vz*=.9;this.integ(i,t),this.anim1(i,t)}this.apart()}anims(t){for(let e of this.P)e.vx*=.9,e.vz*=.9,this.anim1(e,t)}anim1(t,e){if(!t.act)return;t.at+=e;let n=t.act.replace(/M$/,""),i=Tp[n];if(i&&t.at>=i){if(n.startsWith("dive")){let r=(t.act.endsWith("M")?-1:1)*1.05;t.x+=Math.cos(t.h)*r,t.z-=Math.sin(t.h)*r}t.act="",t.at=0}}steer(t,e,n,i,r){let a=e-t.x,o=n-t.z,l=H(a,o)||1,c=Math.min(i,l*3);this.accel(t,a/l*c,o/l*c,r)}accel(t,e,n,i){let r=H(t.vx,t.vz),a=H(e,n),o=t.ctl,l=r>1&&a>.3?1-(t.vx*e+t.vz*n)/(r*a):0,c=(a<.3?o?17:12:o?(a<5.5?17:12-r*.5)+Math.min(1,l)*(a<5.5?4:13):10.5-r*.4+Math.min(1,l)*5)*i,f=e-t.vx,h=n-t.vz,u=H(f,h),d=Math.min(c,u*(o?16:8)*i);u>d&&(f*=d/u,h*=d/u),t.vx+=f,t.vz+=h}integ(t,e){t.x+=t.vx*e,t.z+=t.vz*e,t.x=At(t.x,-pt-4,pt+4),t.z=At(t.z,-Ue-3.6,Ue+3.6)}face(t,e,n,i=11){let r=Oe(e-t.h);t.h=Oe(t.h+At(r,-i*n,i*n))}humans(t){let e=this.b,n=this.own>=0?this.P[this.own]:null;for(let i of this.H){i.sw-=t;let r=this.P[i.c],a=n&&n.team===i.team;if(a&&n.i!==i.c&&!this.human(n.i)&&!(n.k===0&&this.hands&&this.H.some(m=>m!==i&&m.team===i.team&&m.c===n.i))){let m=this.H.find(v=>v!==i&&v.team===i.team);(!m||H(r.x-n.x,r.z-n.z)<=H(this.P[m.c].x-n.x,this.P[m.c].z-n.z))&&(i.c=n.i,r=n)}if(!a&&r.k===0&&this.own!==r.i&&(i.c=this.free(i,e.x,e.z),r=this.P[i.c]),!a&&i.sw<0&&!this.shot){let m=H(r.x-e.x,r.z-e.z),v=this.P[this.free(i,e.x,e.z)],g=H(v.x-e.x,v.z-e.z);v!==r&&this.rcv!==r.i&&m>g+7&&!i.pr&&(i.c=v.i,i.sw=1.2,r=v)}let o=H(i.x,i.z);i.idle=o<.15&&!i.pr&&!i.s&&!i.q.length&&!r.kick?i.idle+t:0,i.auto=i.idle>.7&&this.ph==="play"&&!this.tr&&!this.hands;for(let m of i.q)this.command(i,this.P[i.c],m);if(i.q.length=0,r=this.P[i.c],r.busy>0||r.act==="slide"||r.act==="fall")continue;let l=i.auto,c=this.top(r),f=this.own===r.i,h=o<.15?0:(i.s?c:4.9)*Math.min(1,o+.1)*(f?i.s?.96:.97:1),u=0,d=0;if(o>.15&&(u=i.x/o,d=i.z/o),this.hands&&f&&(h=0),r.th=null,!f&&this.own<0&&(this.rcv===r.i||this.chase[r.team]===r.i)){let m=this.rcv===r.i?this.recv(r,u*h,d*h):this.meet(r);if(m){let v=m[0]-r.x,g=m[1]-r.z,p=H(v,g),_=p>.1?(v*u+g*d)/p:1,y=this.rcv===r.i&&m[2]<2;if(o<.15||y||_>.3&&p>.5&&p<11){let M=o<.15||y?1:.5*Math.min(1,(12-p)/6),R=Math.min(c,p<.4?0:Math.max(m[2]<.5?2.4:0,p/Math.max(.15,m[2])*1.12));u=u*(1-M)+(p>.1?v/p:0)*M,d=d*(1-M)+(p>.1?g/p:0)*M;let S=H(u,d)||1;u/=S,d/=S,h=o<.15?R:Math.max(R,h),p<1&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}}}if(r.lunge>0&&(r.lunge-=t),!a&&n&&r.lunge>0&&H(e.x-r.x,e.z-r.z)<2.4){let m=e.x+n.vx*.12-r.x,v=e.z+n.vz*.12-r.z,g=H(m,v)||1;u=m/g,d=v/g,h=Math.min(c,3+g*4),r.want=1,r.th=Math.atan2(m,v)}else if(!a&&i.pr&&n){let m=-this.dir[r.team]*pt,v=m-n.x,g=-n.z,p=H(v,g)||1,_=H(n.x-r.x,n.z-r.z),y=_>3.5?1.5:.6,M=e.x+n.vx*.22+v/p*y,R=e.z+n.vz*.22+g/p*y,S=M-r.x,x=R-r.z,b=H(S,x)||1,C=o<.15?1:.75;i.pr>1&&(r.stam=Math.max(0,r.stam-t*.02)),u=u*(1-C)+S/b*C,d=d*(1-C)+x/b*C,h=Math.min(c,Math.max(b*4,_>2.5?c:4)),r.want=1,_<3&&(r.th=Math.atan2(e.x-r.x,e.z-r.z))}else if(r.want=0,i.idle>.3&&this.ph==="play"&&!f&&this.rcv!==r.i&&this.chase[r.team]!==r.i&&r.gx!==void 0){let m=r.gx,v=r.gz,g=5.4;if(!a&&n&&n.k&&H(n.x-r.x,n.z-r.z)<14){let M=-this.dir[r.team]*pt,R=M-n.x,S=-n.z,x=H(R,S)||1;m=n.x+n.vx*.3+R/x*2.6,v=n.z+n.vz*.3+S/x*2.6,g=Math.min(c,6.6),r.th=Math.atan2(e.x-r.x,e.z-r.z)}let p=m-r.x,_=v-r.z,y=H(p,_)||1;u=p/y,d=_/y,h=y<.5?0:Math.min(g,.8+y*1.1)}if(f&&!this.hands){if((i.at=(i.at||0)-t)<=0){i.at=.1;let m=this.pick(r,o>.2?Math.atan2(i.x,i.z):r.h,10,!1);i.aim=m?m.i:-1;let v=H(this.dir[r.team]*pt-r.x,r.z);i.gz=v<34?this.aimShot(r,i.x,i.z):null,i.gs=v<34?this.spread(r,.5).s:0}}else i.gz=null,i.aim=this.rcv>=0&&this.P[this.rcv].team===i.team?this.rcv:-1;if(l){r.ctl=0;continue}i.s&&h>6&&(r.stam=Math.max(0,r.stam-t*.035)),r.wx=u*h,r.wz=d*h,r.ctl=1}}command(t,e,n){let[,i,r=0]=n,a=this.b,o=this.own===e.i,l=o||this.own>=0&&this.P[this.own].team===t.team||this.own<0&&(this.rcv>=0?this.P[this.rcv].team===t.team:this.poss===t.team);if(i==="W"){if(this.own===e.i)return;let c=null,f=1e9;for(let h of this.P){if(h.team!==t.team||h.k===0||h.i===t.c||this.human(h.i)||h.act==="fall")continue;let u=-this.dir[h.team]*pt,d=H(h.x-a.x,h.z-a.z)-(Math.abs(h.x-u)<Math.abs(a.x-u)?3:0)+(h.i===t.prev&&t.sw>0?8:0);d<f&&(f=d,c=h)}c&&(t.prev=t.c,t.c=c.i,t.sw=1.6);return}if(i==="L"){e.busy<=0&&!e.act&&!o&&this.slide(e,t);return}if(i==="X"){o&&!this.hands&&e.busy<=0&&!e.kick&&this.feint(e,"fshot",H(t.x,t.z)>.25?Oe(Math.atan2(t.x,t.z)-e.h):0);return}if(i==="K"){o&&!this.hands&&e.busy<=0&&!e.kick&&this.skill(e,r>8?null:r);return}if(i==="G"){!o&&e.busy<=0&&!e.act&&(e.lunge=.38);return}if(o){if(e.kick||e.busy>0)return;this.humanKick(t,e,i,r);return}(l||H(e.x-a.x,e.z-a.z)<7)&&(e.buf={t:i,pw:r,x:t.x,z:t.z,at:this.t,h:t})}skill(t,e){if(this.t<(t.skT||0)||t.stam<.06)return!1;let n=this.b,i=e===null?0:Oe(e-t.h),r=H(t.vx,t.vz),a=9,o=0;for(let g of this.P)if(g.team!==t.team&&g.k&&g.act!=="fall"){let p=H(g.x-t.x,g.z-t.z),_=Oe(Math.atan2(g.x-t.x,g.z-t.z)-t.h);Math.abs(_)<1.3&&p<a&&(a=p,o=_)}if(e===null&&a>1.05)return this.feint(t,"fake",(o>0?-1:o<0||this.r()<.5?1:-1)*(r<2.5?.95:.6));if(e!==null&&Math.abs(i)>=.6&&Math.abs(i)<=2.3)return this.feint(t,"step",i);if(t.skT=this.t+.9,t.stam=Math.max(0,t.stam-.04),e!==null&&Math.abs(i)<.6)return n.vx=Math.sin(e)*12.5,n.vz=Math.cos(e)*12.5,this.own=-1,t.noball=.28,this.rcv=t.i,t.boost=.9,t.tc=null,this.pathT=-1,this.ev("touch",t.i),!0;let l=e===null?"spin":Math.abs(i)>2.3?"drag":i>0?"step":"stepM",c=Os[l],f=l==="spin"?t.h:l==="drag"?e:t.h+Math.sign(i)*Math.min(1.25,Math.abs(i)),h=l==="spin"?At(r,4.4,6.4):l==="drag"?4.4:At(r,4.2,6.2),u=l==="spin"?(this.r()<.5?-1:1)*.85:0;t.sk={k:l,t:0,T:c,h0:t.h,a:f,vx:t.vx,vz:t.vz,ex:Math.sin(f)*h,ez:Math.cos(f)*h,px:Math.cos(t.h)*u,pz:-Math.sin(t.h)*u},t.busy=c,t.act=l,t.at=0,t.th=null;let d=t.sk,m=t.x+(d.vx+d.ex)/2*c+d.px,v=t.z+(d.vz+d.ez)/2*c+d.pz;return t.tc={sk:1,t:0,T:c,f:0,x0:n.x,z0:n.z,x1:m+Math.sin(f)*.5,z1:v+Math.cos(f)*.5,wx:d.ex,wz:d.ez},t.boost=c+.6,this.fool(t,3,l==="spin"&&Math.sign(-u)||1,l==="drag"?1.6:1.1),this.ev("skill",t.i),!0}feint(t,e,n){if(this.t<(t.skT||0)||t.stam<.06)return!1;let i=this.b,r=H(t.vx,t.vz),a=Os[e];Math.abs(n)<.25&&(n=(this.r()<.5?1:-1)*(e==="fshot"?.75:.5)),n=At(n,-1.35,1.35);let o=Math.sign(n),l=t.h+n,c=At(r+.9,5.2,7.4);t.skT=this.t+.9,t.stam=Math.max(0,t.stam-.04);let f=e+(e==="fshot"?t.foot<0?"M":"":o>0?"":"M");return t.sk={k:f,f:1,m:e==="fshot"?.52:.46,sl:e==="fshot"?.55:.86,sg:o,t:0,T:a,h0:t.h,a:l,vx:t.vx,vz:t.vz,ex:Math.sin(l)*c,ez:Math.cos(l)*c,ox:i.x-t.x,oz:i.z-t.z},t.busy=a,t.act=f,t.at=0,t.th=null,t.tc=null,t.boost=a+.7,this.fool(t,e==="fshot"?5:3.5,o,1.25),this.ev("skill",t.i),!0}fool(t,e,n,i){for(let r of this.P)if(r.team!==t.team&&!r.act&&r.busy<=0){let a=H(r.x-t.x,r.z-t.z),o=r.k===0;if(a>(o?e>4?15:0:e)||a<.5||Math.abs(Oe(Math.atan2(r.x-t.x,r.z-t.z)-t.h))>i)continue;if(this.human(r.i)){r.cool=Math.max(r.cool,.55);continue}let l=this.aiTeam(r.team)?[.92,.84,.72,.55][La.indexOf(this.diff(r.team))]??.8:.75;if(this.r()>l*(.72+.4*t.dr)*(a<1?.88:1))continue;r.cool=Math.max(r.cool,1.05),r.fool=o?.32:.55;let c=o?.6:3;r.fx=-n*Math.cos(t.h)*c,r.fz=n*Math.sin(t.h)*c}}humanKick(t,e,n,i){let r=t.x,a=t.z,o=H(r,a),l=o>.2?Math.atan2(r,a):e.h,c=this.dir[e.team];if(this.hands&&"SFHOU".includes(n)){this.loft(e,e.x+Math.sin(l)*1+c*48,At(e.z+Math.cos(l)*18,-28,28),-1);return}if(n==="S"||n==="F"||n==="H"){if(H(c*pt-e.x,e.z)>48||e.x*c<0){let m=e.x*c<0&&Math.sin(l)*c<.25?Math.atan2(c,At(a,-.7,.7)):l,v=e.x*c<0?32+i*24:24+i*26;this.loft(e,e.x+Math.sin(m)*v,At(e.z+Math.cos(m)*v,-30,30),-1);return}this.shoot(e,this.aimShot(e,r,a),i,!1,n);return}let f=e.x*c,h=f>30&&Math.abs(e.z)>14;if(n==="O"||n==="P"&&h&&i>.45){if(n==="O"&&(i=Math.max(i,.15)),h){this.cross(e,i);return}let d=this.pick(e,l,20+i*28,!0);d?this.loft(e,d.x+d.vx*1,d.z+d.vz*1,d.i):this.loft(e,e.x+Math.sin(l)*(18+i*26),e.z+Math.cos(l)*(18+i*26),-1);return}if(n==="T"||n==="U"){this.through(e,l,i,n==="U");return}let u=this.pick(e,l,10+i*26,!1);if(u)this.pass(e,u,0);else{let d=10+i*18;this.ground(e,e.x+Math.sin(l)*d,e.z+Math.cos(l)*d,-1,4.5)}}aimShot(t,e,n){if(Math.abs(n)>.3)return Math.sign(n)*(.62+.38*At((Math.abs(n)-.3)/.45,0,1));let i=this.P[(1-t.team)*11],r=this.dir[t.team]*pt,a=(i.x-t.x)/(r-t.x||1);return t.z+(i.z-t.z)/(a||1)>0?-.9:.9}safe(t,e,n,i,r){let a=i-e,o=r-n,l=H(a,o)||1,c=hc(l),f=3;for(let h of this.P){if(h.team===t||h.act==="fall")continue;let u=h.x+h.vx*.2,d=h.z+h.vz*.2;if(H(u-e-a*.5,d-n-o*.5)>l*.5+14)continue;let m=Math.max(4,Math.min(9,Math.ceil(l/3)));for(let v=1;v<=m;v++){let g=v/m,p=Math.max(0,H(e+a*g-u,n+o*g-d)-.6)/6.4+.13-(c-hc(l*(1-g)));p<f&&(f=p)}}return f}pick(t,e,n,i){let r=null,a=1e9;for(let o of this.P){if(o.team!==t.team||o===t||o.act==="fall"||o.k===0&&Math.abs(o.x-t.x)>25)continue;let l=o.x+o.vx*.35-t.x,c=o.z+o.vz*.35-t.z,f=H(l,c);if(f<2.5||f>62)continue;let h=Math.abs(Oe(Math.atan2(l,c)-e));if(h>(f<9?1:.75))continue;let u=9;for(let v of this.P)v.team!==t.team&&v.act!=="fall"&&(u=Math.min(u,H(v.x-o.x,v.z-o.z)));let d=i?1:this.safe(t.team,t.x,t.z,o.x+o.vx*.4,o.z+o.vz*.4),m=h*22+Math.abs(f-n)*(i?.8:.3)-(this.human(o.i)?3:0)+(this.isOff(o)?16:0)+(o.k===0?14:0)+(i?0:At(.3-d,0,.8)*20)+Math.max(0,3-u)*1.5;m<a&&(a=m,r=o)}return r}begin(t,e,n,i){let r=t.foot<0?"M":"";if(this.hands&&(this.hands=!1),t.act=e+r,t.at=Math.max(0,Ir[e]-n),t.kp=null,lc[e]&&this.own===t.i){let a=this.b,o=t.th===null||t.th===void 0?t.h:t.th,l=Math.min(.45,H(a.vx,a.vz)*n*.5),c=H(a.vx,a.vz)||1,f=a.x+a.vx/c*l,h=a.z+a.vz/c*l,u=t.foot<0?1:-1,d=Math.sin(o),m=Math.cos(o),[v,g]=lc[e],p=f-d*g-m*v*u,_=h-m*g+d*v*u,y=H(p-t.x,_-t.z);y/n>6.2&&(n+=Math.min(.16,y/6.2-n),t.at=Math.max(0,Ir[e]-n)),t.kp=[p,_,f,h]}t.kick={t:n,fn:i},t.busy=n+(e==="shot"?.34:.16),t.buf=null}err(t,e){let n=0;for(let a of this.P)if(a.team!==t.team){let o=H(a.x-t.x,a.z-t.z);o<2.6&&(n+=(2.6-o)/2.6)}let i=this.aiTeam(t.team)?this.diff(t.team).pass*1.75:.36;return(this.r()+this.r()+this.r()-1.5)/1.5*e*i*(1.35-t.pa)*(1+Math.min(1.5,n)*.7)}pass(t,e,n=0){this.faceTo(t,e.x,e.z),this.begin(t,"pass",.11,()=>{let i=e.x,r=e.z,a=0;for(let o=0;o<3;o++){let l=H(i-this.b.x,r-this.b.z);a=l/(fc(l,uc)*.84),i=At(e.x+e.vx*a*.8,-pt+1,pt-1),r=At(e.z+e.vz*a*.8,-Ue+1,Ue-1)}this.rollTo(t,i,r,e.i,uc)})}ground(t,e,n,i,r){this.faceTo(t,e,n),this.begin(t,"pass",.11,()=>this.rollTo(t,e,n,i,r))}rollTo(t,e,n,i,r){let a=this.b,o=e-a.x,l=n-a.z,c=H(o,l)||1,f=fc(c,r),h=Math.atan2(o,l)+this.err(t,.11);this.launch(t,{vx:Math.sin(h)*f,vy:f<7?.3:Math.min(1.7,.35+f*.085),vz:Math.cos(h)*f,cur:0},"pass",i),this.rx=a.x+Math.sin(h)*c,this.rz=a.z+Math.cos(h)*c}space(t,e,n){let i=this.dir[t.team],r=null;for(let a of[5,8,11,15,19]){let o=e.x+i*a,l=e.z+e.vz*.4-Math.sign(e.z)*(Math.abs(e.z)>12?a*.18:0);if(o*i>pt-6||Math.abs(l)>Ue-2)continue;let c=H(o-t.x,l-t.z);if(c>46)break;let f=.11+Math.max(0,hc(c)*.92),h=Math.max(f,H(o-e.x,l-e.z)/7.1+.1),u=9;for(let g of this.P)g.team!==t.team&&g.act!=="fall"&&(u=Math.min(u,Math.max(0,H(o-g.x-g.vx*.3,l-g.z-g.vz*.3)-.8)/6.7+.3-h));let d=this.safe(t.team,t.x,t.z,o,l),m=Math.min(u,d+.15),v=Math.min(m,.5)-Math.abs(a-n)*.02;(!r||v>r.w)&&(r={x:o,z:l,v:m,w:v,L:a})}return r}through(t,e,n,i){let r=null,a=1e9,o=this.dir[t.team];for(let m of this.P){if(m.team!==t.team||m===t||m.k===0||m.act==="fall")continue;let v=8+n*10,g=m.x+o*v,p=m.z,_=g-t.x,y=p-t.z,M=H(_,y),R=Math.abs(Oe(Math.atan2(_,y)-e));if(R>.8||M>50)continue;let S=R*24+M*.15-m.x*o*.12+(this.isOff(m)?10:0);S<a&&(a=S,r=m)}if(!r){let m=14+n*16;this.ground(t,t.x+Math.sin(e)*m,t.z+Math.cos(e)*m,-1,3.4);return}let l=r,c=6.5+n*11,f=this.space(t,l,c),h=f?f.x:At(l.x+o*c+l.vx*.3,-pt+3,Math.abs(l.z)<14?pt-11.5:pt-5),u=f?f.z:At(l.z+l.vz*.5,-Ue+2,Ue-2),d=0;for(let m of this.P)m.team!==t.team&&this.lane(t.x,t.z,h,u,m.x,m.z)<1.4&&d++;l.run=2.2,i||d>0&&H(h-t.x,u-t.z)>20?this.loft(t,h,u,l.i):this.ground(t,h,u,l.i,3.8)}loft(t,e,n,i){this.faceTo(t,e,n),e=At(e,-pt+1.5,pt-1.5),n=At(n,-Ue+1.5,Ue-1.5),this.begin(t,"drive",.2,()=>{let r=this.b,a=H(e-r.x,n-r.z),o=this.err(t,.1),l=.62+a*.031,c=Math.cos(o),f=Math.sin(o),h=e-r.x,u=n-r.z,d=r.x+h*c+u*f,m=r.z+u*c-h*f;this.launch(t,Ai(r,d,.3,m,l),"loft",i),this.rx=d,this.rz=m})}cross(t,e){let n=this.dir[t.team],i=null,r=-1e9;for(let l of this.P){if(l.team!==t.team||l===t||l.k===0)continue;let c=l.x*n;if(c<32||Math.abs(l.z)>13)continue;let f=9;for(let u of this.P)u.team!==t.team&&u.k&&(f=Math.min(f,H(u.x-l.x,u.z-l.z)));let h=f+(c-34)*.25+(this.human(l.i)?4:0);h>r&&(r=h,i=l)}let a=i?At((i.x+i.vx*1)*n,36,pt-5.6)*n:n*(pt-9),o=i?At(i.z+i.vz*.8,-8,8):-Math.sign(t.z)*(2+e*4);this.faceTo(t,a,o),this.begin(t,"drive",.2,()=>{let l=this.b,c=H(a-l.x,o-l.z),f=this.err(t,2.2);this.launch(t,Ai(l,a+f*.6,1.75,o+f,.62+c*.027,0),"cross",i?i.i:-1),this.rx=a,this.rz=o})}shoot(t,e,n,i,r){let a=this.dir[t.team],o=this.b,l=H(a*pt-t.x,t.z);this.faceTo(t,a*pt,0);let c=()=>{let f=this.P[(1-t.team)*11],h=e;h===null&&(h=f.z>0?-.86:.86);let u=this.aiTeam(t.team),d=u?this.diff(t.team).shot:.92,m=this.duoOn&&!u&&this.duo>=1,v=()=>(this.r()+this.r()+this.r()-1.5)/1.5,g=this.spread(t,n,r,i,m),p=g.s*3,y=h*(si-.62)*(r==="H"?.75:1)+v()*p,M=(i?.5+this.r()*1.2:r==="F"?.45+n*1.25:r==="H"?1+n*.9:.25+Math.pow(n,1.4)*1.5)+v()*p*.5+(i||r||m?0:Math.max(0,n-.85)*l*.11);M=Math.max(.12,M);let R=r==="H"?11.5+l*.16:r==="F"?17.5+n*5+t.sh*1.5:i?12+t.jm*3:(17+n*11.5+t.sh*4)*(m?1.15:1),S=r==="F"&&l>9?(h>0?1:-1)*a*.5:i||r==="H"||l<13?0:(h>0?1:-1)*a*(m?.5:.2)*(n<.75?1:.4),x=Ai(o,a*pt,M,y,H(a*pt-o.x,y-o.z)/R,S);this.stats[t.team].shots++,this.launch(t,x,m?"duo":"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:y,y:M,on:Math.abs(y)<si&&M<Pr,duo:m,done:!1,d0:l,why:g.why,scr:g.scr,react:this.diff(1-t.team)&&(this.aiTeam(1-t.team)?this.diff(1-t.team).react:u?.2:.3),e:v()},this.shot.on&&this.stats[t.team].on++,m&&(this.duo=0,this.duoOn=!1,this.duoFx=1.6)};i?c():this.begin(t,"shot",.19,c)}spread(t,e,n,i,r){let a=this.dir[t.team],o=this.b,l=H(a*pt-o.x,o.z),c=this.aiTeam(t.team),f=c?this.diff(t.team).shot:.95,h=0,u=0;for(let M of this.P)if(M.team!==t.team&&M.k&&!M.out){let R=H(M.x-t.x,M.z-t.z);R<2.2&&(h+=(2.2-R)/2.2),R>1&&M.act!=="fall"&&this.lane(o.x,o.z,a*pt,0,M.x,M.z)<.8&&u++}h=Math.min(1.4,h);let d=i?0:Math.max(0,Math.abs(Oe(Math.atan2(a*pt-t.x,-t.z)-t.h))-.5),m=Math.max(0,H(t.vx,t.vz)-5.5)*.1,v=t.sh*(.85+.15*t.fit),g=Math.pow(Math.max(0,(l-18)/12),1.4)*.85,p=Math.max(0,e-.8)*2.6,_=r?.4:f*(1+h*.6+d*.45+m)*(1+g)*(1+p)*(n==="F"?.78:i?1.7:1),y=g>.55?1:p>.3?2:h>.45?3:d>.6?4:v<.35?5:0;return{s:.046*(1.72-v)*_*l,why:y,scr:Math.min(2,u)}}launch(t,e,n,i){let r=this.b;Object.assign(r,{vx:e.vx,vy:e.vy,vz:e.vz,cur:e.cur||0}),r.y<tn+.03&&(r.y=tn+.03),this.own=-1,this.hands=!1,t.noball=.42,this.last=t.team,this.lastP=t.i,this.rcv=i,this.pathT=-1;let a=n!=="shot"&&n!=="duo"&&n!=="clear"&&n!=="touch";if(this.lastK={by:t.i,team:t.team,type:n,to:i,t:this.t,done:!a},a&&this.stats[t.team].pass++,this.off=null,a&&this.kind0!=="throw"&&this.kind0!=="corner"&&this.kind0!=="goalkick"){let l=[];for(let c of this.P)c.team===t.team&&c!==t&&this.isOff(c)&&l.push(c.i);l.length&&(this.off=l)}this.kind0=null,this.ev(n==="shot"||n==="duo"?n:n==="pass"?"pass":"kick",t.i);let o=this.human(t.i);o&&i>=0&&!this.human(i)&&(o.c=i,o.sw=.6)}isOff(t){if(this.tr)return!1;let e=this.dir[t.team],n=t.x*e;if(n<.5||n<this.b.x*e+.2)return!1;let i=-99,r=-99;for(let a of this.P)if(a.team!==t.team){let o=a.x*e;o>i?(r=i,i=o):o>r&&(r=o)}return n>r+.35}faceTo(t,e,n){t.th=Math.atan2(e-t.x,n-t.z)}kicks(t){for(let e of this.P)if(e.busy>0&&(e.busy-=t),e.noball>0&&(e.noball-=t),e.cool>0&&(e.cool-=t),e.boost>0&&(e.boost-=t),e.run>0&&(e.run-=t),e.wall>0&&(e.wall-=t),e.kick&&(e.kick.t-=t,e.th!==null&&e.th!==void 0&&this.face(e,e.th,t,Math.max(13,Math.abs(Oe(e.th-e.h))/Math.max(.05,e.kick.t))),e.kick.t<=0)){let n=e.kick;e.kick=null,this.own===e.i&&n.fn()}}slide(t,e){let n=this.b,i=e?H(e.x,e.z):0,r=.3,a=Math.atan2(n.x+n.vx*r-t.x,n.z+n.vz*r-t.z);if(i>.3){let l=Math.atan2(e.x,e.z);a=Math.abs(Oe(a-l))<.9?a:l}t.h=a,t.act="slide",t.at=0,t.busy=1.5,t.sl={hit:!1,foul:!1};let o=Math.max(7.6,Math.min(9,H(t.vx,t.vz)+1.5));t.vx=Math.sin(a)*o,t.vz=Math.cos(a)*o,this.ev("slide",t.i)}predict(){if(this.t-this.pathT<.1&&this.pathT>=0)return;this.pathT=this.t;let t={...this.b};this.path.length=0;for(let e=0;e<=50;e++){this.path.push([t.x,t.y,t.z]);for(let n=0;n<4;n++)ks(t,.02)}for(let e of this.P)e.mt=null}meet(t){if(this.own>=0)return null;if((this.pathT<0||!this.path.length)&&this.predict(),t.mt&&t.mt[3]===this.pathT)return t.mt;let e=this.top(t)*.93,n=this.path,i=null;for(let r=0;r<n.length;r++){let[a,o,l]=n[r],c=r*.08;if(o>(t.k===0?2.3:1.7))continue;if(Math.abs(a)>pt+1||Math.abs(l)>Ue+1)break;if(Math.max(0,H(a-t.x-t.vx*.12,l-t.z-t.vz*.12)-.42)<=e*Math.max(0,c-.22)+.15){i=[a,l,c,this.pathT,o];break}}if(!i){let r=n[n.length-1];i=[At(r[0],-pt,pt),At(r[2],-Ue,Ue),4+H(r[0]-t.x,r[2]-t.z)/e,this.pathT,0]}return t.mt=i}recv(t,e,n){let i=this.meet(t);if(!i||i[4]>.6)return i;let r=this.path,a=this.top(t)*.9,o=i,l=1e9,c=this.P.filter(f=>f.team!==t.team&&f.act!=="fall");for(let f=Math.max(0,Math.floor(i[2]/.08));f<r.length;f++){let[h,u,d]=r[f],m=f*.08;if(Math.abs(h)>pt-1||Math.abs(d)>Ue-1||m>i[2]+1.8)break;if(u>.6)continue;let v=!0;for(let _ of c)if(H(h-_.x-_.vx*.3,d-_.z-_.vz*.3)-1<7*Math.max(0,m-.1)+.3){v=!1;break}if(!v)break;if(H(h-t.x,d-t.z)-.5>a*m)continue;let p=H(h-t.x-e*m,d-t.z-n*m)+m*.5;p<l&&(l=p,o=[h,d,m,i[3],u])}return o}lane(t,e,n,i,r,a){let o=n-t,l=i-e,c=o*o+l*l||1,f=At(((r-t)*o+(a-e)*l)/c,0,1);return H(t+o*f-r,e+l*f-a)+(f<.04?3:0)-f*1.2}brains(t){let e=this.b,n=this.P,i=this.own>=0?n[this.own]:null;if(this.own<0){this.predict();for(let r of[0,1]){let a=1e9,o=-1;for(let l of n)if(l.team===r&&l.act!=="fall"&&l.act!=="slide"&&(l.k||Math.abs(e.x+this.dir[r]*pt)<17)){let c=this.meet(l)[2]+(l.i===this.rcv?-.25:0)+(l.k===0?.15:0);c<a&&(a=c,o=l.i)}this.chase[r]=o,this["ct"+r]=a}}else this.chase=[-1,-1];if(i&&(this.poss=i.team),!this.mk||this.t-this.mk>.2){this.mk=this.t;for(let r of[0,1])this.plan(r,i)}for(let r of n){if(r.k===0){this.keeper(r,t);continue}{let m=this.human(r.i);if(m&&this.ph==="play"&&!m.auto)continue}if(r.ctl=0,r.want=0,this.ph==="set"&&r.i===this.taker){r.wx=r.wz=0;continue}if(r.busy>0||r.act==="slide"||r.act==="fall"){r.wx=r.wz=0;continue}let a=this.aiTeam(r.team)?this.diff(r.team):La[2],o=this.top(r);if(i===r){this.carry(r,a,t,o);continue}if(this.own<0&&this.ph==="play"&&this.chase[r.team]===r.i&&!(this.rcv>=0&&this.rcv!==r.i&&n[this.rcv].team===r.team&&this.human(this.rcv))){let m=this.rcv===r.i?this.recv(r,r.run>0?this.dir[r.team]*5:0,0):this.meet(r),v=m[0]-r.x,g=m[1]-r.z,p=H(v,g)||1,_=m[2]>.5&&p<1.2,y=this.lastK;if(y&&y.team!==r.team&&this.t-y.t<a.react*2.2&&p>1.5)continue;let M=p<.25?0:Math.min(o,_?3:Math.max(4.5,p/Math.max(.12,m[2]-.05)*1.1));r.wx=v/p*M,r.wz=g/p*M,r.th=p<2?Math.atan2(e.x-r.x,e.z-r.z):null;continue}let l=r.gx,c=r.gz,f;if(r.press&&i){let m=-this.dir[r.team]*pt,v=m-i.x,g=-i.z,p=H(v,g)||1,_=r.press===1?.55:4.2;l=e.x+i.vx*.3+v/p*_,c=e.z+i.vz*.3+g/p*_,r.want=r.press===1?1:0}let h=l-r.x,u=c-r.z,d=H(h,u)||1;if(f=d<.6?0:r.hard>this.t&&r.press?Math.min(o,5+d*1.6):r.press===1?Math.min(o,i&&H(i.x-r.x,i.z-r.z)<2.2?Math.max(3.6,H(i.vx,i.vz)+1.2):9,3.5+d*1.6):r.run>0?o*.98:d>7?o*.9:Math.min(5.6,1.1+d*.85),r.wx=h/d*f,r.wz=u/d*f,r.th=d<3&&!r.run&&(f<.7||H(e.x-r.x,e.z-r.z)<9)||r.press===1&&d<2.5?Math.atan2(e.x-r.x,e.z-r.z):null,r.press===1&&i&&r.want&&this.aiTeam(r.team)&&r.cool<=0&&!r.act){let m=H(e.x-r.x,e.z-r.z);m<2.6&&m>1.3&&this.r()<t*.16*a.bold&&i.k&&(this.slide(r,null),r.cool=4)}}}plan(t,e){let n=this.P,i=this.b,r=this.dir[t],a=this.poss===t,o=this.aiTeam(t)?this.diff(t):La[2],l=n.filter(d=>d.team===t&&d.k),c=n.filter(d=>d.team!==t);for(let d of l)d.press=0;let f=this.lineX(t),h=0,u=99;for(let d of l)d.run>0&&h++;if(e)for(let d of c)u=Math.min(u,H(d.x-e.x,d.z-e.z));for(let d of l){let m=this.anchor(d,i.x,i.z,a),v=m[0]*r,g=m[1];if(a){if(d.run>0)v=Math.max(f-.9,i.x*r-1),g=d.z*.85,this.rcv===d.i&&(v=this.rx*r,g=this.rz);else{if(v=Math.min(v,Math.max(f-.9,i.x*r-1)),e&&e!==d){let p=Math.max(f-.9,i.x*r-1),_=-1e9,y=v,M=g;for(let R=-1;R<9;R++){let S=v,x=g;if(R<0){if(d.sx===void 0||(S=d.sx,x=d.sz,H(S-v,x-g)>6))continue}else if(R){let I=R*Math.PI/4;S+=Math.sin(I)*4,x+=Math.cos(I)*4}if(S=Math.min(S,p),Math.abs(x)>Ue-1.5)continue;let b=H(e.x-S*r,e.z-x),C=9;for(let I of c)I.k&&(C=Math.min(C,H(I.x-S*r,I.z-x)));for(let I of l)I!==d&&(C=Math.min(C,H(I.x-S*r,I.z-x)*.8+1));let w=Math.min(C,7)*.28-H(S-v,x-g)*.16+(R<0?.55:0)-Math.max(0,9-b)*.35;b>9&&b<19&&(w+=.45),b<28&&(w+=At(this.safe(t,i.x,i.z,S*r,x),-.3,.5)*2.2),w>_&&(_=w,y=S,M=x)}v=y,g=M,d.sx=y,d.sz=M}e&&h<2&&u>1.4&&this.t>(this["rn"+t]||0)&&(d.role==="F"||d.role==="M"&&d.k>5)&&d.x*r>f-14&&d.x*r<f&&i.x*r>-28&&i.x*r<f+4&&H(d.x-i.x,d.z-i.z)<34&&(d.run=1.9,h++,this["rn"+t]=this.t+2-o.bold*1.2)}if(i.x*r>30&&Math.abs(i.z)>13&&(d.k===9||d.k===7||d.k===6||(i.z>0?d.k===8:d.k===10))){let p={9:[8,-1.5],7:[13,3],6:[15,-4],8:[7,-5],10:[7,5]}[d.k];v=Math.min(pt-p[0],Math.max(f,i.x*r-1)),g=p[1]+Math.sin(this.t*.7+d.k)*2}}d.gx=At(v,-48,pt-3)*r,d.gz=At(g,-32.5,32.5)}if(!a){if(e){let g=-r*pt,p=l.filter(R=>(!this.human(R.i)||this.human(R.i).auto)&&R.act!=="fall").map(R=>[H(R.x-i.x-e.vx*.4,R.z-i.z-e.vz*.4)+(Math.abs(R.x-g)>Math.abs(i.x-g)+1?5:0),R]).sort((R,S)=>R[0]-S[0]),_=this.H.some(R=>R.team===t&&!R.auto&&H(n[R.c].x-i.x,n[R.c].z-i.z)<7),y=i.x*r>34&&!this.aiTeam(t)?0:1,M=this.H.some(R=>R.team===t&&R.pr>1);p[0]&&(y||M||p[0][0]<8)&&(p[0][1].press=M?1:_?2:1),M&&p[0]&&(p[0][1].hard=this.t+.4,p[1]&&p[1][0]<24&&(p[1][1].press=2,p[1][1].hard=this.t+.4)),p[1]&&p[1][0]<16&&o.press>1&&!M&&(p[1][1].press=2)}let d=new Set,m=-r*pt,v=c.filter(g=>g.k&&g!==e&&H(g.x-m,g.z)<36).sort((g,p)=>H(g.x-m,g.z)-H(p.x-m,p.z));for(let g of v.slice(0,6)){let p=null,_=8.5;for(let y of l){if(y.press||d.has(y.i)||y.role==="F"||this.human(y.i))continue;let M=H(y.gx-g.x,y.gz-g.z)*.6+H(y.x-g.x,y.z-g.z)*.4;M<_&&(_=M,p=y)}if(p){d.add(p.i);let y=m-g.x,M=-g.z,R=H(y,M)||1,S=1.3+Math.min(3,H(g.x-i.x,g.z-i.z)*.07),x=At(1.25-(H(g.x-m,g.z)-12)/24,.25,1),b=(this.aiTeam(t)?.35+o.mark:.8)*x;p.gx=p.gx*(1-b*.8)+(g.x+y/R*S+g.vx*.3)*b*.8,p.gz=p.gz*(1-b)+(g.z+M/R*S+g.vz*.3)*b}}}}lineX(t){let e=this.dir[t],n=-99,i=-99;for(let r of this.P)if(r.team!==t){let a=r.x*e;a>n?(i=n,n=a):a>i&&(i=a)}return Math.max(0,i)}carry(t,e,n,i){let r=!!this.human(t.i),a=this.b,o=this.dir[t.team],l=this.P;t.nx-=n;let c=t.x*o,f=H(pt-c,t.z),h=99,u=null;for(let v of l)if(v.team!==t.team){let g=H(v.x-t.x,v.z-t.z);g<h&&(h=g,u=v)}if(h<3&&t.nx>.14&&this.t-(t.gain||0)>.3&&(t.nx=Math.min(t.nx,.1+e.think*.3)),t.nx<=0&&!t.kick){t.nx=e.think*(.9+this.r()*.8),(t.hold===void 0||t.hold<this.t-6)&&(t.hold=this.t);let v=this.t-(t.gain||this.t);if(!r&&c>24&&f<29){let w=Math.abs(Math.atan2(si+t.z,pt-c)+Math.atan2(si-t.z,pt-c)),I=0;for(let L of l)L.team!==t.team&&L.k&&this.lane(t.x,t.z,o*pt,t.z*.2,L.x,L.z)<1.2&&I++;if(w*1.5+(f<12?.4:f<18?.2:0)-I*.16+(h<2?.08:0)+(t.sh-.6)*.2>.22+this.r()*.3*(1.6-e.bold)){this.shoot(t,this.r()<.75?null:this.r()*2-1,At(.4+f/60+this.r()*.2,0,.82),!1);return}}if(!r&&c>36&&Math.abs(t.z)>14&&(h<5||c>45)&&this.r()<.6){this.cross(t,.5);return}let g=null,p=-1e9;for(let w of l){if(w.team!==t.team||w===t||w.act==="fall")continue;let I=H(w.x-t.x,w.z-t.z);if(I<5||I>44||this.isOff(w)&&this.r()<.93)continue;let z=14;for(let tt of l)tt.team!==t.team&&(z=Math.min(z,H(tt.x-w.x,tt.z-w.z)));let L=this.safe(t.team,t.x,t.z,w.x+w.vx*.5,w.z+w.vz*.5)+(this.aiTeam(t.team)?(this.r()-.35)*.55*(1.45-e.bold):0),N=I>30||L<.06;if(N&&(I<18||z<4.5))continue;let F=N?1:1.6+L*5,V=w.x*o-c,U=V*(V<0?r?.085:.125:r?.11:.13)+Math.min(z,9)*.15+Math.min(F,4)*.16-I*.012-(w.k===0?1.1:0)-(N?2.5:0)+(w.x*o>30&&Math.abs(w.z)<16?1:0);U+=(this.r()-.5)*.8*(1.5-e.bold),U>p&&(p=U,g=[w,F,N])}let _=null;if(!r)for(let w of l)w.team===t.team&&w.run>.5&&w.k&&!this.isOff(w)&&w.x*o>c-4&&H(w.x-t.x,w.z-t.z)<34&&(_=w);let y=_&&v>.35?this.space(t,_,9):null;if(y&&y.v>-.07){let w=Math.atan2(_.x+o*10-t.x,_.z-t.z);this.through(t,w,this.r()*.3);return}let M=u?((t.x-u.x)*(u.vx-t.vx)+(t.z-u.z)*(u.vz-t.vz))/(h||1):0,R=h-At(M,0,6)*.35,S=R<3.6?At(1-R/3.6,0,1):0,x=(v<.5&&R>2.4?-1.1:0)+.25+S*1.9+Math.min(1.4,v*.4)-(c<-20?-.3:0);if(r&&v<2.2&&(g=null),g&&p+x>1.75+this.r()*.7){g[2]?this.loft(t,g[0].x+g[0].vx*.8,g[0].z+g[0].vz*.8,g[0].i):this.pass(t,g[0]);return}if(!r&&c<-34&&S>.4){this.loft(t,t.x+o*42,t.z*1.1+(this.r()-.5)*20,-1);return}let b=-1e9,C=0;for(let w=-4;w<=4;w++){let I=Math.atan2(o*(pt-c>8?pt-c:8),-t.z*(c>15?1:.25)),z=I+w*.38,L=Math.cos(w*.38)*2.1,N=t.x+Math.sin(z)*5,F=t.z+Math.cos(z)*5;(Math.abs(F)>Ue-1.5||Math.abs(N)>pt-1.5)&&(L-=3);for(let V of l)if(V.team!==t.team){let U=this.lane(t.x,t.z,N,F,V.x+V.vx*.3,V.z+V.vz*.3);U<3&&(L-=(3-U)*.85)}L-=Math.abs(Oe(z-t.h))*.25,L+=this.r()*.3,L>b&&(b=L,C=z)}t.da=C,t.ds=h>5||h>2.4&&u&&(u.x-t.x)*Math.sin(C)+(u.z-t.z)*Math.cos(C)<0?i*.9:5}if(!r&&!t.kick&&(!t.act||t.act==="trap")&&e.bold>.85&&h<2.3&&h>1.1&&u&&this.t>(t.skT||0)+2.5&&Math.abs(Oe(Math.atan2(u.x-t.x,u.z-t.z)-t.h))<.8&&this.r()<n*1.3*e.bold&&this.skill(t,this.r()<.45?null:t.h+(this.lane(t.x,t.z,t.x+Math.sin(t.h+1)*5,t.z+Math.cos(t.h+1)*5,u.x,u.z)>this.lane(t.x,t.z,t.x+Math.sin(t.h-1)*5,t.z+Math.cos(t.h-1)*5,u.x,u.z)?1.1:-1.1))||t.kick)return;let d=t.da===void 0?Math.atan2(o,0):t.da,m=t.ds||5;t.wx=Math.sin(d)*m,t.wz=Math.cos(d)*m,t.th=null}keeper(t,e){let n=this.b,i=this.dir[t.team],r=-i*pt,a=this.P,o=this.own>=0?a[this.own]:null,l=this.aiTeam(t.team)?this.diff(t.team):{gk:1.2,react:.22,dive:1};if(t.th=Math.atan2(n.x-t.x,n.z-t.z),t.ctl=0,t.want=0,t.act.startsWith("dive")||t.act==="high"||t.act==="fall"){t.wx=t.dvx||0,t.wz=t.dvz||0,t.at>.5&&(t.wx=t.wz=0);return}if(this.ph==="set"&&t.i===this.taker){t.wx=t.wz=0;return}if(o===t){if(t.wx=t.wz=0,this.human(t.i)&&this.t-t.gain<5)return;if(!t.kick&&this.t-t.gain>1.3){let p=null,_=-9;for(let y of a)if(y.team===t.team&&y.k){let M=20;for(let x of a)x.team!==t.team&&(M=Math.min(M,H(x.x-y.x,x.z-y.z)));let R=H(y.x-t.x,y.z-t.z);if(R>34)continue;let S=Math.min(M,12)-R*.1+this.r()*2;S>_&&(_=S,p=y)}p&&_>5?this.pass(t,p):this.loft(t,t.x+i*46,(this.r()-.5)*36,-1)}return}let c=this.shot;if(c&&c.team!==t.team&&!c.done&&this.own<0){c.t+=e;let p=this.kind==="penalty",_=n.vx*i;if(!p&&_<-2){let y=(n.x-t.x)/-n.vx;t.wx=0,t.wz=0;let M=Math.min(l.react*(1.3-.5*t.rf)*(c.duo?1.5:1)+(c.scr||0)*.05,.05+c.d0*.0122),R=c.t<M;if(y<0||R&&y>.13){t.vx*=.8,t.vz*=.8;return}let S={...n};for(let I=Math.min(120,Math.round(y/.02));I>0;I--)ks(S,.02);let x={...S};for(let I=0;I<60&&Math.abs(x.x)<pt;I++)ks(x,.02);let b=S.z-t.z;if(Math.abs(x.z)>si+.9||x.y>Pr+.5){t.wz=At(b,-1.5,1.5);return}let C=Math.abs(r-t.x);if(S.y>2.3&&C>1.1&&y>.3){let z=H(r-t.x,x.z-t.z)||1;t.wx=(r+i*.7-t.x)/z*4.8,t.wz=(x.z-t.z)/z*4.8;return}let w=Math.abs(b);if(y>.5){t.wz=Math.sign(b)*Math.min(2.3+t.rf*1.2,w/Math.max(.15,y-.15)*1.1);return}if(w<.6){t.wz=At(b/Math.max(y,.1),-3,3),y<.28&&S.y>1.75?(t.act="high",t.at=Math.max(0,.28-y),t.dvx=0,t.dvz=b/Math.max(.1,y)):y<.32&&t.act!=="gkcatch"&&(t.act="gkcatch",t.at=0);return}y<.46||w>1.6?(this.dive(t,b,y,S.y),R&&w>At(1.44-c.d0*.04,.88,1.14)*(.75+.35*t.rf)*(.55+.5*l.dive)&&(t.at=.08,t.done=c)):t.wz=Math.sign(b)*3;return}}if(this.kind==="penalty"&&(this.ph==="set"||this.shot))return;let f=(p,_)=>Math.abs(p-r)<15.5&&Math.abs(_)<19;if(this.own<0&&this.chase[t.team]===t.i&&this.ph==="play"){let p=this.meet(t);if(f(p[0],p[1])&&p[2]<this["ct"+(1-t.team)]-.1){let _=H(p[0]-t.x,p[1]-t.z)||1,y=Math.min(this.top(t),_/Math.max(.1,p[2])*1.2+1);t.wx=(p[0]-t.x)/_*y,t.wz=(p[1]-t.z)/_*y;return}}let[h,u]=this.gkPos(t,n.x,n.z);if(o&&o.team!==t.team&&Math.abs(o.x-r)<19&&Math.abs(o.z)<17){let p=0;for(let _ of a)_.team===t.team&&_.k&&Math.abs(_.x-r)<Math.abs(o.x-r)&&this.lane(o.x,o.z,r,0,_.x,_.z)<2.2&&p++;if(o.kick){t.wx=t.wz=0;return}if(!p){let _=H(n.x-r,n.z),y=Math.min(_-3.4,_<15?5.2:3.4);if(y>1&&(h=r+(n.x-r)/_*y,u=n.z/_*y),H(n.x-t.x,n.z-t.z)<2.6&&!t.act&&t.cool<=0){let M=n.z-t.z;t.cool=1.6,this.r()<.6/l.gk&&this.dive(t,M,.25,.3)}}}let d=h-t.x,m=u-t.z,v=H(d,m)||1,g=v<.2?0:Math.min(v>2.5?5.6:3.3,v*3);t.wx=d/v*g,t.wz=m/v*g}dive(t,e,n,i){t.h=Math.atan2(this.dir[t.team],0);let r=Math.sin(t.h)*-1*1,a=-Math.sin(t.h),o=Math.sign(e)===Math.sign(a)?1:-1;t.act=o>0?"dive":"diveM",t.at=Math.max(0,.34-n),t.dy=i;let l=this.aiTeam(t.team)?this.diff(t.team).dive:1;t.rch=l*(.84+.22*t.rf);{let f=i<.62?"L":i>1.62?"H":"";f&&(t.act="dive"+f+(o>0?"":"M"))}let c=Math.abs(e)-1.25*t.rch;t.dvz=Math.sign(e)*At(c/Math.max(.2,n),-1.2,2.75*t.rch),t.dvx=0,t.busy=1.5,t.dz=Math.sign(e),this.ev("dive",t.i)}move(t,e,n){for(let i of this.P){if(i.fool>0&&(i.fool-=t,i.wx=i.fx,i.wz=i.fz,i.want=0),i.ux=i.wx,i.uz=i.wz,this.anim1(i,t),e&&(i.wx=i.vx*.9,i.wz=i.vz*.9),n&&i.i===this.taker){i.vx=i.vz=0;continue}if(this.own===i.i&&!this.hands&&!i.kick&&this.ph==="play"&&!e){let a=this.b,o=a.x+a.vx*.12-i.x,l=a.z+a.vz*.12-i.z,c=H(o,l),f=H(i.wx||0,i.wz||0);if(c>.72){let h=Math.max(5.2,f),u=Math.min(1,(c-.72)*2.2)*(i.tc&&H((i.wx||0)-i.tc.wx,(i.wz||0)-i.tc.wz)<1.5?.3:.85);i.wx=(i.wx||0)*(1-u)+o/c*h*u,i.wz=(i.wz||0)*(1-u)+l/c*h*u}}if(i.sk){let a=i.sk;if(this.own!==i.i||e)i.sk=null;else{a.t+=t;let o=Math.min(1,a.t/a.T),l=o*o*(3-2*o);if(a.f){let c=o<a.m?0:(o-a.m)/(1-a.m),f=o<a.m?o/a.m:1,h=1-(1-a.sl)*Math.sin(Math.min(1,f)*Math.PI*.5)*(1-c);i.vx=a.vx*h*(1-c)+a.ex*c,i.vz=a.vz*h*(1-c)+a.ez*c,i.h=Oe(a.h0-a.sg*.34*Math.sin(Math.min(1,f)*Math.PI)+(a.a-a.h0)*c*(2-c)),this.integ(i,t),o>=1&&(i.sk=null,i.tc=null,i.act="",i.at=0);continue}i.vx=a.vx+(a.ex-a.vx)*o+a.px/a.T,i.vz=a.vz+(a.ez-a.vz)*o+a.pz/a.T,i.h=Oe(a.h0+(a.k==="spin"?Math.sign(a.px*Math.cos(a.h0)-a.pz*Math.sin(a.h0))*-6.2832*l:Oe(a.a-a.h0)*l)),this.integ(i,t),o>=1&&(i.sk=null,i.vx=a.ex,i.vz=a.ez,i.act===a.k&&(i.act="",i.at=0));continue}}if(i.act==="slide"){let a=i.at<.75?.982:.86;i.vx*=a,i.vz*=a}else if(i.act==="fall")i.vx*=.93,i.vz*=.93;else if(i.act.startsWith("dive")||i.act==="high")i.vx=i.wx||0,i.vz=i.wz||0;else if(i.wall>0)i.vx=i.vz=0;else if(i.kick&&i.kp&&!n){let a=Math.max(cn,i.kick.t),o=(i.kp[0]-i.x)/a,l=(i.kp[1]-i.z)/a,c=H(o,l)||1,f=Math.min(1,8/c),h=Math.min(1,t*22+(a<.08?1:0));i.vx+=(o*f-i.vx)*h,i.vz+=(l*f-i.vz)*h}else if(i.busy>0&&(i.kick||i.act))i.vx*=.955,i.vz*=.955;else{let a=i.boost>0?1.12:1;n&&this.kind!=="kickoff"?this.accel(i,(i.wx||0)*.5,(i.wz||0)*.5,t):n?i.vx=i.vz=0:this.accel(i,(i.wx||0)*a,(i.wz||0)*a,t)}if(this.integ(i,t),i.k===0){let a=pt-.25;i.x=At(i.x,-a,a)}let r=H(i.vx,i.vz);i.fit=Math.max(.35,i.fit-(e||n?0:t/(2*this.cfg.half)*(.12+r*.066)*(1.3-i.ph*.5))),i.stam=Math.min(1,i.stam+t*(r<5.5?.018+.016*i.fit:-.004)),!(i.act==="slide"||i.act==="fall"||i.act.startsWith("dive"))&&(i.th!==null&&i.th!==void 0&&(r<5.6||i.kick)?this.face(i,i.th,t,8):r>.6&&this.face(i,Math.atan2(i.vx,i.vz),t,11.5-r*.6))}this.apart(),this.bench()}apart(){let t=this.P;for(let e=0;e<22;e++)for(let n=e+1;n<22;n++){let i=t[e],r=t[n],a=r.x-i.x,o=r.z-i.z,l=a*a+o*o;if(l>.42||l<1e-6||i.act==="slide"||r.act==="slide"||i.act==="fall"||r.act==="fall"||i.wall>0&&r.wall>0)continue;let c=Math.sqrt(l),f=(.65-c)*.5,h=i.i===this.own?.35:.5;i.x-=a/c*f*h*2,i.z-=o/c*f*h*2,r.x+=a/c*f*(1-h)*2,r.z+=o/c*f*(1-h)*2}}touch(t){let e=this.b,n=H(t.ux||0,t.uz||0),i=H(t.vx,t.vz),r=Math.max(0,H(e.vx,e.vz)-i-7),a=n>6||i>6.4;t.gp===void 0&&(t.gp=.97);let o=Math.abs((t.gp-.97+1.5)%1-.5)<.25?0:1,l,c,f,h,u={x:t.x,z:t.z,vx:t.vx,vz:t.vz,ctl:t.ctl};if(n<.6&&i<1.6){l=.2+Math.min(.15,r*.02),c=.6,f=.4,h=o?-.09:.09;let v=Math.round(l/cn);for(let g=0;g<v;g++)this.accel(u,0,0,cn),u.x+=u.vx*cn,u.z+=u.vz*cn;u.h=t.th!==null&&t.th!==void 0?t.th:t.h}else{let v=Da(Math.max(i,n*.75));t.gp=o?.46:.97;let g=a?1-o:o,p=((g?.46:.97)-t.gp+1)%1;p<.3&&(p+=1),a&&(p+=1),l=p/v,c=a?.36:.42,f=(a?.44+(1-t.dr)*.3:.38+(1-t.dr)*.1)+Math.min(.45,r*.04),h=g?-.1:.1;let _=Math.round(l/cn);for(let y=0;y<_;y++)this.accel(u,t.ux||0,t.uz||0,cn),u.x+=u.vx*cn,u.z+=u.vz*cn;u.h=H(u.vx,u.vz)>.5?Math.atan2(u.vx,u.vz):Math.atan2(t.ux,t.uz)}let d=Math.sin(u.h),m=Math.cos(u.h);t.tc={t:0,T:l,f:c,x0:e.x,z0:e.z,x1:u.x+d*f+m*h,z1:u.z+m*f-d*h,wx:t.ux||0,wz:t.uz||0,spr:a},l>.3&&(e.y=Math.max(e.y,tn+.012),e.vy=a?1.3:.75)}dribble(t,e){if(t.sk&&t.sk.f){let a=this.b,o=t.sk,l=Math.min(1,o.t/o.T),c=l<o.m?0:(l-o.m)/(1-o.m),f=Math.min(1,l/o.m*1.1),h=o.h0+(o.a-o.h0)*Math.min(1,c*1.7),u=.48+.16*c,d=f*f*(3-2*f),m=t.x+o.ox*(1-d)+Math.sin(h)*u*d,v=t.z+o.oz*(1-d)+Math.cos(h)*u*d;a.vx=(m-a.x)/e,a.vz=(v-a.z)/e,a.x=m,a.z=v,a.y=tn,a.vy=0;return}let n=this.b,i=t.tc;if(t.gp=((t.gp===void 0?.97:t.gp)+e*Da(H(t.vx,t.vz)))%1,!i||t.kick&&!i.k)if(t.kick){let a=Math.max(.05,t.kick.t),o=t.th===null||t.th===void 0?t.h:t.th,l=(1-Math.pow(.955,a*60))/2.76;i=t.tc={k:1,t:0,T:a,f:0,x0:n.x,z0:n.z,x1:t.kp?t.kp[2]:t.x+t.vx*l+Math.sin(o)*.46,z1:t.kp?t.kp[3]:t.z+t.vz*l+Math.cos(o)*.46}}else this.touch(t),i=t.tc;!t.kick&&i.k&&(this.touch(t),i=t.tc);let r=H(n.x-t.x,n.z-t.z);if(!i.k&&!t.sk&&i.t>.08&&r<(i.spr?1.12:.95)){let a=t.ux||0,o=t.uz||0,l=H(i.wx,i.wz),c=H(a,o);(Math.abs(c-l)>1.8||c>.6&&l>.6&&Math.abs(Oe(Math.atan2(a,o)-Math.atan2(i.wx,i.wz)))>.4)&&(this.touch(t),i=t.tc)}if(!i.k&&i.t>=i.T&&r<.74&&(H(t.vx,t.vz)<.4&&H(t.ux||0,t.uz||0)<.3&&Math.abs(Oe(Math.atan2(n.x-t.x,n.z-t.z)-t.h))<.6?n.vx=n.vz=0:(this.touch(t),i=t.tc)),i.t<i.T){i.t+=e;let a=Math.min(1,i.t/i.T),o=(1+i.f)*a-i.f*a*a,l=i.x0+(i.x1-i.x0)*o,c=i.z0+(i.z1-i.z0)*o;n.vx=(l-n.x)/e,n.vz=(c-n.z)/e,n.x=l,n.z=c}else if(!i.k&&H(n.vx,n.vz)>.05){let a=n.y;n.vy=0,ks(n,e),n.y=a}n.y>tn+.01?(n.vy-=9.81*e,n.y+=n.vy*e,n.y<tn+.011&&(n.vy=n.vy<-.7?-n.vy*.5:0,n.y=n.vy?tn+.012:tn)):(n.y=tn,n.vy=0),r>1.9&&(this.own=-1,t.tc=null)}ballTick(t,e){let n=this.b,i=n.x,r=this.own>=0?this.P[this.own]:null;if(r&&!e){if(this.hands){n.x=r.x+Math.sin(r.h)*.34,n.z=r.z+Math.cos(r.h)*.34,n.y=1.08,n.vx=r.vx,n.vz=r.vz,n.vy=0;return}if(this.dribble(r,t),this.own<0)return}else{let c=ks(n,t);c>2&&this.ev("bounce",Math.round(c))}if(this.path.length&&this.own<0&&!e){let c=this.path[0]}let a=Math.abs(n.x),o=Math.abs(n.z),l=Math.sign(n.x);if(a>pt-.5&&a<pt+.4&&!this.inNet){let c=(h,u,d,m)=>{let v=n.vx*h+n.vy*u+n.vz*d;n.x+=h*m,n.y+=u*m,n.z+=d*m,v<0&&(n.vx-=1.62*v*h,n.vy-=1.62*v*u,n.vz-=1.62*v*d,v<-3&&this.ev("post",0),this.pathT=-1,this.shot&&this.ph==="play"&&(this.ev("ooh",1),this.shot.done=!0))},f=.06+tn;if(n.y<2.55){let h=n.x-l*(pt+.06),u=o-3.72,d=H(h,u);d<f&&d>1e-4&&c(h/d,0,u/d*Math.sign(n.z),f-d)}if(o<3.78){let h=n.x-l*(pt+.06),u=n.y-2.5,d=H(h,u);d<f&&d>1e-4&&c(h/d,u/d,0,f-d)}}if(this.inNet){let c=n.x*this.inNet;c>pt+1.72&&(n.x=this.inNet*(pt+1.72),n.vx*=-.12,n.vz*=.5),c<pt+.2&&(n.x=this.inNet*(pt+.2),n.vx=Math.abs(n.vx)*.2*this.inNet),Math.abs(n.z)>3.5&&(n.z=Math.sign(n.z)*3.5,n.vz*=-.15),n.y>2.3&&(n.y=2.3,n.vy*=-.1),n.vx*=.985,n.vz*=.985;return}if(!e&&this.ph==="play")if(a>pt+tn){if(o<si&&n.y<Pr){this.goal(l);return}let c=this.dir[0]===l?0:1;if(this.shot&&this.shot.team===c&&o<9&&n.y<6&&this.ev("ooh",0),this.pens){this.penEnd(!1);return}let f=Math.sign(n.z)||1;this.ev("out",0),this.shot&&this.shot.team===c&&this.human(this.shot.by)&&this.shot.why&&this.ev("why",this.shot.why),this.kind="x",this.last===c?this.dead("goalkick",1-c,l*(pt-5.5),f*5):(this.stats[c].corners++,this.dead("corner",c,l*(pt-.3),f*(Ue-.3)))}else o>Ue+tn&&(this.ev("out",0),this.dead("throw",1-this.last,At(n.x,-pt+1,pt-1),Math.sign(n.z)*(Ue+.1),.95))}goal(t){let e=this.dir[0]===t?0:1;if(this.inNet=t,this.ev("net",0),this.tr){this.tr.goal=!0,this.own=-1,this.ev("ooh",0);return}if(this.pens){this.penEnd(!0);return}this.score[e]++;let n=this.lastP;this.shot&&this.shot.team===e&&(n=this.shot.by),this.og=this.P[n].team!==e,this.scorer=this.og?e*11+9:n,this.scorT=e,this.assist=-1,!this.og&&this.asst&&this.asst[0]===n&&this.t-this.asst[2]<9&&(this.assist=this.asst[1]),this.goals.push([e,n,this.min(),this.og?1:0,this.assist,this.P[n].who]),this.stats[e].on<this.score[e]&&this.stats[e].on++,this.cel=Math.floor(this.r()*4),this.ph="goal",this.pt=0,this.own=-1,this.ev("goal",e);for(let i of this.P)i.kick=null,i.buf=null}min(){return Math.min(90,Math.floor(Math.min(this.clock,this.cfg.half*(this.halfN+1))/this.cfg.half*45)+1)}gainBall(t,e){let n=this.b,i=this.lastK;if(this.off&&this.off.includes(t.i)){this.off=null,this.ev("offside",t.i),this.dead("free",1-t.team,At(t.x,-pt+1,pt-1),At(t.z,-Ue+1,Ue-1),1.7);return}if(this.off=null,i&&!i.done&&i.team===t.team&&i.by!==t.i){this.stats[t.team].ok++,this.asst=[t.i,i.by,this.t];let r=this.human(i.by)||this.H.find(o=>o.team===t.team&&o.last===i.by),a=this.human(t.i);if(this.H.length>1&&this.H[0].team===this.H[1].team&&this.passBy!==void 0){let o=this.H.find(l=>l.id===this.passBy);o&&a&&a!==o&&(this.duo=Math.min(1,this.duo+.25),this.duo>=1&&(this.duoOn=!0),this.ev("duo+",0))}}i&&(i.done=!0);{let r=H(n.vx-t.vx,n.vz-t.vz)+Math.max(0,n.y-.5)*5+(t.stam<.2?2:0),a=12.5+(t.dr*.6+t.pa*.4)*9.5-(t.act?2:0);if(t.k&&!e&&!this.tr&&r>a&&!(t.buf&&this.t-t.buf.at<.9)){let o=r-a,l=H(n.vx,n.vz)||1,c=Math.atan2(n.vx/l+(t.vx||0)*.2,n.vz/l+(t.vz||0)*.2),f=2.4+o*.45;n.vx=Math.sin(c)*f+t.vx*.4,n.vz=Math.cos(c)*f+t.vz*.4,n.vy=0,n.cur=0,this.own=-1,this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.rcv=t.i,t.noball=.16,this.pathT=-1,this.poss=t.team,t.buf=null,t.act||(t.act="trap",t.at=0),this.heavy=(this.heavy||0)+1;return}}if(this.own=t.i,this.hands=!1,this.last=t.team,this.lastP=t.i,this.shot=null,this.rcv=-1,t.gain=this.t,t.tc=null,t.nx=.16,t.k&&!t.act&&H(n.vx,n.vz)>5&&H(t.vx,t.vz)<5.5&&(t.act="trap",t.at=0),this.poss!==t.team&&(this.duo=Math.max(0,this.duo-(this.duo<1?.12:0))),this.poss=t.team,t.buf&&this.t-t.buf.at<.9&&t.buf.h.c===t.i){let r=t.buf,a=r.h;t.buf=null;let o=a.x,l=a.z;H(a.x,a.z)<.2&&(a.x=r.x,a.z=r.z),this.humanKick(a,t,r.t,r.pw),a.x=o,a.z=l}else t.buf=null}contacts(t){if(this.ph!=="play")return;let e=this.b,n=this.P;for(let o of n)if(o.act==="slide"&&o.at>.08&&o.at<.72){let l=o.x+Math.sin(o.h)*.85,c=o.z+Math.cos(o.h)*.85,f=this.own>=0?n[this.own]:null;if(!o.sl.hit&&e.y<.6&&!this.hands&&H(e.x-l,e.z-c)<.8){o.sl.hit=!0,this.stats[o.team].tackles++;let h=o.h+(this.r()-.5)*.9,u=5+this.r()*4;this.own=-1,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,e.vx=Math.sin(h)*u,e.vz=Math.cos(h)*u,e.vy=.8,this.pathT=-1,o.noball=.5,this.ev("tackle",o.i),f&&(f.noball=.6,H(f.x-o.x,f.z-o.z)<1.5&&this.r()<.7&&(f.act="fall",f.at=0,f.busy=1.7))}for(let h of n)if(h.team!==o.team&&h.act!=="fall"&&h.act!=="jump"&&!o.sl.foul&&H(h.x-l,h.z-c)<.55){if(o.sl.hit){this.r()<.3&&(h.act="fall",h.at=0,h.busy=1.6),o.sl.foul=!0;continue}o.sl.foul=!0;let u=Math.abs(Oe(Math.atan2(o.x-h.x,o.z-h.z)-h.h));h.act="fall",h.at=0,h.busy=1.7,this.foul(o,h,.34+(u>2.1?.34:0)+Math.max(0,H(o.vx,o.vz)-7)*.1+At(H(h.x-e.x,h.z-e.z)-1,0,1.5)*.2);return}}if(this.own>=0){let o=n[this.own];if(this.hands||this.bodies(o,t))return;for(let l of n){if(l.team===o.team||l.busy>0||l.cool>0||l.act==="fall"||l.act==="slide")continue;let c=H(l.x-e.x,l.z-e.z),f=H(o.x-e.x,o.z-e.z),h=this.human(l.i);if(!(l.want||h&&c<.75||l.k===0)||c>(l.k===0?1.3:.98))continue;let d=Math.abs(Oe(Math.atan2(l.x-o.x,l.z-o.z)-o.h)),m=this.aiTeam(l.team)?this.diff(l.team).tackle:this.aiTeam(o.team)?.72:.62,v=this.human(o.i),g=this.aiTeam(l.team),p=(f-c)*1.1-.26+(d<1.1?.24:d<2?.02:-.5)+At(l.tk-.62,-.5,.4)*.5-(o.dr-.65)*.35+(m-.5)*.75+(H(o.vx,o.vz)>6?.06:0)-(v&&g?(1-this.diff(l.team).steal)*.5:0)+(this.r()-.5)*.16-(o.sk?.34:0),_=p>0;if(l.k===0)_=this.r()<.5/(g?this.diff(l.team).gk:1);else if(!_){let y=H(l.x-o.x,l.z-o.z);if(d>1.75&&y<.95&&(l.lunge>0?p<-.15:this.r()<.1*(1.4-l.tk))){o.act="fall",o.at=0,o.busy=1.6,this.foul(l,o,.3+(d>2.4?.15:0));return}if(l.lunge>0)l.lunge=0;else{l.cool=d>1.75?.55:p<-.2&&m>.3?.16:.8;continue}}if(_){if(this.stats[l.team].tackles++,this.ev("tackle",l.i),l.k===0&&this.keepBox(l)){this.catchBall(l);return}if(o.noball=.75,o.busy=.22,o.kick=null,this.lastK=null,this.off=null,l.act=l.act||"trap",l.at=0,c<.62)this.gainBall(l,!0),l.nx=.4;else{let y=l.h+(this.r()-.5)*.5;this.own=-1,this.last=l.team,this.lastP=l.i,e.vx=Math.sin(y)*4,e.vz=Math.cos(y)*4,this.rcv=l.i,this.lastK=null,this.pathT=-1}l.cool=.5;return}l.cool=this.aiTeam(l.team)?1.15+(1-m)*.8:.8}return}let i=H(e.vx,e.vy,e.vz),r=null,a=9;for(let o of n){if(o.noball>0||o.act==="fall"||o.act==="slide"||this.ph!=="play")continue;let l=H(o.x-e.x,o.z-e.z);if(o.k===0){if(this.save(o,l,i))return;continue}if(o.busy>0)continue;let c=o.i===this.rcv?.74:this.lastK&&!this.lastK.done&&this.last!==o.team?.56:.66;if(!(l>c+.2)){if(e.y<1.25&&l<c){if(this.last===o.team&&l>.5&&(e.vx-o.vx)*(o.x-e.x)+(e.vz-o.vz)*(o.z-e.z)>l*1.2&&!this.P.some(f=>f.team!==o.team&&H(f.x-e.x,f.z-e.z)<1.5))continue;l<a&&(a=l,r=o)}else if(e.y>=1.25&&e.y<2.6*o.jm&&!o.act&&l<.95){let f=9;for(let d of n)d.team!==o.team&&d.act!=="fall"&&(f=Math.min(f,H(d.x-o.x,d.z-o.z)));let h=o.x*this.dir[o.team];if(h>36&&Math.abs(o.z)<11&&(!this.human(o.i)||o.buf)||f<1.9||o.buf||h<-36&&e.vx*this.dir[o.team]<0){this.header(o);return}if(e.y<1.75&&l<.7){e.vx*=.2,e.vz*=.2,e.vy=Math.min(e.vy,-.5),this.ev("touch",o.i),this.gainBall(o);return}}}}if(r){let o=r,l=this.shot,c=this.last===o.team;if(i>19&&!(o.i===this.rcv&&c)){a<.5&&(!l||this.r()<.8)&&(e.vx*=-.25+(this.r()-.5)*.3,e.vz=e.vz*.3+(this.r()-.5)*7,e.vy=1+this.r()*3,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,l&&(l.done=!0,this.shot=null),this.pathT=-1,o.noball=.3,this.ev("block",o.i));return}if(!c&&this.lastK&&!this.lastK.done&&i>16.5){a<.45&&(e.vx=e.vx*.22+o.vx*.6,e.vz=e.vz*.22+o.vz*.6,this.last=o.team,this.lastP=o.i,this.lastK=null,this.off=null,o.noball=.12,this.rcv=-1,this.pathT=-1,this.ev("block",o.i));return}this.ev("touch",o.i),this.gainBall(o)}}bodies(t,e){let n=this.b,i=this.P,r=!1;for(let a of i){if(a.team===t.team||a.k===0||a.fool>0||a.act==="fall"||a.act==="slide"||a.act==="jump")continue;let o=a.x-t.x,l=a.z-t.z,c=H(o,l);if(c>.98||c<.01)continue;let f=o/c,h=l/c,u=Math.abs(Oe(Math.atan2(o,l)-t.h)),d=(t.vx-a.vx)*f+(t.vz-a.vz)*h,m=H(a.x-n.x,a.z-n.z),v=H(t.x-n.x,t.z-n.z),g=u>2.15,p=Math.max(0,-(a.vx*f+a.vz*h));if(t.k&&c<.8&&m>.62&&m>v-.1&&(g?d>3.3&&p>4.6:d>6&&p>4.4&&p>d*.5))return t.act="fall",t.at=0,t.busy=1.6,this.foul(a,t,Math.min(.95,g?.3+(d-3.3)*.13:.42+(d-6)*.14)),!0;if(u<.55||!t.k)continue;r=!0;let _=this.human(a.i),y=this.human(t.i),M=(w,I)=>w&&H(w.x,w.z)>.3?Math.max(0,(w.x*f+w.z*h)*I)*.35:0,R=a.ph+a.stam*.2+M(_,-1)+(g?-.25:0),S=t.ph+t.stam*.2+M(y,1),x=R-S;t.bal-=e*At(1.9+x*3+Math.max(0,d)*.35,.15,4.5);let b=e*7*At(.6+x,.1,1.3),C=e*7*At(.6-x,.1,1.3);if(t.vx-=f*b,t.vz-=h*b,a.vx+=f*C,a.vz+=h*C,t.bal<=0)return t.bal=.7,t.busy=Math.max(t.busy,.28),t.noball=.5,t.kick=null,t.tc=null,this.own=-1,this.lastK=null,this.off=null,n.vx=t.vx*.7+f*.6,n.vz=t.vz*.7+h*.6,this.last=t.team,this.lastP=t.i,this.rcv=-1,this.pathT=-1,this.stats[a.team].tackles++,this.ev("duel",a.i),a.cool=0,!0}return r||(t.bal=Math.min(1,t.bal+e*.7)),!1}keepBox(t){let e=-this.dir[t.team]*pt;return Math.abs(t.x-e)<16.5&&Math.abs(t.z)<20}catchBall(t){if(this.gainBall(t),this.ph!=="play")return;this.hands=!0,t.act||(t.act="gkcatch",t.at=.1),t.kick=null,t.gain=this.t;let e=this.H.filter(n=>n.team===t.team);e.length&&!this.human(t.i)&&(e[0].c=t.i),this.ev("catch",t.i)}save(t,e,n){let i=this.b,r=this.shot,a=this.keepBox(t);if(e>3.2)return!1;let o=(i.x-t.x)*this.dir[t.team],l=o<.34+Math.max(0,-i.vx*this.dir[t.team])*cn;if(r&&r.team!==t.team&&n>7&&i.vx*this.dir[t.team]<0&&!l)return!1;let c=this.lastK&&this.lastK.team===t.team&&this.lastK.to===t.i&&this.lastK.type==="pass";if(t.act.startsWith("dive")||t.act==="high"){let f=t.dz||1,h=!1;if(t.act==="high")h=e<.75&&i.y<2.75;else{let m=1.56*(t.rch||1)*At((t.at-.02)/.36,0,1)*At(1.35-(t.at-.42)*.55,.75,1),v=(i.z-t.z)*f;h=o>-.5&&o<.85&&v>-.45&&v<m+.22&&i.y<2.55&&!(i.y>1.95&&v>1.55*(t.rch||1))&&t.at<1.2}if(!h||t.done===r&&r)return!1;i.x=t.x+this.dir[t.team]*.34,r&&this.stats[t.team].saves++;let u=n<11+t.rf*6&&Math.abs(i.z-t.z)<1.5||t.act==="high"&&n<18+t.rf*5;if(r&&(t.done=r),u&&a)return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0;let d=this.dir[t.team];return i.vx=d*(Math.abs(i.z)>2.1?-4:3.5),i.vz=(t.dz||Math.sign(i.z)||1)*(5+n*.14),i.vy=1.6+i.y*.9,i.cur=0,this.last=t.team,this.lastP=t.i,this.lastK=null,this.off=null,this.shot=null,this.rcv=-1,t.noball=.7,this.pathT=-1,this.ev("save",t.i),this.ev("ooh",1),this.pens&&this.penEnd(!1),!0}if(t.noball>0||t.act==="fall"||e>(r&&r.d0<12&&i.y<1.7?.85+.3*t.rf:n>14?.8:1.05)||i.y>2.5)return!1;if(c||!a)return i.y<1&&this.gainBall(t),!0;if(r&&this.stats[t.team].saves++,n>21+t.rf*7||n>14&&e>.75){t.act||(t.act="gkcatch",t.at=0);{let f=Math.sign(i.z-t.z)||1;i.vx=this.dir[t.team]*3.5,i.vz=f*7.5,i.vy=2.2}return this.last=t.team,this.lastP=t.i,this.lastK=null,this.shot=null,this.off=null,t.noball=.4,this.pathT=-1,this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}return this.catchBall(t),r&&this.ev("save",t.i),this.pens&&this.penEnd(!1),!0}header(t){let e=this.b,n=this.P,i=t,r=-1;for(let p of n)if(p.k&&p.noball<=0&&p.busy<=0&&!p.act&&H(p.x-e.x,p.z-e.z)<1.15){let _=p.jm+this.r()*.7+(p.star?.15:0)-H(p.x-e.x,p.z-e.z)*.4;_>r&&(r=_,i=p)}t=i,t.act="jump",t.at=.42,t.nod=1;let a=this.dir[t.team],o=t.x*a,l=H(pt-o,t.z);this.ev("head",t.i);let c=this.human(t.i),f=t.buf?"SFH".includes(t.buf.t):!0;if(this.off&&this.off.includes(t.i)){this.gainBall(t);return}if(this.lastK&&!this.lastK.done&&this.lastK.team===t.team&&(this.stats[t.team].ok++,this.asst=[t.i,this.lastK.by,this.t]),l<15&&Math.abs(t.z)<12&&f){let p=c&&H(c.x,c.z)>.3?At(c.z*1.2,-1,1):null;this.shoot(t,p,.4,!0),t.buf=null;return}let h=null,u=1e9,d=c&&H(c.x,c.z)>.3?Math.atan2(c.x,c.z):o<-25?Math.atan2(a,Math.sign(t.z)*.5):null;for(let p of n)if(p.team===t.team&&p!==t&&p.k){let _=H(p.x-t.x,p.z-t.z);if(_<4||_>18)continue;let y=d===null?0:Math.abs(Oe(Math.atan2(p.x-t.x,p.z-t.z)-d)),M=_*.2+y*6-(p.x-t.x)*a*.1;M<u&&(u=M,h=p)}let m,v;if(h&&!(o<-34))m=h.x+h.vx*.5,v=h.z+h.vz*.5;else{let p=d===null?Math.atan2(a,0):d;m=t.x+Math.sin(p)*14,v=t.z+Math.cos(p)*14,h=null}let g=H(m-e.x,v-e.z);this.launch(t,Ai(e,m+this.err(t,3),.2,v+this.err(t,3),.45+g*.035),"head",h?h.i:-1),this.rx=m,this.rz=v,t.busy=.4,t.buf=null}foul(t,e,n=.4){let i=this.dir[e.team],r=e.x*i,a=r>pt-16.5&&Math.abs(e.z)<20.16;this.stats[t.team].fouls++,t.fc++,this.ev("foul",t.i);let o=0;for(let h of this.P)h.team===t.team&&h!==t&&h.k&&!h.out&&h.x*i>r+.5&&Math.abs(h.z-e.z*.6)<18&&o++;let l=!o&&r>20&&Math.abs(e.z)<16&&Math.abs(e.z)<20&&this.own===e.i,c=!l&&o<2&&r>10&&this.own===e.i,f=n>1.12||l&&!a&&t.k&&r>27?"red":n+(t.fc>3?.3:0)+(c?.15:0)+(l?.5:0)>.7?"yellow":"";f==="yellow"&&t.yel?f="red2":f==="yellow"&&(t.yel=1),t.k===0&&f!=="yellow"&&(f=""),f&&this.ev(f,t.i),f.startsWith("red")&&(this.gone=t.i,this.reds[t.team]++),a?(this.ev("pen",e.team),this.dead("penalty",e.team,i*(pt-11),0,f?3.4:2.4)):this.dead("free",e.team,At(e.x,-pt+2,pt-2),At(e.z,-Ue+1,Ue-1),f?3.2:2.1)}setTick(t){let e=this.P[this.taker],n=this.b,i=this.kind,r=this.dir[e.team];for(let l of this.H){for(let c of l.q)l.c===e.i?!"WLKG".includes(c[1])&&!e.kick&&this.takeSet(e,l,"FH".includes(c[1])?"S":"OU".includes(c[1])?"P":c[1],"OU".includes(c[1])?Math.max(.6,c[2]||0):c[2]||0):i==="penalty"&&l.c===(1-e.team)*11?this.keep=Math.sign(l.z)||(this.r()<.5?-1:1):c[1]==="W"&&l.team!==e.team&&(l.c=this.nextFree(l));l.q.length=0,i==="penalty"&&l.team!==e.team&&l.c===(1-e.team)*11&&(l.kz=l.z)}i==="throw"&&(n.x=e.x+Math.sin(e.h)*.1,n.z=e.z+Math.cos(e.h)*.1,n.y=2.05,e.act="throwin",e.kick||(e.at=0));let a=this.human(e.i);if(a&&i!=="kickoff"&&!e.kick&&H(a.x,a.z)>.3&&i!=="penalty"){let l=Math.atan2(a.x,a.z);if(i==="throw"){let c=n.z>0?Math.PI:0;l=c+At(Oe(l-c),-1.2,1.2)}this.face(e,l,t,4),(i==="free"||i==="goalkick")&&(e.x=n.x-Math.sin(e.h)*1.8,e.z=n.z-Math.cos(e.h)*1.8)}let o=a?i==="penalty"?12:9:i==="kickoff"?1:i==="penalty"?2.2:1.3;if(!e.kick&&this.kt>o&&this.takeSet(e,null,"P",.3),e.kick){if(e.at+=t,e.kick.t-=t,i!=="throw"&&e.kick.run){let l=e.kick.run,c=At(1-e.kick.t/l,0,1),f=e.kick.ox,h=e.kick.oz,u=e.kick.a,d=lc[e.kick.act]||[0,.45],m=e.foot<0?1:-1,v=n.x-Math.sin(u)*d[1]-Math.cos(u)*d[0]*m,g=n.z-Math.cos(u)*d[1]+Math.sin(u)*d[0]*m;e.vx=(v-f)/l,e.vz=(g-h)/l,e.x=f+(v-f)*c,e.z=h+(g-h)*c,e.h=u,e.kick.t<Ir[e.kick.act]&&!e.act&&(e.act=e.kick.act+(e.foot<0?"M":""),e.at=Ir[e.kick.act]-e.kick.t)}if(e.kick.t<=0){let l=e.kick.fn;e.kick=null,this.ph="play",this.pt=0,this.kind0=i,this.own=e.i,this.mk=0,e.busy=.3,e.wx=e.wz=0,l(),i!=="penalty"&&(this.kind="open")}}}nextFree(t){let e=this.b;return this.P.filter(i=>i.team===t.team&&i.k&&!this.human(i.i)).sort((i,r)=>H(i.x-e.x,i.z-e.z)-H(r.x-e.x,r.z-e.z))[0].i}takeSet(t,e,n,i){let r=this.kind,a=this.b,o=this.dir[t.team],l=e?H(e.x,e.z):0,c=l>.25?Math.atan2(e.x,e.z):t.h,f="pass",h,u=c,d=0;this.passBy=e?e.id:void 0;let m=(g,p)=>this.pick(t,c,g,p),v=()=>{let g=null,p=1e9;for(let _ of this.P)if(_.team===t.team&&_!==t&&_.k){let y=9;for(let S of this.P)S.team!==t.team&&(y=Math.min(y,H(S.x-_.x,S.z-_.z)));let M=H(_.x-t.x,_.z-t.z);if(M<4)continue;let R=M-y*2.2-(_.x-t.x)*o*.15+(this.human(_.i)?-2:0);R<p&&(p=R,g=_)}return g};if(r==="kickoff"){let g=this.P[t.team*11+(this.H.filter(_=>_.team===t.team).length>1?8:10)];g.out&&(g=v());let p=e&&l>.3&&m(12)||g;u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,8)}else if(r==="throw"){let g=(e&&l>.3?m(8+i*18):null)||v(),p=g?g.x+g.vx*.5:t.x+o*8,_=g?g.z+g.vz*.5:t.z*.7;t.h=Math.atan2(p-t.x,_-t.z),t.at=0,t.kick={t:Ir.throwin,fn:()=>{let y=Math.min(26,H(p-a.x,_-a.z));this.launch(t,Ai(a,p,.35,_,.45+y*.035),"throw",g?g.i:-1),this.rx=p,this.rz=_}},t.act="throwin";return}else if(r==="penalty"){let g=!e,p=g?(this.r()<.5?-1:1)*(.55+this.r()*.45):l>.2?At(e.z*1.25,-1,1):0,_=g?.3+this.r()*.4:i;f="shot",u=Math.atan2(o*11,p*2.4),h=()=>this.penShot(t,p,_,g)}else if(r==="corner"){f="drive";let p=e&&l>.3&&n==="P"&&i<.15?v():null;if(p)u=Math.atan2(p.x-a.x,p.z-a.z),h=()=>this.rollTo(t,p.x,p.z,p.i,8),f="pass";else{let _=e&&l>.3?At(-Math.sign(a.z)*0+e.z*6,-7,7):(this.r()-.5)*9,y=this.P.filter(x=>x.team===t.team&&x!==t&&x.x*o>33&&Math.abs(x.z)<12).sort((x,b)=>Math.abs(x.z-_)-Math.abs(b.z-_)),M=y[0],R=o*(pt-6.5-this.r()*3),S=M?M.z*.8:_;u=Math.atan2(R-a.x,S-a.z),h=()=>{let x=H(R-a.x,S-a.z),b=this.err(t,2);this.launch(t,Ai(a,R+b,1.8,S+b,.65+x*.028,Math.sign(a.z)*o*.12),"cross",M?M.i:-1),this.rx=R,this.rz=S,M&&(M.run=1)}}}else{let g=H(o*pt-a.x,a.z);if(e&&n==="S"&&g<36||!e&&r==="free"&&g<27&&this.r()<.75){f="shot",u=Math.atan2(o*pt-a.x,-a.z);let _=e&&l>.25?At(e.z*1.25,-1,1):null,y=e?i:.5+this.r()*.2;h=()=>{this.own=t.i,this.freeShot(t,_,y)}}else{let _=r==="goalkick"?e?i>.3:this.r()<.5:i>.5,y=(e&&l>.3?m(10+i*34,_):null)||_&&this.P.filter(M=>M.team===t.team&&[9,6,7,5].includes(M.k)&&!M.out)[Math.floor(this.r()*3)]||v();f=_?"drive":"pass",u=Math.atan2(y.x-a.x,y.z-a.z),h=()=>{if(_){let M=H(y.x-a.x,y.z-a.z);this.launch(t,Ai(a,y.x,.3,y.z,.62+M*.032),"loft",y.i)}else this.rollTo(t,y.x,y.z,y.i,8);this.rx=y.x,this.rz=y.z}}}d=r==="kickoff"?.32:r==="penalty"?.85:.62,t.act="",t.kick={t:d,run:d,act:f,fn:h,ox:t.x,oz:t.z,a:u}}freeShot(t,e,n){let i=this.b,r=this.dir[t.team],a=this.P[(1-t.team)*11];e===null&&(e=i.z>0?-.8:.8);let o=this.aiTeam(t.team),l=(o?this.diff(t.team).shot:.9)*(1.6-t.sh),c=()=>(this.r()+this.r()+this.r()-1.5)/1.5,f=H(r*pt-i.x,i.z),h=e*(si-.55)+c()*1.1*l*f/22,u=1+n*1.35+c()*.55*l*f/22+Math.max(0,n-.85)*6,d=this.duoOn&&!o&&this.duo>=1,m=f/(20+n*5)+.12,v=Ai(i,r*pt,u,h,m,(h>0?1:-1)*r*.42);this.stats[t.team].shots++,this.launch(t,v,"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:h,y:u,on:Math.abs(h)<si&&u<Pr,duo:d,done:!1,d0:f,scr:1},this.shot.on&&this.stats[t.team].on++}penShot(t,e,n,i){let r=this.b,a=this.dir[t.team],o=this.P[(1-t.team)*11],l=()=>(this.r()+this.r()+this.r()-1.5)/1.5,c=(i?this.diff(t.team).shot:.85)*(1.6-t.sh),f=e*(si-.5)+l()*.55*c*(1+n),h=.25+n*1.55+l()*.35*c+Math.max(0,n-.8)*7,u=19+n*9;this.launch(t,Ai(r,a*pt,Math.max(.12,h),f,H(a*pt-r.x,f-r.z)/u),"shot",-1),this.shot={t:0,team:t.team,by:t.i,z:f,y:h,on:Math.abs(f)<si&&h<Pr,done:!1,react:9,e:0},this.pens||(this.stats[t.team].shots++,this.shot.on&&this.stats[t.team].on++);let d=this.human(o.i),m=this.keep;if(d&&!m&&(m=Math.abs(d.kz||0)>.3?Math.sign(d.kz):0),!d){let v=this.aiTeam(o.team)?this.diff(o.team).gk:1;m=this.r()<.52/v?Math.sign(f):this.r()<.2?0:-Math.sign(f)}if(o.dvx=o.dvz=0,m){let v=11/u,g=Math.sign(f)===m;this.dive(o,m*(g?Math.max(1.2,Math.min(2.6,Math.abs(f)+(this.r()-.5)*.8)):2.2),Math.max(.3,v),h),o.at=0}this.keep=null}penMove(t){for(let i of this.P)this.anim1(i,i.i===this.taker?0:t),i.i!==this.taker&&(i.vx=i.vz=0);let e=this.P[(1-this.setTeam)*11],n=this.human(e.i);e.z=At(e.z+(n?At(n.z,-1,1)*.9:Math.sin(this.t*2.2)*.5)*t,-1,1),e.vz=0}startPens(){this.pens={s:[[],[]],n:0,turn:this.r()<.5?0:1,order:[0,0],over:0},this.dir=[1,1],this.ev("pens",0),this.ph="wait",this.pt=0,this.nextPen()}nextPen(){let t=this.pens,e=t.turn,n=[9,8,10,6,7,5,4,1,3,2],r=this.H.filter(o=>o.team===e).map(o=>this.capOf(o)),a=[...r,...n.filter(o=>!r.includes(o))].filter(o=>!this.P[e*11+o].out);t.tk=e*11+a[t.order[e]%a.length],this.inNet=0,this.dir=e===0?[1,-1]:[-1,1],e===1&&(this.dir=[-1,1]);for(let o of this.P)o.done=null;this.setup("penalty",e,this.dir[e]*(pt-11),0)}penEnd(t){let e=this.pens;if(!e||e.wait)return;e.wait=2.6,e.res=t,e.s[e.turn].push(t),e.order[e.turn]++,this.ev(t?"pgoal":"pmiss",e.turn);let n=this.P[this.taker];t?(n.act="win",n.at=0):(n.act="sad",n.at=0),this.shot=null}penWatch(t){let e=this.pens;if(!e.wait&&this.pt>3.2&&this.penEnd(!1),e.wait&&(e.wait-=t,e.wait<=0)){e.wait=0;let n=e.s[0],i=e.s[1],r=n.filter(f=>f).length,a=i.filter(f=>f).length,o=Math.max(0,5-n.length),l=Math.max(0,5-i.length),c=r>a+l||a>r+o;if(n.length>=5&&i.length>=5&&(c=n.length===i.length&&r!==a),c){this.finish();return}e.turn=1-e.turn,this.nextPen()}}},Nr=117;function pc(s){let t=new Float32Array(Nr);for(let n=0;n<22;n++){let i=s.P[n],r=n*5;t[r]=i.x,t[r+1]=i.z,t[r+2]=i.h,t[r+3]=Dr.indexOf(i.act),t[r+4]=i.at}let e=110;return t[e]=s.b.x,t[e+1]=s.b.y,t[e+2]=s.b.z,t[e+3]=s.own,t[e+4]=s.hands?1:0,t[e+5]=s.t,t[e+6]=s.own>=0&&!s.hands&&s.P[s.own].gp||0,t}function Hs(s){return{t:s.t,ph:s.ph,pt:s.pt,k:s.kind,tk:s.taker,st:s.setTeam,sc:s.score,cl:s.clock,hn:s.halfN,dir:s.dir,po:s.poss,own:s.own,hands:s.hands,rcv:s.rcv,H:s.H.map(t=>[t.id,t.c,Math.round(s.P[t.c].stam*100),t.aim===void 0?-1:t.aim,t.gz===null||t.gz===void 0?-9:Math.round(t.gz*100)/100,Math.round((t.gs||0)*100)/100,t.auto?1:0]),tg:s.own<0&&s.lastK&&s.rcv>=0&&(s.lastK.type==="loft"||s.lastK.type==="cross")&&s.b.y>.3?[Math.round(s.rx*10)/10,Math.round(s.rz*10)/10,s.lastK.team]:0,ev:s.evs,duo:s.duo,dOn:s.duoOn,dfx:s.duoFx>0,scr:s.scorer,sct:s.scorT,og:s.og,as:s.assist,G:s.goals,S:s.stats,L:{w:s.P.map(t=>t.who),f:s.P.map(t=>Math.round(t.fit*20)*5),y:s.P.map(t=>t.out?2:t.yel?1:0),n:s.subs,u:s.sq.map(t=>t.map(e=>e.used?1:0).join("")),p:s.pend,tac:s.tac,fm:s.frm,r:s.reds},pens:s.pens&&{s:s.pens.s,turn:s.pens.turn,wait:s.pens.wait>0},net:s.inNet||0,bv:[s.b.vx,s.b.vy,s.b.vz]}}var Qu=0,Wc=1,tf=2;var ea=1,ef=2,pr=3,ns=0,mn=1,Ee=2,Ui=0,mr=1,is=2,Xc=3,qc=4,Vo=5;var Ts=100,nf=101,sf=102,rf=103,af=104,of=200,na=201,lf=202,cf=203,$c=204,Yc=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,xf=213,vf=214,uo=0,fo=1,po=2,ir=3,mo=4,go=5,xo=6,vo=7,Kc=0,_f=1,yf=2,gi=0,Zc=1,Jc=2,jc=3,Qc=4,th=5,eh=6,nh=7;var ih=300,Fi=301,ss=302,ia=303,sa=304,vs=1e3,oi=1001,_o=1002,De=1003,Wo=1004;var sh=1005;var en=1006,Mf=1007;var ki=1008;var On=1009,rh=1010,ah=1011,gr=1012,Xo=1013,ti=1014,In=1015,ei=1016,qo=1017,$o=1018,Es=1020,oh=35902,lh=35899,ch=1021,hh=1022,Bn=1023,ci=1026,xi=1027,uh=1028,Yo=1029,rs=1030,Ko=1031;var Zo=1033,ra=33776,aa=33777,oa=33778,la=33779,Jo=35840,jo=35841,Qo=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,ca=37490,al=37491,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,_l=37820,yl=37821,Ml=36492,bl=36494,Sl=36495,wl=36283,Tl=36284,ha=36285,El=36286;var Or=2300,yo=2301,lo=2302,kc=2303,Oc=2400,Bc=2401,Hc=2402;var bf=3200;var fh=0,Sf=1,Oi="",hn="srgb",_s="srgb-linear",Br="linear",Te="srgb";var co=7680;var wf=519,Tf=512,Ef=513,Af=514,dh=515,Rf=516,Cf=517,ph=518,mh=519,gh=35044,Al=35048;var Sn="300 es",Vn=2e3,Hr=2001;function Rp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cp.Float16Array=Float16Array);function Pp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pf(){let s=sr("canvas");return s.style.display="block",s}var Au={},rr=null;function Gr(...s){let t="THREE."+s.shift();rr?rr("log",t,...s):console.log(t,...s)}function If(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=If(s);let t="THREE."+s.shift();if(rr)rr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function qt(...s){s=If(s);let t="THREE."+s.shift();if(rr)rr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function li(...s){let t=s.join(" ");t in Au||(Au[t]=!0,Yt(...s))}function Lf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Df={[uo]:uo,[po]:xo,[mo]:mo,[ir]:go,[fo]:fo,[xo]:po,[vo]:vo,[go]:ir},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Mo=180/Math.PI;function As(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Ip(s,t){return(s%t+t)%t}function gc(s,t,e){return(1-e)*s+e*t}function Rl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Cl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function zf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var Qt=Mh,ui=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],f=n[i+2],h=n[i+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||l!==u||c!==d||f!==m){let g=l*u+c*d+f*m+h*v;g<0&&(u=-u,d=-d,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);p=Math.sin(p*_)/y,o=Math.sin(o*_)/y,l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+v*o}else{l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+v*o;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],f=n[i+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*h+l*d-c*u,t[e+1]=l*m+f*u+c*h-o*d,t[e+2]=c*m+f*d+o*u-l*h,t[e+3]=f*m-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(i/2),h=o(r/2),u=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+i*c-r*l,this._y=i*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-i*o,this._w=a*f-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bh=class bh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),f=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=i+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bh.prototype.isVector3=!0;var G=bh,xc=new G,Ru=new ui,Sh=class Sh{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],y=i[4],M=i[7],R=i[2],S=i[5],x=i[8];return r[0]=a*v+o*_+l*R,r[3]=a*g+o*y+l*S,r[6]=a*p+o*M+l*x,r[1]=c*v+f*_+h*R,r[4]=c*g+f*y+h*S,r[7]=c*p+f*M+h*x,r[2]=u*v+d*_+m*R,r[5]=u*g+d*y+m*S,r[8]=u*p+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,m=e*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(i*c-f*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(f*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var Kt=Sh,vc=new Kt,Cu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let s={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?Br:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_s]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}var me=Lp();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gs,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=sr("canvas")),Gs.width=t.width,Gs.height=t.height;let i=Gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_c(i[a].image)):r.push(_c(i[a]))}else r=_c(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _c(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Np=0,yc=new G,dn=class s extends hi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=oi,i=oi,r=en,a=ki,o=Bn,l=On,c=s.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=As(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ih;dn.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,R=(p+1)/2,S=(f+u)/4,x=(h+v)/4,b=(m+g)/4;return y>M&&y>R?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=x/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=b/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=x/r,i=b/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var Me=wh,So=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Go=class Go{constructor(t,e,n,i,r,a,o,l,c,f,h,u,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,f,h,u,d,m,v,g)}set(t,e,n,i,r,a,o,l,c,f,h,u,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,m=c*f,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,m=o*f,v=o*h;e[0]=l*f,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=v-u*h,e[8]=m*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+m,e[10]=u-v*h}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Up)}lookAt(t,e,n){let i=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),qi.crossVectors(n,zn),qi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),qi.crossVectors(n,zn)),qi.normalize(),Fa.crossVectors(zn,qi),i[0]=qi.x,i[4]=Fa.x,i[8]=zn.x,i[1]=qi.y,i[5]=Fa.y,i[9]=zn.y,i[2]=qi.z,i[6]=Fa.z,i[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],M=n[11],R=n[15],S=i[0],x=i[4],b=i[8],C=i[12],w=i[1],I=i[5],z=i[9],L=i[13],N=i[2],F=i[6],V=i[10],U=i[14],tt=i[3],$=i[7],q=i[11],nt=i[15];return r[0]=a*S+o*w+l*N+c*tt,r[4]=a*x+o*I+l*F+c*$,r[8]=a*b+o*z+l*V+c*q,r[12]=a*C+o*L+l*U+c*nt,r[1]=f*S+h*w+u*N+d*tt,r[5]=f*x+h*I+u*F+d*$,r[9]=f*b+h*z+u*V+d*q,r[13]=f*C+h*L+u*U+d*nt,r[2]=m*S+v*w+g*N+p*tt,r[6]=m*x+v*I+g*F+p*$,r[10]=m*b+v*z+g*V+p*q,r[14]=m*C+v*L+g*U+p*nt,r[3]=_*S+y*w+M*N+R*tt,r[7]=_*x+y*I+M*F+R*$,r[11]=_*b+y*z+M*V+R*q,r[15]=_*C+y*L+M*U+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15],_=l*d-c*u,y=o*d-c*h,M=o*u-l*h,R=a*d-c*f,S=a*u-l*f,x=a*h-o*f;return e*(v*_-g*y+p*M)-n*(m*_-g*R+p*S)+i*(m*y-v*R+p*x)-r*(m*M-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=e*o-n*a,y=e*l-i*a,M=e*c-r*a,R=n*l-i*o,S=n*c-r*o,x=i*c-r*l,b=f*v-h*m,C=f*g-u*m,w=f*p-d*m,I=h*g-u*v,z=h*p-d*v,L=u*p-d*g,N=_*L-y*z+M*I+R*w-S*C+x*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(o*L-l*z+c*I)*F,t[1]=(i*z-n*L-r*I)*F,t[2]=(v*x-g*S+p*R)*F,t[3]=(u*S-h*x-d*R)*F,t[4]=(l*w-a*L-c*C)*F,t[5]=(e*L-i*w+r*C)*F,t[6]=(g*M-m*x-p*y)*F,t[7]=(f*x-u*M+d*y)*F,t[8]=(a*z-o*w+c*b)*F,t[9]=(n*w-e*z-r*b)*F,t[10]=(m*S-v*M+p*_)*F,t[11]=(h*M-f*S-d*_)*F,t[12]=(o*C-a*I-l*b)*F,t[13]=(e*I-n*C+i*b)*F,t[14]=(v*y-m*R-g*_)*F,t[15]=(f*R-h*y+u*_)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,f*o+n,f*l-i*a,0,c*l-i*o,f*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,m=r*h,v=a*f,g=a*h,p=o*h,_=l*c,y=l*f,M=l*h,R=n.x,S=n.y,x=n.z;return i[0]=(1-(v+p))*R,i[1]=(d+M)*R,i[2]=(m-y)*R,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(u+p))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(m+y)*x,i[9]=(g-_)*x,i[10]=(1-(u+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(i[0],i[1],i[2]).length(),o=Vs.set(i[4],i[5],i[6]).length(),l=Vs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,f=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Vn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Vn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Go.prototype.isMatrix4=!0;var qe=Go,Vs=new G,Yn=new qe,zp=new G(0,0,0),Up=new G(1,1,1),qi=new G,Fa=new G,zn=new G,Iu=new qe,Lu=new ui,Zi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,Du=new G,Ws=new ui,Ri=new qe,ka=new G,zr=new G,kp=new G,Op=new ui,Nu=new G(1,0,0),zu=new G(0,1,0),Uu=new G(0,0,1),Fu={type:"added"},Bp={type:"removed"},Xs={type:"childadded",child:null},Mc={type:"childremoved",child:null},bc=!0,Sc=!0,fi=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Zi,n=new ui,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Kt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(zr,ka,this.up):Ri.lookAt(ka,zr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};fi.DEFAULT_UP=new G(0,1,0);var Qn=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function wc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Ip(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return me.workingToColorSpace(Mn.copy(this),t),Math.round(ue(Mn.r*255,0,255))*65536+Math.round(ue(Mn.g*255,0,255))*256+Math.round(ue(Mn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,i=Mn.g,r=Mn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=hn){me.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,i=Mn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(ds),Kn.s===0&&(Kn.h=ds.h),ds.s===0&&(ds.h=Kn.h);let n=gc(Kn.h,ds.h,e),i=gc(Kn.s,ds.s,e),r=gc(Kn.l,ds.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new fe;fe.NAMES=Uf;var Ji=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new G,Ci=new G,Tc=new G,Pi=new G,qs=new G,$s=new G,ku=new G,Ec=new G,Ac=new G,Rc=new G,Cc=new Me,Pc=new Me,Ic=new Me,Xr=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Zn.subVectors(t,e),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Zn.subVectors(i,e),Ci.subVectors(n,e),Tc.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Ci),l=Zn.dot(Tc),c=Ci.dot(Ci),f=Ci.dot(Tc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,n,i){return Zn.subVectors(n,e),Ci.subVectors(t,e),Zn.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Zn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;qs.subVectors(i,n),$s.subVectors(r,n),Ec.subVectors(t,n);let l=qs.dot(Ec),c=$s.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,i);let f=qs.dot(Ac),h=$s.dot(Ac);if(f>=0&&h<=f)return e.copy(i);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(qs,a);Rc.subVectors(t,r);let d=qs.dot(Rc),m=$s.dot(Rc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector($s,o);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return ku.subVectors(r,i),o=(h-f)/(h-f+(d-m)),e.copy(i).addScaledVector(ku,o);let p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(qs,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ur),Ba.subVectors(this.max,Ur),Ys.subVectors(t.a,Ur),Ks.subVectors(t.b,Ur),Zs.subVectors(t.c,Ur),!Lc(Gp,Ys,Ks,Zs,Ba)))return!1;$i.subVectors(Ks,Ys),Yi.subVectors(Zs,Ks),ps.subVectors(Ys,Zs);let e=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-ps.z,ps.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,ps.z,0,-ps.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-ps.y,ps.x,0];return Lc(e,Ys,Ks,Zs,Ba)?(Ha.crossVectors($i,Yi),e=[Ha.x,Ha.y,Ha.z],Lc(e,Ys,Ks,Zs,Ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new G,new G,new G,new G,new G,new G,new G,new G],Jn=new G,Oa=new ji,Ys=new G,Ks=new G,Zs=new G,$i=new G,Yi=new G,ps=new G,Ur=new G,Ba=new G,Ha=new G,ms=new G,Gp=[1,0,0,0,1,0,0,0,1];function Lc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ms.fromArray(s,r);let o=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),f=n.dot(ms);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Je=new G,Ga=new Qt,Vp=0,$e=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.array)}};var qr=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new ji,Fr=new G,Dc=new G,or=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Dc)),this.expandByPoint(Fr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,Gn=new qe,Nc=new fi,Js=new G,Un=new ji,kr=new ji,ri=new G,Va=new G,Wa=new G,Be=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?$r:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,Un.min),Wa.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Va.addVectors(Un.min,kr.min),Wa.addVectors(Un.max,kr.max),Un.expandByPoint(Va),Un.expandByPoint(Wa)):(Un.expandByPoint(kr.min),Un.expandByPoint(kr.max))}Un.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ri.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(t,c),ri.add(Js)),i=Math.max(i,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,l[C]=new G;let f=new G,h=new G,u=new G,d=new Qt,m=new Qt,v=new Qt,g=new G,p=new G;function _(C,w,I){c[C]=c[w]=c[I]=1,f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,I),h.sub(f),u.sub(f),m.sub(d),v.sub(d);let z=1/(m.x*v.y-v.x*m.y);isFinite(z)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(z),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(z),o[C].add(g),o[w].add(g),o[I].add(g),l[C].add(p),l[w].add(p),l[I].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){let I=y[C],z=I.start,L=I.count;for(let N=z,F=Math.min(t.count,z+L);N<F;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new G,R=new G,S=new G,x=new G;function b(C){S.fromBufferAttribute(i,C),x.copy(S);let w=o[C];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),R.crossVectors(x,w);let z=R.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,z)}for(let C=0,w=n.count;C<w;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,h=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new $e(u,f,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ou(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=As()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Rn=new G,Fn=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Cl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.data.array)}},zc=new G,qp=new G,$p=new Kt,jn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=zc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),i=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yp=0,Ms=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=As(),this.name="",this.type="Material",this.blending=mr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Yc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new G,Uc=new G,Xa=new G,qa=new G,To=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),f=Math.abs(1-a*a),h,u,d,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Uc).addScaledVector(Xa,u),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,p=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),R=Math.abs(c),S=Math.abs(f),x,b,C,w,I,z,L,N,F,V,U,tt;if(M>=R&&M>=S?(C=l,z=h,F=m,tt=p,l>=0?(x=c,b=f,w=u,I=d,L=v,N=g,V=_,U=y):(x=f,b=c,w=d,I=u,L=g,N=v,V=y,U=_)):R>=S?(C=c,z=u,F=v,tt=_,c>=0?(x=f,b=l,w=d,I=h,L=g,N=m,V=y,U=p):(x=l,b=f,w=h,I=d,L=m,N=g,V=p,U=y)):(C=f,z=d,F=g,tt=y,f>=0?(x=l,b=c,w=h,I=u,L=m,N=v,V=p,U=_):(x=c,b=l,w=u,I=h,L=v,N=m,V=_,U=p)),C===0)return null;let $=x/C,q=b/C,nt=1/C,lt=w-$*z,Ct=I-q*z,Z=L-$*F,ut=N-q*F,gt=V-$*tt,It=U-q*tt,vt=gt*ut-It*Z,Ht=lt*It-Ct*gt,Ae=Z*Ct-ut*lt;if(i){if(vt<0||Ht<0||Ae<0)return null}else if((vt<0||Ht<0||Ae<0)&&(vt>0||Ht>0||Ae>0))return null;let xt=vt+Ht+Ae;if(xt===0)return null;let Ft=nt*(vt*z+Ht*F+Ae*tt);return(xt>0?Ft<0:Ft>0)?null:this.at(Ft/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new qe,gs=new To,$a=new or,Hu=new G,Ya=new G,Ka=new G,Za=new G,Gu=new G,Vu=new G,Wu=new G,Ja=new Qt,ja=new Qt,Qa=new Qt,Fc=new Me,to=new Me,Xu=new G,eo=new G,de=class extends fi{constructor(t=new Be,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){to.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Fc.fromBufferAttribute(a[c],e),o?to.addScaledVector(Fc,h):to.addScaledVector(Fc.sub(n),h))}n.add(to)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!($a.containsPoint(gs.origin)===!1&&(gs.intersectSphere($a,Hu)===null||gs.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=y;M<R;M+=3){let S=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);i=no(this,p,t,n,c,f,h,S,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);i=no(this,a,t,n,c,f,h,_,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=y;M<R;M+=3){let S=M,x=M+1,b=M+2;i=no(this,p,t,n,c,f,h,S,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,y=g+1,M=g+2;i=no(this,a,t,n,c,f,h,_,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Kp(s,t,e,n,i,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ns,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ya),s.getVertexAttribute("position",l,Ka),s.getVertexAttribute("position",c,Za);let f=Kp(s,t,e,n,Ya,Ka,Za,Xu);if(f){let h=new G;Xr.getBarycoord(Xu,Ya,Ka,Za,h),i&&(s.getVertexAttribute("uv",o,Ja),s.getVertexAttribute("uv",l,ja),s.getVertexAttribute("uv",c,Qa),f.uv=new Qt().addScaledVector(Ja,h.x).addScaledVector(ja,h.y).addScaledVector(Qa,h.z)),r&&(s.getVertexAttribute("uv1",o,Ja),s.getVertexAttribute("uv1",l,ja),s.getVertexAttribute("uv1",c,Qa),f.uv1=new Qt().addScaledVector(Ja,h.x).addScaledVector(ja,h.y).addScaledVector(Qa,h.z)),a&&(s.getVertexAttribute("normal",o,Gu),s.getVertexAttribute("normal",l,Vu),s.getVertexAttribute("normal",c,Wu),f.normal=new G().addScaledVector(Gu,h.x).addScaledVector(Vu,h.y).addScaledVector(Wu,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Xr.getNormal(Ya,Ka,Za,u.normal),f.face=u,f.barycoord=h}return f}var lr=class extends dn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=De,f=De,h,u){super(null,a,o,l,c,f,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends $e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var xs=new or,Zp=new Qt(.5,.5),io=new G,bs=class{constructor(t=new jn,e=new jn,n=new jn,i=new jn,r=new jn,a=new jn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],y=r[13],M=r[14],R=r[15];if(i[0].setComponents(c-a,d-f,p-m,R-_).normalize(),i[1].setComponents(c+a,d+f,p+m,R+_).normalize(),i[2].setComponents(c+o,d+h,p+v,R+y).normalize(),i[3].setComponents(c-o,d-h,p-v,R-y).normalize(),n)i[4].setComponents(l,u,g,M).normalize(),i[5].setComponents(c-l,d-u,p-g,R-M).normalize();else if(i[4].setComponents(c-l,d-u,p-g,R-M).normalize(),e===Vn)i[5].setComponents(c+l,d+u,p+g,R+M).normalize();else if(e===Hr)i[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Zp.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(io.x=i.normal.x>0?t.max.x:t.min.x,io.y=i.normal.y>0?t.max.y:t.min.y,io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new qe,Eo=class s{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new bs),n[i].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new bs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Yr=class extends dn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=De,this.minFilter=De,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this}};var Kr=class extends dn{constructor(t=[],e=Fi,n,i,r,a,o,l,c,f){super(t,e,n,i,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ss=class extends dn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends dn{constructor(t,e,n=ti,i,r,a,o=De,l=De,c,f=ci,h=1){if(f!==ci&&f!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends zi{constructor(t,e=ti,n=Fi,i,r,a=De,o=De,l,c=ci){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cr=class s extends Be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(h,2));function m(v,g,p,_,y,M,R,S,x,b,C){let w=M/x,I=R/b,z=M/2,L=R/2,N=S/2,F=x+1,V=b+1,U=0,tt=0,$=new G;for(let q=0;q<V;q++){let nt=q*I-L;for(let lt=0;lt<F;lt++){let Ct=lt*w-z;$[v]=Ct*_,$[g]=nt*y,$[p]=N,c.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[p]=S>0?1:-1,f.push($.x,$.y,$.z),h.push(lt/x),h.push(1-q/b),U+=1}}for(let q=0;q<b;q++)for(let nt=0;nt<x;nt++){let lt=u+nt+F*q,Ct=u+nt+F*(q+1),Z=u+(nt+1)+F*(q+1),ut=u+(nt+1)+F*q;l.push(lt,Ct,ut),l.push(Ct,Z,ut),tt+=6}o.addGroup(d,tt,C),d+=tt,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hr=class s extends Be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,v=[],g=n/2,p=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function _(){let M=new G,R=new G,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let C=[],w=b/r,I=w*(e-t)+t;for(let z=0;z<=i;z++){let L=z/i,N=L*l+o,F=Math.sin(N),V=Math.cos(N);R.x=I*F,R.y=-w*n+g,R.z=I*V,h.push(R.x,R.y,R.z),M.set(F,x,V).normalize(),u.push(M.x,M.y,M.z),d.push(L,1-w),C.push(m++)}v.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let w=v[C][b],I=v[C+1][b],z=v[C+1][b+1],L=v[C][b+1];(t>0||C!==0)&&(f.push(w,I,L),S+=3),(e>0||C!==r-1)&&(f.push(I,z,L),S+=3)}c.addGroup(p,S,0),p+=S}function y(M){let R=m,S=new Qt,x=new G,b=0,C=M===!0?t:e,w=M===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),m++;let I=m;for(let z=0;z<=i;z++){let N=z/i*l+o,F=Math.cos(N),V=Math.sin(N);x.x=C*V,x.y=g*w,x.z=C*F,h.push(x.x,x.y,x.z),u.push(0,w,0),S.x=F*.5+.5,S.y=V*.5*w+.5,d.push(S.x,S.y),m++}for(let z=0;z<i;z++){let L=R+z,N=I+z;M===!0?f.push(N,N+1,L):f.push(N+1,N,L),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jr=class s extends Be{constructor(t=[new Qt(0,-.5),new Qt(.5,0),new Qt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ue(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,h=new G,u=new Qt,d=new G,m=new G,v=new G,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let y=n+_*f*i,M=Math.sin(y),R=Math.cos(y);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*M,h.y=t[S].y,h.z=t[S].x*R,a.push(h.x,h.y,h.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*M,b=l[3*S+1],C=l[3*S+0]*R;c.push(x,b,C)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,R=M,S=M+t.length,x=M+t.length+1,b=M+1;r.push(R,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class s extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,f=l+1,h=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){let _=p*u-a;for(let y=0;y<c;y++){let M=y*h-r;m.push(M,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+c*p,M=_+c*(p+1),R=_+1+c*(p+1),S=_+1+c*p;d.push(y,M,S),d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class s extends Be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new G,u=new G,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,M=a+y*o,R=t*Math.cos(M),S=Math.sqrt(t*t-R*R),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,w=i+C*r;h.x=-S*Math.cos(w),h.y=R,h.z=S*Math.sin(w),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(C+x,1-y),_.push(c++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=f[p][_+1],M=f[p][_],R=f[p+1][_],S=f[p+1][_+1];(p!==0||a>0)&&d.push(y,M,S),(p!==n-1||l<Math.PI)&&d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Rs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if($u(i))i.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if($u(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function wn(s){let t={};for(let e=0;e<s.length;e++){let n=Rs(s[e]);for(let i in n)t[i]=n[i]}return t}function $u(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Ff={clone:Rs,merge:wn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ao=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ro=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function so(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,o=2*e-n;break;case Hc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:a=t,l=2*n-e;break;case Hc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,y=(-1-d)*g+(1.5+d)*v+.5*m,M=d*g-d*v;for(let R=0;R!==o;++R)r[R]=p*a[f+R]+_*a[c+R]+y*a[l+R]+M*a[h+R];return r}},Io=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(i-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},Lo=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Do=class extends Qi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(n-e)/(i-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],p=d*u+m*2,_=h[p],y=h[p+1],M=t*u+m*2,R=f[M],S=f[M+1],x=em(n,e,_,R,i);r[m]=kf(x,v,y,S,g)}return r}};function kf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function tm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function em(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=kf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=tm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),so(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Do(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;so(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;so(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Pp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let v=e[h+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,so(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ku(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=yo;var ts=class extends kn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Or;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};No.prototype.ValueTypeName="color";var zo=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};zo.prototype.ValueTypeName="number";var Uo=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let f=c+o;c!==f;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends kn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Or;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};Fo.prototype.ValueTypeName="vector";var ho={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Zu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Zu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Zu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ko=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&i.onStart!==void 0&&i.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new ko,fr=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new WeakMap,Oo=class extends fr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ho.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Qs.get(a);h===void 0&&(h=[],Qs.set(a,h)),h.push({onLoad:e,onError:i})}return a}let o=sr("img");function l(){f(),e&&e(this);let h=Qs.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Qs.delete(this),r.manager.itemEnd(t)}function c(h){f(),i&&i(h),ho.remove(`image:${t}`);let u=Qs.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(h)}Qs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ho.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ws=class extends fr{constructor(t){super(t)}load(t,e,n,i){let r=new dn,a=new Oo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}};var ro=new G,ao=new ui,ai=new G,ta=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ro,ao,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ro,ao,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,ai.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ki=new G,Ju=new Qt,ju=new Qt,bn=class extends ta{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,ju),e.subVectors(ju,Ju)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bo=class extends ta{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mi=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var tr=-90,er=1,dr=class extends fi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bn(tr,er,t,e);i.layers=this.layers,this.add(i);let r=new bn(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new bn(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new bn(tr,er,t,e);o.layers=this.layers,this.add(o);let l=new bn(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new bn(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ho=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",nm=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",im="[^"+vh.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",_h),rm=/(WCOD+)?/.source.replace("WCOD",im),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),lm=new RegExp("^"+sm+rm+am+om+"$"),cm=["material","materials","bones","map"],oo=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let i=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=lm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(oo.includes(n)||oo.includes(e.objectIndex)||oo.includes(i)||oo.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Gc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1);var Th=class Th{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Th.prototype.isMatrix2=!0;var Vc=Th;function yh(s,t,e,n){let i=hm(n);switch(e){case ch:return s*t;case uh:return s*t/i.components*i.byteLength;case Yo:return s*t/i.components*i.byteLength;case rs:return s*t*2/i.components*i.byteLength;case Ko:return s*t*2/i.components*i.byteLength;case hh:return s*t*3/i.components*i.byteLength;case Bn:return s*t*4/i.components*i.byteLength;case Zo:return s*t*4/i.components*i.byteLength;case ra:case aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jo:case tl:return Math.max(s,16)*Math.max(t,8)/4;case Jo:case Qo:return Math.max(s,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case il:case ca:case al:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ml:case bl:case Sl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case wl:case Tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ha:case El:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(s){switch(s){case On:case rh:return{byteLength:1,components:1};case gr:case ah:case ei:return{byteLength:2,components:1};case qo:case $o:return{byteLength:2,components:4};case ti:case Xo:case In:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function od(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fm(s){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,f,h),l.onUploadCallback();let m;if(f instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=s.HALF_FLOAT;else if(f instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=s.SHORT;else if(f instanceof Uint32Array)m=s.UNSIGNED_INT;else if(f instanceof Int32Array)m=s.INT;else if(f instanceof Int8Array)m=s.BYTE;else if(f instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(s.bindBuffer(f,l),u.length===0)s.bufferSubData(f,0,h);else{u.sort(i);let d=0;for(let m=1;m<u.length;m++){let v=u[d],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];s.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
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
}`,re={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Em,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:zm,common:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:km,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:Hm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:s0,envmap_vertex:Ym,fog_vertex:Km,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:_0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:E0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:K0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:_g,distance_vert:yg,distance_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:zg,meshphysical_vert:Ug,meshphysical_frag:Fg,meshtoon_vert:kg,meshtoon_frag:Og,points_vert:Bg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Xg},da=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Kr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new cr(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ui});r.uniforms.tEquirect.value=e;let a=new de(i,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=en),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new de(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(s,t,e){return new da(s,{minFilter:ki,generateMipmaps:t,type:ei,colorSpace:_s,depthBuffer:e})}function vr(s,t,e){return new He({name:s,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:mn,blending:Ui,depthTest:!1,depthWrite:!1})}function Bf(s){return vr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(s){return vr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qg=256,Gf=256,$g=512,Rh=class{constructor(t){this._cubeMapGenerator=new Ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Rl(6/r),16),qg),o=Math.min(2*a,Gf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dl(a,!1,!1),n.texture.minFilter=en);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yg());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Fi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Rl(i),Gf),$g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yg(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},_i={basic:{uniforms:wn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:wn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:wn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:wn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:wn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new fe(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:wn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:wn([wt.points,wt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:wn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:wn([wt.common,wt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:wn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:wn([wt.sprite,wt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:wn([wt.common,wt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:wn([wt.lights,wt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};_i.physical={uniforms:wn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Pl={r:0,b:0,g:0},Kg=new qe,ld=new Kt;ld.set(-1,0,0,0,1,0,0,0,1);function Zg(s,t,e,n,i,r){let a=new fe(0),o=i===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,m=null;function v(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Fi||x===ss||x===ia||x===sa)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let b=R.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Rh(s)),x.renderTarget=m.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(R){let S=!1,x=v(R);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(R,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new de(new cr(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Rs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=me.getTransfer(x.colorSpace)!==Te,(f!==x||h!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new de(new Pn(2,2),new He({name:"BackgroundMaterial",uniforms:Rs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function y(R,S){R.getRGB(Pl,xh(s)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,y(a,o)},render:p,addToRenderList:_,dispose:M}}function Jg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(I,z,L,N,F){let V=!1,U=h(I,N,L,z);r!==U&&(r=U,c(r.object)),V=d(I,N,L,F),V&&m(I,N,L,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(I,z,L,N),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function f(I){return s.deleteVertexArray(I)}function h(I,z,L,N){let F=N.wireframe===!0,V=n[z.id];V===void 0&&(V={},n[z.id]=V);let U=I.isInstancedMesh===!0?I.id:0,tt=V[U];tt===void 0&&(tt={},V[U]=tt);let $=tt[L.id];$===void 0&&($={},tt[L.id]=$);let q=$[F];return q===void 0&&(q=u(l()),$[F]=q),q}function u(I){let z=[],L=[],N=[];for(let F=0;F<e;F++)z[F]=0,L[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,z,L,N){let F=r.attributes,V=z.attributes,U=0,tt=L.getAttributes();for(let $ in tt)if(tt[$].location>=0){let nt=F[$],lt=V[$];if(lt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),nt===void 0||nt.attribute!==lt||lt&&nt.data!==lt.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function m(I,z,L,N){let F={},V=z.attributes,U=0,tt=L.getAttributes();for(let $ in tt)if(tt[$].location>=0){let nt=V[$];nt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor));let lt={};lt.attribute=nt,nt&&nt.data&&(lt.data=nt.data),F[$]=lt,U++}r.attributes=F,r.attributesNum=U,r.index=N}function v(){let I=r.newAttributes;for(let z=0,L=I.length;z<L;z++)I[z]=0}function g(I){p(I,0)}function p(I,z){let L=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;L[I]=1,N[I]===0&&(s.enableVertexAttribArray(I),N[I]=1),F[I]!==z&&(s.vertexAttribDivisor(I,z),F[I]=z)}function _(){let I=r.newAttributes,z=r.enabledAttributes;for(let L=0,N=z.length;L<N;L++)z[L]!==I[L]&&(s.disableVertexAttribArray(L),z[L]=0)}function y(I,z,L,N,F,V,U){U===!0?s.vertexAttribIPointer(I,z,L,F,V):s.vertexAttribPointer(I,z,L,N,F,V)}function M(I,z,L,N){v();let F=N.attributes,V=L.getAttributes(),U=z.defaultAttributeValues;for(let tt in V){let $=V[tt];if($.location>=0){let q=F[tt];if(q===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let nt=q.normalized,lt=q.itemSize,Ct=t.get(q);if(Ct===void 0)continue;let Z=Ct.buffer,ut=Ct.type,gt=Ct.bytesPerElement,It=ut===s.INT||ut===s.UNSIGNED_INT||q.gpuType===Xo;if(q.isInterleavedBufferAttribute){let vt=q.data,Ht=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ae=q.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let xt=0;xt<$.locationSize;xt++)p($.location+xt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let xt=0;xt<$.locationSize;xt++)g($.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let xt=0;xt<$.locationSize;xt++)y($.location+xt,lt/$.locationSize,ut,nt,Ht*gt,(Ae+lt/$.locationSize*xt)*gt,It)}else{if(q.isInstancedBufferAttribute){for(let vt=0;vt<$.locationSize;vt++)p($.location+vt,q.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let vt=0;vt<$.locationSize;vt++)g($.location+vt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let vt=0;vt<$.locationSize;vt++)y($.location+vt,lt/$.locationSize,ut,nt,lt*gt,lt/$.locationSize*vt*gt,It)}}else if(U!==void 0){let nt=U[tt];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv($.location,nt);break;case 3:s.vertexAttrib3fv($.location,nt);break;case 4:s.vertexAttrib4fv($.location,nt);break;default:s.vertexAttrib1fv($.location,nt)}}}}_()}function R(){C();for(let I in n){let z=n[I];for(let L in z){let N=z[L];for(let F in N){let V=N[F];for(let U in V)f(V[U].object),delete V[U];delete N[F]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let z=n[I.id];for(let L in z){let N=z[L];for(let F in N){let V=N[F];for(let U in V)f(V[U].object),delete V[U];delete N[F]}}delete n[I.id]}function x(I){for(let z in n){let L=n[z];for(let N in L){let F=L[N];if(F[I.id]===void 0)continue;let V=F[I.id];for(let U in V)f(V[U].object),delete V[U];delete F[I.id]}}}function b(I){for(let z in n){let L=n[z],N=I.isInstancedMesh===!0?I.id:0,F=L[N];if(F!==void 0){for(let V in F){let U=F[V];for(let tt in U)f(U[tt].object),delete U[tt];delete F[V]}delete L[N],Object.keys(L).length===0&&delete n[z]}}}function C(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function jg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Bn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==On&&x!==In&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Yt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:R,samples:S}}function tx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new jn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,y=_*4,M=p.clippingState||null;l.value=M,M=f(m,u,y,d);for(let R=0;R!==y;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Vf=256,ex=3,nx=20,cd=256,hd=16,ix=3,sx=new G,rx=new fe,Nl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(rx));let g=new dr(n,i,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Rl(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===ss?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),n=Math.log2(t)-ex;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ax(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ox(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function lx(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function cx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ia||d===sa)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new da(m.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ia||d===sa,v=d===Fi||d===ss;if(m||v){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Nl(s)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Nl(s)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===ia?u.mapping=Fi:d===sa&&(u.mapping=ss),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function hx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&li("WebGLRenderer: "+n+" extension not supported."),i}}}function ux(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(m){let v=m.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,y=g.count>=65535?$r:qr,M=new y(Math.ceil(_/3)*6,1),R=M.array;if(v!==null){let x=v.array;p=v.version;for(let b=0,C=0;b<_;b+=3){let w=x[b+0],I=x[b+1],z=x[b+2];R[C++]=w,R[C++]=I,R[C++]=I,R[C++]=z,R[C++]=z,R[C++]=w}}else{p=g.version;for(let x=0,b=0;x<_;x+=3){let C=x+0,w=x+1,I=x+2;R[b++]=C,R[b++]=w,R[b++]=w,R[b++]=I,R[b++]=I,R[b++]=C}}M.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in i){let v=i[m].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function fx(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){s.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function dx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function px(s,t,e){let n=new WeakMap,i=new Me;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*R*4*h),x=new Vr(S,M,R,h);x.type=In,x.needsUpdate=!0;let b=y*4;for(let w=0;w<h;w++){let I=g[w],z=p[w],L=_[w],N=M*R*4*w;for(let F=0;F<I.count;F++){let V=F*b;d===!0&&(i.fromBufferAttribute(I,F),S[N+V+0]=i.x,S[N+V+1]=i.y,S[N+V+2]=i.z,S[N+V+3]=0),m===!0&&(i.fromBufferAttribute(z,F),S[N+V+4]=i.x,S[N+V+5]=i.y,S[N+V+6]=i.z,S[N+V+7]=0),v===!0&&(i.fromBufferAttribute(L,F),S[N+V+8]=i.x,S[N+V+9]=i.y,S[N+V+10]=i.z,S[N+V+11]=L.itemSize===4?i.w:1)}}u={count:h,texture:x,size:new Qt(M,R)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function mx(s,t,e,n,i){let r=new WeakMap;function a(c){let f=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var gx={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function xx(s,t,e,n,i,r){let a=new pn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Be;f.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xe([0,2,0,0,2,0],2));let h=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(f,h),d=new Bo(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,_=null,y=[],M=!1,R=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<y.length;b++){let C=y[b];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,b=a.height;y.length>0&&o===null&&(o=new pn(x,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&y.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new zi(x,b),r===!0&&(c.format=xi,c.type=Es)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<y.length;w++){let I=y[w];I.setSize&&I.setSize(x,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===gi&&y.length===0)return!1;if(_=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return M===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,g=!0;let x=performance.now(),b=(x-R)/1e3;R=x;let C=a,w=o;for(let I=0;I<y.length;I++){let z=y[I];z.enabled!==!1&&(z.render(S,w,C,b),z.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,h.defines={},me.getTransfer(m)===Te&&(h.defines.SRGB_TRANSFER="");let I=gx[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var ud=new dn,fd=new zi(1,1),dd=new Zr(1),pd=new Vr,md=new wo,gd=new Kr,Wf=[],Xf=[],qf=new Float32Array(16),$f=new Float32Array(9),Yf=new Float32Array(4);function _r(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Wf[i];if(r===void 0&&(r=new Float32Array(i),Wf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ul(s,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function bx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Yf.set(n),s.uniformMatrix2fv(this.addr,!1,Yf),sn(e,n)}}function Sx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;$f.set(n),s.uniformMatrix3fv(this.addr,!1,$f),sn(e,n)}}function wx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;qf.set(n),s.uniformMatrix4fv(this.addr,!1,qf),sn(e,n)}}function Tx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function Cx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function Ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function Lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function Fl(s){return s.version===0&&(s.compareFunction=mh,s.needsUpdate=!0),s}function Dx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Fl(fd):r=ud,e.setTexture2D(t||r,i)}function Nx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||md,i)}function zx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Fl(dd):r=gd,e.setTextureCube(t||r,i)}function Ux(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pd,i)}function Fx(s){switch(s){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Ux}}function kx(s,t){s.uniform1fv(this.addr,t)}function Ox(s,t){let e=_r(t,this.size,2);s.uniform2fv(this.addr,e)}function Bx(s,t){let e=_r(t,this.size,3);s.uniform3fv(this.addr,e)}function Hx(s,t){let e=_r(t,this.size,4);s.uniform4fv(this.addr,e)}function Gx(s,t){let e=_r(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vx(s,t){let e=_r(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wx(s,t){let e=_r(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Xx(s,t){s.uniform1iv(this.addr,t)}function qx(s,t){s.uniform2iv(this.addr,t)}function $x(s,t){s.uniform3iv(this.addr,t)}function Yx(s,t){s.uniform4iv(this.addr,t)}function Kx(s,t){s.uniform1uiv(this.addr,t)}function Zx(s,t){s.uniform2uiv(this.addr,t)}function Jx(s,t){s.uniform3uiv(this.addr,t)}function jx(s,t){s.uniform4uiv(this.addr,t)}function Qx(s,t,e){let n=this.cache,i=t.length,r=Ul(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Fl(fd):a=ud;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function tv(s,t,e){let n=this.cache,i=t.length,r=Ul(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||md,r[a])}function ev(s,t,e){let n=this.cache,i=t.length,r=Ul(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Fl(dd):a=gd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function nv(s,t,e){let n=this.cache,i=t.length,r=Ul(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||pd,r[a])}function iv(s){switch(s){case 5126:return kx;case 35664:return Ox;case 35665:return Bx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return $x;case 35669:case 35673:return Yx;case 5125:return Kx;case 36294:return Zx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fx(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Kf(s,t){s.seq.push(t),s.map[t.id]=t}function sv(s,t,e){let n=s.name,i=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Kf(e,c===void 0?new Ch(o,s,t):new Ph(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Ih(o),Kf(e,h)),e=h}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Zf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rv=37297,av=0;function ov(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jf=new Kt;function lv(s){me._getMatrix(Jf,me.workingColorSpace,s);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Br:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ov(s.getShaderSource(t),o)}else return r}function cv(s,t){let e=lv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[Zc]:"Linear",[Jc]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function uv(s,t){let e=hv[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new G;function fv(){me.getLuminanceCoefficients(Il);let s=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function pv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function fa(s){return s!==""}function Qf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function td(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(s){return s.replace(gv,xv)}function xv(s,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(s){return s.replace(vv,_v)}function _v(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yv={[ea]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Mv(s){return yv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[ss]:"ENVMAP_MODE_REFRACTION"};function Sv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function Tv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wv[s.combine]||"ENVMAP_BLENDING_NONE"}function Ev(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Sv(e),h=Tv(e),u=dv(e),d=pv(r),m=i.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),g.length>0&&(g+=`
`)):(v=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),g=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?re.tonemapping_pars_fragment:"",e.toneMapping!==gi?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=Lh(a),a=Qf(a,e),a=td(a,e),o=Lh(o),o=Qf(o,e),o=td(o,e),a=ed(a),o=ed(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Sn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+v+a,y=p+g+o,M=Zf(i,i.VERTEX_SHADER,_),R=Zf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,M),i.attachShader(m,R),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(w){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(m)||"",z=i.getShaderInfoLog(M)||"",L=i.getShaderInfoLog(R)||"",N=I.trim(),F=z.trim(),V=L.trim(),U=!0,tt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,R);else{let $=jf(i,M,"vertex"),q=jf(i,R,"fragment");qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+$+`
`+q)}else N!==""?Yt("WebGLProgram: Program Info Log:",N):(F===""||V==="")&&(tt=!1);tt&&(w.diagnostics={runnable:U,programLog:N,vertexShader:{log:F,prefix:v},fragmentShader:{log:V,prefix:g}})}i.deleteShader(M),i.deleteShader(R),x=new xr(i,m),b=mv(i,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(m,rv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var Av=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}};function Rv(s){return s===rs||s===ca||s===ha}function Cv(s,t,e,n,i,r){let a=new Wr,o=new Dh,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,C,w,I,z){let L=w.fog,N=I.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||F,V),tt=u[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=q!==void 0?q.length:0,lt=0;N.morphAttributes.position!==void 0&&(lt=1),N.morphAttributes.normal!==void 0&&(lt=2),N.morphAttributes.color!==void 0&&(lt=3);let Ct,Z,ut,gt;if(tt){let St=_i[tt];Ct=St.vertexShader,Z=St.fragmentShader}else{Ct=x.vertexShader,Z=x.fragmentShader;let St=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,St,se),ut=St.id,gt=se.id}let It=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,xt=!!x.map,Ft=!!x.matcap,kt=!!U,bt=kt&&U.isPMREMTexture===!0,Vt=!!x.aoMap,Xt=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,We=!!x.displacementMap,be=!!x.emissiveMap,ce=!!x.metalnessMap,we=!!x.roughnessMap,Ce=x.anisotropy>0,O=x.clearcoat>0,Ke=x.diffuseRoughness>0,ye=x.dispersion>0,ee=x.retroreflectivity>0,ft=x.iridescence>0,Re=x.sheen>0,Gt=x.transmission>0,Nt=Ce&&!!x.anisotropyMap,P=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,B=O&&!!x.clearcoatRoughnessMap,et=Ke&&!!x.diffuseRoughnessMap,Q=ft&&!!x.iridescenceMap,ct=ft&&!!x.iridescenceThicknessMap,dt=Re&&!!x.sheenColorMap,J=Re&&!!x.sheenRoughnessMap,j=!!x.specularMap,ot=!!x.specularColorMap,Rt=!!x.specularIntensityMap,D=Gt&&!!x.transmissionMap,K=Gt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,mt=x.alphaTest>0,_t=!!x.alphaHash,Wt=!!x.extensions,rt=gi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(rt=s.toneMapping);let te=bt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Ct,fragmentShader:Z,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Ft,envMap:kt,envMapMode:kt&&U.mapping,envMapPMREM:bt,envMapMaxLod:bt?te.length-1:null,envMapSize:bt?te[0].width:null,aoMap:Vt,lightMap:Xt,bumpMap:le,normalMap:ge,displacementMap:We,emissiveMap:be,normalMapObjectSpace:ge&&x.normalMapType===Sf,normalMapTangentSpace:ge&&x.normalMapType===fh,packedNormalMap:ge&&x.normalMapType===fh&&Rv(x.normalMap.format),metalnessMap:ce,roughnessMap:we,anisotropy:Ce,anisotropyMap:Nt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:Ke,diffuseRoughnessMap:et,dispersion:ye,retroreflection:ee,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Re,sheenColorMap:dt,sheenRoughnessMap:J,specularMap:j,specularColorMap:ot,specularIntensityMap:Rt,transmission:Gt,transmissionMap:D,thicknessMap:K,gradientMap:it,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:mt,alphaHash:_t,combine:x.combine,mapUv:xt&&d(x.map.channel),aoMapUv:Vt&&d(x.aoMap.channel),lightMapUv:Xt&&d(x.lightMap.channel),bumpMapUv:le&&d(x.bumpMap.channel),normalMapUv:ge&&d(x.normalMap.channel),displacementMapUv:We&&d(x.displacementMap.channel),emissiveMapUv:be&&d(x.emissiveMap.channel),metalnessMapUv:ce&&d(x.metalnessMap.channel),roughnessMapUv:we&&d(x.roughnessMap.channel),anisotropyMapUv:Nt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ot&&d(x.specularColorMap.channel),specularIntensityMapUv:Rt&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:at&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ge||Ce),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(xt||at),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:be&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],C;if(b){let w=_i[b];C=Ff.clone(w.uniforms)}else C=x.uniforms;return C}function y(x,b){let C=f.get(b);return C!==void 0?++C.usedTimes:(C=new Ev(s,b,x,i),c.push(C),f.set(b,C)),C}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:S}}function Pv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Iv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function id(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,v,g,p){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=p),t++,_}function l(u,d,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);let y=o(u,d,m,v,g,p);m.transmission>0?n.push(y):m.transparent===!0?i.push(y):e.push(y)}function c(u,d,m,v,g,p){let _=o(u,d,m,v,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||Iv),n.length>1&&n.sort(d||id),i.length>1&&i.sort(d||id)}function h(){for(let u=t,d=s.length;u<d;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:f}}function Lv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new sd,s.set(n,[a])):i>=r.length?(a=new sd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Dv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new fe};break;case"SpotLight":e={position:new G,direction:new G,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var zv=0;function Uv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Fv(s){let t=new Dv,e=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new qe,a=new qe;function o(c){let f=0,h=0,u=0,d=0,m=0,v=0,g=0,p=0,_=0,y=0,M=0,R=0,S=0,x=0,b=0,C=0;c.sort(Uv);for(let I=0,z=c.length;I<z;I++){let L=c[I],N=L.color,F=L.intensity,V=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rs?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=N.r*F,h+=N.g*F,u+=N.b*F;else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,q=e.get(L);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=U;let nt=$.getViewportCount();for(let lt=0;lt<nt;lt++)n.sunShadowMatrix[v+lt]=$.getMatrix(lt),n.sunShadowCascade[v+lt]=$._cascadeData[lt];v+=nt,m++}n.sun[d]=tt,d++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,q=e.get(L);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=tt,g++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(N).multiplyScalar(F),tt.distance=V,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,n.spot[_]=tt;let $=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,$.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=$.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=U,x++}_++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(N).multiplyScalar(F),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=tt,y++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let $=L.shadow,q=e.get(L);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=tt,p++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(F),tt.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[M]=tt,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let w=n.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==y||w.hemiLength!==M||w.numSunShadows!==m||w.numDirectionalShadows!==R||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,w.sunLength=d,w.directionalLength=g,w.pointLength=p,w.spotLength=_,w.rectAreaLength=y,w.hemiLength=M,w.numSunShadows=m,w.numDirectionalShadows=R,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=b,n.version=zv++)}function l(c,f){let h=0,u=0,d=0,m=0,v=0,g=0,p=f.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(p),u++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function rd(s){let t=new Fv(s),e=[],n=[],i=[];function r(h){f.camera=h,e.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new rd(s),t.set(i,[o])):r>=a.length?(o=new rd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ov=`void main() {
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
}`,Hv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Gv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ad=new qe,ua=new G,Ah=new G;function Vv(s,t,e){let n=new bs,i=new Qt,r=new Qt,a=new Me,o=new Ro,l=new Co,c={},f=e.maxTextureSize,h={[ns]:mn,[mn]:ns,[Ee]:Ee},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Ov,fragmentShader:Bv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new de(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let p=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===ef&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let C=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Ui),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=p!==this.type;L&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=S.length;N<F;N++){let V=S[N],U=V.shadow;if(U===void 0){Yt("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let tt=U.getFrameExtents();i.multiply(tt),r.copy(U.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/tt.x),i.x=r.x*tt.x,U.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/tt.y),i.y=r.y*tt.y,U.mapSize.y=r.y));let $=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=$,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===pr){if(V.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pn(i.x,i.y,{format:rs,type:ei,minFilter:en,magFilter:en,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new zi(i.x,i.y,In),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=ci,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De}else V.isPointLight?(U.map=new da(i.x),U.map.depthTexture=new Zr(i.x,ti)):(U.map=new pn(i.x,i.y),U.map.depthTexture=new zi(i.x,i.y,ti)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=ci,this.type===ea?(U.map.depthTexture.compareFunction=$?ph:dh,U.map.depthTexture.minFilter=en,U.map.depthTexture.magFilter=en):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,b);let nt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let lt=0;lt<q;lt++){let Ct=U.getCamera(lt);if(V.isPointLight){let Z=U.camera,ut=U.matrix,gt=V.distance||Z.far;gt!==Z.far&&(Z.far=gt,Z.updateProjectionMatrix()),ua.setFromMatrixPosition(V.matrixWorld),Z.position.copy(ua),Ah.copy(Z.position),Ah.add(Hv[lt]),Z.up.copy(Gv[lt]),Z.lookAt(Ah),Z.updateMatrixWorld(),ut.makeTranslation(-ua.x,-ua.y,-ua.z),ad.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ad,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(U.map),s.clear());let Z=U.getViewport(lt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}n=U.getFrustum(lt),M(x,b,Ct,V,nt,this.type)}U.isPointLightShadow!==!0&&this.type===pr&&_(U,b),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(C,w,I)};function _(S,x){let b=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(i.x,i.y,{format:rs,type:ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,b,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,b,d,v,null)}function y(S,x,b,C){let w=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)w=I;else if(w=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=w.uuid,L=x.uuid,N=c[z];N===void 0&&(N={},c[z]=N);let F=N[L];F===void 0&&(F=w.clone(),N[L]=F,x.addEventListener("dispose",R)),w=F}if(w.visible=x.visible,w.wireframe=x.wireframe,C===pr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:h[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=s.properties.get(w);z.light=b}return w}function M(S,x,b,C,w,I){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===pr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let N=t.update(S),F=S.material;if(Array.isArray(F)){let V=N.groups;for(let U=0,tt=V.length;U<tt;U++){let $=V[U],q=F[$.materialIndex];if(q&&q.visible){let nt=y(S,q,C,I);S.onBeforeShadow(s,S,x,b,N,nt,$),s.renderBufferDirect(b,null,N,nt,S,$),S.onAfterShadow(s,S,x,b,N,nt,$)}}}else if(F.visible){let V=y(S,F,C,I);S.onBeforeShadow(s,S,x,b,N,V,null),s.renderBufferDirect(b,null,N,V,S,null),S.onAfterShadow(s,S,x,b,N,V,null)}}let L=S.children;for(let N=0,F=L.length;N<F;N++)M(L[N],x,b,C,w,I)}function R(S){S.target.removeEventListener("dispose",R);for(let b in c){let C=c[b],w=S.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function Wv(s,t){function e(){let D=!1,K=new Me,it=null,at=new Me(0,0,0,0);return{setMask:function(mt){it!==mt&&!D&&(s.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){D=mt},setClear:function(mt,_t,Wt,rt,te){te===!0&&(mt*=rt,_t*=rt,Wt*=rt),K.set(mt,_t,Wt,rt),at.equals(K)===!1&&(s.clearColor(mt,_t,Wt,rt),at.copy(K))},reset:function(){D=!1,it=null,at.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,it=null,at=null,mt=null;return{setReversed:function(_t){if(K!==_t){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),K=_t;let rt=mt;mt=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(_t){_t?vt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(_t){it!==_t&&!D&&(s.depthMask(_t),it=_t)},setFunc:function(_t){if(K&&(_t=Df[_t]),at!==_t){switch(_t){case uo:s.depthFunc(s.NEVER);break;case fo:s.depthFunc(s.ALWAYS);break;case po:s.depthFunc(s.LESS);break;case ir:s.depthFunc(s.LEQUAL);break;case mo:s.depthFunc(s.EQUAL);break;case go:s.depthFunc(s.GEQUAL);break;case xo:s.depthFunc(s.GREATER);break;case vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=_t}},setLocked:function(_t){D=_t},setClear:function(_t){mt!==_t&&(mt=_t,K&&(_t=1-_t),s.clearDepth(_t))},reset:function(){D=!1,it=null,at=null,mt=null,K=!1}}}function i(){let D=!1,K=null,it=null,at=null,mt=null,_t=null,Wt=null,rt=null,te=null;return{setTest:function(zt){D||(zt?vt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(zt){K!==zt&&!D&&(s.stencilMask(zt),K=zt)},setFunc:function(zt,St,se){(it!==zt||at!==St||mt!==se)&&(s.stencilFunc(zt,St,se),it=zt,at=St,mt=se)},setOp:function(zt,St,se){(_t!==zt||Wt!==St||rt!==se)&&(s.stencilOp(zt,St,se),_t=zt,Wt=St,rt=se)},setLocked:function(zt){D=zt},setClear:function(zt){te!==zt&&(s.clearStencil(zt),te=zt)},reset:function(){D=!1,K=null,it=null,at=null,mt=null,_t=null,Wt=null,rt=null,te=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,R=null,S=null,x=null,b=new fe(0,0,0),C=0,w=!1,I=null,z=null,L=null,N=null,F=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,tt=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec($)[1]),U=tt>=1):$.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),U=tt>=2);let q=null,nt={},lt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Z=new Me().fromArray(lt),ut=new Me().fromArray(Ct);function gt(D,K,it,at){let mt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(D,_t),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<it;Wt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(K+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return _t}let It={};It[s.TEXTURE_2D]=gt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(ir),ge(!1),We(Wc),vt(s.CULL_FACE),Xt(Ui);function vt(D){f[D]!==!0&&(s.enable(D),f[D]=!0)}function Ht(D){f[D]!==!1&&(s.disable(D),f[D]=!1)}function Ae(D,K){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===K&&u[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),u[s.DRAW_FRAMEBUFFER]=K,u[s.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(s.bindFramebuffer(D,K),u[D]=K,!0)}function xt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function Ft(D,K){let it=m,at=!1;if(D){it=d.get(K),it===void 0&&(it=[],d.set(K,it));let mt=D.textures;if(it.length!==mt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Wt=mt.length;_t<Wt;_t++)it[_t]=s.COLOR_ATTACHMENT0+_t;it.length=mt.length,at=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,at=!0);at&&s.drawBuffers(it)}function kt(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let bt={[Ts]:s.FUNC_ADD,[nf]:s.FUNC_SUBTRACT,[sf]:s.FUNC_REVERSE_SUBTRACT};bt[rf]=s.MIN,bt[af]=s.MAX;let Vt={[of]:s.ZERO,[na]:s.ONE,[lf]:s.SRC_COLOR,[$c]:s.SRC_ALPHA,[pf]:s.SRC_ALPHA_SATURATE,[ff]:s.DST_COLOR,[hf]:s.DST_ALPHA,[cf]:s.ONE_MINUS_SRC_COLOR,[Yc]:s.ONE_MINUS_SRC_ALPHA,[df]:s.ONE_MINUS_DST_COLOR,[uf]:s.ONE_MINUS_DST_ALPHA,[mf]:s.CONSTANT_COLOR,[gf]:s.ONE_MINUS_CONSTANT_COLOR,[xf]:s.CONSTANT_ALPHA,[vf]:s.ONE_MINUS_CONSTANT_ALPHA};function Xt(D,K,it,at,mt,_t,Wt,rt,te,zt){if(D===Ui){g===!0&&(Ht(s.BLEND),g=!1);return}if(g===!1&&(vt(s.BLEND),g=!0),D!==Vo){if(D!==p||zt!==w){if((_!==Ts||R!==Ts)&&(s.blendEquation(s.FUNC_ADD),_=Ts,R=Ts),zt)switch(D){case mr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case is:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qt("WebGLState: Invalid blending: ",D);break}else switch(D){case mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,b.set(0,0,0),C=0,p=D,w=zt}return}mt=mt||K,_t=_t||it,Wt=Wt||at,(K!==_||mt!==R)&&(s.blendEquationSeparate(bt[K],bt[mt]),_=K,R=mt),(it!==y||at!==M||_t!==S||Wt!==x)&&(s.blendFuncSeparate(Vt[it],Vt[at],Vt[_t],Vt[Wt]),y=it,M=at,S=_t,x=Wt),(rt.equals(b)===!1||te!==C)&&(s.blendColor(rt.r,rt.g,rt.b,te),b.copy(rt),C=te),p=D,w=!1}function le(D,K){D.side===Ee?Ht(s.CULL_FACE):vt(s.CULL_FACE);let it=D.side===mn;K&&(it=!it),ge(it),D.blending===mr&&D.transparent===!1?Xt(Ui):Xt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let at=D.stencilWrite;o.setTest(at),at&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ce(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function We(D){D!==Qu?(vt(s.CULL_FACE),D!==z&&(D===Wc?s.cullFace(s.BACK):D===tf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),z=D}function be(D){D!==L&&(U&&s.lineWidth(D),L=D)}function ce(D,K,it){D?(vt(s.POLYGON_OFFSET_FILL),(N!==K||F!==it)&&(N=K,F=it,a.getReversed()&&(K=-K,it=-it),s.polygonOffset(K,it))):Ht(s.POLYGON_OFFSET_FILL)}function we(D){D?vt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function Ce(D){D===void 0&&(D=s.TEXTURE0+V-1),q!==D&&(s.activeTexture(D),q=D)}function O(D,K,it){it===void 0&&(q===null?it=s.TEXTURE0+V-1:it=q);let at=nt[it];at===void 0&&(at={type:void 0,texture:void 0},nt[it]=at),(at.type!==D||at.texture!==K)&&(q!==it&&(s.activeTexture(it),q=it),s.bindTexture(D,K||It[D]),at.type=D,at.texture=K)}function Ke(){let D=nt[q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ye(){try{s.compressedTexImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function ee(){try{s.compressedTexImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function ft(){try{s.texSubImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function Re(){try{s.texSubImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function P(){try{s.texStorage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function B(){try{s.texImage2D(...arguments)}catch(D){qt("WebGLState:",D)}}function et(){try{s.texImage3D(...arguments)}catch(D){qt("WebGLState:",D)}}function Q(D){return h[D]!==void 0?h[D]:s.getParameter(D)}function ct(D,K){h[D]!==K&&(s.pixelStorei(D,K),h[D]=K)}function dt(D){Z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function J(D){ut.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ut.copy(D))}function j(D,K){let it=c.get(K);it===void 0&&(it=new WeakMap,c.set(K,it));let at=it.get(D);at===void 0&&(at=s.getUniformBlockIndex(K,D.name),s.uniformBlockBinding(K,at,at),it.set(D,at))}function ot(D,K,it){let mt=c.get(K).get(D);l[mt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,it),l[mt]=it)}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},h={},q=null,nt={},u={},l={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,R=null,S=null,x=null,b=new fe(0,0,0),C=0,w=!1,I=null,z=null,L=null,N=null,F=null,Z.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ht,bindFramebuffer:Ae,getBoundFramebuffer:xt,drawBuffers:Ft,useProgram:kt,setBlending:Xt,setMaterial:le,setFlipSided:ge,setCullFace:We,setLineWidth:be,setPolygonOffset:ce,setScissorTest:we,activeTexture:Ce,bindTexture:O,unbindTexture:Ke,compressedTexImage2D:ye,compressedTexImage3D:ee,texImage2D:B,texImage3D:et,pixelStorei:ct,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ot,texStorage2D:P,texStorage3D:T,texSubImage2D:ft,texSubImage3D:Re,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Nt,scissor:dt,viewport:J,reset:Rt}}function Xv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,f=new WeakMap,h=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return g?new OffscreenCanvas(P,T):sr("canvas")}function _(P,T,B){let et=1,Q=Nt(P);if((Q.width>B||Q.height>B)&&(et=B/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(et*Q.width),dt=Math.floor(et*Q.height);u===void 0&&(u=p(ct,dt));let J=T?p(ct,dt):u;return J.width=ct,J.height=dt,J.getContext("2d").drawImage(P,0,0,ct,dt),Yt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+dt+")."),J}else return"data"in P&&Yt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function y(P){return P.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,T,B,et,Q,ct=!1){if(P!==null){if(s[P]!==void 0)return s[P];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(B===s.FLOAT&&(J=s.R32F),B===s.HALF_FLOAT&&(J=s.R16F),B===s.UNSIGNED_BYTE&&(J=s.R8),B===s.UNSIGNED_SHORT&&dt&&(J=dt.R16_EXT),B===s.SHORT&&dt&&(J=dt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.R8UI),B===s.UNSIGNED_SHORT&&(J=s.R16UI),B===s.UNSIGNED_INT&&(J=s.R32UI),B===s.BYTE&&(J=s.R8I),B===s.SHORT&&(J=s.R16I),B===s.INT&&(J=s.R32I)),T===s.RG&&(B===s.FLOAT&&(J=s.RG32F),B===s.HALF_FLOAT&&(J=s.RG16F),B===s.UNSIGNED_BYTE&&(J=s.RG8),B===s.UNSIGNED_SHORT&&dt&&(J=dt.RG16_EXT),B===s.SHORT&&dt&&(J=dt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RG8UI),B===s.UNSIGNED_SHORT&&(J=s.RG16UI),B===s.UNSIGNED_INT&&(J=s.RG32UI),B===s.BYTE&&(J=s.RG8I),B===s.SHORT&&(J=s.RG16I),B===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGB8UI),B===s.UNSIGNED_SHORT&&(J=s.RGB16UI),B===s.UNSIGNED_INT&&(J=s.RGB32UI),B===s.BYTE&&(J=s.RGB8I),B===s.SHORT&&(J=s.RGB16I),B===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),B===s.UNSIGNED_INT&&(J=s.RGBA32UI),B===s.BYTE&&(J=s.RGBA8I),B===s.SHORT&&(J=s.RGBA16I),B===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(B===s.UNSIGNED_SHORT&&dt&&(J=dt.RGB16_EXT),B===s.SHORT&&dt&&(J=dt.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let j=ct?Br:me.getTransfer(Q);B===s.FLOAT&&(J=s.RGBA32F),B===s.HALF_FLOAT&&(J=s.RGBA16F),B===s.UNSIGNED_BYTE&&(J=j===Te?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&dt&&(J=dt.RGBA16_EXT),B===s.SHORT&&dt&&(J=dt.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(P,T){let B;return P?T===null||T===ti||T===Es?B=s.DEPTH24_STENCIL8:T===In?B=s.DEPTH32F_STENCIL8:T===gr&&(B=s.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ti||T===Es?B=s.DEPTH_COMPONENT24:T===In?B=s.DEPTH_COMPONENT32F:T===gr&&(B=s.DEPTH_COMPONENT16),B}function b(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==De&&P.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,m.add(T),v.register(P,T,T)}function w(P){let T=n.get(P).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function I(P){L(P.target)}function z(P){N(P.target)}function L(P){P.removeEventListener("dispose",I),w(P),V(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&h.delete(P)}function N(P){P.removeEventListener("dispose",z),w(P),tt(P)}function F(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):L(T))}m.clear(),h.clear()}function V(P){let T=n.get(P);if(T.__webglInit===void 0)return;let B=P.source,et=d.get(B);if(et){let Q=et[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(P),Object.keys(et).length===0&&d.delete(B)}n.remove(P)}function U(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let B=P.source,et=d.get(B);delete et[T.__cacheKey],a.memory.textures--}function tt(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let B=P.depthTexture;if(B&&B.renderTarget===P&&L(B),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ct=0;ct<T.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(T.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=P.textures;for(let Q=0,ct=et.length;Q<ct;Q++){let dt=n.get(et[Q]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(P)}let $=0;function q(){$=0}function nt(){return $}function lt(P){$=P}function Ct(){let P=$;return P>=i.maxTextures&&Yt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),$+=1,P}function Z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ut(P,T){let B=n.get(P);if(P.isVideoTexture&&Re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let et=P.image;if(et===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(B,P,T);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+T)}function gt(P,T){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Xt(B,P,T);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+T)}function It(P,T){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Xt(B,P,T);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+T)}function vt(P,T){let B=n.get(P);if(P.version>0&&B.__version!==P.version){le(B,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+T)}let Ht={[vs]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[_o]:s.MIRRORED_REPEAT},Ae={[De]:s.NEAREST,[Wo]:s.NEAREST_MIPMAP_NEAREST,[sh]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[Mf]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},xt={[Tf]:s.NEVER,[mh]:s.ALWAYS,[Ef]:s.LESS,[dh]:s.LEQUAL,[Af]:s.EQUAL,[ph]:s.GEQUAL,[Rf]:s.GREATER,[Cf]:s.NOTEQUAL};function Ft(P,T){let B=T.magFilter,et=T.minFilter;if(T.type===In&&T.format!==ci&&T.format!==xi&&t.has("OES_texture_float_linear")===!1&&((B!==De||et!==De&&et!==Wo)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=De,et=et!==De&&et!==en&&T.mipmaps.length>0?Wo:De),s.texParameteri(P,s.TEXTURE_WRAP_S,Ht[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ht[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ht[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Ae[B]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Ae[et]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==sh&&T.minFilter!==ki||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function kt(P,T){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let et=T.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let ct=Z(T);if(ct!==P.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ct].usedTimes++;let dt=Q[P.__cacheKey];dt!==void 0&&(Q[P.__cacheKey].usedTimes--,dt.usedTimes===0&&U(T)),P.__cacheKey=ct,P.__webglTexture=Q[ct].texture}return B}function bt(P,T,B){return Math.floor(Math.floor(P/B)/T)}function Vt(P,T,B,et){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,B,et,T.data);else{ct.sort((Rt,D)=>Rt.start-D.start);let dt=0;for(let Rt=1;Rt<ct.length;Rt++){let D=ct[dt],K=ct[Rt],it=D.start+D.count,at=bt(K.start,T.width,4),mt=bt(D.start,T.width,4);K.start<=it+1&&at===mt&&bt(K.start+K.count-1,T.width,4)===at?D.count=Math.max(D.count,K.start+K.count-D.start):(++dt,ct[dt]=K)}ct.length=dt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,D=ct.length;Rt<D;Rt++){let K=ct[Rt],it=Math.floor(K.start/4),at=Math.ceil(K.count/4),mt=it%T.width,_t=Math.floor(it/T.width),Wt=at,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,mt,_t,Wt,rt,B,et,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function Xt(P,T,B){let et=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=s.TEXTURE_3D);let Q=kt(P,T),ct=T.source;e.bindTexture(et,P.__webglTexture,s.TEXTURE0+B);let dt=n.get(ct);if(ct.version!==dt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=me.getPrimaries(me.workingColorSpace),te=T.colorSpace===Oi?null:me.getPrimaries(T.colorSpace),zt=T.colorSpace===Oi||rt===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let j=_(T.image,!1,i.maxTextureSize);j=Gt(T,j);let ot=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),D=S(T.internalFormat,ot,Rt,T.normalized,T.colorSpace,T.isVideoTexture);Ft(et,T);let K,it=T.mipmaps,at=T.isVideoTexture!==!0,mt=dt.__version===void 0||Q===!0,_t=ct.dataReady,Wt=b(T,j);if(T.isDepthTexture)D=x(T.format===xi,T.type),mt&&(at?e.texStorage2D(s.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,ot,Rt,null));else if(T.isDataTexture)if(it.length>0){at&&mt&&e.texStorage2D(s.TEXTURE_2D,Wt,D,it[0].width,it[0].height);for(let rt=0,te=it.length;rt<te;rt++)K=it[rt],at?_t&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,ot,Rt,K.data):e.texImage2D(s.TEXTURE_2D,rt,D,K.width,K.height,0,ot,Rt,K.data);T.generateMipmaps=!1}else at?(mt&&e.texStorage2D(s.TEXTURE_2D,Wt,D,j.width,j.height),_t&&Vt(T,j,ot,Rt)):e.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,ot,Rt,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){at&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,D,it[0].width,it[0].height,j.depth);for(let rt=0,te=it.length;rt<te;rt++)if(K=it[rt],T.format!==Bn)if(ot!==null)if(at){if(_t)if(T.layerUpdates.size>0){let zt=yh(K.width,K.height,T.format,T.type);for(let St of T.layerUpdates){let se=K.data.subarray(St*zt/K.data.BYTES_PER_ELEMENT,(St+1)*zt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,St,K.width,K.height,1,ot,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,ot,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,j.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,ot,Rt,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,j.depth,0,ot,Rt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{at&&mt&&e.texStorage2D(s.TEXTURE_2D,Wt,D,it[0].width,it[0].height);for(let rt=0,te=it.length;rt<te;rt++)K=it[rt],T.format!==Bn?ot!==null?at?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,ot,K.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,D,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?_t&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,ot,Rt,K.data):e.texImage2D(s.TEXTURE_2D,rt,D,K.width,K.height,0,ot,Rt,K.data)}else if(T.isDataArrayTexture)if(at){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,D,j.width,j.height,j.depth),_t)if(T.layerUpdates.size>0){let rt=yh(j.width,j.height,T.format,T.type);for(let te of T.layerUpdates){let zt=j.data.subarray(te*rt/j.data.BYTES_PER_ELEMENT,(te+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,j.width,j.height,1,ot,Rt,zt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ot,Rt,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ot,Rt,j.data);else if(T.isData3DTexture)at?(mt&&e.texStorage3D(s.TEXTURE_3D,Wt,D,j.width,j.height,j.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ot,Rt,j.data)):e.texImage3D(s.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ot,Rt,j.data);else if(T.isFramebufferTexture){if(mt)if(at)e.texStorage2D(s.TEXTURE_2D,Wt,D,j.width,j.height);else{let rt=j.width,te=j.height;for(let zt=0;zt<Wt;zt++)e.texImage2D(s.TEXTURE_2D,zt,D,rt,te,0,ot,Rt,null),rt>>=1,te>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let rt=s.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),h.add(T),rt.onpaint=se=>{let Ze=se.changedElements;for(let qn of h)Ze.includes(qn.image)&&(qn.needsUpdate=!0)},rt.requestPaint();return}let te;try{te=rt.getElementImageDefaultSize(j)}catch(se){if(se.name!=="InvalidStateError")throw se;rt.requestPaint();return}let zt=Math.ceil(te.width),St=Math.ceil(te.height);if(zt===0||St===0)return;(mt||P.__width!==zt||P.__height!==St)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,zt,St,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=zt,P.__height=St),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:zt,height:St}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&mt){let rt=Nt(it[0]);e.texStorage2D(s.TEXTURE_2D,Wt,D,rt.width,rt.height)}for(let rt=0,te=it.length;rt<te;rt++)K=it[rt],at?_t&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ot,Rt,K):e.texImage2D(s.TEXTURE_2D,rt,D,ot,Rt,K);T.generateMipmaps=!1}else if(at){if(mt){let rt=Nt(j);e.texStorage2D(s.TEXTURE_2D,Wt,D,rt.width,rt.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,Rt,j)}else e.texImage2D(s.TEXTURE_2D,0,D,ot,Rt,j);y(T)&&T.mipmapsAutoUpdate===!0&&M(et),dt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function le(P,T,B){if(T.image.length!==6)return;let et=kt(P,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+B);let ct=n.get(Q);if(Q.version!==ct.__version||et===!0){e.activeTexture(s.TEXTURE0+B);let dt=me.getPrimaries(me.workingColorSpace),J=T.colorSpace===Oi?null:me.getPrimaries(T.colorSpace),j=T.colorSpace===Oi||dt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ot=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!ot&&!Rt?D[St]=_(T.image[St],!0,i.maxCubemapSize):D[St]=Rt?T.image[St].image:T.image[St],D[St]=Gt(T,D[St]);let K=D[0],it=r.convert(T.format,T.colorSpace),at=r.convert(T.type),mt=S(T.internalFormat,it,at,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Wt=ct.__version===void 0||et===!0,rt=Q.dataReady,te=b(T,K);Ft(s.TEXTURE_CUBE_MAP,T);let zt;if(T.isDepthTexture){if(mt=x(T.format===xi,T.type),Wt)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,K.width,K.height,0,it,at,null)}else if(ot){_t&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,mt,K.width,K.height);for(let St=0;St<6;St++){zt=D[St].mipmaps;for(let se=0;se<zt.length;se++){let Ze=zt[se];T.format!==Bn?it!==null?_t?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,0,0,Ze.width,Ze.height,it,Ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,mt,Ze.width,Ze.height,0,Ze.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,0,0,Ze.width,Ze.height,it,at,Ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,mt,Ze.width,Ze.height,0,it,at,Ze.data)}}}else{if(zt=T.mipmaps,_t&&Wt){zt.length>0&&te++;let St=Nt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,mt,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){_t?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,it,at,D[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,D[St].width,D[St].height,0,it,at,D[St].data);for(let se=0;se<zt.length;se++){let qn=zt[se].image[St].image;_t?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,0,0,qn.width,qn.height,it,at,qn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,mt,qn.width,qn.height,0,it,at,qn.data)}}else{_t?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,it,at,D[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,it,at,D[St]);for(let se=0;se<zt.length;se++){let Ze=zt[se];_t?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,0,0,it,at,Ze.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,mt,it,at,Ze.image[St])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ge(P,T,B,et,Q,ct){let dt=r.convert(B.format,B.colorSpace),J=r.convert(B.type),j=S(B.internalFormat,dt,J,B.normalized,B.colorSpace),ot=n.get(T),Rt=n.get(B);if(Rt.__renderTarget=T,!ot.__hasExternalTextures){let D=Math.max(1,T.width>>ct),K=Math.max(1,T.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,j,D,K,T.depth,0,dt,J,null):e.texImage2D(Q,ct,j,D,K,0,dt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Q,Rt.__webglTexture,0,ee(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,Q,Rt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function We(P,T,B){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let et=T.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ct=x(T.stencilBuffer,Q),dt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee(T),ct,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee(T),ct,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ct,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,P)}else{let et=T.textures;for(let Q=0;Q<et.length;Q++){let ct=et[Q],dt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),j=S(ct.internalFormat,dt,J,ct.normalized,ct.colorSpace);ft(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee(T),j,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee(T),j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(P,T,B){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ct=et?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),et?vt(T.depthTexture,0):ut(T.depthTexture,0);let dt=Q.__webglTexture,J=ee(T),j=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,ot=T.depthTexture.format===xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===ci)ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,j,dt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ot,j,dt,0);else if(T.depthTexture.format===xi)ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,j,dt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ot,j,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(P){let T=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=et}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)be(T.__webglFramebuffer[et],P,et);else P.texture.mipmaps.length>0?be(T.__webglFramebuffer[0],P,0):be(T.__webglFramebuffer,P,0);else if(B){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=s.createRenderbuffer(),We(T.__webglDepthbuffer[et],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),We(T.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function we(P,T,B){let et=n.get(P);T!==void 0&&ge(et.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&ce(P)}function Ce(P){let T=P.texture,B=n.get(P),et=n.get(T);P.addEventListener("dispose",z),C(P);let Q=P.textures,ct=P.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=T.version,a.memory.textures++),ct){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let j=0;j<T.mipmaps.length;j++)B.__webglFramebuffer[J][j]=s.createFramebuffer()}else B.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)B.__webglFramebuffer[J]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(dt)for(let J=0,j=Q.length;J<j;J++){let ot=n.get(Q[J]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let j=Q[J];B.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let ot=r.convert(j.format,j.colorSpace),Rt=r.convert(j.type),D=S(j.internalFormat,ot,Rt,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),K=ee(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,D,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,B.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),We(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ge(B.__webglFramebuffer[J][j],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else ge(B.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let J=0,j=Q.length;J<j;J++){let ot=Q[J],Rt=n.get(ot),D=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Rt.__webglTexture),Ft(D,ot),ge(B.__webglFramebuffer,P,ot,s.COLOR_ATTACHMENT0+J,D,0),y(ot)&&M(D)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Ft(J,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ge(B.__webglFramebuffer[j],P,T,s.COLOR_ATTACHMENT0,J,j);else ge(B.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,J,0);y(T)?M(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ce(P)}function O(P){let T=P.textures;for(let B=0,et=T.length;B<et;B++){let Q=T[B];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let ct=R(P),dt=n.get(Q).__webglTexture;e.bindTexture(ct,dt),M(ct),e.unbindTexture()}}}let Ke=[];function ye(P){if(P.samples>0){if(ft(P)===!1){let T=P.textures,B=P.width,et=P.height,Q=s.COLOR_BUFFER_BIT,ct=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(P),J=T.length>1;if(J)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ot]);let Rt=n.get(T[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,Q,s.NEAREST),l===!0&&(Ke.length=0,Ke.push(s.COLOR_ATTACHMENT0+ot),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ke.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ot]);let Rt=n.get(T[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ee(P){return Math.min(i.maxSamples,P.samples)}function ft(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Re(P){let T=a.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function Gt(P,T){let B=P.colorSpace,et=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==_s&&B!==Oi&&(me.getTransfer(B)===Te?(et!==Bn||Q!==On)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",B)),T}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=q,this.getTextureUnits=nt,this.setTextureUnits=lt,this.setTexture2D=ut,this.setTexture2DArray=gt,this.setTexture3D=It,this.setTextureCube=vt,this.rebindTextures=we,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ft,this.dispose=F}function qv(s,t){function e(n,i=Oi){let r,a=me.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===qo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return s.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return s.BYTE;if(n===ah)return s.SHORT;if(n===gr)return s.UNSIGNED_SHORT;if(n===Xo)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===ch)return s.ALPHA;if(n===hh)return s.RGB;if(n===Bn)return s.RGBA;if(n===ci)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===uh)return s.RED;if(n===Yo)return s.RED_INTEGER;if(n===rs)return s.RG;if(n===Ko)return s.RG_INTEGER;if(n===Zo)return s.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===jo||n===Qo||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ca||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return r.COMPRESSED_R11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Tl||n===ha||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $v=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:$v,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends hi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new zh,p={},_=e.getContextAttributes(),y=null,M=null,R=[],S=[],x=new Qt,b=null,C=null,w=new bn;w.viewport=new Me;let I=new bn;I.viewport=new Me;let z=[w,I],L=new Ho,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=R[Z];return ut===void 0&&(ut=new ar,R[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=R[Z];return ut===void 0&&(ut=new ar,R[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=R[Z];return ut===void 0&&(ut=new ar,R[Z]=ut),ut.getHandSpace()};function V(Z){let ut=S.indexOf(Z.inputSource);if(ut===-1)return;let gt=R[ut];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||a),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<R.length;Z++){let ut=S[Z];ut!==null&&(S[Z]=null,R[Z].disconnect(ut))}N=null,F=null,g.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(y),d=null,u=null,h=null,i=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",U),i.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,It=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?xi:ci,It=_.stencil?Es:ti);let Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ht),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new pn(u.textureWidth,u.textureHeight,{format:Bn,type:On,depthTexture:new zi(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new pn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(Z){for(let ut=0;ut<Z.removed.length;ut++){let gt=Z.removed[ut],It=S.indexOf(gt);It>=0&&(S[It]=null,R[It].disconnect(gt))}for(let ut=0;ut<Z.added.length;ut++){let gt=Z.added[ut],It=S.indexOf(gt);if(It===-1){for(let Ht=0;Ht<R.length;Ht++)if(Ht>=S.length){S.push(gt),It=Ht;break}else if(S[Ht]===null){S[Ht]=gt,It=Ht;break}if(It===-1)break}let vt=R[It];vt&&vt.connect(gt)}}function $(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ut=Z.near,gt=Z.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),L.near=I.near=w.near=ut,L.far=I.far=w.far=gt,(N!==L.near||F!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,F=L.far),L.layers.mask=Z.layers.mask|6,w.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let It=Z.parent,vt=L.cameras;$(L,It);for(let Ht=0;Ht<vt.length;Ht++)$(vt[Ht],It);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,L,It)};function q(Z,ut,gt){gt===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Mo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let nt=null;function lt(Z,ut){if(f=ut.getViewerPose(c||a),m=ut,f!==null){let gt=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;gt.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let xt=0;xt<gt.length;xt++){let Ft=gt[xt],kt=null;if(d!==null)kt=d.getViewport(Ft);else{let Vt=h.getViewSubImage(u,Ft);kt=Vt.viewport,xt===0&&(t.setRenderTargetTextures(M,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(M))}let bt=z[xt];bt===void 0&&(bt=new bn,bt.layers.enable(xt),bt.viewport=new Me,z[xt]=bt),bt.matrix.fromArray(Ft.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Ft.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(kt.x,kt.y,kt.width,kt.height),xt===0&&(L.matrix.copy(bt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(bt)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let xt=h.getDepthInformation(gt[0]);xt&&xt.isValid&&xt.texture&&g.init(xt,i.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<gt.length;xt++){let Ft=gt[xt].camera;if(Ft){let kt=p[Ft];kt||(kt=new Jr,p[Ft]=kt);let bt=h.getCameraImage(Ft);kt.sourceTexture=bt}}}}for(let gt=0;gt<R.length;gt++){let It=S[gt],vt=R[gt];It!==null&&vt!==void 0&&vt.update(It,ut,c||a)}nt&&nt(Z,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let Ct=new od;Ct.setAnimationLoop(lt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},Kv=new qe,xd=new Kt;xd.set(-1,0,0,0,1,0,0,0,1);function Zv(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,xh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jv(s,t,e,n){let i={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,y){let M=i[_.id];M===void 0&&(m(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(_,R);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=s.createBuffer(),M=_.__size,R=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(_){let y=i[_.id],M=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let C=0,w=b.length;C<w;C++)f(b[C],S,C,R);else f(b,S,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,M,R){if(u(_,y,M,R)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let w=x[C],I=v(w,!0);h(w,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function h(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,R){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){R[x]===void 0&&(R[x]=[]);let b=R[x],C=!1;for(let w=0;w<S.length;w++)d(S[w],b,w)===!0&&(C=!0);return C}return d(S,R,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let R=y[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,R=16;for(let x=0,b=y.length;x<b;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let w=0,I=C.length;w<I;w++){let z=C[w],L=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(y[x])||Array.isArray(z.value),F=M;for(let U=0,tt=L.length;U<tt;U++){let $=L[U],q=v($,N),nt=M%R,lt=nt%q.boundary,Ct=nt+lt;M+=lt,Ct!==0&&R-Ct<q.storage&&(M+=R-Ct),U===0&&(F=M),M+=q.storage}let V=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new V((M-F)/Float32Array.BYTES_PER_ELEMENT),z.__offset=F}}let S=M%R;return S>0&&(M+=R-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let y=_.target;y.removeEventListener("dispose",g),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:p}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Qv(){return vi===null&&(vi=new lr(jv,16,16,rs,ei),vi.name="DFG_LUT",vi.minFilter=en,vi.magFilter=en,vi.wrapS=oi,vi.wrapT=oi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var zl=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=On}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,g=new Set([Zo,Ko,Yo]),p=new Set([On,ti,gr,Es,qo,$o]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,z=null,L=null,N=null,F=null;this._outputColorSpace=hn;let V=0,U=0,tt=null,$=-1,q=null,nt=new Me,lt=new Me,Ct=null,Z=new fe(0),ut=0,gt=e.width,It=e.height,vt=1,Ht=null,Ae=null,xt=new Me(0,0,gt,It),Ft=new Me(0,0,gt,It),kt=!1,bt=new bs,Vt=new Eo,Xt=!1,le=!1,ge=new qe,We=new G,be=new Me,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ce(){return tt===null?vt:1}let O=n;function Ke(E,k){return e.getContext(E,k)}let ye,ee,ft,Re,Gt,Nt,P,T,B,et,Q,ct,dt,J,j,ot,Rt,D,K,it,at,mt,_t;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let k="webgl2";if(O=Ke(k,E),O===null)throw Ke(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(E){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),qt("WebGLRenderer: "+E.message),E}function Wt(){ye=new hx(O),ye.init(),at=new qv(O,ye),ee=new Qg(O,ye,t,at),ft=new Wv(O,ye),ee.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),L=O.createFramebuffer(),N=O.createFramebuffer(),F=O.createFramebuffer(),Re=new dx(O),Gt=new Pv,Nt=new Xv(O,ye,ft,Gt,ee,at,Re),P=new cx(w),T=new fm(O),mt=new Jg(O,T),B=new ux(O,T,Re,mt),et=new mx(O,B,T,mt,Re),D=new px(O,ee,Nt),j=new tx(Gt),Q=new Cv(w,P,ye,ee,mt,j),ct=new Zv(w,Gt),dt=new Lv,J=new kv(ye),Rt=new Zg(w,P,ft,et,m,l),ot=new Vv(w,et,ee),_t=new Jv(O,Re,ee,ft),K=new jg(O,ye,Re),it=new fx(O,ye,Re),Re.programs=Q.programs,w.capabilities=ee,w.extensions=ye,w.properties=Gt,w.renderLists=dt,w.shadowMap=ot,w.state=ft,w.info=Re}v!==On&&(C=new xx(v,e.width,e.height,o,i,r));let rt=new Uh(w,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(E){E===void 0||E===vt||(vt=E,this.setSize(gt,It,!1))},this.getSize=function(E){return E.set(gt,It)},this.setSize=function(E,k,Y=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=E,It=k,e.width=Math.floor(E*vt),e.height=Math.floor(k*vt),Y===!0&&(e.style.width=E+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(gt*vt,It*vt).floor()},this.setDrawingBufferSize=function(E,k,Y){gt=E,It=k,vt=Y,e.width=Math.floor(E*Y),e.height=Math.floor(k*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===On){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(nt)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,k,Y,W){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,k,Y,W),ft.viewport(nt.copy(xt).multiplyScalar(Ce()).round())},this.getScissor=function(E){return E.copy(Ft)},this.setScissor=function(E,k,Y,W){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,k,Y,W),ft.scissor(lt.copy(Ft).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(E){ft.setScissorTest(kt=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Y=!0){let W=0;if(E){let X=!1;if(tt!==null){let yt=tt.texture.format;X=g.has(yt)}if(X){let yt=tt.texture.type,Lt=p.has(yt),Mt=Rt.getClearColor(),Et=Rt.getClearAlpha(),Bt=Mt.r,$t=Mt.g,pe=Mt.b;Lt?(_[0]=Bt,_[1]=$t,_[2]=pe,_[3]=Et,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Bt,y[1]=$t,y[2]=pe,y[3]=Et,O.clearBufferiv(O.COLOR,0,y))}else W|=O.COLOR_BUFFER_BIT}k&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),Rt.dispose(),dt.dispose(),J.dispose(),Nt.dispose(),Gt.dispose(),P.dispose(),et.dispose(),B.dispose(),mt.dispose(),_t.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",mu),rt.removeEventListener("sessionend",gu),hs.stop()};function te(E){E.preventDefault(),Gr("WebGLRenderer: Context Lost."),I=!0}function zt(){Gr("WebGLRenderer: Context Restored."),I=!1;let E=Re.autoReset,k=ot.enabled,Y=ot.autoUpdate,W=ot.needsUpdate,X=ot.type;Wt(),Re.autoReset=E,ot.enabled=k,ot.autoUpdate=Y,ot.needsUpdate=W,ot.type=X}function St(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let k=E.target;k.removeEventListener("dispose",se),Ze(k)}function Ze(E){qn(E),Gt.remove(E)}function qn(E){let k=Gt.get(E).programs;k!==void 0&&(k.forEach(function(Y){Q.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Y,W,X,yt){k===null&&(k=ce);let Lt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Mt=yp(E,k,Y,W,X);ft.setMaterial(W,Lt);let Et=Y.index,Bt=1;if(W.wireframe===!0){if(Et=B.getWireframeAttribute(Y),Et===void 0)return;Bt=2}let $t=Y.drawRange,pe=Y.attributes.position,Ut=$t.start*Bt,he=($t.start+$t.count)*Bt;yt!==null&&(Ut=Math.max(Ut,yt.start*Bt),he=Math.min(he,(yt.start+yt.count)*Bt)),Et!==null?(Ut=Math.max(Ut,0),he=Math.min(he,Et.count)):pe!=null&&(Ut=Math.max(Ut,0),he=Math.min(he,pe.count));let Xe=he-Ut;if(Xe<0||Xe===1/0)return;mt.setup(X,W,Mt,Y,Et);let Ne,Le=K;if(Et!==null&&(Ne=T.get(Et),Le=it,Le.setIndex(Ne)),X.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*Ce()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(X.isLine){let vn=W.linewidth;vn===void 0&&(vn=1),ft.setLineWidth(vn*Ce()),X.isLineSegments?Le.setMode(O.LINES):X.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else X.isPoints?Le.setMode(O.POINTS):X.isSprite&&Le.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let vn=X._multiDrawStarts,Dt=X._multiDrawCounts,An=X._multiDrawCount,Se=Et?T.get(Et).bytesPerElement:1,us=Gt.get(W).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)us.setValue(O,"_gl_DrawID",_n),Le.render(vn[_n]/Se,Dt[_n])}else if(X.isInstancedMesh)Le.renderInstances(Ut,Xe,X.count);else if(Y.isInstancedBufferGeometry){let vn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,vn);Le.renderInstances(Ut,Xe,Dt)}else Le.render(Ut,Xe)};function pu(E,k,Y,W){z!==null&&E.isNodeMaterial&&z.setObject(W,E),Xt===!0&&j.setState(E,Y,!1),E.transparent===!0&&E.side===Ee&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Cr(E,k,W),E.side=ns,E.needsUpdate=!0,Cr(E,k,W),E.side=Ee):Cr(E,k,W)}this.compile=function(E,k,Y=null){Y===null&&(Y=E),z!==null&&z.renderStart(E,k,Y),S=J.get(Y),S.init(k),b.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),le=this.localClippingEnabled,Xt=j.init(this.clippingPlanes,le),Xt===!0&&j.setGlobalState(this.clippingPlanes,k),z!==null&&ot.render(S.state.shadowsArray,Y,k);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let yt=X.material;if(yt)if(Array.isArray(yt))for(let Lt=0;Lt<yt.length;Lt++){let Mt=yt[Lt];pu(Mt,Y,k,X),W.add(Mt)}else pu(yt,Y,k,X),W.add(yt)}),S=b.pop(),z!==null&&z.renderEnd(),W},this.compileAsync=function(E,k,Y=null){let W=this.compile(E,k,Y);return new Promise(X=>{function yt(){if(W.forEach(function(Lt){let Et=Gt.get(Lt).currentProgram;(Et===void 0||Et.isReady())&&W.delete(Lt)}),W.size===0){X(E);return}setTimeout(yt,10)}ye.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ac=null;function vp(E){ac&&ac(E)}function mu(){hs.stop()}function gu(){hs.start()}let hs=new od;hs.setAnimationLoop(vp),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(E){ac=E,rt.setAnimationLoop(E),E===null?hs.stop():hs.start()},rt.addEventListener("sessionstart",mu),rt.addEventListener("sessionend",gu),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(E,k);let Y=rt.enabled===!0&&rt.isPresenting===!0,W=C!==null&&(tt===null||Y)&&C.begin(w,tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,k,tt),S=J.get(E,b.length),S.init(k),S.state.textureUnits=Nt.getTextureUnits(),b.push(S),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Vt.setFromArrayCamera(k):bt.setFromProjectionMatrix(ge,Vn,k.reversedDepth),le=this.localClippingEnabled,Xt=j.init(this.clippingPlanes,le),R=dt.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=w.xr.getDepthSensingMesh();Lt!==null&&oc(Lt,k,-1/0,w.sortObjects)}oc(E,k,0,w.sortObjects),R.finish(),z!==null&&z.updateLights(S.state.lightsArray),w.sortObjects===!0&&R.sort(Ht,Ae),we=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,we&&Rt.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&j.beginShadows();let X=S.state.shadowsArray;if(ot.render(X,E,k),Xt===!0&&j.endShadows(),(W&&C.hasRenderPass())===!1){let Lt=R.opaque,Mt=R.transmissive;if(S.setupLights(),k.isArrayCamera){let Et=k.cameras;if(Mt.length>0)for(let Bt=0,$t=Et.length;Bt<$t;Bt++){let pe=Et[Bt];vu(Lt,Mt,E,pe)}we&&Rt.render(E);for(let Bt=0,$t=Et.length;Bt<$t;Bt++){let pe=Et[Bt];xu(R,E,pe,pe.viewport)}}else Mt.length>0&&vu(Lt,Mt,E,k),we&&Rt.render(E),xu(R,E,k)}tt!==null&&U===0&&(Nt.updateMultisampleRenderTarget(tt),Nt.updateRenderTargetMipmap(tt)),W&&C.end(w),E.isScene===!0&&E.onAfterRender(w,E,k),mt.resetDefaultState(),$=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],Nt.setTextureUnits(S.state.textureUnits),Xt===!0&&j.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,z!==null&&z.renderEnd()};function oc(E,k,Y,W){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Lt=k.isArrayCamera?Vt:bt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){W&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Mt=et.update(E),Et=E.material;Et.visible&&R.push(E,Mt,Et,Y,be.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Lt=k.isArrayCamera?Vt:bt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){let Mt=et.update(E),Et=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),be.copy(Mt.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Et)){let Bt=Mt.groups;for(let $t=0,pe=Bt.length;$t<pe;$t++){let Ut=Bt[$t],he=Et[Ut.materialIndex];he&&he.visible&&R.push(E,Mt,he,Y,be.z,Ut,k)}}else Et.visible&&R.push(E,Mt,Et,Y,be.z,null,k)}}}let yt=E.children;for(let Lt=0,Mt=yt.length;Lt<Mt;Lt++)oc(yt[Lt],k,Y,W)}function xu(E,k,Y,W){let{opaque:X,transmissive:yt,transparent:Lt}=E;S.setupLightsView(Y),Xt===!0&&j.setGlobalState(w.clippingPlanes,Y),W&&ft.viewport(nt.copy(W)),X.length>0&&Ca(X,k,Y),yt.length>0&&Ca(yt,k,Y),Lt.length>0&&Ca(Lt,k,Y),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function vu(E,k,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ut=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new pn(1,1,{generateMipmaps:!0,type:Ut?ei:On,minFilter:ki,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let yt=S.state.transmissionRenderTarget[W.id],Lt=W.viewport||nt;yt.setSize(Lt.z*w.transmissionResolutionScale,Lt.w*w.transmissionResolutionScale);let Mt=w.getRenderTarget(),Et=w.getActiveCubeFace(),Bt=w.getActiveMipmapLevel();w.setRenderTarget(yt),w.getClearColor(Z),ut=w.getClearAlpha(),ut<1&&w.setClearColor(16777215,.5),w.clear(),we&&Rt.render(Y);let $t=w.toneMapping;w.toneMapping=gi;let pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Xt===!0&&j.setGlobalState(w.clippingPlanes,W),Ca(E,Y,W),Nt.updateMultisampleRenderTarget(yt),Nt.updateRenderTargetMipmap(yt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let he=0,Xe=k.length;he<Xe;he++){let Ne=k[he],{object:Le,geometry:vn,material:Dt,group:An}=Ne;if(Dt.side===Ee&&Le.layers.test(W.layers)){let Se=Dt.side;Dt.side=mn,Dt.needsUpdate=!0,_u(Le,Y,W,vn,Dt,An),Dt.side=Se,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Nt.updateMultisampleRenderTarget(yt),Nt.updateRenderTargetMipmap(yt))}w.setRenderTarget(Mt,Et,Bt),w.setClearColor(Z,ut),pe!==void 0&&(W.viewport=pe),w.toneMapping=$t}function Ca(E,k,Y){let W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,yt=E.length;X<yt;X++){let Lt=E[X],{object:Mt,geometry:Et,group:Bt}=Lt,$t=Lt.material;$t.allowOverride===!0&&W!==null&&($t=W),Mt.layers.test(Y.layers)&&_u(Mt,k,Y,Et,$t,Bt)}}function _u(E,k,Y,W,X,yt){z!==null&&X.isNodeMaterial&&z.setObject(E,X),E.onBeforeRender(w,k,Y,W,X,yt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(w,k,Y,W,E,yt),X.transparent===!0&&X.side===Ee&&X.forceSinglePass===!1?(X.side=mn,X.needsUpdate=!0,w.renderBufferDirect(Y,k,W,X,E,yt),X.side=ns,X.needsUpdate=!0,w.renderBufferDirect(Y,k,W,X,E,yt),X.side=Ee):w.renderBufferDirect(Y,k,W,X,E,yt),E.onAfterRender(w,k,Y,W,X,yt)}function yu(E){let k=0;for(let Y of E)Y.texture!==null&&k++;return k}function Cr(E,k,Y){k.isScene!==!0&&(k=ce);let W=Gt.get(E),X=S.state.lights,yt=S.state.shadowsArray,Lt=X.state.version,Mt=Q.getParameters(E,X.state,yt,k,Y,S.state.lightProbeGridArray),Et=Q.getProgramCacheKey(Mt),Bt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=P.get(E.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",se),Bt=new Map,W.programs=Bt,W.programVariants=new Map);let pe=Bt.get(Et);if(pe!==void 0){if(W.currentProgram===pe&&W.lightsStateVersion===Lt)return bu(E,Mt),pe}else Mt.uniforms=Q.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,Y,Mt),E.onBeforeCompile(Mt,w),pe=Q.acquireProgram(Mt,Et),Bt.set(Et,pe),W.uniforms=Mt.uniforms;let Ut=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=j.uniform),bu(E,Mt),W.needsLights=bp(E),W.lightsStateVersion=Lt,W.needsLights&&(Ut.ambientLightColor.value=X.state.ambient,Ut.sunLights.value=X.state.sun,Ut.sunLightShadows.value=X.state.sunShadow,Ut.directionalLights.value=X.state.directional,Ut.directionalLightShadows.value=X.state.directionalShadow,Ut.spotLights.value=X.state.spot,Ut.spotLightShadows.value=X.state.spotShadow,Ut.rectAreaLights.value=X.state.rectArea,Ut.ltc_1.value=X.state.rectAreaLTC1,Ut.ltc_2.value=X.state.rectAreaLTC2,Ut.pointLights.value=X.state.point,Ut.pointLightShadows.value=X.state.pointShadow,Ut.hemisphereLights.value=X.state.hemi,Ut.sunShadowMatrix.value=X.state.sunShadowMatrix,Ut.sunShadowCascade.value=X.state.sunShadowCascade,Ut.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ut.spotLightMatrix.value=X.state.spotLightMatrix,Ut.spotLightMap.value=X.state.spotLightMap,Ut.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=yu(S.state.lightProbeGridArray),W.currentProgram=pe,W.uniformsList=null,pe}function _p(E,k,Y,W,X){let yt=Gt.get(E),Lt=yt.currentProgram.id+","+W+","+X,Mt=yt.programVariants.get(Lt);return Mt===void 0?(Mt=Cr(E,k,Y),yt.programVariants.set(Lt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=X),Mt}function Mu(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=xr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function bu(E,k){let Y=Gt.get(E);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function yp(E,k,Y,W,X){k.isScene!==!0&&(k=ce),Nt.resetTextureUnits();let yt=k.fog,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,Mt=tt===null?w.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:me.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Bt=P.get(W.envMap||Lt,Et),$t=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!Y.morphAttributes.position,he=!!Y.morphAttributes.normal,Xe=!!Y.morphAttributes.color,Ne=gi;W.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ne=w.toneMapping);let Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vn=Le!==void 0?Le.length:0,Dt=Gt.get(W),An=S.state.lights;if(Xt===!0&&(le===!0||E!==q)){let ze=E===q&&W.id===$;j.setState(W,E,ze)}let Se=!1,us=!1;W.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==An.state.version||X.isBatchedMesh&&Dt.batching===!1||!X.isBatchedMesh&&Dt.batching===!0||X.isBatchedMesh&&Dt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Dt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Dt.instancing===!1||!X.isInstancedMesh&&Dt.instancing===!0||X.isSkinnedMesh&&Dt.skinning===!1||!X.isSkinnedMesh&&Dt.skinning===!0||X.isInstancedMesh&&Dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Dt.instancingMorph===!1&&X.morphTexture!==null||Dt.envMap!==Bt||W.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==pe||Dt.morphTargets!==Ut||Dt.morphNormals!==he||Dt.morphColors!==Xe||Dt.morphTargetsCount!==vn||Dt.numLightProbeGrids!==yu(S.state.lightProbeGridArray)?Se=!0:(Dt.outputColorSpace!==Mt||Dt.toneMapping!==Ne)&&(us=!0):(Se=!0,Dt.__version=W.version);let _n=Dt.currentProgram;(Se===!0||us===!0)&&(_n=us===!0?_p(W,k,X,Mt,Ne):Cr(W,k,X),z&&W.isNodeMaterial&&z.onUpdateProgram(W,_n,Dt));let Pa=!1,Xi=!1,fs=!1,ve=_n.getUniforms(),ln=Dt.uniforms;if(ft.useProgram(_n.program)&&(Pa=!0,Xi=!0,fs=!0),W.id!==$&&($=W.id,Xi=!0),Pa||q!==E){ft.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",E.projectionMatrix),ve.setValue(O,"viewMatrix",E.matrixWorldInverse);let Qe=ve.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,We.setFromMatrixPosition(E.matrixWorld)),ee.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Xi=!0,fs=!0)}if(Dt.needsLights&&(An.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",An.state.sunShadowMap,Nt),An.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",An.state.directionalShadowMap,Nt),An.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",An.state.spotShadowMap,Nt),An.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",An.state.pointShadowMap,Nt)),X.isSkinnedMesh){ve.setOptional(O,X,"bindMatrix"),ve.setOptional(O,X,"bindMatrixInverse");let ze=X.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ve.setValue(O,"boneTexture",ze.boneTexture,Nt))}X.isBatchedMesh&&(ve.setOptional(O,X,"batchingTexture"),ve.setValue(O,"batchingTexture",X._matricesTexture,Nt),ve.setOptional(O,X,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",X._indirectTexture,Nt),ve.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",X._colorsTexture,Nt));let $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&D.update(X,Y,_n),(Xi||Dt.receiveShadow!==X.receiveShadow)&&(Dt.receiveShadow=X.receiveShadow,ve.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Qv()),Xi){if(ve.setValue(O,"toneMappingExposure",w.toneMappingExposure),Dt.needsLights&&Mp(ln,fs),yt&&W.fog===!0&&ct.refreshFogUniforms(ln,yt),ct.refreshMaterialUniforms(ln,W,vt,It,S.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let ze=M,Qe=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(ze.textures[Qe]=ii.texture,ze.min[Qe]=ii.boundingBox.min,ze.max[Qe]=ii.boundingBox.max,ze.resolution[Qe]=ii.resolution,ze.intensity[Qe]=ii.intensity,Qe++);for(let ii in ze)ze[ii].length=Qe;ln.probesSH.value=ze.textures,ln.probesMin.value=ze.min,ln.probesMax.value=ze.max,ln.probesResolution.value=ze.resolution,ln.probesIntensity.value=ze.intensity}xr.upload(O,Mu(Dt),ln,Nt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(xr.upload(O,Mu(Dt),ln,Nt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(O,"center",X.center),ve.setValue(O,"modelViewMatrix",X.modelViewMatrix),ve.setValue(O,"normalMatrix",X.normalMatrix),ve.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ze=W.uniformsGroups;for(let Qe=0,ii=ze.length;Qe<ii;Qe++){let wu=ze[Qe];_t.update(wu,_n),_t.bind(wu,_n)}}return _n}function Mp(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function bp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(E,k,Y){let W=Gt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(E.texture).__webglTexture=k,Gt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let Y=Gt.get(E);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Y=0){tt=E,V=k,U=Y;let W=null,X=!1,yt=!1;if(E){let Mt=Gt.get(E);if(Mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),nt.copy(E.viewport),lt.copy(E.scissor),Ct=E.scissorTest,ft.viewport(nt),ft.scissor(lt),ft.setScissorTest(Ct),$=-1;return}else if(Mt.__webglFramebuffer===void 0)Nt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Nt.rebindTextures(E,Gt.get(E.texture).__webglTexture,Gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(Mt.__boundDepthTexture!==$t){if($t!==null&&Gt.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(E)}}let Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);let Bt=Gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?W=Bt[k][Y]:W=Bt[k],X=!0):E.samples>0&&Nt.useMultisampledRTT(E)===!1?W=Gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?W=Bt[Y]:W=Bt,nt.copy(E.viewport),lt.copy(E.scissor),Ct=E.scissorTest}else nt.copy(xt).multiplyScalar(vt).round(),lt.copy(Ft).multiplyScalar(vt).round(),Ct=kt;if(Y!==0&&(W=L),ft.bindFramebuffer(O.FRAMEBUFFER,W)&&ft.drawBuffers(E,W),ft.viewport(nt),ft.scissor(lt),ft.setScissorTest(Ct),X){let Mt=Gt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,Y)}else if(yt){let Mt=k;for(let Et=0;Et<E.textures.length;Et++){let Bt=Gt.get(E.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,Bt.__webglTexture,Y,Mt)}}else if(E!==null&&Y!==0){let Mt=Gt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,Y)}$=-1};function Su(E){let k=Gt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=ee.textureFormatReadable(E.format),k.__typeReadable=ee.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Y,W,X,yt,Lt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Bt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Et);try{let $t=E.textures[Mt],pe=$t.format,Ut=$t.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let he=Su($t);if(he.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-W&&Y>=0&&Y<=E.height-X&&O.readPixels(k,Y,W,X,at.convert(pe),at.convert(Ut),yt)}finally{ft.bindFramebuffer(O.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,k,Y,W,X,yt,Lt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(k>=0&&k<=E.width-W&&Y>=0&&Y<=E.height-X){let Bt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Et);let $t=E.textures[Mt],pe=$t.format,Ut=$t.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let he=Su($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Xe),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(k,Y,W,X,at.convert(pe),at.convert(Ut),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(O.READ_FRAMEBUFFER,Bt);let Ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lf(O,Ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Xe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Xe),O.deleteSync(Ne),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(E.image.width*W),yt=Math.floor(E.image.height*W),Lt=k!==null?k.x:0,Mt=k!==null?k.y:0;Nt.setTexture2D(E,0),ft.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Lt,Mt,X,yt),ft.unbindTexture()},this.copyTextureToTexture=function(E,k,Y=null,W=null,X=0,yt=0){let Lt,Mt,Et,Bt,$t,pe,Ut,he,Xe,Ne=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(Y!==null)Lt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,$t=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let ve=Math.pow(2,-X);Lt=Math.floor(E.width*ve),Mt=Math.floor(E.height*ve),E.isDataArrayTexture?Et=Ne.depth:E.isData3DTexture?Et=Math.floor(Ne.depth*ve):Et=1,Bt=0,$t=0,pe=0}W!==null?(Ut=W.x,he=W.y,Xe=W.z):(Ut=0,he=0,Xe=0);let Le=at.convert(k.format),vn=at.convert(k.type),Dt;k.isData3DTexture?(Nt.setTexture3D(k,0),Dt=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Nt.setTexture2DArray(k,0),Dt=O.TEXTURE_2D_ARRAY):(Nt.setTexture2D(k,0),Dt=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let An=ft.getParameter(O.UNPACK_ROW_LENGTH),Se=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),us=ft.getParameter(O.UNPACK_SKIP_PIXELS),_n=ft.getParameter(O.UNPACK_SKIP_ROWS),Pa=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Ne.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ne.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),ft.pixelStorei(O.UNPACK_SKIP_ROWS,$t),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,pe);let Xi=E.isDataArrayTexture||E.isData3DTexture,fs=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let ve=Gt.get(E),ln=Gt.get(k),$n=Gt.get(ve.__renderTarget),ze=Gt.get(ln.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,$n.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Qe=0;Qe<Et;Qe++)Xi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(E).__webglTexture,X,pe+Qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(k).__webglTexture,yt,Xe+Qe)),O.blitFramebuffer(Bt,$t,Bt+Lt,$t+Mt,Ut,he,Ut+Lt,he+Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Gt.has(E)){let ve=Gt.get(E),ln=Gt.get(k);ft.bindFramebuffer(O.READ_FRAMEBUFFER,N),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let $n=0;$n<Et;$n++)Xi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,X,pe+$n):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,X),fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,yt,Xe+$n):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,yt),X!==0?O.blitFramebuffer(Bt,$t,Bt+Lt,$t+Mt,Ut,he,Ut+Lt,he+Mt,O.COLOR_BUFFER_BIT,O.NEAREST):fs?O.copyTexSubImage3D(Dt,yt,Ut,he,Xe+$n,Bt,$t,Lt,Mt):O.copyTexSubImage2D(Dt,yt,Ut,he,Bt,$t,Lt,Mt);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fs?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Dt,yt,Ut,he,Xe,Lt,Mt,Et,Le,vn,Ne.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,yt,Ut,he,Xe,Ne.width,Ne.height,Et,Le,Ne.data):O.texSubImage3D(Dt,yt,Ut,he,Xe,Lt,Mt,Et,Le,vn,Ne):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Ut,he,Lt,Mt,Le,vn,Ne.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Ut,he,Ne.width,Ne.height,Le,Ne.data):O.texSubImage2D(O.TEXTURE_2D,yt,Ut,he,Lt,Mt,Le,vn,Ne);ft.pixelStorei(O.UNPACK_ROW_LENGTH,An),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,us),ft.pixelStorei(O.UNPACK_SKIP_ROWS,_n),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,Pa),yt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Dt),ft.unbindTexture()},this.initRenderTarget=function(E){Gt.get(E).__webglFramebuffer===void 0&&Nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Nt.setTextureCube(E,0):E.isData3DTexture?Nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Nt.setTexture2DArray(E,0):Nt.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){V=0,U=0,tt=null,ft.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var kl=[-.6603,.5002,-.5602],Xn=`
precision highp float;
uniform float uExp;
const vec3 SD=vec3(-0.6603,0.5002,-0.5602),SC=vec3(3.15,2.22,1.28),SK=vec3(.47,.50,.62);
float sunAt(vec3 p){vec2 q=abs(p.xz+SD.xz*(32.8-p.y)*.62)-vec2(56.,37.5);float d=length(max(q,0.))+min(max(q.x,q.y),0.);return smoothstep(9.9,9.1,d);} // ظل السقف
// هوا الملعب: غبار ناعم بيضوّي جهة الشمس، وأشعة بتبيّن من تحت السقف
vec3 air(vec3 c,vec3 p){vec3 r=p-cameraPosition;float d=length(r);r/=d;float g=pow(.5+.5*dot(r,normalize(vec3(SD.x,.12,SD.z))),3.5);float a=(1.-exp(-max(d-20.,0.)*mix(.0022,.0052,g)))*mix(.85,.22,smoothstep(5.,18.,cameraPosition.y)); if(a<.004)return c; // من فوق طبقة الغبار أخفّ
 float L=.75; if(cameraPosition.y<14.){L=0.;for(int i=0;i<3;i++)L+=sunAt(cameraPosition+r*d*(.42+.24*float(i)));L/=3.;}
 return mix(c,mix(vec3(.30,.31,.38),vec3(1.55,.98,.50),g)*(.40+.75*L),a);}
vec3 tone(vec3 c){c*=uExp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=clamp(c,0.,1.);float l_=dot(c,vec3(.3,.6,.1));c=mix(vec3(l_),c,1.10);c*=mix(vec3(.90,.97,1.12),vec3(1.05,1.,.93),smoothstep(.0,.45,l_));c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
`,yi={uExp:{value:1},uTime:{value:0}},Ol=82,os=22,rn,kh,Mr,vd,Wn={},Tt={},_d={};async function Md(s,t=()=>{}){let e=async a=>{let o=await fetch(s+a+"?v="+(window.__v||""));if(!o.ok)throw new Error(a);return t(),o},n=new ws,i=a=>new Promise((o,l)=>n.load(s+a+"?v="+(window.__v||""),c=>{c.colorSpace=hn,c.flipY=!1,c.anisotropy=4,t(),o(c)},void 0,l)),r;[rn,Mr,kh,vd,...r]=await Promise.all([e("people.json").then(a=>a.json()),e("people.bin").then(a=>a.arrayBuffer()),e("anim.json").then(a=>a.json()),e("anim.bin").then(a=>a.arrayBuffer()),i("m.webp"),i("f.webp"),i("mh.webp"),i("fh.webp")]),rn.tex={m:r[0],f:r[1],mh:r[2],fh:r[3]},rn.bones.forEach((a,o)=>Tt[a]=o),rn.bones.forEach((a,o)=>_d[o]=Tt[a.endsWith("_l")?a.slice(0,-1)+"r":a.endsWith("_r")?a.slice(0,-1)+"l":a]);for(let a in kh){let[o,l,c,f]=kh[a],h=new Int16Array(vd,o,l*91),u=new Float32Array(l*91);for(let m=0;m<u.length;m++)u[m]=m%91<3?h[m]/8e3:h[m]/32767;Wn[a]={n:a,f:l,loop:!!c,ev:f,d:u,dur:(c?l:l-1)/30};let d=new Float32Array(u.length);for(let m=0;m<l;m++){let v=m*91;d[v]=-u[v],d[v+1]=u[v+1],d[v+2]=u[v+2];for(let g=0;g<os;g++){let p=v+3+_d[g]*4,_=v+3+g*4;d[_]=u[p],d[_+1]=-u[p+1],d[_+2]=-u[p+2],d[_+3]=u[p+3]}}Wn[a+"M"]={n:a+"M",f:l,loop:!!c,ev:f,d,dur:Wn[a].dur}}for(let a of"mf"){let o=rn[a].heads;rn[a].off=rn.parents.map((l,c)=>l<0?o[c]:[o[c][0]-o[l][0],o[c][1]-o[l][1],o[c][2]-o[l][2]]),rn[a].leg=o[Tt.pelvis][1]/.94234}return rn}var Tn=Tt;var t1=new Set(["spine_02","spine_03","neck_01","head","clavicle_l","upperarm_l","lowerarm_l","hand_l","clavicle_r","upperarm_r","lowerarm_r","hand_r"]),Bi=new Float32Array(91),as=new Float32Array(os*4),yr=new Float32Array(os*3);function Bl(s,t,e){let n=t*30;s.loop?(n%=s.f,n<0&&(n+=s.f)):n=Math.max(0,Math.min(s.f-1,n));let i=Math.floor(n),r=n-i,a=s.loop?(i+1)%s.f:Math.min(s.f-1,i+1),o=i*91,l=a*91,c=s.d;for(let f=0;f<91;f++)e[f]=c[o+f]+(c[l+f]-c[o+f])*r}function Hl(s,t,e,n){if(!(e<=0)){if(!n)for(let i=0;i<3;i++)s[i]+=(t[i]-s[i])*e;for(let i=0;i<os;i++){if(n&&!n[i])continue;let r=3+i*4,a=s[r]*t[r]+s[r+1]*t[r+1]+s[r+2]*t[r+2]+s[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)s[r+l]=s[r+l]*(1-e)+t[r+l]*o}}}function e1(s){for(let t=0;t<os;t++){let e=3+t*4,n=1/(Math.hypot(s[e],s[e+1],s[e+2],s[e+3])||1);s[e]*=n,s[e+1]*=n,s[e+2]*=n,s[e+3]*=n}}function Ot(s,t,e,n){let i=3+t*4,r=Math.sin(n/2),a=Math.cos(n/2),o=e===0?r:0,l=e===1?r:0,c=e===2?r:0,f=s[i],h=s[i+1],u=s[i+2],d=s[i+3];s[i]=a*f+o*d+l*u-c*h,s[i+1]=a*h-o*u+l*d+c*f,s[i+2]=a*u+o*h-l*f+c*d,s[i+3]=a*d-o*f-l*h-c*u}var n1=.48,Oh={shot:.345,pass:.3,drive:.3},Bh=null,Cs=null,i1=[0,.18,0,.8,0,0],br=class{constructor(t,e=1){this.k=t,this.scale=e,this.o=new Float32Array(91),this.ph=Math.random(),this.idt=Math.random()*3,this.w=[1,0,0,0,0,0],this.act=null,this.aw=0,this.at=0,this.old=null,this.ow=0,this.lean=0,this.pitch=0,this.look=0,this.up=0,this.upc=null,this.bones=new Float32Array(os*12),this.joint=new Float32Array(os*3),this.lv=0;let n=()=>Math.random()-.5;if(this.sty=[n()*.7+.1,n()*.3+.08,n()*.6,n()*.16],!Cs){Cs=rn.bones.map(()=>-1);for(let i of["_l","_r"])Cs[Tt["upperarm"+i]]=Tt["lowerarm"+i],Cs[Tt["lowerarm"+i]]=Tt["hand"+i]}Bh||(Bh=rn.bones.map(i=>t1.has(i)))}update(t,e){let n=this.o,i=Math.hypot(t.vx,t.vz),r=Math.sin(t.h),a=Math.cos(t.h),o=t.vx*r+t.vz*a,l=t.vx*a-t.vz*r,c=1-Math.exp(-e*11),f=this.w,h=[0,0,0,0,0,0],u=i>.5?Math.abs(l)/i:0,d=o<-.35*i&&i>.5;if(i<.35)h[0]=1;else if(u>.72&&i<5.2)h[l>0?4:5]=Math.min(1,i/1.6),h[0]=1-Math.min(1,i/1.6);else if(i<1.7){let x=(i-.35)/1.35;h[0]=1-x,h[1]=x}else if(i<3.6){let x=(i-1.7)/1.9;h[1]=1-x,h[2]=x}else{let x=Math.min(1,(i-3.6)/2.6);h[2]=1-x,h[3]=x}let m=0;for(let x=0;x<6;x++)f[x]+=(h[x]-f[x])*c,m+=f[x];if(this.ph+=(d?-1:1)*e*Da(i)*(i>.2?1:0),t.gp>=0&&i>.6){let x=t.gp-this.ph;x-=Math.round(x),this.ph+=x*Math.min(1,e*15)}this.ph-=Math.floor(this.ph),this.idt+=e;let v=!0,g=0,p=[Wn.idle,Wn.walk,Wn.jog,Wn.run,Wn.side,Wn.sideM];for(let x=0;x<6;x++){let b=f[x]/m;b<.01||(Bl(t.idle&&x===0?Wn[t.idle]:p[x],x?(this.ph+i1[x])%1*p[x].dur:this.idt,Bi),g+=b,v?(n.set(Bi),v=!1):Hl(n,Bi,b/g))}if(t.act!==(this.act&&this.act.n)&&(this.act&&this.aw>.05&&(this.old=this.act,this.ot=this.at,this.ow=this.aw),this.act=t.act?Wn[t.act]:null,this.act?this.aw=0:this.aw=0),this.old&&(this.ow-=e*5,this.ow<=0?this.old=null:(Bl(this.old,this.ot+=e,Bi),Hl(n,Bi,Math.min(1,this.ow)))),this.act){this.at=t.at||0;let x=this.act,b=x.loop?1:Math.min(1,Math.max(0,(x.dur+.02-this.at)/.2));this.aw=Math.min(1,this.aw+e*(t.snap?60:13)),Bl(x,this.at,Bi),Hl(n,Bi,this.aw*(x.n[0]==="f"?1:b)),!x.loop&&x.n[0]!=="f"&&(this.aw=Math.min(this.aw,Math.max(b,.001)))}t.up&&(this.upc=Wn[t.up]),this.up+=((t.up?1:0)-this.up)*(1-Math.exp(-e*9)),this.up>.02&&this.upc&&(Bl(this.upc,this.idt,Bi),Hl(n,Bi,this.up*.92,Bh)),e1(n);{let x=(1-this.aw*(this.act?1:0))*(f[1]+f[2]+f[3])/m,b=x*Math.max(0,Math.min(1,(i-2.6)/4.4)),C=this.sty;if(b>.01){let w=[Tt.thigh_l,Tt.thigh_r].map(I=>2*Math.atan2(n[3+I*4],n[6+I*4]));this.tm=(this.tm??-.3)+((w[0]+w[1])/2-(this.tm??-.3))*(1-Math.exp(-e*5)),["_l","_r"].forEach((I,z)=>{let L=(w[z]-this.tm)*b*n1;Ot(n,Tt["thigh"+I],0,L),Ot(n,Tt["foot"+I],0,-L*.45);let N=z?-1:1,F=Tt["upperarm"+I],V=2*Math.atan2(n[3+F*4],n[6+F*4]);Ot(n,F,0,V*b*C[0]),Ot(n,F,2,N*C[1]*b),Ot(n,Tt["lowerarm"+I],0,C[2]*b)}),Ot(n,Tt.spine_01,0,C[3]*b)}}if(this.act&&Oh[this.act.n.replace(/M$/,"")]){let x=this.act.n,b=x.endsWith("M")&&Oh[x.slice(0,-1)],C=Oh[b?x.slice(0,-1):x],w=b?"_l":"_r",I=(this.at-C+.16)/.16,z=(this.at-C)/.3,L=this.aw;if(I>0&&I<1){let N=Math.sin(I*Math.PI)*L;Ot(n,Tt["thigh"+w],0,.42*N),Ot(n,Tt["calf"+w],0,.75*N),Ot(n,Tt.spine_01,0,-.08*N)}else if(z>0&&z<1){let N=Math.sin(z*Math.PI)*L;Ot(n,Tt["thigh"+w],0,(x[0]==="p"?-.12:-.32)*N),Ot(n,Tt.spine_01,0,.14*N)}}let _=e>0?(i-this.lv)/e:0;this.lv=i;let y=1-this.aw*(this.act?1:0),M=this.ph0===void 0?0:Math.atan2(Math.sin(t.h-this.ph0),Math.cos(t.h-this.ph0))/Math.max(e,.004);this.ph0=t.h;let R=1-Math.exp(-e*7);this.lean+=(Math.max(-.44,Math.min(.44,-M*i*.0155))-this.lean)*R,this.pitch+=(Math.max(-.16,Math.min(.2,_*.016+i*.009))-this.pitch)*R;let S=Math.max(-1.15,Math.min(1.15,t.look||0));if(this.look+=(S-this.look)*(1-Math.exp(-e*8)),(y>.1||t.lookAlways)&&(Ot(n,Tt.head,1,this.look*.55),Ot(n,Tt.neck_01,1,this.look*.3),Ot(n,Tt.spine_03,1,this.look*.15)),t.nod&&(Ot(n,Tt.head,0,t.nod*.5),Ot(n,Tt.spine_02,0,t.nod*.5),Ot(n,Tt.spine_01,0,t.nod*.3)),t.idle==="stand"||t.calm){let x=y*this.w[0];Ot(n,Tt.thigh_l,2,-.16*x),Ot(n,Tt.thigh_r,2,.16*x)}{let x=t.jk&&!t.act&&!t.sk?t.jk:0;this.jk=(this.jk||0)+(x-(this.jk||0))*(1-Math.exp(-e*8)),this.cr=(this.cr||0)+(Math.max(t.cr||0,t.sk&&t.sk!=="trap"&&t.sk!=="spin"&&t.sk!=="drag"?.42*Math.sin(Math.min(1,t.sku)*Math.PI):0)-(this.cr||0))*(1-Math.exp(-e*16));let b=Math.max(this.jk*y,this.cr);if(t.dn=0,b>.02){let C=.27*b+.84*this.cr;for(let w of["_l","_r"]){let I=w==="_l"?1:-1;Ot(n,Tt["thigh"+w],0,-C),Ot(n,Tt["calf"+w],0,C*2),Ot(n,Tt["foot"+w],0,-C),Ot(n,Tt["thigh"+w],2,-.13*I*b),Ot(n,Tt["upperarm"+w],2,.34*I*b)}Ot(n,Tt.spine_01,0,.2*b),Ot(n,Tt.head,0,-.16*b),t.dn=-.84*(1-Math.cos(C))*this.scale-.008*b}}if(t.sk==="trap"){let x=Math.sin(t.sku*Math.PI);Ot(n,Tt.thigh_r,0,-.5*x),Ot(n,Tt.calf_r,0,.42*x),Ot(n,Tt.spine_01,0,.12*x),Ot(n,Tt.upperarm_l,2,.3*x),Ot(n,Tt.upperarm_r,2,-.3*x)}else if(t.sk){let x=t.sku,b=Math.sin(Math.min(1,x*1.15)*Math.PI),C=t.sk==="stepM"||t.sk==="fakeM"?-1:1;if(t.sk==="spin")Ot(n,Tt.thigh_r,0,-.55*b),Ot(n,Tt.calf_r,0,.8*b);else if(t.sk==="drag")Ot(n,Tt.thigh_r,0,-.7*b),Ot(n,Tt.calf_r,0,.5*b);else{let w=C>0?"_r":"_l",I=Math.sin(Math.min(1,x/.5)*Math.PI),z=x>.5?Math.sin((x-.5)*2*Math.PI):0,L=t.sk[0]==="s";L?(Ot(n,Tt["thigh"+w],0,-.85*I),Ot(n,Tt["calf"+w],0,.55*I),Ot(n,Tt["thigh"+w],2,-C*(.62*Math.sin(Math.min(1,x/.5)*Math.PI*.75)*(x<.5?1:1-(x-.5)*2)-.3*Math.sin(Math.min(1,x/.22)*Math.PI)))):(Ot(n,Tt["thigh"+w],2,-C*.55*I),Ot(n,Tt["calf"+w],0,.25*I));let N=L?.3:.42;Ot(n,Tt.spine_01,2,C*(N*I-.22*z)),Ot(n,Tt.spine_02,2,C*(N*.7*I-.15*z)),Ot(n,Tt.head,2,-C*N*.8*I)}Ot(n,Tt.upperarm_l,2,.5*b),Ot(n,Tt.upperarm_r,2,-.5*b),Ot(n,Tt.spine_01,0,.16*b)}this.celP(t,e,n),t.ik&&(this.ik=t.ik);{let x=t.ik?1:0;this.ikw=t.snap?x:(this.ikw||0)+(x-(this.ikw||0))*(1-Math.exp(-e*(x?22:7)))}if(t.lw=0,t.tap>0&&!t.sk&&t.bl){t.lw=t.tap;let x=t.tapS;t.lt=Tt["thigh"+x],t.lc=Tt["calf"+x],t.lf=Tt["foot"+x]}if(t.sk&&t.bl){let x=t.sku,b=(w,I)=>x<=w||x>=I?0:Math.min(1,Math.sin((x-w)/(I-w)*Math.PI)*1.8),C="_r";if(t.sk==="trap")t.lw=b(-.35,.8);else if(t.sk==="drag")t.lw=b(.02,.75);else if(t.sk[0]==="f"||t.sk.startsWith("step"))t.lw=b(.5,.9),C=t.sk.endsWith("M")?"_l":"_r";else if(t.sk==="spin"){t.lw=b(0,.48);let w=b(.46,.95);w>t.lw&&(t.lw=w,C="_l")}t.lt=Tt["thigh"+C],t.lc=Tt["calf"+C],t.lf=Tt["foot"+C]}if(t.roll=0,t.dv){let x=(w,I,z)=>(z=Math.max(0,Math.min(1,(z-w)/(I-w))),z*z*(3-2*z)),b=x(.08,.3,t.at)*(1-x(.62,.95,t.at)),C=n[1]*rn[this.k].leg*this.scale;t.dv<0?t.y=-Math.max(0,C-.26)*.85*b:(t.y=.3*b,t.roll=.55*b*t.ds)}t.dn&&!t.dv&&(t.y=(t.y||0)+t.dn),this.solve(t,y)}celP(t,e,n){this.cw=(this.cw||0)+((t.cel?1:0)-(this.cw||0))*(1-Math.exp(-e*10)),t.cel&&(this.cn=t.cel,this.ct=t.at);let i=this.cw,r=this.ct||0;if(i<.02)return;let a=(l,c,f,h=0)=>{let u=l==="_l"?1:-1;for(let d of["upperarm","lowerarm"]){let m=3+Tt[d+l]*4;for(let v=0;v<4;v++)n[m+v]=n[m+v]*(1-i)+(v===3?i:0)}Ot(n,Tt["upperarm"+l],2,u*c*i),Ot(n,Tt["upperarm"+l],0,-h*i),Ot(n,Tt["lowerarm"+l],2,u*f*i)},o=this.sty[0];if(this.cn==="crun")a("_r",2.75+Math.sin(r*9)*.12,.1),Ot(n,Tt.head,0,-.18*i);else if(this.cn==="cfly")a("_l",1.5,.05),a("_r",1.5,.05),Ot(n,Tt.spine_01,2,Math.sin(r*4.2)*.3*i);else if(this.cn==="heart"){let l=Math.sin(r*3)*.05;a("_l",2.55+l,1.4),a("_r",2.55+l,1.4),Ot(n,Tt.spine_01,2,Math.sin(r*2.6)*.1*i),Ot(n,Tt.head,2,Math.sin(r*2.6)*-.06*i)}else{let l=r/1.35%1,c=Math.max(0,Math.min(1,(l-.2)/.4)),f=l>.2&&l<.6?4*c*(1-c):0,h=l<.2?Math.sin(l/.2*Math.PI*.5):l<.6?1-Math.min(1,c*5):Math.sin(Math.min(1,(l-.6)/.25)*Math.PI)*.7;t.y=(t.y||0)+(f*(.38+o*.2)-.16*h)*i;let u=Math.min(1,Math.max(0,(l-.14)/.16))*(1-Math.min(1,Math.max(0,(l-.7)/.25)));a("_r",.5+2.25*u,.9*(1-u)+.15),a("_l",.55+(o>.1?2.1:.5)*u,1-.7*u*(o>.1?1:.2));let d=Math.acos(1-Math.min(.9,.19*h))*i;for(let m of["_l","_r"]){let v=m==="_l"?1:.55;Ot(n,Tt["thigh"+m],0,-d-.35*f*i*v),Ot(n,Tt["calf"+m],0,2*d+1.2*f*i*v),Ot(n,Tt["foot"+m],0,-d+.4*f*i)}Ot(n,Tt.head,0,-.22*u*i)}}solve(t,e=1){let n=this.ikw>.01?this.ik:null,i=this.ikw,r=this.o,a=rn[this.k].off,o=rn[this.k].heads,l=this.scale,c=rn.parents,f=this.bones,h=this.joint,u=this.lean*e+(t.roll||0),d=this.pitch*e,m=Math.sin(t.h/2),v=Math.cos(t.h/2),g=Math.sin(u/2),p=Math.cos(u/2),_=Math.sin(d/2),y=Math.cos(d/2),M=_*p,R=_*-g*0,S=y*g,x=y*p,b=1/Math.hypot(M,R,S,x);M*=b,S*=b,x*=b;let C=v*M+m*S,w=v*R+m*x,I=v*S-m*M,z=v*x-m*R;for(let L=0;L<os;L++){let N=3+L*4,F=r[N],V=r[N+1],U=r[N+2],tt=r[N+3],$=c[L],q=L*4,nt,lt,Ct,Z,ut,gt,It,vt,Ht,Ae;if($<0)nt=C,lt=w,Ct=I,Z=z,ut=t.x,gt=t.y||0,It=t.z,vt=r[0]*l,Ht=r[1]*rn[this.k].leg*l,Ae=r[2]*l;else{let Nt=$*4;nt=as[Nt],lt=as[Nt+1],Ct=as[Nt+2],Z=as[Nt+3],ut=yr[$*3],gt=yr[$*3+1],It=yr[$*3+2];let P=a[L];vt=P[0]*l,Ht=P[1]*l,Ae=P[2]*l}let xt=2*(lt*Ae-Ct*Ht),Ft=2*(Ct*vt-nt*Ae),kt=2*(nt*Ht-lt*vt);ut+=vt+Z*xt+lt*kt-Ct*Ft,gt+=Ht+Z*Ft+Ct*xt-nt*kt,It+=Ae+Z*kt+nt*Ft-lt*xt,yr[L*3]=h[L*3]=ut,yr[L*3+1]=h[L*3+1]=gt,yr[L*3+2]=h[L*3+2]=It;let bt=Z*F+nt*tt+lt*U-Ct*V,Vt=Z*V-nt*U+lt*tt+Ct*F,Xt=Z*U+nt*V-lt*F+Ct*tt,le=Z*tt-nt*F-lt*V-Ct*U,ge=n&&Cs[L]>0&&(!t.one||L===Tt.upperarm_r||L===Tt.lowerarm_r)?n:null,We=i;if(t.lw>.02&&(L===t.lt||L===t.lc)){let Nt=t.lc,P=t.lf,T=Math.hypot(...a[Nt])*l,B=Math.hypot(...a[P])*l,et=[t.bl[0],t.bl[1]+.2,t.bl[2]];if(We=t.lw,L===t.lt){let Q=et[0]-ut,ct=et[1]-gt,dt=et[2]-It,J=Math.hypot(Q,ct,dt)||1,j=Math.min(J,(T+B)*.985);t.lk=Math.max(0,Math.min(1,(T+B+.22-J)/.2)),Q/=J,ct/=J,dt/=J;let ot=Math.max(-1,Math.min(1,(T*T+j*j-B*B)/(2*T*j))),Rt=Math.sqrt(1-ot*ot),D=Math.sin(t.h),K=Math.cos(t.h),it=0,at=D*Q+K*dt;D-=Q*at,it-=ct*at,K-=dt*at;let mt=Math.hypot(D,it,K)||1;ge=[ut+(Q*ot+D/mt*Rt)*T,gt+(ct*ot+it/mt*Rt)*T,It+(dt*ot+K/mt*Rt)*T]}else ge=et;We*=t.lk}if(ge){let Nt=a[Cs[L]>0?Cs[L]:L===t.lt?t.lc:t.lf],P=2*(Vt*Nt[2]-Xt*Nt[1]),T=2*(Xt*Nt[0]-bt*Nt[2]),B=2*(bt*Nt[1]-Vt*Nt[0]),et=Nt[0]+le*P+Vt*B-Xt*T,Q=Nt[1]+le*T+Xt*P-bt*B,ct=Nt[2]+le*B+bt*T-Vt*P,dt=Math.hypot(et,Q,ct)||1;et/=dt,Q/=dt,ct/=dt;let J=ge[0]-ut,j=ge[1]-gt,ot=ge[2]-It,Rt=Math.hypot(J,j,ot)||1;J=et+(J/Rt-et)*We,j=Q+(j/Rt-Q)*We,ot=ct+(ot/Rt-ct)*We;let D=Math.hypot(J,j,ot)||1;J/=D,j/=D,ot/=D;let K=Q*ot-ct*j,it=ct*J-et*ot,at=et*j-Q*J,mt=1+et*J+Q*j+ct*ot,_t=Math.hypot(K,it,at,mt);if(_t>1e-4){K/=_t,it/=_t,at/=_t,mt/=_t;let Wt=mt*bt+K*le+it*Xt-at*Vt,rt=mt*Vt-K*Xt+it*le+at*bt,te=mt*Xt+K*Vt-it*bt+at*le,zt=mt*le-K*bt-it*Vt-at*Xt;bt=Wt,Vt=rt,Xt=te,le=zt}}as[q]=bt,as[q+1]=Vt,as[q+2]=Xt,as[q+3]=le;let be=o[L],ce=L*12,we=(1-2*(Vt*Vt+Xt*Xt))*l,Ce=2*(bt*Vt-Xt*le)*l,O=2*(bt*Xt+Vt*le)*l,Ke=2*(bt*Vt+Xt*le)*l,ye=(1-2*(bt*bt+Xt*Xt))*l,ee=2*(Vt*Xt-bt*le)*l,ft=2*(bt*Xt-Vt*le)*l,Re=2*(Vt*Xt+bt*le)*l,Gt=(1-2*(bt*bt+Vt*Vt))*l;f[ce]=we,f[ce+1]=Ce,f[ce+2]=O,f[ce+3]=ut-(we*be[0]+Ce*be[1]+O*be[2]),f[ce+4]=Ke,f[ce+5]=ye,f[ce+6]=ee,f[ce+7]=gt-(Ke*be[0]+ye*be[1]+ee*be[2]),f[ce+8]=ft,f[ce+9]=Re,f[ce+10]=Gt,f[ce+11]=It-(ft*be[0]+Re*be[1]+Gt*be[2])}}},yd=`
precision highp sampler2D;
uniform sampler2D uB; in float row; in float part; in vec4 bj; in vec4 bw;
vec4 B(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(out vec3 wp,out vec3 wn){
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<.0005)continue; int j=int(bj[i]+.5)*3; a+=B(j)*w; b+=B(j+1)*w; c+=B(j+2)*w;}
  vec4 p=vec4(position*2.0479375,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
}`,s1=`
vec3 lit(vec3 n,float sun,vec3 wrap){ // شمس + سما + ارتداد من العشب
  vec3 r=mix(vec3(.20,.25,.10),SK,smoothstep(-1.,.9,n.y))*(1.+.55*(1.-sun));
  return r+SC*sun*max(vec3(0.),(dot(n,SD)+wrap)/(1.+wrap));
}`,Gl=class{constructor(t,e,n=2){this.max=e,this.data=new Float32Array(Ol*e*4);let i=this.tex=new lr(this.data,Ol,e,Bn,In);i.minFilter=i.magFilter=De,i.needsUpdate=!0,this.kit=document.createElement("canvas"),this.kit.width=1024,this.kit.height=1024,this.kt=new Ss(this.kit),this.kt.flipY=!1,this.kt.anisotropy=4,this.people=[],this.group=new Qn,t.add(this.group),this.batches={},this.shScene=new Ji,this.shU={uR:{value:new Me(0,0,40,24)}},this.feet(e),this.uni={uB:{value:i},uKit:{value:this.kt},uExp:yi.uExp,uM:{value:new Me}}}batch(t,e,n,i){let r=t+e+n+(i?"S":"");if(this.batches[r])return this.batches[r];let[a,o,l,c]=rn[t].meshes[e+"_"+n],f=new di(new Int16Array(Mr,a,o*12),12),h=new mi,u=new di(new Uint8Array(Mr,a,o*24),24),d=new di(new Int8Array(Mr,a,o*24),24),m=new di(new Uint16Array(Mr,a,o*12),12);h.setAttribute("position",new Fn(f,3,0,!0)),h.setAttribute("part",new Fn(u,1,6,!1)),h.setAttribute("normal",new Fn(d,3,8,!0)),h.setAttribute("uv",new Fn(m,2,6,!0)),h.setAttribute("bj",new Fn(u,4,16,!1)),h.setAttribute("bw",new Fn(u,4,20,!0)),h.setIndex(new $e(new Uint16Array(Mr,l,c),1));let v=new pi(new Float32Array(this.max),1);v.setUsage(Al),h.setAttribute("row",v),h.instanceCount=0;let g=e!=="body",p=new de(h,this.mat(t,g));p.frustumCulled=!1,p.renderOrder=5,this.group.add(p);let _={g:h,row:v,m:p,n:0,only:i};return i&&(this.group.remove(p),p.material=this.smat(),this.shScene.add(p)),this.batches[r]=_}smat(){return this.sm||(this.sm=new He({glslVersion:Sn,uniforms:{...this.uni,...this.shU},depthTest:!1,depthWrite:!1,side:Ee,vertexShader:"uniform vec4 uR;"+yd+`void main(){vec3 p,n;skin(p,n);p.xz-=vec2(${(kl[0]/kl[1]*1).toFixed(4)},${(kl[2]/kl[1]*1).toFixed(4)})*max(p.y,0.);gl_Position=vec4((p.xz-uR.xy)/uR.zw,0.,1.);}`,fragmentShader:"precision mediump float;out vec4 o;void main(){o=vec4(1.,0.,0.,1.);}"}))}feet(t){let e=new mi;e.setAttribute("position",new xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.fa=new pi(new Float32Array(t*12),4),this.fa.setUsage(Al),e.setAttribute("f",this.fa),e.instanceCount=0,this.fm=new de(e,new He({glslVersion:Sn,uniforms:this.shU,depthTest:!1,depthWrite:!1,transparent:!0,side:Ee,blending:Vo,blendSrc:na,blendDst:na,vertexShader:"uniform vec4 uR;in vec4 f;out vec3 v;void main(){v=vec3(position.xy,f.w);gl_Position=vec4((f.xy+position.xy*f.z-uR.xy)/uR.zw,0.,1.);}",fragmentShader:"precision mediump float;in vec3 v;out vec4 o;void main(){float a=max(0.,1.-dot(v.xy,v.xy));o=vec4(0.,a*a*v.z,0.,0.);}"})),this.fm.frustumCulled=!1,this.fm.renderOrder=9,this.shScene.add(this.fm)}mat(t,e){let n=rn[t];return new He({glslVersion:Sn,side:Ee,uniforms:{...this.uni,uT:{value:rn.tex[t+(e?"h":"")]},uD:{value:new Me(n.knee,n.short,n.top,n.sleeve)},uE:{value:new Me(n.wrist,n.ankle,n.hem,n.height)}},vertexShader:yd+"out vec2 vU;out vec3 vN;out vec3 vR;out vec3 vP;out vec3 vRn;flat out int vPart;flat out int vRow;void main(){vec3 p,n;skin(p,n);vU=uv;vN=n;vP=p;vR=position*2.0479375;vRn=normal;vPart=int(part+.5);vRow=int(row+.5);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Xn+s1+`precision highp sampler2D;uniform sampler2D uB,uT,uKit;uniform vec4 uD,uE;in vec2 vU;in vec3 vN,vR,vP,vRn;flat in int vPart,vRow;out vec4 o;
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
  if(!gl_FrontFacing&&${!e})c*=.55; c=c*l*ao+s*SC*.5+rim*SK*(c+.10)+bk*SC*(c*.9+.16); if(skin>0.)c+=vec3(.34,.07,.03)*pow(max(0.,1.-abs(dot(n,SD))),3.)*sun*.35; c=mix(c,I(8).rgb,I(8).w); o=vec4(tone(air(c,vP)),1.); }`})}add(t){return t.row=this.people.length,t.an=new br(t.k,t.scale||1),this.people.push(t),this.paint(t),t}clear(){this.people.length=0}paint(t){let e=a=>{let o=new fe(a);return[o.r,o.g,o.b]},n=(t.row*Ol+66)*4,i=(a,o,l)=>{this.data.set(typeof o=="string"?e(o):o,n+a*4),this.data[n+a*4+3]=l},r=t.kit;i(0,r.a,r.p),i(1,r.b,t.row%32),i(2,r.s,t.gk?1:0),i(3,r.o,0),i(4,r.n,0),i(5,t.skin,t.beard||0),i(6,t.hc,0),i(7,r.shoe||"#ffffff",0),i(8,[0,0,0],0)}names(t){let e=this.kit.getContext("2d");e.clearRect(0,0,1024,1024),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let n of this.people){let i=n.row%32,r=i%8*128,a=(i>>3)*128;e.font=`700 ${n.num>9?104:118}px ${t}`,e.save(),e.translate(r+64,a+70),e.scale(n.num>9?.92:1,1),e.fillText(n.num,0,0),e.restore();let o=i%4*256,l=512+(i>>2)*64;e.font=`700 46px ${t}`,e.fillText(n.name,o+128,l+33,240)}this.kt.needsUpdate=!0}draw(t,e=16,n=90){let i=this.fa.array,r=0,a=0;for(let l in this.batches)this.batches[l].n=0;let o=(l,c,f,h,u)=>{let d=this.batch(l,c,f,u);d.row.array[d.n++]=h};for(let l of this.people){if(l.hide)continue;this.data.set(l.an.bones,l.row*Ol*4);let c=l.an.joint,f=Math.hypot(c[0]-t.x,c[1]-t.y,c[2]-t.z),h=f<e?"hi":f<n?"mid":"low";o(l.k,"body",h,l.row),l.hair&&o(l.k,l.hair,h,l.row),l.lod=h,o(l.k,"body",f<e?"mid":"low",l.row,!0),l.hair&&o(l.k,l.hair,"low",l.row,!0);for(let u of[Tn.foot_l,Tn.foot_r,Tn.pelvis]){let d=u*3,m=Math.max(0,c[d+1]-(u===Tn.pelvis?.9:.09)),v=u===Tn.pelvis?.62:.3;i.set([c[d],c[d+2],v*(1+m),(u===Tn.pelvis?.42:.85)/(1+m*5)],a++*4)}}for(let l in this.batches){let c=this.batches[l];c.g.instanceCount=c.n,c.m.visible=c.n>0,c.row.needsUpdate=c.n>0}this.fa.needsUpdate=!0,this.fm.geometry.instanceCount=a,this.tex.needsUpdate=!0}};var Hh="out vec3 vP;out vec2 vU;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}",ni=s=>new He({glslVersion:Sn,...s,uniforms:{uExp:yi.uExp,uTime:yi.uTime,...s.uniforms||{}}}),un=s=>{let t=new fe(s);return new G(t.r,t.g,t.b)};async function bd(s,t,e,n=()=>{}){let i=new ws,r=(xt,Ft)=>new Promise((kt,bt)=>i.load(t+xt,Vt=>{Vt.flipY=!1,Ft&&(Vt.colorSpace=hn),n(),kt(Vt)},void 0,bt)),a={uS:{value:null},uR:{value:null},uAd:{value:null}},[o,l,c,f]=await Promise.all([fetch(t+"stadium.json").then(xt=>xt.json()),fetch(t+"stadium.bin").then(xt=>(n(),xt.arrayBuffer())),r("grass.webp"),r("crowd.webp",!0)]),h={meta:o,SH:a};c.wrapS=c.wrapT=vs,c.anisotropy=e>0?8:4;let u=new de(new Pn(150,118).rotateX(-Math.PI/2),ni({uniforms:{uG:{value:c},uAd:a.uAd,uS:a.uS,uR:a.uR},vertexShader:Hh,fragmentShader:Xn+`uniform sampler2D uG,uS,uAd;uniform float uTime;uniform vec4 uR;in vec3 vP;out vec4 o;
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
  float edge=smoothstep(57.6,60.,a.x)+smoothstep(39.2,41.5,a.y); c*=vec3(.90,1.,1.02); c=mix(c,vec3(.050,.052,.056)*lt,clamp(edge,0.,1.)); o=vec4(tone(air(c,vP)),1.); }`}));u.renderOrder=0,s.add(u);let[d,m]=o.stand,v=0,g=new Be;g.setAttribute("position",new $e(new Float32Array(l,0,d*3),3)),v+=d*12,g.setAttribute("col",new $e(new Uint8Array(l,v,d*4),4,!0)),v+=d*4,g.setIndex(new $e(new Uint32Array(l,v,m),1)),v+=m*4;let p=new de(g,ni({side:Ee,vertexShader:"in vec4 col;out vec3 vC,vP;void main(){vC=col.rgb*col.rgb;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Xn+"in vec3 vC,vP;out vec4 o;void main(){o=vec4(tone(air(vC*vec3(.95,.80,.62)*mix(vec3(.33,.36,.45),vec3(1.05,.80,.55),sunAt(vP))+vec3(.006,.008,.011),vP)),1.);}"}));p.frustumCulled=!1,s.add(p);let[_,y]=o.crowd,M=new di(new Float32Array(l,v,_*7),7);v+=_*28;let R=new Be;R.setAttribute("position",new Fn(M,3,0)),R.setAttribute("d",new Fn(M,4,3)),R.setIndex(new $e(new Uint32Array(l,v,y),1));let S=h.crowdU={uC:{value:f},uA:{value:un("#0f4fc4")},uB2:{value:un("#e8357f")},uA2:{value:un("#ffffff")},uB3:{value:un("#ffffff")},uMood:{value:new Qt(.15,.15)}};f.anisotropy=2,f.generateMipmaps=!0;let x=new de(R,ni({side:Ee,alphaToCoverage:!0,uniforms:S,vertexShader:"in vec4 d;out vec4 vD;out vec3 vP;void main(){vD=d;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Xn+`uniform sampler2D uC;uniform vec3 uA,uB2,uA2,uB3;uniform vec2 uMood;uniform float uTime;in vec4 vD;in vec3 vP;out vec4 o;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){ float W=.52; float u=vD.x/W+mod(vD.z,2.)*.5,id=floor(u),f=fract(u); vec2 k=vec2(id,vD.z); float r=h(k),r2=h(k+7.7),r3=h(k+19.1); if(r3<.025)discard; float al=abs(fract(vD.x/19.)-.5)*19.; if(al<.62)discard;
  float side=smoothstep(-16.,16.,vP.x+(r-.5)*26.); float mood=mix(uMood.x,uMood.y,step(.5,side)); float wave=sin(uTime*(3.4+r*2.6)+r2*40.);
  float up=step(1.-mood,r2*.75+.25*(wave*.5+.5)); float y=vD.y*1.95+.50*(1.-up)-abs(wave)*.20*mood*up-(r-.5)*.12-.10; if(y>2.25||y<0.)discard;
  float cell=floor(r*15.99); vec2 cs=vec2(mod(cell,8.),floor(cell/8.)*2.+up); vec2 q=vec2(.5+(f-.5)*.50,1.-y/2.28); vec2 uv=(cs+q)/vec2(8.,4.); vec2 dx=vec2(dFdx(vD.x)/W*.50/8.,-dFdx(vD.y)*1.95/2.28/4.),dy=vec2(dFdy(vD.x)/W*.50/8.,-dFdy(vD.y)*1.95/2.28/4.);
  vec4 t=textureGrad(uC,uv,dx*.8,dy*.8); float cv=clamp((t.a-.30)*2.6,0.,1.); if(cv<.08)discard; vec3 c=t.rgb; if(t.a<.86){ vec3 tc=side<.5?(r2<.62?uA:uA2):(r2<.62?uB2:uB3); vec3 nt=r3<.4?vec3(.55):r3<.6?vec3(.05,.06,.09):r3<.8?vec3(.30,.06,.05):vec3(.05,.12,.25); c=t.r*mix(nt,tc,step(.36,fract(r3*7.3))*.86+.02); }
  float b=clamp(vD.w,.25,1.6)*.52; b*=.45+.55*smoothstep(.05,1.0,vD.y*1.95); c*=b*mix(vec3(.60,.64,.78),vec3(2.35,1.75,1.10),sunAt(vP)); float fl=step(.99935,h(k+floor(uTime*7.)))*step(.35,vD.y)*step(vD.y,.6); c=air(c,vP)+fl*vec3(1.6); o=vec4(tone(c),cv); }`}));x.frustumCulled=!1,s.add(x),h.crowd=x;let b=document.createElement("canvas");b.width=1024,b.height=768;let C=new Ss(b);C.wrapS=vs,C.flipY=!0,C.colorSpace=hn,C.anisotropy=4,h.ads={cv:b,at:C};let w=h.adM=ni({side:Ee,uniforms:{uT:{value:C},uF:{value:0},uFc:{value:new G(1,.8,.2)}},vertexShader:Hh,fragmentShader:Xn+"uniform sampler2D uT;uniform float uTime,uF;uniform vec3 uFc;in vec2 vU;in vec3 vP;out vec4 o;void main(){float pg=floor(uTime/9.),k=fract(uTime/9.)*9.;float s=(dFdx(vU.x)<0.?-vU.x:vU.x)*2.;float y=1.-vU.y;float sl=smoothstep(8.4,9.,k);float yy=y+sl,row=mod(pg+floor(yy),6.);vec2 uv=vec2(s,1.-(row+clamp(fract(yy),.03,.97))/6.);vec3 c=textureGrad(uT,uv,dFdx(vec2(s,-y/6.)),dFdy(vec2(s,-y/6.))).rgb;float w=smoothstep(.55,0.,abs(fract(vU.x*.5)-fract(uTime*.9)));c=mix(c,uFc*(.35+1.2*w),uF);vec2 px=abs(fract(vec2(vU.x*1024.,vU.y*32.))-.5);o=vec4(tone(air(c*1.15+.012,vP)),1.);}"});a.uAd.value=C,C.generateMipmaps=!0,C.minFilter=ki;let I=[],z=[],L=[],N=(xt,Ft,kt,bt,Vt,Xt)=>{let le=I.length/3;I.push(xt[0],kt,xt[1],Ft[0],kt,Ft[1],Ft[0],bt,Ft[1],xt[0],bt,xt[1]),z.push(Vt,0,Xt,0,Xt,1,Vt,1),L.push(le,le+1,le+2,le,le+2,le+3)};N([-56,-38.6],[56,-38.6],.05,.98,0,3.5),N([56,38.6],[-56,38.6],.05,.98,0,3.5),N([-57.4,37],[-57.4,5.4],.05,.98,0,1),N([-57.4,-5.4],[-57.4,-37],.05,.98,.5,1.5),N([-57.4,5.4],[-57.4,-5.4],.05,.98,0,.34),N([57.4,-37],[57.4,37],.05,.98,0,2.3);let F=0,V=o.led;for(let xt=0;xt<V.p.length;xt++){let Ft=V.p[xt],kt=V.p[(xt+1)%V.p.length],bt=Math.hypot(Ft[0]-kt[0],Ft[1]-kt[1])/44;N(kt,Ft,V.y0,V.y1,40+F+bt,40+F),F+=bt}let U=new Be;U.setAttribute("position",new xe(I,3)),U.setAttribute("uv",new xe(z,2)),U.setIndex(L);let tt=new de(U,w);tt.frustumCulled=!1,s.add(tt);let $=[],q=[],nt=[];o.lamps.forEach((xt,Ft)=>{let kt=$.length/3;for(let[bt,Vt]of[[-1,-1],[1,-1],[1,1],[-1,1]])$.push(xt[0],xt[1],xt[2]),q.push(bt,Vt);nt.push(kt,kt+1,kt+2,kt,kt+2,kt+3)});let lt=new Be;lt.setAttribute("position",new xe($,3)),lt.setAttribute("uv",new xe(q,2)),lt.setIndex(nt);let Ct=new de(lt,ni({transparent:!0,depthWrite:!1,blending:is,vertexShader:"out vec2 vU;void main(){vU=uv;vec4 p=viewMatrix*vec4(position,1.);p.xy+=uv*3.4;gl_Position=projectionMatrix*p;}",fragmentShader:"precision mediump float;in vec2 vU;out vec4 o;void main(){float d=length(vU*vec2(.75,1.));float c=smoothstep(.17,.10,abs(vU.x)*.8)*smoothstep(.12,.06,abs(vU.y));float g=pow(max(0.,1.-d),3.2);float s=pow(max(0.,1.-abs(vU.y)*7.),2.)*pow(max(0.,1.-abs(vU.x)),2.)*.35;o=vec4(vec3(.92,.96,1.)*(c*.7+g*.07+s*.1),1.);}"}));Ct.frustumCulled=!1,Ct.renderOrder=8,s.add(Ct),h.lamps=Ct;let Z=new de(new ur(300,24,12),ni({side:mn,depthWrite:!1,vertexShader:Hh,fragmentShader:Xn+"in vec3 vP;out vec4 o;void main(){float y=normalize(vP).y;vec3 d=normalize(vP);float sd=max(0.,dot(d,SD)); vec3 c=mix(vec3(1.05,.72,.46),vec3(.20,.29,.52),smoothstep(0.,.62,y)); c+=vec3(1.5,.75,.25)*pow(sd,6.)*.6+vec3(3.,2.2,1.2)*pow(sd,90.)+vec3(9.)*smoothstep(.9985,.9992,sd); if(d.y<-.12){o=vec4(.035,.04,.045,1.);return;}vec2 q=d.xz/(y+.12)*1.4;float f=0.,a=.5;for(int i=0;i<4;i++){f+=a*(sin(q.x*1.7+sin(q.y*1.3+float(i)))*sin(q.y*1.9+sin(q.x*1.1)));q=q*2.03+3.1;a*=.5;}c=mix(c,mix(vec3(.62,.50,.52),vec3(1.8,1.2,.72),pow(sd,2.)),smoothstep(.05,.5,f)*.55);o=vec4(tone(c),1.);}"}));Z.renderOrder=-1,Z.frustumCulled=!1,s.add(Z);let ut=ni({vertexShader:"out vec3 vN;void main(){vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Xn+"in vec3 vN;out vec4 o;void main(){vec3 n=normalize(vN);o=vec4(tone(vec3(.72)*(SK+SC*.8*max(0.,dot(n,SD)))),1.);}"});h.nets=[];for(let xt of[-1,1]){let Ft=new Qn;Ft.position.x=xt*52.56,Ft.scale.x=xt;let kt=(ce,we,Ce,O,Ke,ye)=>{let ee=new de(new hr(Ke,Ke,O,10),ut);ee.position.set(ce,we,Ce),ye==="z"&&(ee.rotation.x=Math.PI/2),ye==="x"&&(ee.rotation.z=Math.PI/2),Ft.add(ee)};kt(0,1.25,3.72,2.5,.06),kt(0,1.25,-3.72,2.5,.06),kt(0,2.5,0,7.56,.06,"z");for(let ce of[-1,1])kt(.95,2.46,ce*3.72,1.9,.025,"x"),kt(1.9,.02,0,7.4,.025,"z");let bt={uHit:{value:new Me(0,0,0,0)}},Vt=[],Xt=[],le=[],ge=(ce,we,Ce,O,Ke)=>{let ye=Vt.length/3;for(let ee=0;ee<=we;ee++)for(let ft=0;ft<=Ce;ft++)Vt.push(...ce(ee/we,ft/Ce)),Xt.push(ee/we*O,ft/Ce*Ke);for(let ee=0;ee<we;ee++)for(let ft=0;ft<Ce;ft++){let Re=ye+ee*(Ce+1)+ft;le.push(Re,Re+1,Re+Ce+2,Re,Re+Ce+2,Re+Ce+1)}};ge((ce,we)=>[1.9+.22*Math.sin(we*Math.PI)*.6+0,(1-we)*2.44,(ce-.5)*7.4],24,9,7.4,2.44),ge((ce,we)=>[we*1.9,2.46-.12*Math.sin(we*Math.PI),(ce-.5)*7.4],24,6,7.4,1.9);for(let ce of[-1,1])ge((we,Ce)=>[we*1.9,(1-Ce)*2.44,ce*3.7],6,8,1.9,2.44);let We=new Be;We.setAttribute("position",new xe(Vt,3)),We.setAttribute("uv",new xe(Xt,2)),We.setIndex(le);let be=new de(We,ni({side:Ee,transparent:!0,depthWrite:!1,uniforms:bt,vertexShader:"uniform vec4 uHit;uniform float uTime;out vec2 vU;void main(){vU=uv;vec3 p=position;float d=length((p-uHit.xyz)*vec3(.6,1.,1.));float k=uHit.w*exp(-d*d*1.1);float e=smoothstep(0.,.5,p.x)*smoothstep(0.,.25,p.y);p.x+=k*e*1.0;p.y+=sin(d*5.-uTime*18.)*abs(uHit.w)*.05*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Xn+"in vec2 vU;out vec4 o;void main(){vec2 q=vU/.125;q=vec2(q.x+q.y,q.x-q.y)*.5;vec2 w=fwidth(q);vec2 d=abs(fract(q)-.5);vec2 l=smoothstep(vec2(.43)-w*.8,vec2(.47),d);float a=max(l.x,l.y)*min(1.,.16/max(w.x,w.y)+.12);o=vec4(tone(vec3(.75)),a*.85);}"}));be.renderOrder=6,be.frustumCulled=!1,Ft.add(be),s.add(Ft),h.nets.push(bt.uHit.value)}for(let xt of[-1,1])for(let Ft of[-1,1]){let kt=new de(new hr(.02,.02,1.5,6),ut);kt.position.set(xt*52.5,.75,Ft*34),s.add(kt);let bt=new de(new Pn(.45,.3,6,1),ni({side:Ee,uniforms:{uC:{value:un("#ffc42e")}},vertexShader:"uniform float uTime;void main(){vec3 p=position;p.z+=sin(p.x*9.-uTime*7.)*.05*(p.x+.22);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:Xn+"uniform vec3 uC;out vec4 o;void main(){o=vec4(tone(uC*.9),1.);}"}));bt.position.set(xt*52.5+.23,1.33,Ft*34),s.add(bt)}let gt=new mi,It=new Pn(1,1,8,3);gt.index=It.index,gt.attributes.position=It.attributes.position,gt.attributes.uv=It.attributes.uv;let vt=[],Ht=new Float32Array(l,d*16+m*4,_*7);for(let xt=0;xt<46;xt++){let Ft,kt,bt=0;do Ft=Math.floor(_/2*((xt*.6180339+bt*.137)%1))*2,kt=Ht[Ft*7],bt++;while(Math.abs(kt)<22&&bt<9);vt.push(kt,Ht[Ft*7+1]+2.1,Ht[Ft*7+2],xt*1.7)}gt.setAttribute("ins",new pi(new Float32Array(vt),4)),gt.instanceCount=46;let Ae=new de(gt,ni({side:Ee,uniforms:{uA:S.uA,uB2:S.uB2,uA2:S.uA2,uB3:S.uB3,uMood:S.uMood},vertexShader:"in vec4 ins;uniform float uTime;uniform vec2 uMood;out vec2 vU;out float vS;out float vL;void main(){vU=uv;vS=ins.x;float m=ins.x<0.?uMood.x:uMood.y;float a=sin(uTime*(1.1+m*2.)+ins.w)*.75;vec2 p=vec2((position.x+.5)*2.6,position.y*1.7+1.2);float r=sin(p.x*3.-uTime*6.+ins.w)*.16*p.x;vL=.8+r*.9;p=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vec3 t=normalize(vec3(-ins.z,0.,ins.x));vec3 w=ins.xyz+t*p.x+vec3(0.,p.y+.4,0.)+vec3(0.,0.,r);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Xn+"uniform vec3 uA,uB2,uA2,uB3;in vec2 vU;in float vS,vL;out vec4 o;void main(){vec3 a=vS<0.?uA:uB2,b=vS<0.?uA2:uB3;vec3 c=abs(vU.y-.5)<.17?b:a;o=vec4(tone(c*c*vec3(1.5,1.2,.9)*vL+c*.42*vL),1.);}"}));return Ae.frustumCulled=!1,s.add(Ae),h}function Sd(s,t,e,n,i){let{cv:r,at:a}=s.ads,o=r.getContext("2d"),l=i.length,c=r.width;o.textAlign="center",o.textBaseline="middle",i.forEach((f,h)=>{let[u,d,m]=f;o.fillStyle=d,o.fillRect(0,h*128,c,128),o.fillStyle=m,o.font=`700 74px ${t}`,o.direction="rtl";for(let v of[.25,.75])o.fillText(u,c*v,h*128+66,c*.42)}),a.needsUpdate=!0}function wd(s){let t=(1+Math.sqrt(5))/2,e=[];for(let a of[-1,1])for(let o of[-t,t])e.push([0,a,o],[a,o,0],[o,0,a]);let n=e.map(a=>new G(...a).normalize()),i=new de(new ur(.125,28,18),ni({uniforms:{uV:{value:n},uK:{value:un("#101426")},uK2:{value:un("#ff9d1e")}},vertexShader:"out vec3 vO,vN,vP;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Xn+"uniform vec3 uV[12],uK,uK2;in vec3 vO,vN,vP;out vec4 o;void main(){vec3 q=normalize(vO);float a=-1.,b=-1.;for(int i=0;i<12;i++){float d=dot(q,uV[i]);if(d>a){b=a;a=d;}else if(d>b)b=d;}float w=fwidth(a)+.002;float pn=smoothstep(.885-w,.885+w,a-.35*(b-.45)*(1.));float rg=smoothstep(.862-w,.862+w,a-.35*(b-.45))-pn;float sm=1.-smoothstep(.004,.012+w,abs(a-b));vec3 c=mix(vec3(.93),uK,pn);c=mix(c,uK2,rg*.9);c*=1.-sm*.35;vec3 n=normalize(vN),v=normalize(cameraPosition-vP);vec3 l=mix(vec3(.24,.29,.14),SK,n.y*.5+.5)+SC*sunAt(vP)*max(0.,(dot(n,SD)+.1)/1.1);float s=pow(max(0.,dot(n,normalize(v+SD))),50.)*.5;float rm=pow(1.-max(0.,dot(n,v)),3.)*max(0.,dot(n,SD)*.7+.4)*sunAt(vP);o=vec4(tone(air(c*.82*l+s*SC*.5+rm*SC*.5,vP)),1.);}"}));return i.renderOrder=5,s.add(i),i.frustumCulled=!1,{m:i,sh:[]}}var r1={win:1,heart:1,crun:1,cfly:1},gn=(s,t,e)=>s<t?t:s>e?e:s,Sr=s=>Math.atan2(Math.sin(s),Math.cos(s));var Vl=class{constructor(t,e){this.level=e;let n=this.r=new zl({canvas:t,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=_s,n.setClearColor(329487),this.scene=new Ji,this.cam=new bn(28,2,.4,700),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.7,2,2.5][e]||1),this.cp=new G(0,20,50),this.cl=new G,this.cf=28,this.mode="menu",this.t=0,this.prev=null,this.vel=new Float32Array(44),this.shake=0,this.fr=0,this.ft=0,this.goalN=0}async load(t,e){await Md(t,e),this.S=await bd(this.scene,t,this.level,e),this.squad=new Gl(this.scene,32);{let n=[1536,2048,2048][this.level]||1536;this.srt=new pn(n,n*.625,{depthBuffer:!1,magFilter:en,minFilter:en}),this.S.SH.uS.value=this.srt.texture,this.S.SH.uR.value=this.squad.shU.uR.value}this.ball=wd(this.scene),this.marks(),this.confetti()}size(t,e){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}marks(){let t=(l,c)=>{let f=new de(new Pn(c,c).rotateX(-Math.PI/2),new He({glslVersion:Sn,transparent:!0,depthWrite:!1,uniforms:{uC:{value:new G(1,1,1)},uA:{value:1},uTime:yi.uTime},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform vec3 uC;uniform float uA,uTime;out vec4 o;void main(){"+l+"}"}));return f.renderOrder=3,f.frustumCulled=!1,this.scene.add(f),f},e="float d=length(v);float w=fwidth(d);float a=smoothstep(.98,.98-w*1.5,d)*smoothstep(.72-w,.72+w,d);float an=atan(v.x,v.y);a+=smoothstep(.72,.3,d)*.16;o=vec4(uC,a*uA*(.8+.2*sin(uTime*6.)));";this.rings=[t(e,1.75),t(e,1.75)],this.rings.forEach(l=>l.visible=!1);{let l=new Be;l.setAttribute("position",new xe([-.24,.36,0,.24,.36,0,0,0,0,-.13,.3,0,.13,.3,0,0,.1,0],3)),l.setIndex([0,3,5,0,5,2,1,5,4,1,2,5,0,1,4,0,4,3]),this.tgt=new de(l,new Ni({color:"#fff",depthTest:!1,transparent:!0,opacity:.9,side:Ee})),this.tgt.renderOrder=9,this.tgt.frustumCulled=!1,this.scene.add(this.tgt)}this.tgt.visible=!1,this.ret=new de(new Pn(1,1),new He({glslVersion:Sn,transparent:!0,depthWrite:!1,depthTest:!1,side:Ee,uniforms:{uA:{value:1},uC:{value:new G(1,.78,.1)}},vertexShader:"out vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 v;uniform float uA;uniform vec3 uC;out vec4 o;void main(){float d=length(v),w=fwidth(d);float a=smoothstep(1.,1.-w*1.5,d)*smoothstep(.72-w,.72+w,d)+smoothstep(.24+w,.24,d);o=vec4(uC,a*uA);}"})),this.ret.rotation.y=Math.PI/2,this.ret.renderOrder=9,this.ret.frustumCulled=!1,this.ret.visible=!1,this.scene.add(this.ret),this.bsh=t("float d=length(v);o=vec4(0.,.02,.01,smoothstep(1.,.62,d)*uA);",.3),this.bsh.rotation.y=-Math.atan2(1.12,1.32),this.bco=t("float d=length(v);o=vec4(0.,.015,.01,smoothstep(1.,.15,d)*uA);",.34),this.land=t("float d=length(v);float w=fwidth(d);float a=smoothstep(1.,1.-w*2.,d)*smoothstep(.8-w,.8+w,d);o=vec4(uC,a*uA);",1.6),this.land.visible=!1;{let l=new Be;l.setAttribute("position",new xe([-.27,0,-.16,.27,0,-.16,0,0,.34,0,0,-.04],3)),l.setIndex([0,3,2,3,1,2]),this.dirA=new de(l,new Ni({color:"#fff",side:Ee,transparent:!0,depthWrite:!1})),this.dirA.renderOrder=2,this.dirA.visible=!1,this.dirA.frustumCulled=!1,this.scene.add(this.dirA)}this.aim=t("o=vec4(uC,smoothstep(1.,.2,abs(v.x))*smoothstep(1.,-.6,-v.y)*uA);",1),this.aim.visible=!1;let n=new Be;n.setAttribute("position",new xe([-.24,.36,0,.24,.36,0,0,0,0],3)),this.arrows=[0,1].map(()=>{let l=new de(n,new Ni({color:"#fff",depthTest:!1,transparent:!0,side:Ee}));return l.renderOrder=9,l.visible=!1,l.frustumCulled=!1,this.scene.add(l),l}),this.crd=new de(new Pn(.1,.145),new Ni({color:"#ffd400",side:Ee})),this.crd.visible=!1,this.crd.renderOrder=6,this.scene.add(this.crd);let i=18;this.trN=i,this.trP=new Float32Array(i*6);let r=new Be;r.setAttribute("position",new $e(this.trP,3)),r.setAttribute("a",new $e(new Float32Array(Array.from({length:i*2},(l,c)=>1-(c>>1)/(i-1))),1));let a=[];for(let l=0;l<i-1;l++)a.push(l*2,l*2+1,l*2+3,l*2,l*2+3,l*2+2);r.setIndex(a),this.trail=new de(r,new He({glslVersion:Sn,transparent:!0,depthWrite:!1,blending:is,side:Ee,uniforms:{uC:{value:new G(1,1,1)},uA:{value:0}},vertexShader:"in float a;out float vA;void main(){vA=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in float vA;uniform vec3 uC;uniform float uA;out vec4 o;void main(){o=vec4(uC,vA*vA*uA);}"})),this.trail.frustumCulled=!1,this.trail.renderOrder=7,this.scene.add(this.trail),this.hist=[];let o=[[0,0],[.16,0],[.17,.03],[.07,.07],[.04,.16],[.06,.22],[.17,.32],[.2,.46],[.18,.5],[.16,.46],[0,.36]].map(l=>new Qt(...l));this.cup=new de(new jr(o,28),new He({glslVersion:Sn,side:Ee,vertexShader:"out vec3 n;out vec3 p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision mediump float;in vec3 n;in vec3 p;out vec4 o;void main(){vec3 v=normalize(cameraPosition-p),m=normalize(n);if(dot(m,v)<0.)m=-m;vec3 r=reflect(-v,m);float s=pow(max(0.,r.y),2.)*.7+pow(max(0.,dot(r,normalize(vec3(.5,.6,.6)))),24.)*1.3+.22+.18*sin(r.x*9.);o=vec4(vec3(1.,.76,.28)*s+vec3(.12,.06,.0),1.);}"})),this.cup.visible=!1,this.cup.renderOrder=5,this.scene.add(this.cup)}confetti(){let e=new mi;e.setAttribute("position",new xe([-.06,-.035,0,.06,-.035,0,.06,.035,0,-.06,.035,0],3)),e.setIndex([0,1,2,0,2,3]);let n=new Float32Array(420*4);for(let i=0;i<420*4;i++)n[i]=Math.random();e.setAttribute("s",new pi(n,4)),e.instanceCount=420,this.conf=new de(e,new He({glslVersion:Sn,side:Ee,uniforms:{uT:{value:0},uO:{value:new G},uA:{value:new G(1,.8,.2)},uB:{value:new G(1,1,1)}},vertexShader:"in vec4 s;uniform float uT;uniform vec3 uO;out float vK;void main(){vK=s.w;float t=mod(uT*(.22+s.z*.12)+s.y,1.);vec3 c=uO+vec3((s.x-.5)*16.+sin(uT*2.+s.w*30.)*.5,9.*(1.-t),(s.z*7.13-floor(s.z*7.13)-.5)*13.);float a=uT*(3.+s.x*5.)+s.y*20.;vec3 p=position;p=vec3(p.x*cos(a),p.y,p.x*sin(a));p=vec3(p.x,p.y*cos(a*1.3)-p.z*sin(a*1.3),p.y*sin(a*1.3)+p.z*cos(a*1.3));gl_Position=projectionMatrix*viewMatrix*vec4(c+p,1.);}",fragmentShader:"precision mediump float;in float vK;uniform vec3 uA,uB;out vec4 o;void main(){o=vec4(vK<.45?uA:vK<.8?uB:vec3(1.,.8,.25),1.);}"})),this.conf.frustumCulled=!1,this.conf.visible=!1,this.conf.renderOrder=7,this.scene.add(this.conf)}swap(t,e,n){let i=this.squad,r=i.people[t];this.squad.people[t]={...e,row:t,an:new br(e.k,e.scale||1)},i.paint(i.people[t]),i.names(n)}teams(t,e,n,i,r,a){let o=this.squad;o.clear(),[...n.slice(0,11),...i.slice(0,11)].forEach(c=>o.add({...c}));{let c={a:"#17191d",b:"#e9e4d2",p:0,s:"#17191d",o:"#17191d",n:"#e9e4d2",shoe:"#17191d"},f={num:"",name:"",kit:c,gk:!1,beard:0};this.refs=[o.add({...f,k:"m",skin:"#dcb08a",hc:"#1d120c",hair:"short01",beard:.3,scale:.98}),o.add({...f,k:"f",skin:"#f2cfae",hc:"#1d120c",hair:"ponytail01",scale:1})],this.refs.forEach(h=>h.hide=!0),this.bk=null}o.names(r);let l=this.S.crowdU;l.uA.value.copy(un(t.fan[0])),l.uA2.value.copy(un(t.fan[1])),l.uB2.value.copy(un(e.fan[0])),l.uB3.value.copy(un(e.fan[1])),Sd(this.S,r,t,e,a),this.fans=[t.fan,e.fan],this.prev=null,this.hist.length=0}flip(t){let e=this.S.crowdU,[n,i]=t>0?this.fans:[this.fans[1],this.fans[0]];e.uA.value.copy(un(n[0])),e.uA2.value.copy(un(n[1])),e.uB2.value.copy(un(i[0])),e.uB3.value.copy(un(i[1])),this.fside=t}frame(t,e,n){this.t+=n,yi.uTime.value=this.t;let i=this.squad.people,r=this.prev,a=t[113],o=t[110],l=t[111],c=t[112],f=t[115]-(this.pt===void 0?t[115]:this.pt);this.pt=t[115];let h=e.dt===void 0?n:e.dt;for(let C=0;C<22;C++){let w=i[C],I=C*5,z=C*2,L=t[I],N=t[I+1];if(r&&!e.cut&&h>0){let q=(L-r[I])/h,nt=(N-r[I+1])/h;Math.hypot(q,nt)>14&&(q=nt=0);let lt=1-Math.exp(-h*16);this.vel[z]+=(q-this.vel[z])*lt,this.vel[z+1]+=(nt-this.vel[z+1])*lt}else e.cut&&(this.vel[z]=this.vel[z+1]=0);let F=Dr[t[I+3]]||"",V=t[I+2],U=w.st||(w.st={});if(U.x=L,U.z=N,U.y=0,U.h=V,U.vx=this.vel[z],U.vz=this.vel[z+1],F==="fshot"||F==="fshotM"){let q=t[I+4]/Os.fshot;F=q<.62?F.slice(1):"",F&&(t[I+4]=q<.42?.05+q/.42*.25:.3-(q-.42)*.5)}if(U.sk=Os[F]?F:null,U.bl=a===C||F==="trap"&&Math.hypot(o-L,c-N)<1.1?[o,l,c]:null,U.tap=0,a===C&&!t[114]){if(this.tapI!==C&&(this.tapI=C,this.tapT=0),h>0){let q=(o-(this.bx0??o))/h,nt=(c-(this.bz0??c))/h;Math.hypot(q-(this.bvx||0),nt-(this.bvz||0))>1.6&&this.tapT<=0&&!e.cut&&(this.tapT=.16,this.tapP=[this.bx0??o,l,this.bz0??c],this.tapS=(o-L)*Math.cos(V)-(c-N)*Math.sin(V)>0?"_l":"_r"),this.bvx=q,this.bvz=nt,this.tapT-=h}if(this.tapT>0&&!F){let q=this.tapT/.16,nt=(1-q)*.32;U.tap=Math.min(1,q*1.5),U.tapS=this.tapS,U.bl=[this.tapP[0]+U.vx*(.16-this.tapT)*.9+Math.sin(V)*nt,.11+(1-q)*.16,this.tapP[2]+U.vz*(.16-this.tapT)*.9+Math.cos(V)*nt]}else if(!F&&Math.hypot(U.vx,U.vz)>1){let q=(o-L)*Math.cos(V)-(c-N)*Math.sin(V)>0,nt=Sr((t[116]-(q?.97:.46))*Math.PI*2)/(Math.PI*2),lt=Math.hypot(o-L,c-N);if(nt<.02&&nt>-.16&&lt<.85){let Ct=gn((nt+.16)/.13,0,1);U.tap=Ct*Ct*(3-2*Ct)*gn((.85-lt)/.15,0,1),U.tapS=q?"_l":"_r"}}}U.sku=U.sk?Math.min(1,t[I+4]/Os[F]):0,U.sk&&(F="");{let q=/^dive([LH])/.exec(F);U.dv=q?q[1]==="L"?-1:1:0,q&&(U.ds=F.endsWith("M")?1:-1,F=F.replace(/^dive[LH]/,"dive"))}if(U.ik=null,U.cr=0,w.gk&&!t[114]&&(F.startsWith("dive")||F==="high"||F==="gkcatch")&&t[I+4]<1.1){let q=Math.sin(V),nt=Math.cos(V),lt=(o-L)*q+(c-N)*nt-.34,Ct=h>0&&this.bx0!==void 0?[(o-this.bx0)/h,(l-this.by0)/h,(c-this.bz0)/h]:[0,0,0],Z=-(Ct[0]*q+Ct[2]*nt);if(Z>3&&lt>-.1){let ut=Math.max(0,lt/Z);if(ut<.75){let gt=[o+Ct[0]*ut,Math.max(.12,l+Ct[1]*ut-4.9*ut*ut),c+Ct[2]*ut];Math.hypot(gt[0]-L,gt[1]-1.1,gt[2]-N)<3&&(w.ikP=gt,w.ikT=.22)}}else w.ikT-=h;w.ikP&&w.ikT>0&&(U.ik=w.ikP,F==="gkcatch"&&(U.cr=gn((1.05-w.ikP[1])/.8,0,1)))}else w.ikP=null;{let q=a>=0&&!t[114]?a:-1,nt=Math.hypot(U.vx,U.vz);if(U.one=!1,U.jk=0,q>=0&&!F&&!w.gk){let lt=Math.hypot(o-L,c-N),Ct=Math.abs(Sr(Math.atan2(o-L,c-N)-V));q>10!=C>10?lt<6.5&&Ct<.7&&(U.jk=gn((6.5-lt)/2,0,1)*gn((5.8-nt)/2,0,1)):q!==C&&lt>9&&lt<30&&nt>4.4&&e.ref&&(w.cw=(w.cw??Math.random()*6)-Math.max(0,h),w.cw<0&&(w.cw<-.9&&(w.cw=5+Math.random()*9),U.ik=[L+Math.sin(V)*.45-Math.cos(V)*.12,2.25,N+Math.cos(V)*.45+Math.sin(V)*.12],U.one=!0))}e.sad===C&&!F&&nt<2.2&&(F="sad",t[I+4]=Math.min(1.9,e.sadT))}U.act=F===""?null:F,U.at=t[I+4],U.snap=e.cut,U.gp=a===C&&!t[114]&&F===""?t[116]:-1,U.up=null,U.idle=null,U.nod=0;let tt=Math.hypot(U.vx,U.vz)<.5;(e.calm&&tt||tt&&(Math.hypot(o-L,c-N)>7||a===C))&&(U.idle="stand"),w.gk&&!e.calm&&!F&&Math.hypot(U.vx,U.vz)<1.4&&(U.idle="gkset"),a===C&&t[114]&&(U.up="hold",U.idle=null),F==="jump"&&(U.nod=Math.max(0,1-Math.abs(U.at-.55)*5)),e.wide===C&&!F&&(U.up="wide");let $=Sr(Math.atan2(o-L,c-N)-V);U.look=Math.abs($)<2?$:0,(F==="arms"||F==="win"||F==="lift"||F==="heart"||F==="crun"||F==="cfly")&&(U.look=0),r1[F]?(U.cel=F,U.act=null):U.cel=null,w.hide=e.hide&&e.hide(C),w.hide||w.an.update(U,Math.max(h,0))}this.bx0=o,this.by0=l,this.bz0=c,this.prev=this.prev||new Float32Array(t.length),this.prev.set(t),this.judge(t,e,h);let u=this.ball.m,d=o,m=l,v=c;if(a>=0&&t[114]){let C=i[a].an.joint,w=0,I=this.hl||(this.hl=Tn.hand_l),z=this.hr||(this.hr=Tn.hand_r);d=(C[I*3]+C[z*3])/2,m=(C[I*3+1]+C[z*3+1])/2+.04,v=(C[I*3+2]+C[z*3+2])/2;let L=Math.sin(t[a*5+2])*.1,N=Math.cos(t[a*5+2])*.1;d+=L,v+=N}if(e.throwin>=0){let C=i[e.throwin].an.joint,w=this.hl||(this.hl=Tn.hand_l),I=this.hr||(this.hr=Tn.hand_r);d=(C[w*3]+C[I*3])/2,m=(C[w*3+1]+C[I*3+1])/2,v=(C[w*3+2]+C[I*3+2])/2}let g=d-u.position.x,p=v-u.position.z,_=Math.hypot(g,p);_>1e-4&&_<2&&u.rotateOnWorldAxis(new G(p/_,0,-g/_),Math.min(_/(.125*u.scale.x),Math.max(h,0)*36)),u.position.set(d,Math.max(.115,m),v),u.visible=!e.noball;{let C=e.cam&&e.cam.m==="tele"&&!t[114]&&!(e.throwin>=0)?.98:.9;u.scale.setScalar(C),C>1&&(u.position.y=Math.max(.125*C,m))}{let C=.125*u.scale.x,w=Math.max(0,u.position.y-C),I=1+w*.12,z=C+w;this.bsh.position.set(d+1.32*z,.017,v+1.12*z),this.bsh.visible=this.bco.visible=!e.noball,this.bsh.scale.set(C/.125*2*I,1,C/.125*I),this.bsh.material.uniforms.uA.value=.8/I;let L=Math.max(0,1-w*2.2);this.bco.position.set(d,.018,v),this.bco.scale.setScalar(C/.125*(1+w)),this.bco.material.uniforms.uA.value=.85*L*L}let y=h>0?Math.hypot(g,p)/h:0;this.hist.unshift([d,m,v]),this.hist.length>this.trN&&this.hist.pop(),(e.cut||_>4)&&(this.hist=[[d,m,v]]);let M=this.trail.material.uniforms;M.uA.value+=((y>17||e.duo?e.duo?.75:.3:0)-M.uA.value)*Math.min(1,n*7),e.duo?M.uC.value.set(1,.72,.2):M.uC.value.set(.9,.95,1);let R=this.hist;for(let C=0;C<this.trN;C++){let w=R[Math.min(C,R.length-1)],I=.1*(1-C/this.trN);this.trP.set([w[0],Math.max(.03,w[1]-I),w[2],w[0],w[1]+I,w[2]],C*6)}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.visible=M.uA.value>.02;for(let C=0;C<2;C++){let w=e.ctl&&e.ctl[C],I=this.rings[C],z=this.arrows[C];if(I.visible=!1,z.visible=!!w,!w)continue;let L=i[w[0]],N=L.an.joint;I.position.set(N[0],.02,N[2]),I.material.uniforms.uC.value.copy(un(w[1])),I.material.uniforms.uA.value=w[2]?.95:.55,z.position.set(N[0],t[w[0]*5+3]?2.15:2.12,N[2]),z.quaternion.copy(this.cam.quaternion);let F=(w[2]?1.25:.9)*gn(this.cam.position.distanceTo(z.position)/34,.4,1.5);z.scale.setScalar(F),z.material.color.set(w[1]).convertLinearToSRGB(),z.material.color.set(w[1])}if(this.land.visible=!!e.spot,e.spot){this.land.position.set(e.spot[0],.02,e.spot[1]);let C=e.spotW?.85+Math.sin(this.t*7)*.07:1.7+Math.sin(this.t*5)*.15;this.land.material.uniforms.uA.value=e.spotW?.7:1,this.land.scale.set(C,1,C),e.spotW?this.land.material.uniforms.uC.value.set(1,1,1):this.land.material.uniforms.uC.value.set(1,.75,.1)}{let C=e.ctl&&e.ctl.find(I=>I[2]),w=this.dirA;if(w.visible=!!(C&&e.stick),w.visible){let I=i[C[0]].an.joint,z=Math.atan2(e.stick[0],e.stick[1]);w.position.set(I[0]+e.stick[0]*1.15,.03,I[2]+e.stick[1]*1.15),w.rotation.y=z,w.scale.setScalar(gn(this.cam.position.distanceTo(w.position)/46,.7,1.4))}}if(this.ret.visible=!!e.shoot,e.shoot){let[C,w,I,z,L]=e.shoot,N=this.ret,F=Math.min(1,n*16);N.position.set(C,N.position.y+(w-N.position.y)*F,N.position.z+(I-N.position.z)*F);{let V=gn(e.shoot[5]||1,.55,3.4);N.scale.setScalar(N.scale.x+(V-N.scale.x)*F)}N.quaternion.copy(this.cam.quaternion),N.material.uniforms.uA.value=z?1:.45,L?N.material.uniforms.uC.value.set(1,.15,.08):N.material.uniforms.uC.value.set(1,.72,.08)}let S=this.tgt,x=e.aim>=0&&i[e.aim];if(S.visible=!!x,x){let C=i[e.aim].an.joint;S.position.set(C[0],2.12,C[2]),S.quaternion.copy(this.cam.quaternion),S.scale.setScalar(.95*gn(this.cam.position.distanceTo(S.position)/34,.4,1.5))}let b=e.ctl&&e.ctl.find(C=>C[2]);if(b){this.lastMe!==b[0]&&(this.lastMe=b[0],this.pulse=1),this.pulse=Math.max(0,(this.pulse||0)-n*1.8);let C=1+this.pulse*1.6;this.rings[e.ctl.indexOf(b)].scale.set(C,1,C)}for(let C=0;C<2;C++){let w=this.S.nets[C];e.net===(C?1:-1)?Math.abs(d)-52.56>.9&&(w.x=1.9,w.y=m,w.z=v,w.w+=(.55-w.w)*Math.min(1,n*14)):w.w*=Math.exp(-n*3)}this.camera(t,e,n);{let C=Math.max(1,29/this.cam.fov);this.squad.draw(this.cam.position,(this.level>0?22:13)*C,95*C)}this.conf.visible=!!e.conf,e.conf&&(this.conf.material.uniforms.uT.value=this.t,this.conf.material.uniforms.uO.value.set(...e.conf)),this.render(n)}book(t,e){this.bk={i:t,c:e,t:0}}judge(t,e,n){let i=this.refs;if(!i)return;let r=t[110],a=t[112],o=this.bk;o&&(o.t+=n)>3.6&&(this.bk=null),this.crd.visible=!1;for(let l=0;l<2;l++){let c=i[l];if(c.hide=!e.ref,c.hide){c.st=null;continue}let f,h,u=6.8,d=1.6;if(l){let g=this.fside>0?11:0,p=[];for(let _=g;_<g+11;_++)t[_*5+1]<60&&p.push(t[_*5]);p.sort((_,y)=>y-_),f=gn(Math.max(p[1]||0,r,0),0,52),h=-35.3,d=.5,u=7.4}else if(o){let g=o.i*5,p=(c.st?c.st.x:0)-t[g],_=(c.st?c.st.z:0)-t[g+1],y=Math.hypot(p,_)||1;f=t[g]+p/y*1.9,h=t[g+1]+_/y*1.9,d=.3,u=8.4}else f=r*.88-Math.sign(r)*3,h=a+(a>0?-10:10);let m=c.st;if((!m||e.cut)&&(m=c.st={...m||{},x:f,z:h,y:0,h:l?0:Math.atan2(r-f,a-h),vx:0,vz:0,act:null,at:0,go:!1}),n>0){let g=f-m.x,p=h-m.z,_=Math.hypot(g,p);_>d*2.2&&(m.go=!0),_<d&&(m.go=!1);let y=m.go?Math.min(u,_*.9+.6):0,M=g/(_||1)*y,R=p/(_||1)*y;if(!l&&!o){let w=m.x-r,I=m.z-a,z=Math.hypot(w,I)||1;z<5&&(M+=w/z*(5-z)*1.6,R+=I/z*(5-z)*1.6)}let S=1-Math.exp(-n*3.2);m.vx+=(M-m.vx)*S,m.vz+=(R-m.vz)*S,m.x+=m.vx*n,m.z+=m.vz*n;let x=Math.hypot(m.vx,m.vz),b=Math.atan2((o&&!l?t[o.i*5]:r)-m.x,(o&&!l?t[o.i*5+1]:a)-m.z),C=l?0:x>3.4?Math.atan2(m.vx,m.vz):b;m.h=Sr(m.h+gn(Sr(C-m.h),-5*n,5*n))}let v=Sr(Math.atan2(r-m.x,a-m.z)-m.h);if(m.look=Math.abs(v)<2?v:0,m.idle="stand",m.snap=e.cut,m.ik=null,m.one=!1,!l&&o&&o.t>1.1&&o.t<3.2&&(m.ik=[m.x+Math.sin(m.h)*.22,2.6,m.z+Math.cos(m.h)*.22],m.one=!0,m.look=0),c.an.update(m,Math.max(n,0)),m.ik){let g=c.an.joint,p=Tn.hand_r*3,_=Tn.lowerarm_r*3;this.crd.visible=!0,this.crd.position.set(g[p]*1.5-g[_]*.5,g[p+1]*1.5-g[_+1]*.5+.03,g[p+2]*1.5-g[_+2]*.5),this.crd.rotation.y=m.h,this.crd.material.color.set(o.c==="r"?"#e0141e":"#ffd400")}}}face(t,e){let n=this.fc||(this.fc=new Map),i=[t.k,t.skin,t.hc,t.hair,t.beard,t.kit.a,t.kit.b,t.kit.p].join();if(n.has(i))return n.get(i);if(e)return null;let r=this.squad,a=r.people,o=352,l=416,c=this.frt||(this.frt=new pn(o,l,{samples:4})),f=Math.atan2(-.18,-.98),h={...t,row:31,num:"",name:"",scale:1,hide:!1,an:new br(t.k,1)},u={x:0,z:0,y:0,h:f-.6,vx:0,vz:0,act:null,at:0,idle:"stand",look:t.k==="f"?-.12:.35,snap:!0};h.an.idt=.4;for(let C=0;C<12;C++)h.an.update(u,.05);let d=this.fcam||(this.fcam=new bn(10.4,o/l,.3,40)),m=h.an.joint,v=Tn.head*3;d.position.set(m[v]+Math.sin(f)*2.6,m[v+1]+.1,m[v+2]+Math.cos(f)*2.6),d.lookAt(m[v],m[v+1]-.005,m[v+2]),d.updateMatrixWorld();let g=this.r;r.people=[h],r.paint(h),r.draw(d.position,99,99),g.setRenderTarget(c),g.setClearColor(0,0),g.clear(),r.group.updateMatrixWorld(!0);let p=yi.uExp.value;yi.uExp.value=p*.6,g.render(r.group,d),yi.uExp.value=p;let _=new Uint8Array(o*l*4);g.readRenderTargetPixels(c,0,0,o,l,_),g.setRenderTarget(null),g.setClearColor(329487,1),r.people=a;let y=document.createElement("canvas");y.width=o,y.height=l;let M=y.getContext("2d"),R=M.createImageData(o,l);for(let C=0;C<l;C++)R.data.set(_.subarray((l-1-C)*o*4,(l-C)*o*4),C*o*4);M.putImageData(R,0,0);let S=document.createElement("canvas");S.width=o/2,S.height=l/2;let x=S.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(y,0,0,o/2,l/2);let b=S.toDataURL("image/webp",.86);return n.set(i,b),b}camera(t,e,n){let i=e.cam||{m:"tele"},r=t[110],a=t[111],o=t[112],l,c,f,h,u,d,m=28,v=3.2;if(i.m==="tele"){let _=gn((i.vx||0)*.5,-5.5,5.5),y=gn(r+_,-43,43),M=o*.56+4;i.p&&(y=y*.72+gn(i.p[0],y-16,y+16)*.28,M=M*.8+(i.p[1]*.56+4)*.2),i.tg&&(y=y*.6+gn(i.tg[0],y-20,y+20)*.4,M=M*.45+(i.tg[1]*.56+5)*.55),i.shot&&(y=y*.4+i.shot*43*.6,M=M*.7+1),i.goal&&(y=gn(y+i.goal,-46,46));let R=(i.zoom||1)*(1+Math.abs(i.goal||0)*.006);l=y*.93,c=17.5*R,f=M+46.5*R,i.low&&(M+=2.5),h=y,u=0,d=M,m=18.5,v=2.3}else i.m==="fixed"&&([l,c,f]=i.p,[h,u,d]=i.l,m=i.f||30,v=i.k||99);(e.cut||i.cut)&&(v=1e3);let g=1-Math.exp(-n*v);this.cp.x+=(l-this.cp.x)*g,this.cp.y+=(c-this.cp.y)*g,this.cp.z+=(f-this.cp.z)*g,this.cl.x+=(h-this.cl.x)*g,this.cl.y+=(u-this.cl.y)*g,this.cl.z+=(d-this.cl.z)*g,this.cf+=(m-this.cf)*g,this.shake*=Math.exp(-n*5);let p=this.cam;p.position.copy(this.cp),this.shake>.01&&(p.position.x+=Math.sin(this.t*61)*this.shake*.22,p.position.y+=Math.sin(this.t*53)*this.shake*.16),p.lookAt(this.cl);{let _=i.m==="tele"&&!i.cut?Math.max(.4,((this.cp.z-39.6)*(this.cp.z-this.cl.z)+this.cp.y*this.cp.y)/Math.hypot(this.cp.z-this.cl.z,this.cp.y)):.4;Math.abs(_-p.near)>.3&&(p.near=_,this.asp=0)}(Math.abs(p.fov-this.cf)>.01||this.asp!==p.aspect)&&(p.fov=this.cf,this.asp=p.aspect,p.updateProjectionMatrix()),this.yaw=Math.atan2(this.cl.x-this.cp.x,this.cl.z-this.cp.z)}shadows(){let t=this.cp,e=this.cl,n=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),i=gn(n*1.15,9,62),r=this.squad.shU.uR.value,a=e.x-t.x,o=e.z-t.z,l=Math.hypot(a,o)||1,c=i*.18;r.set(e.x+a/l*c,e.z+o/l*c,i,i*.625);let f=this.r,h=this.squad.shScene;f.setRenderTarget(this.srt),f.setClearColor(0,0),f.clear(!0,!1,!1),f.render(h,this.cam),f.setRenderTarget(null),f.setClearColor(329487,1)}glow(){let t=this.r,e=t.domElement.width,n=t.domElement.height,i=this.gl;if(!i){let o=(c,f)=>new He({glslVersion:Sn,depthTest:!1,depthWrite:!1,transparent:!!f,blending:f?is:Ui,uniforms:{t:{value:null},d:{value:new Qt}},vertexShader:"out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision mediump float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){"+c+"}"}),l=()=>new pn(4,4,{depthBuffer:!1});i=this.gl={a:l(),b:l(),q:new de(new Pn(2,2)),s:new Ji,pick:o("vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=texture(t,v+d*(vec2(i&1,i>>1)*2.-1.)).rgb;c*=.25;float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b));o=vec4(c*smoothstep(.80,1.,m)*smoothstep(.25,.8,n+.1),1.);"),blur:o("vec3 c=texture(t,v).rgb*.2;for(int i=1;i<5;i++){float w=.4*exp(-float(i*i)*.11)*.62;c+=(texture(t,v+d*float(i)*1.5).rgb+texture(t,v-d*float(i)*1.5).rgb)*w*.55;}o=vec4(c,1.);"),put:o("o=vec4(texture(t,v).rgb*vec3(.42,.36,.28),1.);",1)},i.q.frustumCulled=!1,i.s.add(i.q)}(i.w!==e||i.h!==n)&&(i.w=e,i.h=n,i.f&&i.f.dispose(),i.f=new Yr(e,n),i.f.minFilter=i.f.magFilter=en,i.a.setSize(e>>3,n>>3),i.b.setSize(e>>3,n>>3));let r=(o,l,c,f,h)=>{o.uniforms.t.value=l,o.uniforms.d.value.set(c,f),i.q.material=o,t.setRenderTarget(h),t.render(i.s,this.cam)},a=t.autoClear;t.copyFramebufferToTexture(i.f),t.autoClear=!1,r(i.pick,i.f,2/e,2/n,i.a);for(let o of[1,2])r(i.blur,i.a.texture,o*8/e,0,i.b),r(i.blur,i.b.texture,0,o*8/n,i.a);r(i.put,i.a.texture,0,0,null),t.autoClear=a}render(t){if(this.shadows(),this.r.render(this.scene,this.cam),this.level>0&&!this.noglow&&this.glow(),!(this.fixed||!(t>0)||t>.25)&&(this.ft+=t,this.fr++,this.ft>1.6)){let e=this.fps=this.fr/this.ft;this.ft=this.fr=0;let n=this.pr;e<40&&n<=this.want*.75&&(this.noglow=1),e<40&&n>.8?n=Math.max(.8,n*.86):e>57&&n<this.want&&(n=Math.min(this.want,n*1.07)),Math.abs(n-this.pr)>.02&&(this.pr=n,this.size(this.w,this.h))}}color(t){return un(t)}project(t,e,n){let i=new G(t,e,n).project(this.cam);return[(i.x*.5+.5)*this.w,(-i.y*.5+.5)*this.h,i.z<1]}};var a1="https://uitwqjlrogdzrbtygcaa.supabase.co",o1="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",Wl=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(a1,o1,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let i=this.ch=this.sb.channel("koora-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});i.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),i.on("presence",{event:"sync"},()=>{let r=i.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),i.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&i.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&this.send("ping",performance.now())},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",e);return}if(t==="pong"){this.rtt=this.rtt*.6+(performance.now()-e)/1e3*.4;return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};function Td(s){let e=new Uint8Array(189),n=new DataView(e.buffer);for(let r=0;r<22;r++){let a=r*5,o=r*8;n.setInt16(o,Math.round(s[a]*500)),n.setInt16(o+2,Math.round(s[a+1]*500)),n.setInt16(o+4,Math.round(s[a+2]*1e4)),n.setUint8(o+6,s[a+3]),n.setUint8(o+7,Math.min(255,Math.round(s[a+4]%4*60)))}n.setInt16(176,Math.round(s[110]*500)),n.setInt16(178,Math.round(s[111]*500)),n.setInt16(180,Math.round(s[112]*500)),n.setInt8(182,s[113]),n.setUint8(183,s[114]),n.setFloat32(184,s[115]),n.setUint8(188,Math.round(s[116]*255));let i="";for(let r=0;r<189;r++)i+=String.fromCharCode(e[r]);return btoa(i)}function Ed(s){let t=atob(s),e=new Uint8Array(t.length);for(let r=0;r<e.length;r++)e[r]=t.charCodeAt(r);let n=new DataView(e.buffer),i=new Float32Array(117);for(let r=0;r<22;r++){let a=r*5,o=r*8;i[a]=n.getInt16(o)/500,i[a+1]=n.getInt16(o+2)/500,i[a+2]=n.getInt16(o+4)/1e4,i[a+3]=n.getUint8(o+6),i[a+4]=n.getUint8(o+7)/60}return i[110]=n.getInt16(176)/500,i[111]=n.getInt16(178)/500,i[112]=n.getInt16(180)/500,i[113]=n.getInt8(182),i[114]=n.getUint8(183),i[115]=n.getFloat32(184),i[116]=e.length>188?e[188]/255:0,i}var Pe,Hi,pa,ma,wr={},Gh=!1,ga=null,l1=["crowd","goal","ooh","chant","kick","net","post","w1","w2"],Zt={async prep(s){ga={},await Promise.all(l1.map(async t=>{try{ga[t]=await(await fetch(s+t+".mp3")).arrayBuffer()}catch{}})),Pe&&this.decode()},unlock(){if(Pe){Pe.state==="suspended"&&Pe.resume();return}try{Pe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Hi=Pe.createGain(),Hi.gain.value=Gh?0:.8;let s=Pe.createDynamicsCompressor();s.threshold.value=-14,Hi.connect(s).connect(Pe.destination),pa=Pe.createGain(),pa.gain.value=0,pa.connect(Hi),ma=Pe.createGain(),ma.gain.value=0,ma.connect(Hi),this.decode()},async decode(){if(!ga||!Pe)return;let s=ga;ga=null;for(let t in s)try{wr[t]=await Pe.decodeAudioData(s[t])}catch{}for(let[t,e]of[["crowd",pa],["chant",ma]])if(wr[t]){let n=Pe.createBufferSource();n.buffer=wr[t],n.loop=!0,n.loopStart=.03,n.loopEnd=wr[t].duration-.06,n.connect(e),n.start()}},play(s,t=1,e=1,n=0){if(!Pe||!wr[s])return;let i=Pe.createBufferSource(),r=Pe.createGain();i.buffer=wr[s],i.playbackRate.value=e,r.gain.value=t;let a=i.connect(r);if(n&&Pe.createStereoPanner){let o=Pe.createStereoPanner();o.pan.value=Math.max(-.8,Math.min(.8,n)),a=a.connect(o)}a.connect(Hi),i.start()},mood(s,t){Pe&&(pa.gain.setTargetAtTime(s,Pe.currentTime,.5),ma.gain.setTargetAtTime(t,Pe.currentTime,1.2))},tick(s,t=.1){if(!Pe)return;let e=Pe.createOscillator(),n=Pe.createGain();e.type="triangle",e.frequency.value=s;let i=Pe.currentTime;n.gain.setValueAtTime(t,i),n.gain.exponentialRampToValueAtTime(.001,i+.12),e.connect(n).connect(Hi),e.start(i),e.stop(i+.13)},mute(s){Gh=s,Hi&&(Hi.gain.value=s?0:.8)},get muted(){return Gh}};document.addEventListener("visibilitychange",()=>{Pe&&(document.hidden?Pe.suspend():Pe.resume())});var an=[{id:"gaza",name:"غزة",k:{a:"#1450c8",b:"#ffffff",p:6,s:"#0c2f82",o:"#1450c8",n:"#ffffff"},fan:["#1450c8","#f4f6ff"],say:"موج البحر"},{id:"jericho",name:"أريحا",k:{a:"#e8357f",b:"#ffffff",p:1,s:"#ffffff",o:"#e8357f",n:"#1b1033"},fan:["#e8357f","#fff0f6"],say:"مدينة القمر"},{id:"jaffa",name:"يافا",k:{a:"#f4700f",b:"#fff6e6",p:7,s:"#1b1b26",o:"#f4700f",n:"#1b1b26"},fan:["#f4700f","#fff3dd"],say:"البرتقالة"},{id:"quds",name:"القدس",k:{a:"#f2b81c",b:"#15151d",p:3,s:"#15151d",o:"#f2b81c",n:"#15151d"},fan:["#f2b81c","#1a1a22"],say:"القبة الذهبية"},{id:"nablus",name:"نابلس",k:{a:"#c4172a",b:"#ffffff",p:2,s:"#ffffff",o:"#c4172a",n:"#10121c"},fan:["#c4172a","#ffffff"],say:"جبل النار"},{id:"amman",name:"عمّان",k:{a:"#f5f5f2",b:"#0e6b46",p:5,s:"#0e6b46",o:"#f5f5f2",n:"#0e6b46"},fan:["#0e8a58","#f5f5f2"],say:"السبع جبال"},{id:"beirut",name:"بيروت",k:{a:"#0f8f8a",b:"#0b1f3f",p:4,s:"#0b1f3f",o:"#0f8f8a",n:"#ffffff"},fan:["#12a39d","#0b1f3f"],say:"ست الدنيا"},{id:"sham",name:"الشام",k:{a:"#5a1836",b:"#ecd9a8",p:6,s:"#ecd9a8",o:"#5a1836",n:"#ecd9a8"},fan:["#7a2048","#ecd9a8"],say:"الياسمين"}],c1=[{a:"#c8f02c",b:"#12240a",p:0,s:"#12240a",o:"#c8f02c",n:"#12240a"},{a:"#22d3ee",b:"#06222b",p:0,s:"#06222b",o:"#22d3ee",n:"#06222b"}],h1=["سامي","خالد","عمر","يزن","كرم","آدم","رامي","زيد","مجد","وسيم","فارس","نور","إياد","تامر","باسل","ليث","هادي","طارق","مالك","جاد","أنس","براء"],u1=["سلمى","ريم","دانا","يارا","هلا","جنى","ميار","تالا","رنا","لين","مايا","سما","نادين","جود","شهد","رغد","سارة","ليان","بيسان","حلا","فرح","نغم"],f1=[1,2,4,5,3,6,8,14,11,9,17,12,15,13,16,18,19,20],xa={G:"حارس",FB:"ظهير",CB:"دفاع",DM:"ارتكاز",CM:"وسط",W:"جناح",ST:"مهاجم"},Ad={G:"حارس",FB:"ظهير",CB:"قلب دفاع",DM:"ارتكاز",CM:"وسط",W:"جناح",ST:"مهاجم"},Vh=["سرعة","تسديد","تمرير","مراوغة","دفاع","بدن","ردة فعل"],Xl=["#fff4ea","#f2cfae","#dcb08a","#c08d66","#8f5f40","#6b4329"],ql=["#120b08","#1d120c","#2c1a10","#3d2616","#0c0908","#5a3a20"];function Tr(s,t,e,n,i){let r=i*7919+13;for(let f=0;f<3;f++)r=r*48271%2147483647;let a=()=>(r=r*48271%2147483647)/2147483647,o=[],l=[...h1].sort(()=>a()-.5),c=[...u1].sort(()=>a()-.5);for(let f=0;f<18;f++){let h=n[f],u=h?h==="h"?"m":"f":e==="x"?f%2?"f":"m":e,d={k:u,num:f1[f],name:u==="m"?l.pop():c.pop(),skin:Xl[Math.floor(a()*Xl.length)],hc:ql[Math.floor(a()*ql.length)],hair:u==="m"?["short02","short01","short03"][Math.floor(a()*3)]:["ponytail01","braid01","ponytail01","afro01"][Math.floor(a()*4)],beard:u==="m"&&a()<.45?.35+a()*.5:0,scale:(u==="m"?.97:.985)+a()*.05,kit:f&&f!==11?t.k:c1[s],gk:f===0||f===11,pos:f<11?Bs[f]:za[f-11]};d.a=h?dc[h]:Ua(d.pos,a,f>10?-4:0),d.shoe=["#ffffff","#ffe14a","#ff5a7a","#8affd0","#1b1b22"][Math.floor(a()*5)],h==="h"&&Object.assign(d,{name:"حمود",num:7,skin:"#f0cdb0",hc:"#1c110b",hair:"short02",beard:.5,scale:1,shoe:"#ffd23e"}),h==="l"&&Object.assign(d,{name:"لولو",num:10,skin:"#ffeee2",hc:"#4a2a18",hair:"ponytail01",beard:0,scale:1,shoe:"#ff7ab0"}),o.push(d)}return o}function Rd(s,t,e){let n=(t*48271+11)%2147483647,i=()=>(n=n*48271%2147483647)/2147483647;for(let o=0;o<4;o++)i();let r=i()<.5?"m":"f",a=r==="m"?d1:p1;return{k:r,name:a[Math.floor(i()*a.length)],pos:s,skin:Xl[Math.floor(i()*Xl.length)],hc:ql[Math.floor(i()*ql.length)],hair:r==="m"?["short02","short01","short03"][Math.floor(i()*3)]:["ponytail01","braid01","afro01"][Math.floor(i()*3)],beard:r==="m"&&i()<.5?.35+i()*.5:0,scale:(r==="m"?.98:.985)+i()*.05,a:Ua(s,i,e)}}var d1=["صقر","نمر","غيث","سيف","بدر","عاصم","رعد","شادي","منير","يونس","حازم","لؤي","قصي","عدي","مهند","أيهم"],p1=["نجمة","لمار","جمان","ورد","شمس","تولين","ميس","ندى","غزل","رهف","أسيل","وتين","زينة","هيا","لانا","ديما"],Wh=[["حمود ❤ لولو","#f4f5f2","#16213a"],["قهوة الدار","#1d1613","#e9d3b0"],["كلاسيكو","#12214a","#ffffff"],["شاي بالنعنع","#0d3d2b","#eef4e6"],["سوا للنهاية","#f4f5f2","#b3224f"],["كنافة نابلسية","#a3410f","#fff1da"]],$l=["سهل","وسط","صعب","أسطوري"],va=["ربع النهائي","نصف النهائي","النهائي"];var _a=8;var ke={c:600,t:{},b:""},Cd=()=>{};function Pd(s,t){Cd=t;try{let e=JSON.parse(s||"null");e&&e.c>=0&&Object.assign(ke,{c:Math.floor(e.c),t:e.t||{},b:e.b||""})}catch{}}var Xh=()=>Cd(JSON.stringify(ke)),qh=s=>ke.t[s];function Yl(s,t){if(!t||typeof t!="object")return s;for(let e in t){let n=s[e],i=t[e];if(!(!n||!i)){if(i.p&&Array.isArray(i.p.a)&&!n.gk==(i.p.pos!=="G")){let{name:r,k:a,skin:o,hc:l,hair:c,beard:f,scale:h,a:u}=i.p;Object.assign(n,{name:r,k:a==="f"?"f":"m",skin:o,hc:l,hair:c,beard:f,scale:h,a:u.map(d=>Math.max(0,Math.min(95,+d||0))),bought:!0})}n.up=Math.max(0,Math.min(_a,i.u|0)),n.up&&(n.a=n.a.map(r=>r?Math.min(97,r+n.up):0))}}return s}var m1=s=>Math.round((60+Math.max(0,s-70)**2*7)/10)*10,Kl=s=>80+s*60,Id=(s,t,e)=>Math.round((s>0?300:s===0?150:80)*(.8+e*.25)/10)*10+t*20,Ld=s=>{ke.c+=s,Xh()};function Dd(s,t,e){let n=Kl(e);if(e>=_a||ke.c<n)return!1;ke.c-=n;let i=ke.t[s]=ke.t[s]||{};return(i[t]=i[t]||{}).u=e+1,Xh(),!0}var Nd=s=>Math.floor(Date.now()/864e5)*100+Math.floor(s/3)%100;function zd(s){let t=ke.b.startsWith(s+":")?ke.b.slice(String(s).length+1).split(""):[];return["ST","CB","W","CM","FB","G","DM",["ST","W","CB","CM"][s%4]].map((e,n)=>{let i=Rd(e,s*11+n*131+5,[2,9,5,0,7,4,10,6][(s+n)%8]);return i.o=Nn(i.a,e),i.cost=m1(i.o),i.sold=t.includes(String(n)),i.id=n,i})}function Ud(s,t){let e=-1;return s.forEach((n,i)=>{n.pos===t&&i!==8&&i!==9&&(e<0||Nn(n.a,t)<Nn(s[e].a,t))&&(e=i)}),e}function Fd(s,t,e,n){if(e.sold||ke.c<e.cost||t<0)return!1;ke.c-=e.cost;let{name:i,k:r,skin:a,hc:o,hair:l,beard:c,scale:f,a:h,pos:u}=e;return(ke.t[s]=ke.t[s]||{})[t]={p:{name:i,k:r,skin:a,hc:o,hair:l,beard:+c.toFixed(2),scale:+f.toFixed(3),a:h,pos:u}},ke.b=(ke.b.startsWith(n+":")?ke.b:n+":")+e.id,Xh(),!0}function kd(s,t,e){let n=Array(11).fill(-1),i=new Set;for(let o in e)n[o]=+o,i.add(+o);let r=Nn(s[0].a,"G")>=Nn(s[11].a,"G")?0:11;n[0]=r,i.add(0),i.add(11);let a=[];for(let o=1;o<11;o++)n[o]<0&&s.forEach((l,c)=>{i.has(c)||a.push([Nn(l.a,Hn(t,o))+(l.pos===Hn(t,o)?6:0),o,c])});a.sort((o,l)=>l[0]-o[0]);for(let[,o,l]of a)n[o]<0&&!i.has(l)&&(n[o]=l,i.add(l));return n}var x1=s=>Tn[s],ht=s=>document.querySelector(s),ba=new URLSearchParams(location.search),oe={get:s=>{try{return localStorage.getItem(s)}catch{return null}},set:(s,t)=>{try{t===null?localStorage.removeItem(s):localStorage.setItem(s,t)}catch{}}},je=(s,t,e)=>s<t?t:s>e?e:s,Xd=s=>Math.atan2(Math.sin(s),Math.cos(s)),fn=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),nu="Plex",Ta=ba.has("test"),Jt=(s,t)=>ht(s).classList.toggle("hide",!t),ie=oe.get("mk_me")==="l"?"l":"h",bi=oe.get("mk_room"),v1=!!oe.get("mk_me"),Wi={h:"حمود",l:"لولو"},Ln=()=>ie==="h"?"l":"h",on=(s,t)=>ie==="h"?s:t,Ls=(s,t)=>ie==="h"?t:s,iu=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches,Ei=ba.has("q")?+ba.get("q"):oe.get("koora_g")!==null?+oe.get("koora_g"):iu?0:1;oe.get("koora_try")!==null&&!ba.has("q")&&(Ei=Math.max(0,+oe.get("koora_try")-1),oe.set("koora_g",Ei));var Zl=12;ba.has("q")||oe.set("koora_try",Ei);var Fs=()=>oe.set("koora_try",null);addEventListener("pagehide",Fs);document.addEventListener("visibilitychange",()=>{document.hidden&&Fs()});var Pt=new Vl(ht("#c"),Ei),ya=!1,Jl=0,jl=0;ht("#c").addEventListener("webglcontextlost",s=>{s.preventDefault(),oe.set("koora_g",Math.max(0,Ei-1)),Fs(),window.__diag("koora","context lost lvl "+Ei),location.reload()});function qd(){let s=innerWidth,t=innerHeight;ya=t>s*1.05;let e=ht("#app").style;Jl=ya?t:s,jl=ya?s:t,e.width=Jl+"px",e.height=jl+"px",e.transformOrigin="0 0",e.transform=ya?`translateX(${s}px) rotate(90deg)`:"",Pt.size(Jl,jl)}addEventListener("resize",qd);var Ql=s=>ya?[s.clientY,innerWidth-s.clientX]:[s.clientX,s.clientY],st={mode:"solo",t:{h:0,l:1},ai:3,diff:1,half:180,bet:"",ready:{h:0,l:0},v:0,ln:{}};try{let s=JSON.parse(oe.get("koora_cfg")||"{}");an[s.a]&&(st.t[ie]=s.a),s.diff>=0&&(st.diff=s.diff),s.hv&&s.half&&(st.half=s.half)}catch{}var A=null,ae=null,En="load",Ti=!1,ls={h:0,l:0,d:0},ne=null;try{ne=JSON.parse(oe.get("koora_cup")||"null")}catch{}var xn=()=>st.mode==="vs"||st.mode==="coop"||st.mode==="cup2",su=()=>st.mode==="cup"||st.mode==="cup2",sc=()=>{let s=[{},{}];return st.mode==="vs"?(s[0][9]="h",s[1][9]="l"):st.mode==="coop"||st.mode==="cup2"?(s[0][9]="h",s[0][8]="l"):(s[0][9]=ie,s[0][8]=Ln()),s},_1=()=>oe.set("koora_cfg",JSON.stringify({a:st.t[ie],diff:st.diff,half:st.half,hv:1})),Ma={};try{Ma=JSON.parse(oe.get("koora_ln")||"{}")||{}}catch{}var Zh=s=>100+s*17,$d=(s,t)=>Array.isArray(s)&&s.length===11&&new Set(s).size===11&&s.every((e,n)=>e>=0&&e<18&&n===0==(e===0||e===11))&&Object.keys(t).every(e=>s[e]===+e);Pd(oe.get("koora_club"),s=>oe.set("koora_club",s));var Yd=()=>{let s=an[st.t[ie]].id,t=qh(s),e=Ma[s]||{o:null,t:0};return t?{...e,x:t}:e};function Jh(s,t,e,n){for(let i=0;i<2;i++)for(let r=1;r<11;r++){let a=Hn(e,r);if(n[r]||t[s[r]].pos===a)continue;let o=s.findIndex((c,f)=>f&&!n[f]&&t[c].pos===a&&Hn(e,f)!==a);if(o>0){[s[r],s[o]]=[s[o],s[r]];continue}let l=t.findIndex((c,f)=>c.pos===a&&!s.includes(f));l>=0&&(s[r]=l)}return s}function Ea(){let s={mode:st.mode,diff:st.diff,half:st.half,bet:st.bet,seed:Math.floor(Math.random()*1e6)+1,id:Date.now()};if(st.mode==="vs")s.a=st.t.h,s.b=st.t.l;else if(s.a=xn()?st.t.h:st.t[ie],su())s.a=ne.team,s.b=ne.opp[ne.round],s.diff=je(ne.round+(ne.hard?1:0),0,3),s.round=ne.round;else{do s.b=st.ai;while(!1);s.b===s.a&&(s.b=(s.a+1)%an.length)}s.a===s.b&&(s.b=(s.b+1)%an.length);let t=st.mode==="vs";return st.ln[ie]=Yd(),s.la=(t||xn()?st.ln.h:st.ln[ie])||{},s.lb=t?st.ln.l||{}:{f:[0,2,1,3,0,2,4,1][s.b]||0},s}function Rr(s,t){let e=an[s.a],n=an[s.b],i=sc(),r=s.mode==="vs",a=Tr(0,e,r?"m":"x",i[0],Zh(s.a)),o=Tr(1,n,r?"f":"x",i[1],Zh(s.b));Yl(a,s.la&&s.la.x),r&&Yl(o,s.lb&&s.lb.x),Pt.teams(e,n,a,o,nu,Wh);let l=[...a.slice(0,11),...o.slice(0,11)],c=(h,u,d)=>({diff:s.diff,sq:h.map(m=>({pos:m.pos,a:m.a})),ord:$d(u&&u.o,d)?u.o:u&&u.f?Jh([0,1,2,3,4,5,6,7,8,9,10],h,u.f,d):null,tac:u&&u.t||0,f:u&&u.f||0});if(A={n:0,c:s,host:t,A:e,B:n,R:l,SQ:[a,o],w:l.map((h,u)=>u%11),sim:null,t:0,acc:0,cur:null,prv:null,buf:[],ring:[],seen:0,m:null,slow:{},off:null,intro:0,camCut:!0,cid:ae&&ae.partner?ae.partner.cid:null,begun:!1,tips:+(oe.get("koora_n")||0)<1,rep:null,lastPh:"",inp:{ev:[],id:0},pred:null,over:!1,snt:0,myTeam:r&&ie==="l"?1:0,lag:.1,res:!1},t){let h=r?[{id:"h",team:0,cap:9},{id:"l",team:1,cap:9}]:s.mode==="coop"||s.mode==="cup2"?[{id:"h",team:0,cap:9},{id:"l",team:0,cap:8}]:[{id:ie,team:0,cap:9}];A.sim=new Na({half:s.half,teams:[c(a,s.la,i[0]),c(o,s.lb,i[1])],humans:h,cup:s.mode.startsWith("cup")}),A.cur=pc(A.sim),A.prv=A.cur,Kd(Hs(A.sim))}let f=document.documentElement.style;f.setProperty("--A",e.k.a),f.setProperty("--A2",e.k.b),f.setProperty("--B",n.k.a),f.setProperty("--B2",n.k.b),ht("#tA").textContent=e.name,ht("#tB").textContent=n.name,ht("#intro .v").innerHTML=`<div>${e.name}<small>${r?"فريق حمود":e.say}</small></div><span>${s.round!==void 0?va[s.round]:"ضد"}</span><div>${n.name}<small>${r?"فريق لولو":$l[s.diff]}</small></div>`,Dn("match"),Jt("#hud",!1),Jt("#intro",!0),Ti=!1,y1(),Pt.cp.set(-70,34,60),window.__diag("koora","start v"+window.__v+" "+s.mode+" lvl "+Ei)}function Kd(s){if(!s.L)return;for(let e=0;e<22;e++){let n=s.L.w[e];n!==A.w[e]&&(A.w[e]=n,A.R[e]=A.SQ[e>10?1:0][n],Pt.swap(e,A.R[e],nu))}let t=s.L.r.join();if(t!==A.rd){A.rd=t;for(let e of[0,1])ht(e?"#tB":"#tA").innerHTML=fn((e?A.B:A.A).name)+'<i class="rc"></i>'.repeat(s.L.r[e])}}function y1(){if(!(!iu||Ta))try{let s=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});s&&s.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var jt={x:0,z:0,s:!1,down:{},keys:{}},Er=null,Vi=[0,0],Ns=()=>{let s=A&&A.m;return s?s.po===A.myTeam:!0},cs=(s,t=0)=>{if(!A)return;let e=A.inp.ev;e.push([++A.inp.id,s,Math.round(t*100)/100]),e.length>6&&e.shift()},Aa=()=>{let s=A&&A.m&&A.m.H.find(t=>t[0]===ie);return s?s[1]:-1};function ru(s){if(jt.down[s]||!A)return;Zt.unlock();let t=A.m,e=Ns()||t&&t.ph==="set"&&t.tk===Aa();if(jt.down[s]={t:performance.now(),a:e,sw:""},s!=="D"&&e&&jt.down.D&&jt.down.D.a){delete jt.down.D,delete jt.down[s],cs("X");return}s!=="C"&&!e&&performance.now()-(A.flip||0)>380&&(s==="A"&&cs("W"),s==="D"&&cs("L"))}function M1(s,t,e){let n=jt.down[s];if(!(!n||n.sw||Math.hypot(t,e)<26)){if(n.ts=performance.now(),n.sw=Math.abs(e)>Math.abs(t)?e<0?"up":"dn":"sd",n.sw==="sd"&&n.a&&s==="D"&&Ns()){delete jt.down[s],cs("X"),navigator.vibrate&&navigator.vibrate(12);return}if(s==="C"){if(Ns()){let i=ep(t,e);cs("K",Math.atan2(i[0],i[1]))}}else navigator.vibrate&&navigator.vibrate(12)}}function au(s){let t=jt.down[s];if(t){if(delete jt.down[s],s==="C"){!t.sw&&performance.now()-t.t<210&&cs(Ns()?"K":"G",9);return}t.a&&cs(s==="A"?t.sw==="up"?"O":"P":s==="B"?t.sw==="up"?"U":"T":t.sw==="up"?"H":t.sw==="dn"?"F":"S",ou(t))}}var ou=s=>je((performance.now()-s.t-60)/640,0,1);for(let s of"ABCD"){let t=ht("#b"+s);t.addEventListener("pointerdown",n=>{n.preventDefault();try{t.setPointerCapture(n.pointerId)}catch{}t.classList.add("dn"),ru(s),t.p0=Ql(n),t.t0=performance.now()}),t.addEventListener("pointermove",n=>{if(jt.down[s]&&t.p0){let i=Ql(n),r=performance.now(),a=jt.down[s];if(s==="C"&&r-t.t0>150){t.t0=r,a.sw&&r-a.ts>450&&(a.sw=""),a.sw||(t.p0=i);return}M1(s,i[0]-t.p0[0],i[1]-t.p0[1])}});let e=n=>{t.classList.remove("dn"),au(s)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}var Sa=ht("#lz"),Ps=ht("#joy"),Zd=ht("#joy i");Sa.addEventListener("pointerdown",s=>{if(Er!==null)return;Zt.unlock(),Er=s.pointerId;try{Sa.setPointerCapture(Er)}catch{}let[t,e]=Ql(s);Vi=[je(t,70,Jl*.44),je(e,90,jl-66)],Ps.style.left=Vi[0]-64+"px",Ps.style.top=Vi[1]-64+"px",Ps.style.bottom="auto",Ps.classList.add("on"),Jd(t,e)});function Jd(s,t){let e=s-Vi[0],n=t-Vi[1],i=Math.hypot(e,n),r=50;i>r&&(i>r*1.5&&(Vi[0]+=e/i*(i-r*1.5),Vi[1]+=n/i*(i-r*1.5),Ps.style.left=Vi[0]-64+"px",Ps.style.top=Vi[1]-64+"px"),e*=r/i,n*=r/i),Zd.style.transform=`translate(${e}px,${n}px)`,jt.x=e/r,jt.z=n/r,Math.hypot(jt.x,jt.z)<.16&&(jt.x=jt.z=0)}Sa.addEventListener("pointermove",s=>{s.pointerId===Er&&Jd(...Ql(s))});var jd=s=>{s.pointerId===Er&&(Er=null,jt.x=jt.z=0,Zd.style.transform="",Ps.classList.remove("on"))};Sa.addEventListener("pointerup",jd);Sa.addEventListener("pointercancel",jd);var tc={KeyJ:"A",KeyK:"B",KeyL:"D",ShiftLeft:"C",ShiftRight:"C",Space:"D"},ec={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};addEventListener("keydown",s=>{s.target.tagName==="INPUT"||s.repeat||(tc[s.code]&&(ru(tc[s.code]),A&&s.preventDefault()),ec[s.code]&&(jt.keys[s.code]=1,Qd()),s.code==="Escape"&&A&&uu(),s.code==="Enter"&&A&&lu())});addEventListener("keyup",s=>{tc[s.code]&&au(tc[s.code]),ec[s.code]&&(delete jt.keys[s.code],Qd())});var Qd=()=>{let s=0,t=0;for(let n in jt.keys)s+=ec[n][0],t+=ec[n][1];let e=Math.hypot(s,t)||1;jt.x=s/e,jt.z=t/e};addEventListener("contextmenu",s=>s.preventDefault());var tp=()=>ep(jt.x,jt.z);function ep(s,t){let e=Pt.yaw||Math.PI,n=Math.sin(e),i=Math.cos(e);return A&&A.camK?[-i*s-n*t,n*s-i*t]:[s,t]}function np(){let s=tp();return{x:Math.round(s[0]*100)/100,z:Math.round(s[1]*100)/100,s:jt.down.C?1:0,p:jt.down.B&&!jt.down.B.a?jt.down.B.sw==="up"?2:1:0,e:A.inp.ev}}function lu(){if(!A)return;if(A.intro<90&&A.intro>.4){A.host?A.intro=99:ae.send("skip",1);return}let s=A.m;s&&(s.ph==="replay"||s.ph==="goal")&&(A.host?A.sim.skip():ae.send("skip",1))}ht("#app").addEventListener("pointerdown",s=>{Zt.unlock(),A&&!s.target.closest("button,.sc,.pop")&&lu()});var Mi=on("","ي"),zs=[{t:`حرّك${Mi} العصا، ووصّل${Mi} الكورة للدايرة`,s:"العصا عالشمال، حط إصبعك واسحب",on:{9:[-14,4,1.57]},b:[-13.4,4,9],spot:[-2,-5]},{t:`ضل${Mi} كابس${on("","ة")} جري وروح${Mi} للدايرة`,s:"بالركض بتدفش الكورة أبعد، وبدون سرعة بتضل قريبة من رجلك",on:{9:[-4,-4,1.57]},b:[-3.4,-4,9],spot:[22,6],tip:"C"},{t:`اسحب${Mi} زر الجري لفوق أو لتحت`,s:"هاي مهارة بتخدع المدافع وبتقطع عنه. وكبسة سريعة عليه تهويش بالجسم",on:{9:[-6,0,1.57],16:[4,0,-1.57]},b:[-5.4,0,9],tip:"C",sk:1},{t:`وجّه${Mi} العصا على زميلك واكبس${Mi} تمرير`,s:"السهم الأبيض بيبيّن لمين رايحة. وبعدها بتصير إنت اللي استلم",on:{9:[0,9,1.57],10:[13,-5,-1.57]},b:[.6,9,9],tip:"A",n:2},{t:`سدّد${Mi} عالمرمى`,s:"العصا لفوق أو لتحت بتختار الزاوية، والعلامة عالمرمى بتبيّن وين رايحة",on:{9:[33,5,1.57],11:[51,0,-1.57]},b:[33.6,5,9],tip:"D",sh:1},{t:`ضل${Mi} كابس${on("","ة")} ضغط لتاخد${Mi} الكورة`,s:"لما الكورة مع الخصم، ضغط بيلاحقه وبيفتك لحاله",on:{9:[-9,3,1.57],20:[6,-2,-1.57]},b:[5.4,-2,20],tip:"B",tk:1}];function jh(){st.mode="solo";let s=Ea();s.diff=0,Rr(s,!0),A.tr={i:0,w:0,n:0},rp(),Jt("#sb",!1),Jt("#tr",!0),Qh()}function Qh(){let s=A.tr,t=zs[s.i],e=A.sim;e.train(t.on,...t.b),s.n=0,s.w=0,s.e0=e.evn,s.l=e.own,s.shot=0,s.ok=!1,A.pred=null,A.camCut=!0,ht("#tr").innerHTML=`<b>${t.t}</b><span>${t.s}</span><i>${zs.map((n,i)=>`<u class="${i<=s.i?"y":""}"></u>`).join("")}</i>`;for(let n of"ABCD")ht("#b"+n).classList.toggle("tip",t.tip===n)}function b1(s){let t=A.tr,e=zs[t.i],n=A.sim,i=n.P[n.H[0].c];if(t.ok){if((t.w+=s)>1.3){if(++t.i>=zs.length){S1();return}Qh()}return}let r=!1;if(e.spot?r=n.own===i.i&&Math.hypot(i.x-e.spot[0],i.z-e.spot[1])<2.2:e.sk?r=n.evs.some(o=>o[1]==="skill"&&o[2]===i.i&&o[0]>t.e0)&&!i.sk:e.n?(n.own>=0&&n.own!==t.l&&(t.l=n.own,t.n++),r=t.n>=e.n):e.sh?r=n.tr.goal:r=n.own===9,r){t.ok=!0,t.w=0,Ge(on("ممتاز!","ممتازة!"),"",1e3,"#5fe08a"),Zt.tick(880);return}let a=n.tr.out||e.sh&&n.hands||e.tk&&n.b.x<-44||!e.tk&&n.own>10||!e.tk&&n.own<0&&Math.hypot(n.b.vx,n.b.vz)<.3;t.w=a?t.w+s:0,t.w>1.1&&(Ge("كمان مرة","",800),Qh())}function S1(){oe.set("koora_tr",1),ip(),Dn("menu"),Ar(`<h2>${on("صرت جاهز","صرتي جاهزة")}</h2><p class="sub">باقي زرين: بينية بتمرّر بالمساحة قدام زميلك، وزحلقة للحظة الأخيرة بس. واسحب تمرير أو بينية لفوق للكورة العالية.</p><button class="b p" id="x1"><span>${on("العب","العبي")} ماتش سهل</span></button><button class="b" id="x"><span>القائمة</span></button>`),ht("#x").onclick=rc(),ht("#x1").onclick=()=>{Jt("#pop",!1),st.mode="solo",st.diff=0,Rr(Ea(),!0)}}function ip(){Jt("#tr",!1),Jt("#sb",!0);for(let s of"ABCD")ht("#b"+s).classList.remove("tip")}function cu(s,t,e,n){for(let r=0;r<22;r++){let a=r*5,o=t[a]-s[a],l=t[a+1]-s[a+1],c=Math.abs(o)+Math.abs(l)>3;n[a]=c?t[a]:s[a]+o*e,n[a+1]=c?t[a+1]:s[a+1]+l*e,n[a+2]=c?t[a+2]:s[a+2]+Xd(t[a+2]-s[a+2])*e,n[a+3]=t[a+3],n[a+4]=s[a+3]===t[a+3]&&t[a+4]>=s[a+4]?s[a+4]+(t[a+4]-s[a+4])*e:t[a+4]}let i=Math.abs(t[110]-s[110])+Math.abs(t[112]-s[112])>7;for(let r=110;r<113;r++)n[r]=i?t[r]:s[r]+(t[r]-s[r])*e;n[113]=t[113],n[114]=t[114],n[115]=s[115]+(t[115]-s[115])*e;{let r=t[116]-s[116];r<-.5?r+=1:r>.5&&(r-=1),n[116]=s[113]===t[113]?(s[116]+r*e+1)%1:t[116]}return n}var Ye=new Float32Array(Nr),w1=s=>({ph:s.ph,pt:+s.pt.toFixed(2),k:s.k,tk:s.tk,st:s.st,sc:s.sc,cl:+s.cl.toFixed(2),hn:s.hn,dir:s.dir,po:s.po,own:s.own,rcv:s.rcv,H:s.H,tg:s.tg,ev:s.ev.slice(-8),duo:s.duo,dOn:s.dOn,dfx:s.dfx,net:s.net,bv:s.bv.map(t=>+t.toFixed(1))}),T1=s=>({G:s.G,S:s.S,pens:s.pens,scr:s.scr,sct:s.sct,og:s.og,as:s.as,L:s.L});function E1(s){let t=A.sim;for(t.input(ie,np()),A.acc=Math.min(.12,A.acc+s);A.acc>=cn;)A.acc-=cn,t.step(),A.prv=A.cur,A.cur=pc(t),++A.n%2===0&&sp(A.cur);if(A.m=Hs(t),cu(A.prv,A.cur,A.acc/cn,Ye),t.ph==="half"&&t.pt>6.5&&t.second(),ae&&xn()){A.snt+=s;let e=ae.direct()?1/30:1/16;if(A.snt>=e){A.snt=Math.min(e,A.snt-e);let n=T1(A.m),i=JSON.stringify(n);A.fc=(A.fc||0)+1;let r={a:Td(A.cur),m:w1(A.m)};(i!==A.sj||A.fc%12===0)&&(r.s=n,A.sj=i),ae.send("f",r,!0)}}}function sp(s){A.ring.push(s.slice()),A.ring.length>420&&A.ring.shift()}function A1(s){if(!A||A.host)return;let t=Ed(s.a);s.s&&Object.assign(A.slow,s.s);let e=performance.now()/1e3,n=A.buf;if(n.length&&t[115]<=n[n.length-1].a[115])return;let i=t[115]-e;A.off===null||Math.abs(i-A.off)>1.5?A.off=i:i>A.off?A.off+=(i-A.off)*.3:A.off+=(i-A.off)*.015,A.lag+=(je(A.off-i+.055,.05,.3)-A.lag)*(A.off-i+.055>A.lag?.25:.02),A.intro<90&&s.m.ph!=="intro"&&(A.intro=99),n.push({a:t,m:s.m}),n.length>40&&n.shift(),A.got=e}function R1(s){let t=performance.now()/1e3;A.snt+=s,A.snt>1/22&&(A.snt=0,ae.send("i",np(),!0));let e=A.buf;if(!e.length)return!1;let n=t+A.off-A.lag,i=e.length-1;for(;i>0&&e[i].a[115]>n;)i--;let r=e[i],a=e[Math.min(i+1,e.length-1)],o=a.a[115]-r.a[115];cu(r.a,a.a,o>0?je((n-r.a[115])/o,0,1):1,Ye),A.m={...A.slow,...e[e.length-1].m,hands:Ye[114]>0,duo:a.m.duo,ph:a.m.ph,pt:a.m.pt,own:a.m.own},(A.rt=(A.rt||0)+s)>1/30&&(A.rt=0,sp(Ye));let l=Aa(),c=A.m;if(l>=0&&c.ph==="play"){let f=l*5,h=e[e.length-1],u=e[Math.max(0,e.length-3)],d=h.a[115]-u.a[115]||1,m=(h.a[f]-u.a[f])/d,v=(h.a[f+1]-u.a[f+1])/d,g=Math.min(.25,ae.rtt*.5+.03),p=A.pred;(!p||p.c!==l)&&(p=A.pred={c:l,x:Ye[f],z:Ye[f+1],vx:m,vz:v,k:0}),p.k=Math.min(1,p.k+s*3);let _=tp(),y=Math.hypot(..._),M=h.a[f+3],R=m,S=v;if(y>.2&&!M){let N=jt.down.C?7.9:5.1;R=_[0]/y*N*.75+m*.25,S=_[1]/y*N*.75+v*.25}let x=1-Math.exp(-s*12);p.vx+=(R-p.vx)*x,p.vz+=(S-p.vz)*x,p.x+=p.vx*s,p.z+=p.vz*s;let b=h.a[f]+m*g,C=h.a[f+1]+v*g,w=Math.hypot(b-p.x,C-p.z),I=1-Math.exp(-s*(w>1.6||M?9:3.2));w>5&&(p.x=b,p.z=C),p.x+=(b-p.x)*I,p.z+=(C-p.z)*I;let z=(p.x-Ye[f])*p.k,L=(p.z-Ye[f+1])*p.k;Ye[f]+=z,Ye[f+1]+=L,y>.2&&!M&&Math.hypot(p.vx,p.vz)>1&&(Ye[f+2]+=Xd(Math.atan2(p.vx,p.vz)-Ye[f+2])*.7),Ye[113]===l&&!Ye[114]&&(Ye[110]+=z,Ye[112]+=L)}else A.pred=null;return!0}var Ve=new Float32Array(Nr),wi=(s,t,e,n,i="",r=0)=>{let a=s*5;Ve[a]=t,Ve[a+1]=e,Ve[a+2]=n,Ve[a+3]=Dr.indexOf(i),Ve[a+4]=r};function C1(s){let t=A.intro+=s,e=[3.4,7.4];ht("#intro .v").style.opacity=t<7.2?1:0;let n;Ve.fill(0),Ve[113]=-1,Ve[111]=.11,Ve[115]=Pt.t;for(let l=0;l<22;l++){let c=l>10;wi(l,(c?1:-1)*(1.4+l%11*1.15),-3,0,"stand",l*.37)}let i=sc(),r=9,a=A.c.mode==="vs"?20:8;if(wi(r,-.62,1,.12,"arms",t),wi(a,.62,1,-.12,"arms",t+.7),A.c.mode!=="vs"&&wi(10,-11.7,-3,0,"stand"),Ve[110]=0,Ve[112]=6,t<e[0]){let l=t/e[0],c=-2.3+l*.55;n={m:"fixed",p:[Math.sin(c)*60,21-l*5,Math.cos(c)*-42],l:[0,4,0],f:58}}else if(t<e[1]){let l=(t-e[0])/(e[1]-e[0]);n={m:"fixed",p:[1.3-l*2.6,1.55,5.6-l*.5],l:[0,1.22,0],f:34}}else t<90&&(A.intro=99);let o=Math.abs(t-e[0])<s||t<=s;return A.intro<90?(Pt.frame(Ve,{cam:{...n,k:99},cut:o,dt:s,noball:!0},s),!0):!1}function rp(){A.intro=99,A.begun=!0,Us(),Jt("#intro",!1),Jt("#hud",!0),A.host&&A.sim.start(),A.camCut=!0}function P1(s){let t=Pt.t;Ve.fill(0),Ve[113]=-1,Ve[111]=.11,Ve[110]=-2.55,Ve[112]=1.35,Ve[115]=t,wi(9,-1.75,0,.34,"stand",t%3),wi(8,-.62,.15,.12,"stand",(t+1.2)%3);let e=Math.sin(t*.12)*.5;Pt.frame(Ve,{cam:{m:"fixed",p:[1.1+e,1.45,5.9],l:[.72,1.08,0],f:31,k:3},hide:n=>n!==9&&n!==8,dt:s,cut:Pt.first!==!1},s),Pt.first=!1}var Od="";function tu(){let s=an[st.t[ie]],t=an[st.mode==="vs"?st.t[Ln()]:st.t[ie]],e=[st.t[ie],st.t[Ln()],st.mode].join();if(e===Od)return;Od=e;let n=st.mode==="vs",i=n?an[st.t.h]:s,r=Tr(0,i,"x",{9:"h",8:"l"},5);n&&(r[8].kit=an[st.t.l].k);let a=n?an[st.t.l]:an[(st.t[ie]+1)%8];Pt.teams(i,a,r,Tr(1,a,"x",{},9),nu,Wh)}function Bd(s){if(A.tr&&(b1(s),!A))return;if(A.intro<90&&C1(s)){A.host&&ae&&xn()&&(A.snt+=s,A.snt>.5&&(A.snt=0,ae.send("go",{...A.c,r:1}))),A.host||(A.m=null);return}if(A.begun||rp(),A.host)E1(s);else if(!R1(s)){Pt.frame(Ve,{cam:{m:"tele"},dt:s,noball:!0},s);return}if(A.m.ph==="goal"&&A.m.scr===void 0){Pt.frame(Ye,{cam:{m:"tele",zoom:oe.zoom},dt:s},s);return}let t=A.m,e=Ye;Kd(t),N1(t);let n={hide:f=>e[f*5+1]>60,dt:s,ref:!A.tr&&!t.pens&&t.k!=="penalty"&&t.ph!=="full",ctl:[],net:t.net,duo:t.dfx,calm:t.ph==="dead"||t.ph==="half"||t.ph==="set"&&t.k!=="penalty"},i=t.ph!==A.lastPh&&(t.ph==="set"||t.ph==="full"||t.ph==="half");if(t.ph!==A.lastPh&&D1(t,A.lastPh),t.pens&&t.ph==="set"&&A.lastTk!==t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length&&(A.lastTk=t.tk+"/"+t.pens.s[0].length+t.pens.s[1].length,n.cut=!0),(i||A.camCut)&&(n.cut=!0,A.camCut=!1),A.lastPh=t.ph,Pt.fside!==t.dir[0]&&!t.pens&&Pt.flip(t.dir[0]),t.ph==="replay"&&A.goalT!==void 0&&A.ring.length>1){L1(s,t);return}let r={[ie]:"#ffe14a",[Ln()]:ie==="h"?"#ff6fae":"#4da3ff"};for(let f of t.H)["play","set","dead"].includes(t.ph)&&!(t.k==="penalty"||A.camK)&&n.ctl.push([f[1],r[f[0]],f[0]===ie]);let a=Aa();A.camK=!1;let o=e[110],l=e[112],c={m:"tele",vx:t.bv?t.bv[0]:0,p:a>=0&&t.ph==="play"?[e[a*5],e[a*5+1]]:null,zoom:oe.zoom||1,low:t.ph==="set"&&l>20};{let f=Math.abs(o),h=t.bv?t.bv[0]*Math.sign(o):0,u=t.ph==="play"&&f>28&&h>13&&t.own<0;A.hot=u?.7:Math.max(0,(A.hot||0)-s),A.hot>0&&(c.zoom*=.88,c.shot=Math.sign(o))}if(n.cam=c,A.tr?(n.spot=zs[A.tr.i].spot,n.hide=f=>!zs[A.tr.i].on[f]):t.tg&&t.ph==="play"&&t.tg[2]===A.myTeam?(n.spot=c.tg=t.tg,n.spotW=1):t.tg&&t.ph==="play"&&(c.tg=t.tg),t.ph==="play"&&!A.tr){let f=Math.hypot(jt.x,jt.z);f>.2&&(n.stick=[jt.x/f,jt.z/f])}t.k==="throw"&&t.ph==="set"&&(n.throwin=t.tk);{let f=t.H.find(h=>h[0]===ie);if(A.wasA!==Ns()&&(A.wasA=Ns(),A.flip=performance.now()),f&&t.ph==="play"&&t.own===a&&!t.hands&&!A.camK){let h=t.dir[A.myTeam],u=e[a*5]*h;if(u>10&&(c.goal=h*je((u-12)*.5,0,9)),f[4]>-5){let d=jt.down.D&&jt.down.D.a,m=d?ou(jt.down.D):.25,v=Math.hypot(pt-u,e[a*5+1]);n.shoot=[h*pt,Math.max(.35,.25+Math.pow(m,1.4)*1.5+Math.max(0,m-.85)*v*.11),f[4]*3.04,!!d,m>.85,(f[5]||.4)*2.3*(1+Math.max(0,m-.8)*2.6)]}}n.aim=f&&t.ph==="play"&&!A.camK&&f[3]!==a?f[3]:-1}if(t.ph==="dead"&&A.lsh>=0&&A.sadT<2.2?(n.sad=A.lsh,n.sadT=A.sadT+=s):t.ph!=="dead"&&(A.sadT=0),t.k==="penalty"&&(t.ph==="set"||t.ph==="play"||t.pens&&t.ph!=="full")){let f=t.dir[t.st];n.cam={m:"fixed",p:[f*31.5,3,1.9],l:[f*52.5,1.15,0],f:31,k:6},A.camK=!0}else if(t.k==="free"&&t.ph==="set"&&Math.hypot(t.dir[t.st]*pt-o,l)<34){let f=t.dir[t.st],h=f*pt-o,u=-l,d=Math.hypot(h,u);n.cam={m:"fixed",p:[o-h/d*8.5,3.3,l-u/d*8.5],l:[o+h/d*14,.9,l+u/d*14],f:40,k:9},A.camK=!0,A.fkc=.7}else if(t.k==="corner"&&t.ph==="set"&&l>0){let f=Math.sign(o);n.cam={m:"fixed",p:[o+f*3.5,6.2,l+10.5],l:[o-f*5,.2,l-14],f:42,k:9},A.camK=!0,A.fkc=.5}else A.fkc>0&&t.ph==="play"&&(A.fkc-=s,n.cam={m:"fixed",p:[Pt.cp.x,Pt.cp.y,Pt.cp.z],l:[o,1.2,l],f:36,k:6});if(t.ph==="goal"){let f=t.scr*5,h=Math.sign(e[f])||1,u=Math.sign(e[f+1])||1;t.pt>1.1&&(n.cam={m:"fixed",p:[je(e[f]+Math.sin(e[f+2]+.5)*5.4,-56,56),1.55,je(e[f+1]+Math.cos(e[f+2]+.5)*5.4,-37,37)],l:[e[f],.85,e[f+1]],f:36,k:3.2,cut:!A.gc},A.gc=!0)}else A.gc=!1;if(t.ph==="half"){let f=t.pt;n.cam={m:"fixed",p:[-40+f*4,17,46],l:[0,2,0],f:48}}t.ph==="full"&&I1(e,n,t,s),n.cam.m==="tele"&&n.cut&&(n.cam.cut=!0),Pt.frame(e,n,s),z1(t,e,s);{let f=ht("#tag"),h=a>=0&&["play","set"].includes(t.ph)&&!A.camK;if(h){let u=Pt.squad.people[a].an.joint,d=Pt.project(u[0],0,u[2]);f.style.transform=`translate(${d[0].toFixed(1)}px,${(d[1]+5).toFixed(1)}px) translate(-50%,0)`}_e.tg!==h&&(_e.tg=h,Jt("#tag",h)),Is("tgn",ht("#tgn"),a>=0?A.R[a].name:"");{let u=-1,d=1e9;if(a>=0){let p=t.own>=0&&Math.floor(t.own/11)!==A.myTeam?t.own:-1;for(let _=(1-A.myTeam)*11,y=_+11;_<y;_++){let M=Math.hypot(e[_*5]-e[a*5],e[_*5+1]-e[a*5+1])-(_===p?60:0)-(_===A.fo?1.5:0);M<d&&e[_*5+1]<60&&(d=M,u=_)}}A.fo=u;let m=ht("#tag2"),v=h&&u>=0&&!A.tr&&!t.H.some(p=>p[1]===u);if(v){let p=Pt.squad.people[u].an.joint,_=Pt.project(p[0],0,p[2]),y=Pt.squad.people[a].an.joint,M=Math.abs(p[0]-y[0])<3.4&&p[2]-y[2]<2.4&&p[2]-y[2]>-1.2;m.style.transform=`translate(${_[0].toFixed(1)}px,${(_[1]+(M?24:4)).toFixed(1)}px) translate(-50%,0)`}_e.tg2!==v&&(_e.tg2=v,Jt("#tag2",v));let g=u>=0?A.R[u].name:"";Is("tg2n",m,g),Is("nbA",ht("#nbA"),a>=0?A.R[a].name:""),Is("nbB",ht("#nbB"),g),_e.nbs!==A.myTeam&&(_e.nbs=A.myTeam,ht("#nb").classList.toggle("sw",A.myTeam===1))}{let u=t.H.find(m=>m[1]===a),d=u?u[2]:100;if(_e.tgw!==d){_e.tgw=d;let m=ht("#tgs");m.style.width=d+"%",m.style.background=d>55?"#6be38a":d>28?"#ffd23d":"#ff5a4d"}}}}function I1(s,t,e,n){let i=hu(e);if(A.ft=(A.ft||0)+n,t.noball=!0,i<0){t.cam={m:"fixed",p:[Math.sin(A.ft*.12)*14,5,22],l:[0,1,0],f:34,k:3};return}let r=A.c.round===2&&i===0;Ve.set(s),Ve[115]=Pt.t;let a=i*11+9,o=A.c.mode==="vs",l=0;for(let h=0;h<22;h++){if(Math.floor(h/11)!==i){wi(h,(h%11-5)*2+1,-13,0,"sad",(A.ft+h*.37)%2.1);continue}if(h===a||!o&&h===8)continue;let u=l%2?1:-1;wi(h,u*(1.5+(l>>1)*.95),-1.6-l%3*.8,-u*.15,"win",(A.ft+h*.21)%1.3),l++}wi(a,o?0:-.55,.4,.05,r||o?"lift":"win",A.ft%1),o||wi(8,.55,.4,-.05,r?"lift":"win",(A.ft+.4)%1),s.set(Ve),(r||o)&&(Pt.cup.visible=!0,Pt.cup.position.set(0,(o?1.98:1.95)+Math.sin(A.ft*6.28)*.02,.52)),t.conf=[0,0,0];let c=A.ft;t.cam={m:"fixed",p:[2.2-Math.min(c,9)*.42,1.7+Math.min(c,6)*.06,6.8],l:[0,1.45,0],f:36,k:4,cut:A.ft<=n};let f=i?A.B.fan:A.A.fan;Pt.conf.material.uniforms.uA.value.copy(Pt.color(f[0])),Pt.conf.material.uniforms.uB.value.copy(Pt.color(f[1]))}function L1(s,t){let e=A.ring,n=A.goalT;if(!A.rep){let g=e.length-1;for(;g>0&&e[g][115]>n+1.1;)g--;let p=g;for(;p>0&&e[p][115]>n-5&&!(Math.abs(e[p][110]-e[p-1][110])+Math.abs(e[p][112]-e[p-1][112])>6);)p--;let _=g;for(;_>p&&e[_][115]>n-.02;)_--;for(;_>p&&e[_][113]<0;)_--;let y=e[p][115],M=je(e[_][115],Math.max(y,n-2.2),n-.15),R=e[_][113],S=Math.sign(e[g][110]),x=R>=0?e[_][R*5+1]:e[_][112],b=R>=0?e[_][R*5]:e[_][110],C=null,w=1e9;for(let I of[1,-1])for(let z of[2.4,-1.5,4.5]){let L=je(b+S*z,-51,51),N=je(x+I*6.2,-36,36),F=b-L,V=x-N,U=F*F+V*V,tt=x*I>0?.5:0;for(let $=p;$<=g;$+=3){let q=e[$];if(!(q[115]<M-.8||q[115]>M+.3)){for(let nt=0;nt<22;nt++)if(nt!==R){let lt=q[nt*5]-L,Ct=q[nt*5+1]-N,Z=je((lt*F+Ct*V)/U,0,.9);Math.hypot(lt-F*Z,Ct-V*Z)<1.1&&tt++}}}tt<w&&(w=tt,C=[L,.75,N])}A.rep={s:p,e:g,i:p,n:-1,sg:S,x:b,z:x,cp:C,S:[[Math.max(y,M-3.2),Math.min(M+.6,n+.1),.95],[Math.max(y,M-.8),Math.min(M+.45,n+.2),.42],[Math.max(y,M-.1),Math.min(e[g][115],n+.75),.5]]},Us(),Jt("#rep",!0),Jt("#hud",!1)}let i=A.rep,r=!1;if(i.n<0||i.t>i.S[i.n][1]){if(i.n<2)i.n++,i.t=i.S[i.n][0],i.i=i.s,r=!0,i.n&&Us();else if(i.t=i.S[2][1],A.host&&!i.done){i.done=!0;let g=A.sim;setTimeout(()=>g===(A&&A.sim)&&g.skip(),250)}}else i.t+=s*i.S[i.n][2];for(;i.i<i.e-1&&e[i.i+1][115]<i.t;)i.i++;let a=e[i.i],o=e[Math.min(i.e,i.i+1)],l=o[115]-a[115],c=new Float32Array(Nr);cu(a,o,l>0?je((i.t-a[115])/l,0,1):1,c);let f=c[110],h=c[112],u=c[111],d=i.sg,m=i.z>0?-1:1,v=[{p:[je(f-d*15,-46,46),9.5,je(h+m*9,-30,30)],l:[f+d*4,.6,h],f:36,k:3},{p:i.cp,l:[f*.6+i.x*.4,.95+u*.25,h*.6+i.z*.4],f:34,k:7},{p:[d*57.4,2.9,m*4.6],l:[f,.8+u*.4,h],f:44,k:6}][i.n];Pt.frame(c,{cam:{m:"fixed",...v},cut:r,ref:!0,hide:g=>c[g*5+1]>60||Math.hypot(c[g*5]-v.p[0],c[g*5+1]-v.p[2])<2.3,dt:r?0:s*i.S[i.n][2],net:i.t>n-.02?d:0},s)}var hu=s=>{let[t,e]=s.sc;return s.pens&&(t=s.pens.s[0].filter(n=>n).length,e=s.pens.s[1].filter(n=>n).length),t>e?0:e>t?1:-1};function Us(){let s=ht("#wipe");s.classList.remove("on"),s.offsetWidth,s.classList.add("on"),clearTimeout(Us.t),Us.t=setTimeout(()=>s.classList.remove("on"),800)}function Ge(s,t="",e=1500,n="",i=""){let r=ht("#cap");r.innerHTML=(i?`<i class="cd ${i}"></i>`:"")+fn(s)+(t?`<small>${fn(t)}</small>`:""),r.style.color=n,r.classList.add("on"),clearTimeout(Ge.t),Ge.t=setTimeout(()=>r.classList.remove("on"),e)}function D1(s,t){if(s.ph==="set"&&t&&t!=="intro"&&Us(),s.ph!=="replay"&&Jt("#rep",!1),(t==="replay"||s.ph==="set")&&Jt("#hud",!0),ht("#goal").classList.remove("on"),Pt.cup.visible=!1,s.ph==="goal"){A.goalT=Ye[115];let e=s.sct,n=A.R[s.scr],i=(e?A.B:A.A).k,r=ht("#goal");r.style.setProperty("--gc",i.a),r.style.setProperty("--gt",eu(i.a)>.5?"#0e1210":"#fff");let a=s.G&&s.G[s.G.length-1],o=(e?A.B:A.A).name,l=a?a[2]:"";r.innerHTML=(s.og?"":`<div class="pc"><b>${Nn(n.a,n.pos)}<small>${xa[n.pos]}</small></b><img alt="" src="${Pt.face(n)}"></div>`)+`<div class="tx"><em>${s.og?"هدف عكسي":"هدف"}</em><h3>${s.og?o:fn(n.name)}</h3><p>${s.og?"":o+" · "}الدقيقة ${l}${s.as>=0&&!s.og?" · صناعة "+fn(A.R[s.as].name):""}</p></div><div class="rs"><b>${s.sc[0]} - ${s.sc[1]}</b></div>`,r.classList.add("on"),Jt("#hud",!1),Pt.shake=.8,Pt.S.adM.uniforms.uFc.value.copy(Pt.color(eu(i.a)<.12?i.b:i.a)),navigator.vibrate&&e===A.myTeam&&navigator.vibrate([60,40,160])}if(s.ph==="half"){let e=s.S,n=e[0].poss+e[1].poss||1,i=(r,a,o)=>`<div><b>${a}</b><span>${r}</span><b>${o}</b></div>`;ht("#half").innerHTML=`<h3>نهاية الشوط الأول</h3><div class="r"><i style="background:var(--A)"></i><span>${A.A.name}</span><b>${s.sc[0]} - ${s.sc[1]}</b><span>${A.B.name}</span><i style="background:var(--B)"></i></div>${i("الاستحواذ",Math.round(e[0].poss/n*100)+"%",Math.round(e[1].poss/n*100)+"%")}${i("تسديدات",e[0].shots,e[1].shots)}${i("عالمرمى",e[0].on,e[1].on)}`}Jt("#half",s.ph==="half"),s.ph==="half"?Jt("#hud",!1):t==="half"&&Jt("#hud",!0),s.ph==="set"&&s.k==="kickoff"&&s.hn===1&&t==="half"&&Ge("الشوط الثاني","",1500),s.ph==="full"&&(Us(),A.ft=0,Jt("#hud",!1),setTimeout(()=>A&&A.m&&A.m.ph==="full"&&pp(),Ta?300:4200))}var eu=s=>{let t=parseInt(s.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255};function N1(s){for(let[t,e,n]of s.ev){if(t<=A.seen)continue;A.seen=t;let i=A.R[n]||{},r=(Ye[110]-Pt.cl.x)/24,a=n>=0&&Math.floor(n/11)===A.myTeam;if(e==="pass")Zt.play("kick",.35,1.15,r);else if(e==="kick")Zt.play("kick",.6,.95,r);else if(e==="touch"||e==="bounce")Zt.play("kick",.13,1.5,r);else if(e==="head"||e==="block")Zt.play("kick",.4,1.35,r);else if(e==="tackle")Zt.play("kick",.5,.8,r);else if(e==="shot"||e==="duo")A.lsh=n,Zt.play("kick",1,.82,r),Pt.shake=e==="duo"?.5:.15,A.exc=1,e==="duo"&&Ge("تسديدة الثنائي","حمود ولولو",1300,"#f6e04a");else if(e==="post")Zt.play("post",.8,1,r),Ge("بالقائم!","",1200);else if(e==="net")Zt.play("net",.9,1,r);else if(e==="goal")Zt.play("goal",1),A.exc=3;else if(e==="ooh")A.sadT=0,Zt.play("ooh",.7),A.exc=1.4;else if(e==="save")Zt.play("kick",.6,.7,r),(s.ph==="play"||s.pens)&&Ge("تصدّي!",i.name||"",1100);else if(e==="whistle")Zt.play(n?"w2":"w1",.5);else if(e==="foul")Zt.play("w1",.55),Ge("خطأ",i.name||"",1300),navigator.vibrate&&n===Aa()&&navigator.vibrate(50);else if(e==="yellow")Pt.book(n,"y"),setTimeout(()=>Ge("إنذار",i.name||"",1900,"","y"),750);else if(e==="red"||e==="red2")Pt.book(n,"r"),Zt.play("ooh",.8),setTimeout(()=>Ge("طرد",(i.name||"")+(e==="red2"?"، إنذار تاني":""),2300,"","r"),750);else if(e==="why")setTimeout(()=>Ge(["","المسافة بعيدة","قوية زيادة","سدّد تحت الضغط","جسمه مش باتجاه المرمى","التسديد مش قوته"][n]||"","",1300),250);else if(e==="duel")Zt.play("kick",.3,.55,r);else if(e==="sub"){let o=Math.floor(n/1e4),l=A.SQ[o>10?1:0],c=l[Math.floor(n/100)%100],f=l[n%100];A.sbq=(A.sbq||0)+1,setTimeout(()=>Ge("تبديل "+(o>10?A.B:A.A).name,"دخل "+f.name+"، طلع "+c.name,1700),(A.sbq-1)*1700),clearTimeout(A.sbt),A.sbt=setTimeout(()=>A&&(A.sbq=0),2500)}else e==="pen"?setTimeout(()=>Ge("ضربة جزاء","",1500,"#f6e04a"),900):e==="offside"?(Zt.play("w1",.5),Ge("تسلل",i.name||"",1400)):e==="out"?s.k!=="penalty"&&(A.exc=Math.max(A.exc||0,.3)):e==="full"?(Zt.play("w2",.55),Zt.play("goal",.7)):e==="pgoal"?(Zt.play("goal",.8),Ge("دخلت!","",1500,"#5fe08a")):e==="pmiss"?(Zt.play("ooh",.8),Ge("ضاعت!","",1500,"#ff6a5a")):e==="pens"?Ge("ركلات الترجيح","",2200,"#f6e04a"):e==="duo+"&&(s.duo>=1&&Ge("التفاهم كامل","سدّدوا هلأ!",1300,"#f6e04a"),Zt.tick(520+s.duo*500))}}var Gi=s=>`<svg viewBox="0 0 32 32">${s}</svg>`,nc={تمرير:Gi('<circle class="f" cx="7" cy="22" r="3.6"/><path d="M12.5 19.5L26 11M18.5 10H26.5V17.5"/>'),بينية:Gi('<circle class="f" cx="6.5" cy="24" r="3.4"/><path d="M8 17C10 9 17 6 25.5 8.5M20 4.5L26 8.7L21 14M17 25V18M22.5 25V18" />'),تشتيت:Gi('<circle cx="8" cy="24" r="3.4" fill="currentColor" stroke="none"/><path d="M11 19C14 9 20 6 27 7M22 3L27.500 7L23.500 12"/>'),تسديد:Gi('<path d="M4 25V6H28V25M4 12H28M10 6V25M16 6V14M22 6V25" stroke-width="1.2" opacity=".75"/><circle class="f" cx="16" cy="22" r="5"/>'),جري:Gi('<path d="M7 7L16 16L7 25M16 7L25 16L16 25"/>'),بدّل:Gi('<path d="M6 12H25M20 7L25.5 12L20 17M26 21H7M12 16L6.5 21L12 26"/>'),ضغط:Gi('<circle class="f" cx="16" cy="16" r="3.6"/><path d="M16 3V9M16 23V29M3 16H9M23 16H29M13.5 6.8L16 9.3L18.500 6.8M13.5 25.2L16 22.7L18.5 25.2M6.8 13.5L9.3 16L6.8 18.5M25.2 13.5L22.7 16L25.2 18.5"/>'),زحلقة:Gi('<circle class="f" cx="8" cy="9" r="3.2"/><path d="M10 14L15 20L27 22M15 20L8 25M11 14.500L19 13M4 28H28"/>'),غطسة:Gi('<path d="M9 27V17L6.500 12.5a1.800 1.800 0 0 1 3-1.800L11.500 13V6.5a1.700 1.700 0 0 1 3.400 0V12V5a1.700 1.700 0 0 1 3.400 0V12V6.5a1.700 1.700 0 0 1 3.400 0V13.500V10a1.700 1.700 0 0 1 3.400 0V19C25 23 23 25 22.500 27ZM9 23.500H22.800"/>')};nc["ضغط ٢"]=nc.ضغط;var _e={},$h=(s,t,e)=>{_e[s]!==e&&(_e[s]=e,t.innerHTML=nc[e]+`<span>${e}</span>`)},Is=(s,t,e)=>{_e[s]!==e&&(_e[s]=e,t.textContent=e)},Ie=ht("#radar").getContext("2d"),Yh=0;function z1(s,t,e){Is("sc",ht("#sc"),s.sc[0]+" - "+s.sc[1]);let n=s.cl/A.c.half*2700,i=2700*(s.hn+1),r=`${String(Math.floor(Math.min(n,i)/60)).padStart(2,"0")}:${String(Math.floor(Math.min(n,i)%60)).padStart(2,"0")}`;n>i&&(r=(s.hn+1)*45+"+"+Math.ceil((n-i)/60)),Is("ck",ht("#ck"),r);let a=Aa(),o=Ns()||s.ph==="set"&&s.tk===a,l=s.k==="penalty"&&s.ph==="set",c=l&&s.tk!==a;$h("bA",ht("#bA"),c?"غطسة":o?"تمرير":"بدّل"),$h("bB",ht("#bB"),o?"بينية":jt.down.B&&jt.down.B.sw==="up"?"ضغط ٢":"ضغط"),$h("bD",ht("#bD"),c?"غطسة":o?s.ph==="play"&&a>=0&&t[a*5]*s.dir[A.myTeam]<0?"تشتيت":"تسديد":"زحلقة");{let _=s.H.find(M=>M[0]===ie),y=!!(_&&_[6]&&s.ph==="play");_e.au!==y&&(_e.au=y,ht("#joy").classList.toggle("au",y))}{let _=o?"مهارة":"افتكاك";_e.bC!==_&&(_e.bC=_,ht("#bC").innerHTML=nc.جري+`<span>جري</span><small>${_}</small>`)}if(_e.sw!==!o&&(_e.sw=!o,ht("#bB").classList.toggle("up",!o)),a>=0){Is("nm",ht("#me span"),A.R[a].num+" "+A.R[a].name);let _=s.H.find(M=>M[0]===ie),y=_?_[2]:100;if(_e.st!==y){_e.st=y;let M=ht("#me b").style;M.width=y+"%",M.background=y>45?"#6be38a":y>20?"#ffd23d":"#ff5a4d"}}let f=null;for(let _ of"ABD")jt.down[_]&&jt.down[_].a&&(f=jt.down[_]);!!f!==_e.pw&&(_e.pw=!!f,Jt("#pw",!!f)),f&&(ht("#pw b").style.width=ou(f)*100+"%");let h=A.c.mode==="coop"||A.c.mode==="cup2";_e.co!==h&&(_e.co=h,Jt("#duo",h)),h&&_e.du!==s.duo&&(_e.du=s.duo,ht("#duo b").style.width=s.duo*100+"%",ht("#duo").classList.toggle("on",s.duo>=1),ht("#duot").textContent=s.duo>=1?"سدّدوا!":"التفاهم");let u="";if(s.ph==="set"){let _=s.tk===a,y=Math.floor(s.tk/11)===A.myTeam;u=s.k==="penalty"?_?"حدّد الزاوية بالعصا، واكبس تسديد":a===(1-s.st)*11?"العصا لجهة الغطسة":"":_?{kickoff:"مرّر لتبدأ",throw:"حدّد الاتجاه ومرّر",corner:"اكبس تمرير لترفعها",free:"سدّد أو مرّر",goalkick:"مرّر، وطوّل الكبسة للبعيد"}[s.k]:y?"":{corner:"ركنية عليكم",free:"ركلة حرة عليكم"}[s.k]||"",ie==="l"&&(u=u.replace("حدّد","حدّدي").replace("اكبس","اكبسي").replace("مرّر","مرّري").replace("سدّد أو مرّر","سدّدي أو مرّري").replace("وطوّل","وطوّلي").replace("سدّد أو","سدّدي أو"))}if(s.ph==="play"&&!A.tr&&A.tips&&a>=0){let _=s.dir[A.myTeam]*t[a*5],y=99;for(let M=0;M<22;M++)Math.floor(M/11)!==A.myTeam&&(y=Math.min(y,Math.hypot(t[M*5]-t[a*5],t[M*5+1]-t[a*5+1])));s.own===a&&!s.hands?u=Math.hypot(pt-_,t[a*5+1])<21?on("سدّد","سدّدي")+"، المرمى قريب":y<3.2?on("اكبس","اكبسي")+" جري كبسة سريعة لتهوّش"+on("","ي")+" على الخصم":"":s.own>=0&&Math.floor(s.own/11)!==A.myTeam&&!jt.down.B&&(u=on("ضل كابس","ضلي كابسة")+" ضغط، واسحب"+on("","ي")+"ه لفوق ليضغطوا اتنين"),u!==A.hiN&&(A.hiN=u,A.hiT=0),A.hiT+=e,A.hiT<.35&&(u=_e.hi||"")}_e.hi!==u&&(_e.hi=u,Jt("#hint",!!u),ht("#hint").textContent=u);let d=s.pens?JSON.stringify(s.pens.s)+s.pens.turn:"";if(_e.ps!==d&&(_e.ps=d,Jt("#pens",!!d),d&&(ht("#pens").innerHTML=[0,1].map(_=>{let y=s.pens.s[_],M=Math.max(5,s.pens.s[0].length,s.pens.s[1].length);return`<div><b>${(_?A.B:A.A).name}</b>${Array.from({length:M},(R,S)=>`<i class="${y[S]===void 0?"":y[S]?"y":"n"}"></i>`).join("")}</div>`}).join(""))),ae&&xn()){let _=Math.round(ae.rtt*1e3);(A.pgt===void 0||(A.pgt+=e)>1)&&(A.pgt=0,ht("#ping").textContent=_+" ms")}if(_e.ck!==A.camK&&(_e.ck=A.camK,Jt("#radar",!A.camK),Jt("#nb",!A.camK)),Yh+=e,Yh<.05)return;Yh=0;let m=300,v=194,g=_=>(_/105+.5)*(m-24)+12,p=_=>(_/68+.5)*(v-20)+10;Ie.clearRect(0,0,m,v),Ie.fillStyle="#0e12108c",Ie.fillRect(0,0,m,v),Ie.strokeStyle="#ffffff50",Ie.lineWidth=1.5,Ie.strokeRect(12,10,m-24,v-20),Ie.beginPath(),Ie.moveTo(m/2,10),Ie.lineTo(m/2,v-10),Ie.stroke(),Ie.beginPath(),Ie.arc(m/2,v/2,25,0,7),Ie.stroke();for(let _ of[0,1])Ie.strokeRect(_?m-55:12,v/2-50,43,100);for(let _=0;_<22;_++){if(A.tr&&!zs[A.tr.i].on[_]||t[_*5+1]>60)continue;let y=_>10,M=(y?A.B:A.A).k;Ie.fillStyle=M.a,Ie.strokeStyle=_===a?"#ffffff":eu(M.a)>.5?"#0009":"#fff9",Ie.lineWidth=_===a?4:1.5,Ie.beginPath(),Ie.arc(g(t[_*5]),p(t[_*5+1]),_===a?8:6,0,7),Ie.fill(),Ie.stroke()}Ie.fillStyle="#fff",Ie.strokeStyle="#000",Ie.lineWidth=2,Ie.beginPath(),Ie.arc(g(t[110]),p(t[112]),4.5,0,7),Ie.fill(),Ie.stroke()}var U1=s=>{let t="s"+Math.random().toString(36).slice(2,7),e={0:"",1:[6,16,26].map(n=>`<rect x="${n+2}" y="0" width="5" height="40" fill="${s.b}"/>`).join(""),2:[8,18,28].map(n=>`<rect y="${n}" width="40" height="5" fill="${s.b}"/>`).join(""),3:`<path d="M6 4L34 36h-9L-3 4z" fill="${s.b}"/>`,4:`<rect x="20" width="20" height="40" fill="${s.b}"/>`,5:[11,15,19,23,27].map(n=>`<rect x="${n}" width="1.4" height="40" fill="${s.b}"/>`).join(""),6:`<path d="M8 19h24M8 27h24" stroke="${s.b}" stroke-width="1.3" stroke-dasharray="1.6 1.2"/><path d="M9 23l3-3 3 3-3 3zM17 23l3-3 3 3-3 3zM25 23l3-3 3 3-3 3z" fill="${s.b}"/>`,7:`<rect width="40" height="13" fill="${s.b}"/>`}[s.p];return`<svg viewBox="0 0 40 36"><clipPath id="${t}"><path d="M13 3q7 5 14 0l10 6-4 8-4-2v19H11V15l-4 2-4-8z"/></clipPath><g clip-path="url(#${t})"><rect width="40" height="40" fill="${s.a}"/>${e}</g></svg>`};function Dn(s){En=s;for(let t of["menu","set","end"])Jt("#"+t,s===t);Jt("#top",s!=="load"),Jt("#ps",s==="match"),Jt("#lu",s==="match"),s!=="match"&&(Jt("#hud",!1),Jt("#intro",!1),Jt("#rep",!1),Jt("#half",!1),ht("#goal").classList.remove("on"),Pt.cup.visible=!1,ht("#ping").textContent=""),s!=="match"&&ip(),s==="menu"&&ic(),s==="set"&&wa(),(s==="menu"||s==="set")&&(A=null,Pt.first=!0)}function ic(){setTimeout(du,300),tu();let s=ae&&ae.online(),t=Wi[Ln()];ht("#menu").innerHTML=`<div><h1>كلاسيكو</h1><p class="sub">${bi?`<span class="dot ${s?"on":""}"></span>${s?t+Ls(" فاتح اللعبة هلأ"," فاتحة اللعبة هلأ"):t+Ls(" مش فاتح اللعبة هلأ"," مش فاتحة اللعبة هلأ")}`:"لتلعبوا سوا، كل واحد يفتح رابطه الخاص مرة وحدة."}</p>
  <button class="b ${bi?"p":""}" data-m="vs" ${bi?"":"disabled"}><span>حمود ضد لولو</span><small>${ls.h+ls.l+ls.d?`حمود ${ls.h} · لولو ${ls.l}`:"كل واحد بفريقه"}</small></button><button class="b" data-m="coop" ${bi?"":"disabled"}><span>سوا بنفس الفريق</span><small>ضد الكمبيوتر</small></button><button class="b" data-m="${bi&&s?"cup2":"cup"}"><span>الكاس</span><small>${ne&&ne.round<3&&ne.team>=0?"وصلت "+va[ne.round]:"ثلاث أدوار للكاس"}${bi&&s?" · سوا":""}</small></button><button class="b ${bi?"":"p"}" data-m="solo"><span>العب ${on("لحالك","لحالك")}</span><small>تدريب وماتش</small></button><button class="b" id="clb"><span>فريقي</span><small>${an[st.t[ie]].name} · ${ke.c} نقطة</small></button><div class="ft" style="margin-top:8px"><button class="b" id="trn"><span>تدريب دقيقة</span></button><button class="b" id="opt"><span>الإعدادات</span></button></div><div class="ft" style="margin-top:8px"><button class="b" id="how"><span>طريقة اللعب</span></button><button class="b" id="all"><span>كل الألعاب</span></button><i class="vr">نسخة 15</i></div></div>`,document.querySelectorAll("#menu [data-m]").forEach(e=>e.onclick=()=>{Zt.unlock(),Zt.tick(620),ap(e.dataset.m),Ds()}),ht("#clb").onclick=()=>{Zt.unlock(),Zt.tick(620),st.mode="solo",up()},ht("#how").onclick=dp,ht("#trn").onclick=()=>{Zt.unlock(),jh()},ht("#all").onclick=()=>{Fs(),location.href="../"},ht("#opt").onclick=fu}function ap(s){st.mode=s,st.ready={h:0,l:0},s.startsWith("cup")&&(!ne||ne.round>2)&&(ne={team:-1,round:0,opp:[],hard:!!(ne&&ne.won),won:ne&&ne.won}),Dn("set")}function wa(){tu();let s=xn(),t=st.mode,e=t==="vs",n=su(),i=Ln(),r=n&&ne.team>=0,a=n&&r?ne.team:s&&!e?st.t.h:st.t[ie];n&&r&&(st.t[ie]=ne.team,tu());let o=(h,u,d)=>h.map(([m,v])=>`<button class="ch ${m===u?"me":""}" data-${d}="${m}">${v}</button>`).join(""),l=e?st.t[i]:t==="solo"||t==="coop"?st.ai:-1;ht("#set").innerHTML=`<div class="w"><h2>${{vs:"حمود ضد لولو",coop:"سوا بنفس الفريق",cup:"الكاس",cup2:"الكاس، سوا",solo:on("العب لحالك","العبي لحالك")}[t]}</h2>${r?`<p class="sub" style="margin:0">${va[ne.round]} ضد <b style="color:#fff">${an[ne.opp[ne.round]].name}</b> · ${$l[je(ne.round+(ne.hard?1:0),0,3)]}</p>`:""}
  <div class="tg">${an.map((h,u)=>`<button class="tm ${u===a?"me":""} ${u===l&&u!==a?"ot":""} ${r&&u!==a?"no":""} ${e&&u===l?"no":""}" data-o="${e?Wi[i]:"الخصم"}" data-t="${u}">${U1(h.k)}${h.name}</button>`).join("")}</div>
  ${t==="solo"||t==="coop"?`<div class="ln"><span>الصعوبة</span>${o($l.map((h,u)=>[u,h]),st.diff,"d")}</div>`:""}<div class="ln"><span>الشوط</span>${o([[120,"دقيقتين"],[180,"3 دقايق"],[300,"5 دقايق"]],st.half,"h")}${t==="solo"||t==="coop"?'<button class="ch" id="rnd">غيّر الخصم</button>':""}</div>
  ${s&&!e&&ie==="l"?"":'<div class="ln"><span>الفريق</span><button class="ch" id="sq">التشكيلة والسوق</button></div>'}${e?`<div class="ln"><span>الرهان</span><input type="text" id="bet" maxlength="60" placeholder="شو على الخسران؟" value="${fn(st.bet)}">${["عزومة كنافة","أغنية بالصوت"].map(h=>`<button class="ch" data-b="${h}">${h}</button>`).join("")}</div>`:""}
  <div class="ft"><button class="b bk" id="bk">رجوع</button><button class="b p" id="go" ${s&&!ae.online()?"disabled":""}><span>${s?st.ready[ie]?"جاهز، بنستنى "+Wi[i]:on("أنا جاهز","أنا جاهزة"):"ابدأ الماتش"}</span><small>${s?ae.online()?Wi[i]+(st.ready[i]?Ls(" جاهز"," جاهزة"):Ls(" عم يختار"," عم تختار")):Ls("لازم يفتح "+Wi[i]+" اللعبة","لازم تفتح "+Wi[i]+" اللعبة"):""}</small></button></div></div>`;let c=(h,u)=>document.querySelectorAll("#set "+h).forEach(d=>d.onclick=()=>{Zt.tick(560),u(d)}),f=()=>{st.ready={h:0,l:0},_1(),wa(),Ds()};c("[data-t]",h=>{let u=+h.dataset.t;r||e&&u===st.t[i]||(s&&!e?st.t.h=st.t.l=u:st.t[ie]=u,st.ai===u&&(st.ai=(u+1)%8),f())}),c("[data-d]",h=>{st.diff=+h.dataset.d,f()}),c("[data-h]",h=>{st.half=+h.dataset.h,f()}),c("[data-b]",h=>{st.bet=h.dataset.b,f()}),c("#rnd",()=>{do st.ai=(st.ai+1)%8;while(st.ai===a);f()}),ht("#bet")&&(ht("#bet").onchange=h=>{st.bet=h.target.value.trim(),f()}),ht("#sq")&&(ht("#sq").onclick=up),ht("#bk").onclick=()=>{st.ready={h:0,l:0},st.v++,s&&ae.send("lb",{...st,leave:1}),Dn("menu")},ht("#go").onclick=()=>{if(Zt.unlock(),ht("#bet")&&(st.bet=ht("#bet").value.trim()),n&&!r){let h=s?st.t.h:st.t[ie];ne.team=h,ne.round=0,ne.opp=an.map((u,d)=>d).filter(u=>u!==h).sort(()=>Math.random()-.5).slice(0,3),op()}if(!s){Rr(Ea(),!0);return}st.ready[ie]=st.ready[ie]?0:1,wa(),Ds(),lp()}}var op=()=>{oe.set("koora_cup",JSON.stringify(ne))};function Ds(){ae&&xn()&&ae.online()&&(st.v++,ae.send("lb",{mode:st.mode,t:st.t,ai:st.ai,diff:st.diff,half:st.half,bet:st.bet,ln:(st.ln[ie]=Yd(),st.ln),ready:st.ready,v:st.v,cup:su()?ne:null}))}function lp(){if(ie==="h"&&!A&&xn()&&st.ready.h&&st.ready.l){let s=Ea();Rr(s,!0),ae.send("go",s)}}function Hd(s,t){if(s==="f"){A1(t);return}if(s==="i"){A&&A.host&&A.sim.input(Ln(),t);return}if(s==="lb"){if(En==="match")return;if(t.leave){En==="set"&&xn()&&(st.ready={h:0,l:0},wa());return}st.v=Math.max(st.v,t.v),st.mode=t.mode;let e=st.t[ie];Object.assign(st,{t:t.t,ai:t.ai,diff:t.diff,half:t.half,bet:t.bet,ready:t.ready}),t.ln&&t.ln[Ln()]&&(st.ln[Ln()]=t.ln[Ln()]),t.cup&&(ne=t.cup),document.activeElement===ht("#bet")&&ht("#bet").blur(),Dn("set"),lp();return}if(s==="go"){if(ie==="h"||A&&A.c.id===t.id)return;st.mode=t.mode,Rr(t,!1);return}if(s==="skip"){lu();return}if(s==="sb"){A&&A.host&&cp(A.c.mode==="vs"?1:0,t);return}if(s==="pz"){Ra(t,!0);return}if(s==="quit"){A&&(Ge(Wi[Ln()]+Ls(" طلع من الماتش"," طلعت من الماتش"),"",2500),Jt("#pop",!1),Dn("menu"));return}if(s==="again"){A&&A.over&&(st.ready={h:0,l:0},Dn("set"));return}s==="st"&&(ls=t,En==="menu"&&ic())}function Ra(s,t){A&&(Ti=s,s?(Ar(`<h2>${t?Wi[Ln()]+Ls(" وقّف اللعب"," وقّفت اللعب"):"توقيف"}</h2><button class="b p" id="res"><span>كمّل</span></button><button class="b" id="ln2"><span>التشكيلة والتبديلات</span></button><button class="b" id="how2"><span>طريقة اللعب</span></button><button class="b" id="opt2"><span>الإعدادات</span></button><button class="b" id="out"><span>اطلع من الماتش</span></button>`),ht("#res").onclick=()=>{Ra(!1),xn()&&ae.send("pz",!1)},ht("#ln2").onclick=hp,ht("#how2").onclick=()=>dp(!0),ht("#opt2").onclick=()=>fu(!0),ht("#out").onclick=()=>{xn()&&ae.send("quit",1),Jt("#pop",!1),Ti=!1,Dn("menu")}):Jt("#pop",!1))}function uu(){!A||A.over||En!=="match"||(Ra(!Ti),xn()&&ae.send("pz",Ti))}ht("#ps").onclick=uu;ht("#lu").onclick=()=>{!A||A.over||A.tr||En!=="match"||A.intro<90||(Ti||uu(),hp())};ht("#mu").onclick=()=>{Zt.unlock(),Zt.mute(!Zt.muted),ht("#muw").style.display=Zt.muted?"none":"",oe.set("koora_mute",Zt.muted?1:null)};function Ar(s){ht("#pop").innerHTML=`<div>${s}</div>`,Jt("#pop",!0)}var rc=s=>()=>{s?Ra(!0):Jt("#pop",!1)};function cp(s,t){t[0]==="f"?A.sim.form(s,+t[1],!0):t[0]==="t"?A.sim.tac[s]=je(+t[1]||0,-1,1):A.sim.order(s,+t[0],+t[1]),A.m=Hs(A.sim)}function hp(){let s=A.myTeam,t=A.SQ[s],e=-1,n=sc()[s],i=a=>{if(A.host)cp(s,a);else{ae.send("sb",a);let o=A.slow.L;o&&(a[0]==="t"?o.tac[s]=a[1]:a[0]==="f"?o.fm[s]=a[1]:o.p[s].push(a))}},r=()=>{let a=(A.host?Hs(A.sim):A.slow).L;if(!a)return;let o=a.w.slice(s*11,s*11+11),l=a.p[s],c=l.filter(u=>u[1]>=100),f=a.n[s]+c.length,h={};for(let[u,d]of l)d>=100?(o[u]=d-100,h[d-100]=1):[o[u],o[d]]=[o[d],o[u]];fp({sq:t,w:o,C:n,sel:e,fit:u=>a.w[s*11+u]===o[u]?a.f[s*11+u]:100,y:u=>a.w[s*11+u]===o[u]?a.y[s*11+u]:0,used:u=>a.u[s][u]==="1"||h[u],note:`تبديلات ${f} من 5${l.length?"، بتتنفّذ أول ما اللعب يوقف":""}`,fm:a.fm[s],onFm:u=>{i(["f",u]),r()},tac:a.tac[s],onTac:u=>{i(["t",u]),r()},pick:u=>{e>=0&&e!==u&&u&&e&&!n[u]&&!n[e]&&a.y[s*11+u]!==2&&a.y[s*11+e]!==2?(i([e,u]),e=-1):e=e===u?-1:u,r()},sub:u=>{e<0||n[e]||f>=5||a.y[s*11+e]===2||(i([e,100+u]),e=-1,r())},close:()=>Ra(!0)})};r()}function up(){let s=st.t[ie],t=st.mode==="vs",e=t&&ie==="l"?1:0,n=sc()[e],i=an[s].id,r=()=>Yl(Tr(e,an[s],t?e?"f":"m":"x",n,Zh(s)),qh(i)),a=r(),o=Ma[i]||{o:null,t:0},l=$d(o.o,n)?o.o.slice():Jh([0,1,2,3,4,5,6,7,8,9,10],a,o.f||0,n),c=o.t||0,f=o.f||0,h=-1,u=()=>{Ma[i]={o:l,t:c,f},oe.set("koora_ln",JSON.stringify(Ma)),Ds()},d=()=>Jh(l,a,f,n),m=()=>fp({sq:a,w:l,C:n,sel:h,fit:()=>100,y:()=>0,used:v=>l.includes(v),all:!0,note:"اضغط لاعب بالملعب، وبعده بديل أو لاعب تاني",fm:f,onFm:v=>{f=v,d(),u(),m()},tac:c,onTac:v=>{c=v,u(),m()},pick:v=>{h>=0&&h!==v&&v&&h&&!n[v]&&!n[h]?([l[v],l[h]]=[l[h],l[v]],u(),h=-1):h=h===v?-1:v,m()},sub:v=>{h<0||n[h]||h===0!=(a[v].pos==="G")||(l[h]=v,u(),h=-1,m())},close:()=>Jt("#pop",!1),best:()=>{l=kd(a,f,n),h=-1,u(),m(),Ge("هاي أقوى تشكيلة","",1100)},up:v=>{Dd(i,v,a[v].up||0)&&(Zt.tick(880),a=r(),Ds(),m())},shop:()=>k1(i,()=>a,()=>{a=r(),Ds()},()=>{h=-1,m()})});m()}function Si(){if(clearTimeout(Si.t),!Si.L)return;document.querySelectorAll("#pop img[data-n]").forEach(e=>{let n=Si.L[+e.dataset.n],i=n&&Pt.face(n,!0);i&&(e.src=i,e.removeAttribute("data-n"))});let s=document.querySelector("#pop img[data-n]");if(!s)return;let t=Si.L[+s.dataset.n];s.removeAttribute("data-n"),t&&(s.src=Pt.face(t)),Si.t=setTimeout(Si,24)}var F1=(s,t,e)=>Math.round(t.reduce((n,i,r)=>n+Nn(s[i].a,Hn(e,r)),0)/11);function fp(s){let t=s.fm||0,e=Array.from({length:11},(u,d)=>Hn(t,d)),n=s.sq,i={0:[50,88],1:[13,64],2:[37,68],3:[63,68],4:[87,64],5:[50,48],6:[26,38],7:[74,38],8:[15,14],9:[50,10],10:[85,14]},r=s.sel>=0?n[s.w[s.sel]]:null,a=r&&s.C[s.sel];for(let u in Cn[t].o)i[u]=Cn[t].o[u].y;Si.L=n;let o=u=>{let d=n[s.w[u]],m=s.y(u),v=s.fit(u),g=Nn(d.a,e[u]);return`<button class="pl ${u===s.sel?"me":""} ${m===2?"out":""}" data-k="${u}" style="left:${i[u][0]}%;top:${Math.max(10,Math.min(89,i[u][1]))}%"><img alt="" data-n="${s.w[u]}"><b class="${d.pos!==e[u]?"bad":""}">${g}<small>${xa[e[u]]}</small></b><span>${fn(d.name)}</span>${m?`<i class="cd ${m===2?"r":"y"}"></i>`:""}<u><i style="width:${v}%;background:${v>75?"#6be38a":v>58?"#ffd23d":"#ff5a4d"}"></i></u></button>`},l=r&&(r.up||0),c=r?`<div class="ab"><img alt="" data-n="${s.w[s.sel]}"><h3>${fn(r.name)} <small>${Ad[r.pos]}${s.C[s.sel]?"، الكابتن":""}${l?"، تطوير "+l:""}</small></h3><div class="gr">${r.a.map((u,d)=>u&&(r.pos!=="G"?d<6:d>4||d===2)?`<div><span>${Vh[d]}</span><u><i style="width:${u}%"></i></u><b>${u}</b></div>`:"").join("")}</div>${s.up?`<button class="tr" id="up" ${l>=_a||ke.c<Kl(l)?"disabled":""}>${l>=_a?"وصل أعلى تطوير":`طوّر${on("","ي")}${r.k==="f"?"ها":"ه"} <b>+1</b> بـ ${Kl(l)} نقطة`}</button>`:""}</div>`:`<div class="ab no"><h3>${Cn[t].n} <small>قوة الفريق ${F1(n,s.w,t)}</small></h3><p class="sub">${Cn[t].s}</p><p class="sub" style="color:#fff">${s.note}</p></div>`,f=n.map((u,d)=>[u,d]).filter(([,u])=>!s.w.includes(u)).map(([u,d])=>{let m=!s.all&&s.used(d),v=r&&!a&&!m&&s.sel===0==(u.pos==="G");return`<button class="bn ${v?"ok":""}" data-i="${d}" ${m?"disabled":""}><img alt="" data-n="${d}"><b>${Nn(u.a,v?e[s.sel]:u.pos)}</b>${fn(u.name)}<small>${m?"طلع":xa[u.pos]}</small></button>`}).join("");ht("#pop").innerHTML=`<div class="lu"><div class="pt">${e.map((u,d)=>o(d)).join("")}</div><div class="sd">${s.shop?`<div class="cl"><span><b>${ke.c}</b> نقطة</span><button id="bst">أقوى تشكيلة</button><button id="shp">السوق</button></div>`:""}${c}<div class="bs">${f}</div><div class="ln fm">${Cn.map((u,d)=>`<button class="ch ${d===t?"me":""}" data-f="${d}" dir="ltr">${u.n}</button>`).join("")}</div><div class="ln fm">${[[-1,"دفاعية"],[0,"متوازنة"],[1,"هجومية"]].map(([u,d])=>`<button class="ch ${u===s.tac?"me":""}" data-v="${u}">${d}</button>`).join("")}<button class="b p" id="x"><span>تمام</span></button></div></div></div>`,Jt("#pop",!0),Si();let h=(u,d)=>document.querySelectorAll("#pop "+u).forEach(m=>m.onclick=()=>{Zt.tick(560),d(m)});h(".pl",u=>s.pick(+u.dataset.k)),h(".bn",u=>s.sub(+u.dataset.i)),h("[data-v]",u=>s.onTac(+u.dataset.v)),h("[data-f]",u=>s.onFm(+u.dataset.f)),h("#up",()=>s.up(s.w[s.sel])),h("#bst",s.best),h("#shp",s.shop),ht("#x").onclick=s.close}function k1(s,t,e,n){let i=Nd(+(oe.get("koora_n")||0)),r=0,a="",o=null,l=()=>{let c=zd(i),f=t(),h=c[r],u=Ud(f,h.pos),d=h.sold&&o||f[u],m=f[5].kit,v=f[0].kit;c.forEach(y=>y.kit=y.pos==="G"?v:m),Si.L=[...c,d];let g=Nn(d.a,d.pos),p=!h.sold&&ke.c>=h.cost;ht("#pop").innerHTML=`<div class="lu mk"><div class="gd">${c.map((y,M)=>`<button class="cr ${M===r?"me":""} ${y.sold?"out":""}" data-i="${M}"><img alt="" data-n="${M}"><b>${y.o}<small>${xa[y.pos]}</small></b><span>${fn(y.name)}</span><em>${y.sold?"صار معك":y.cost}</em></button>`).join("")}</div><div class="sd"><div class="cl"><span><b>${ke.c}</b> نقطة</span><button id="x">رجوع للفريق</button></div>
    <div class="vs"><div><img alt="" data-n="${r}"><b>${h.o}</b><span>${fn(h.name)}</span></div><i>${h.sold?"مكان":"بدل"}</i><div><img alt="" data-n="8"><b>${g}</b><span>${fn(d.name)}</span></div></div>
    <div class="cm">${h.a.map((y,M)=>y&&(h.pos!=="G"?M<6:M>4||M===2)?`<div><b class="${y>d.a[M]?"up":""}">${y}</b><span>${Vh[M]}</span><b class="${d.a[M]>y?"up":""}">${d.a[M]}</b></div>`:"").join("")}</div>
    <button class="b p" id="by" ${p?"":"disabled"}><span>${h.sold?h.k==="f"?"صارت بفريقك":"صار بفريقك":"ضمّ"+on("","ي")+" "+fn(h.name)}</span><small>${h.sold?"":h.cost+" نقطة"}</small></button><p class="sub">${a||(p||h.sold?`${h.k==="f"?"بتاخد":"بياخد"} مكان ${fn(d.name)} بالفريق. السوق بيتغيّر كل يوم وكل 3 ماتشات.`:`ناقصك ${h.cost-ke.c} نقطة. الفوز بيعطيك أكتر شي.`)}</p></div></div>`,Jt("#pop",!0),Si();let _=(y,M)=>document.querySelectorAll("#pop "+y).forEach(R=>R.onclick=()=>{Zt.tick(560),M(R)});_(".cr",y=>{r=+y.dataset.i,a="",o=null,l()}),_("#x",n),_("#by",()=>{Fd(s,u,h,i)&&(o=d,Zt.tick(880),a=`${fn(h.name)} ${h.k==="f"?"انضمت":"انضم"} لفريقك مكان ${fn(d.name)}. رتّب${on("","ي")} التشكيلة إذا بدك ${h.k==="f"?"ياها أساسية":"ياه أساسي"}.`,e(),l())})};l()}function dp(s){Ar(`<h2>طريقة اللعب</h2><div class="how"><b>جري</b><span>ضل كابس للركض. كبسة سريعة: تهويش بالجسم، وإذا الخصم لازق فيك لفّة حوالين الكورة. سحبة لجنب اللاعب: رجل حوالين الكورة وقطع. لقدامه: دفشة طويلة. لوراه: سحب الكورة ولفّة</span><b>تسديد</b><span>العصا بتختار الزاوية، وطول الكبسة القوة. اسحبه لتحت للمقوّسة، ولفوق للساقطة فوق الحارس. وسحبة لجنب: تسديدة وهمية بتخدع المدافع والحارس</span><b>بينية</b><span>تمريرة بالمساحة. اسحبها لفوق لتطلع عالية</span><b>تمرير</b><span>طوّل الكبسة للأبعد. اسحبه لفوق للكورة العالية، وعالجناح بترفعها قدام المرمى</span><b>بدون كورة</b><span>ضغط: بيلاحق حامل الكورة، واسحبه لفوق ليضغطوا اتنين. بدّل: لاعب تاني. كبسة على جري: افتكاك. زحلقة: بس إذا متأكد</span><b>الالتحام</b><span>كتف بكتف مسموح، والأقوى بدنياً بيكسب. دفش من ورا أو دخلة على الرجل خطأ، والقوية عليها كرت</span><b>سوا</b><span>كل تمريرة بين حمود ولولو بتعبّي "التفاهم"، ولما يكمل بتطلع تسديدة الثنائي</span></div>${iu?"":'<p class="sub">كيبورد: الأسهم، J تمرير، K بينية وضغط، L تسديد وزحلقة، Shift جري</p>'}<button class="b p" id="x"><span>تمام</span></button>`),ht("#x").onclick=rc(s===!0)}function fu(s){Ar(`<h2>الإعدادات</h2><div class="ln" style="margin:10px 0"><span>الرسم</span>${["خفيف","متوسط","عالي"].map((t,e)=>`<button class="ch ${e===Ei?"me":""}" data-g="${e}">${t}</button>`).join("")}</div><div class="ln" style="margin:10px 0"><span>الكاميرا</span>${[[.92,"قريبة"],[1.06,"عادية"],[1.26,"بعيدة"]].map(([t,e])=>`<button class="ch ${t===oe.zoom?"me":""}" data-z="${t}">${e}</button>`).join("")}</div><p class="sub">تغيير الرسم بيعيد فتح اللعبة.${Pt.fps?" السرعة هلأ "+Math.round(Pt.fps)+" صورة بالثانية.":""}</p><button class="b p" id="x"><span>تمام</span></button>`),ht("#x").onclick=rc(s===!0),document.querySelectorAll("[data-g]").forEach(t=>t.onclick=()=>{+t.dataset.g!==Ei&&(A&&xn()&&ae.send("quit",1),oe.set("koora_g",t.dataset.g),Fs(),location.reload())}),document.querySelectorAll("[data-z]").forEach(t=>t.onclick=()=>{oe.zoom=+t.dataset.z,oe.set("koora_z8",oe.zoom),fu(s)})}oe.zoom=+(oe.get("koora_z8")||1.06);function pp(){let s=A.m,t=hu(s),e=s.S,n=A.c,i=n.mode==="vs",r=n.round!==void 0;A.over=!0,A.res||(A.pts=Id(t<0?0:t===A.myTeam?1:-1,s.sc[A.myTeam],i?1:n.diff),Ld(A.pts)),A.res||oe.set("koora_n",+(oe.get("koora_n")||0)+1);let a=e[0].poss+e[1].poss||1,o="",l=t===A.myTeam;i?o=t<0?"تعادل!":t?"لولو كسبت":"حمود كسب":r?o=t===0?n.round===2?"الكاس إلكم!":"تأهلتوا على "+va[n.round+1]:"خسرتوا هالمرة":o=t<0?"تعادل":l?"فوز!":"خسارة",A.res||(A.res=!0,i&&A.host&&(async()=>{let h=await ae.load("koora/stats")||{h:0,l:0,d:0};t<0?h.d++:h[t?"l":"h"]++,h.last={sc:s.sc,bet:n.bet,at:Date.now()},ls=h,ae.save("koora/stats",h),ae.send("st",h)})(),r&&t===0&&(ne.round++,ne.round>2&&(ne.won=(ne.won||0)+1),op()));let c=(h,u,d,m=v=>v)=>{let v=u+d||1;return`<div class="st"><b>${m(u)}</b><u class="l"><i style="width:${u/v*100}%;background:var(--A)"></i></u><span>${h}</span><u><i style="width:${d/v*100}%;background:var(--B)"></i></u><b>${m(d)}</b></div>`},f=h=>(s.G||[]).filter(u=>u[0]===h).map(u=>`${fn((A.SQ[u[1]>10?1:0][u[5]]||A.R[u[1]]).name)} ${u[2]}'${u[3]?" (عكسي)":""}`).join("، ");ht("#end").innerHTML=`<div><h2>${o}</h2><div class="r"><span>${A.A.name}</span><b>${s.sc[0]} - ${s.sc[1]}</b><span>${A.B.name}</span></div>${s.pens?`<p class="sub" style="margin:0">بركلات الترجيح ${s.pens.s[0].filter(h=>h).length} - ${s.pens.s[1].filter(h=>h).length}</p>`:""}<div class="gl"><span dir="rtl">${f(0)}</span><span dir="rtl">${f(1)}</span></div>${i&&n.bet&&t>=0?`<div id="bet2">${t?"على حمود":"على لولو"}: ${fn(n.bet)}</div>`:""}
  <div class="pts">+${A.pts} نقطة لناديك <small>صار معك ${ke.c}</small></div>${c("الاستحواذ",Math.round(e[0].poss/a*100),Math.round(e[1].poss/a*100),h=>h+"%")}${c("تسديدات",e[0].shots,e[1].shots)}${c("عالمرمى",e[0].on,e[1].on)}${c("تمريرات صح",e[0].ok,e[1].ok)}${c("تصدّيات",e[0].saves,e[1].saves)}${c("أخطاء",e[0].fouls,e[1].fouls)}<div class="ft" style="max-width:460px;margin:10px auto 0"><button class="b" id="hm">القائمة</button><button class="b p" id="ag"><span>${r?t===0?n.round===2?"كاس جديد":"الدور الجاي":on("جرّب","جرّبي")+" كمان مرة":"كمان ماتش"}</span></button></div></div>`,En="end",Jt("#end",!0),ht("#hm").onclick=()=>{xn()&&ae.send("again",1),Dn("menu")},ht("#ag").onclick=()=>{xn()&&ae.send("again",1),r&&ne.round>2&&(ne={team:-1,round:0,opp:[],hard:!0,won:ne.won}),st.ready={h:0,l:0},Dn("set")}}var Gd=0;async function du(){if(!(Ta||Date.now()-Gd<2e4||document.hidden)){Gd=Date.now();try{let s=await(await fetch(location.pathname,{cache:"no-store"})).text(),t=(s.match(/__v='([^']+)'/)||[])[1];if(!t||t===window.__v||sessionStorage.getItem("koora_rl")===t||En!=="menu"||!ht("#pop").classList.contains("hide"))return;await fetch(location.pathname,{cache:"reload"}),sessionStorage.setItem("koora_rl",t),Fs(),location.reload()}catch{}}}addEventListener("visibilitychange",du);addEventListener("pageshow",du);var Vd=0,mp=Ta;function gp(s){Zl>0&&(Zl-=s,Zl<=0&&Fs());let t=.12,e=.12,n=.12,i=.1;if(A&&(En==="match"||En==="end")){let a=xn()&&En==="match"&&A.intro>90&&(!ae.online()||!A.host&&A.got&&performance.now()/1e3-A.got>3&&!Ti);a!==A.wt&&(A.wt=a,a?Ge("النت مقطوع","بنستنى "+Wi[Ln()],9e5):ht("#cap").classList.remove("on")),!Ti&&!(a&&A.host)||!A.host&&!Ti?Bd(s):Pt.render(0);let o=A&&A.m;if(o&&o.bv){A.exc=Math.max(0,(A.exc||0)-s*.45);let l=Math.abs(Ye[110]);t=.16+je((l-22)/40,0,.3)+je(A.exc,0,1)*.4;let c=o.dir[0]>0?0:1,f=o.ph==="goal"||o.ph==="replay"?o.sct:o.ph==="full"?hu(o):-1;e=f===c?.95:f>=0?.03:t,n=f===1-c?.95:f>=0?.03:t,i=o.ph==="play"?.13:.2}}else En!=="load"&&P1(s);let r=Pt.S.crowdU.uMood.value;r.x+=(e-r.x)*Math.min(1,s*3),r.y+=(n-r.y)*Math.min(1,s*3),Pt.S.adM.uniforms.uF.value+=((A&&A.m&&A.m.ph==="goal"?1:0)-Pt.S.adM.uniforms.uF.value)*Math.min(1,s*5),Zt.mood(A?.28+t*.5:.14,A?i:.05)}function xp(s){if(requestAnimationFrame(xp),mp)return;let t=Math.min(.1,(s-Vd)/1e3||.016);Vd=s,gp(t)}var Wd=0,Kh=0;setInterval(()=>{if(Pt.fps&&A&&Zl<=0){if(Pt.fps<26&&Pt.pr<=.75&&Pt.squad.shadowN>0){if(++Kh>3){Kh=0,Pt.squad.shadowN=0;for(let s in Pt.squad.batches)s.endsWith("S")&&Pt.squad.batches[s].sh.forEach(t=>t.removeFromParent());Pt.squad.batches=Object.fromEntries(Object.entries(Pt.squad.batches).filter(([s])=>!s.endsWith("S")))}}else Kh=0;Wd||(Wd=1,window.__diag("koora","fps "+Math.round(Pt.fps)+" pr "+Pt.pr.toFixed(2)+" lvl "+Ei+(ae&&ae.direct()?" p2p":"")))}},3e3);async function O1(){qd();let s=0,t=()=>{ht("#ld b").style.width=Math.min(100,++s/13*100)+"%"};oe.get("koora_mute")&&(Zt.mute(!0),ht("#muw").style.display="none");try{await Promise.all([Pt.load("assets/",t),Promise.all(["500","700"].flatMap(e=>[document.fonts.load(e+" 40px Plex","حمود"),document.fonts.load(e+" 40px Plex","10")])).then(t)])}catch(e){throw ht("#ldm").textContent="ما قدرنا نحمّل ملفات اللعبة. تأكد من النت وافتحها من جديد.",window.__diag("koora-err","load "+e.message),e}Zt.prep("assets/"),bi&&window.supabase&&(ae=new Wl(bi,ie,{msg:Hd,online:(e,n,i)=>{A&&e&&xn()&&i.cid!==A.cid&&(A.cid?(A.cid=i.cid,A.host&&!A.over?ae.send("go",{...A.c,r:1}):!A.host&&!A.over&&(Ge("انقطع الماتش","",2500),Jt("#pop",!1),Ti=!1,Dn("menu"))):A.cid=i.cid),En==="menu"?ic():En==="set"&&(e||(st.ready[Ln()]=0),document.activeElement!==ht("#bet")&&wa(),e&&!n&&Ds())}}),ae.load("koora/stats").then(e=>{e&&(ls=e,En==="menu"&&ic())})),Jt("#ld",!1),bi&&!v1?(Dn("menu"),Ar('<h2>مين معنا؟</h2><button class="b" data-w="h"><span>حمود</span></button><button class="b" data-w="l"><span>لولو</span></button>'),document.querySelectorAll("[data-w]").forEach(e=>e.onclick=()=>{oe.set("mk_me",e.dataset.w),location.reload()})):(Dn("menu"),!oe.get("koora_tr")&&!Ta&&(oe.set("koora_tr",1),Ar(`<h2>أول مرة؟</h2><p class="sub">ست خطوات قصيرة بتعلّمك الأزرار.</p><button class="b p" id="x1"><span>${on("ابدأ","ابدئي")} التدريب</span></button><button class="b" id="x"><span>بعدين</span></button>`),ht("#x").onclick=rc(),ht("#x1").onclick=()=>{Jt("#pop",!1),Zt.unlock(),jh()})),requestAnimationFrame(xp),window.__k={LS:oe,bones:Pt.squad&&Object.fromEntries(["ball_l","ball_r","hand_l","hand_r","head"].map(e=>[e,x1(e)])),view:Pt,get M(){return A},cfg:st,begin:Rr,plan:Ea,tick:gp,screen:Dn,setMode:ap,got:Hd,get net(){return ae},out:Ye,inp:jt,emit:cs,press:ru,rel:au,get scr(){return En},endScreen:pp,train:jh,run:e=>{mp=!e},meta:Hs,set cup(e){ne=e},get cup(){return ne}},window.__ready=1}O1();})();
