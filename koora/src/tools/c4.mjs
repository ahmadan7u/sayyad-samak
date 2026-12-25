// لمس حقيقي + الشاشات: كل شي بأحداث لمس من المتصفح
export default async({p,T,shot,wait})=>{const c=await p.createCDPSession();const pts={};const send=(type)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:Object.entries(pts).map(([id,[x,y]])=>({x,y,id:+id}))});
const dn=async(id,x,y)=>{pts[id]=[x,y];await send('touchStart')},mv=async(id,x,y)=>{pts[id]=[x,y];await send('touchMove')},up=async id=>{delete pts[id];await send(Object.keys(pts).length?'touchMove':'touchEnd')};
const at=s=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},s);const tap=async(s,h=30)=>{const[x,y]=await at(s);await dn(0,x,y);await wait(h);await up(0);await wait(60)};
const st=()=>p.evaluate(()=>{const M=__k.M,s=M&&M.sim;return s?{ph:s.ph,k:s.kind,own:s.own,c:s.H[0].c,x:s.H[0].x,z:s.H[0].z,s:s.H[0].s,pr:s.H[0].pr,p:[+s.P[s.H[0].c].x.toFixed(1),+s.P[s.H[0].c].z.toFixed(1)],ev:s.evs.slice(-4).map(e=>e[1])}:null});
await p.evaluate(()=>localStorage.clear());await T(10);await tap('#how');await wait(200);await shot('how');await tap('#x');await tap('#opt');await wait(200);await shot('opts');await tap('#x');
await tap('[data-m=solo]');await T(5);await tap('[data-t="4"]');await tap('[data-d="0"]');await T(5);await shot('setup');await tap('#go');await T(30);await tap('#c');await T(8);await p.evaluate(()=>{const s=__k.M.sim;s.setup('kickoff',0,0,0)});await T(40);console.log('kick',JSON.stringify(await st()));await shot('kickoff');
await tap('#bA');await T(20);console.log('after pass',JSON.stringify(await st()));await T(40);
await dn(1,150,250);await mv(1,205,235);await T(20);console.log('joy',JSON.stringify(await st()));const[dx,dy]=await at('#bD');await dn(2,dx,dy);await T(25);console.log('sprint',JSON.stringify(await st()));await shot('twofinger');
await p.evaluate(()=>{const s=__k.M.sim;s.ph='play';s.kind='open';const q=s.P[9];const d=s.dir[0];q.x=33*d;q.z=5;s.b.x=33.5*d;s.b.z=5;s.b.y=.11;s.own=9;s.poss=0;s.H[0].c=9;});await T(3);const[cx,cy]=await at('#bC');await dn(3,cx,cy);await wait(420);await T(2);await shot('charge');await up(3);await up(2);await up(1);await T(14);console.log('shot',JSON.stringify(await st()));await T(5);console.log('rel',JSON.stringify(await st()));
await p.evaluate(()=>{const s=__k.M.sim;s.setup('corner',0,52.2*s.dir[0],33.7)});await T(60);await wait(900);await shot('corner');await tap('#bA');await T(20);await wait(900);await shot('corner2');
await p.evaluate(()=>{const s=__k.M.sim;s.setup('throw',0,10,34.1)});await T(40);await wait(900);await shot('throw');
await p.evaluate(()=>{const s=__k.M.sim;s.setup('penalty',0,41.5*s.dir[0],0)});await T(40);await wait(900);await shot('pen');
await p.evaluate(()=>{const s=__k.M.sim;s.setup('corner',1,-52.2*s.dir[0],-33.7)});await T(30);await p.evaluate(()=>{const s=__k.M.sim;s.ph='half';s.pt=0});await T(60);await wait(900);await shot('half');await T(160);console.log('2nd',JSON.stringify(await st()));await shot('second');
await tap('#ps');await wait(200);await shot('pause');await tap('#res');
await p.setViewport({width:392,height:851,isMobile:true,hasTouch:true,deviceScaleFactor:1.25});await wait(400);await T(20);await shot('portrait');
// بالطول: يمين الشاشة المقلوبة = تحت
await dn(1,150,150);await mv(1,150,205);await T(10);console.log('portrait joy (x+)',JSON.stringify(await st()));await up(1);
console.log(JSON.stringify(await p.evaluate(()=>{const i=__k.view.r.info.render;return[i.calls,i.triangles]})))}
