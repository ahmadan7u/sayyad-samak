/* finds what this phone can carry, and keeps the pace steady */
import {O,save} from './opts.js';
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
/** shoot(share of the screen, detail, people) draws one hard picture. gives back what to set */
export async function tune(G,shoot,note){const g=G.R3.getContext(),px=new Uint8Array(4),done=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px),rest=()=>new Promise(r=>setTimeout(r,0));
  const time=async(res,view,people,n=9)=>{shoot(res,view,people);done();const L=[];for(let k=0;k<n;k++){const t=performance.now();shoot(res,view,people);done();L.push(performance.now()-t);if(k%3==2)await rest()}return med(L.slice(2))};
  /* first let the chip wake up */{const t=performance.now();let k=0;while(performance.now()-t<350&&k++<30){shoot(50,100,24);done()}}note&&note(.3);
  const S=[[100,24],[80,20],[60,14],[50,8]];let best=null;for(const [view,people] of S){const a=await time(35,view,people),b=await time(70,view,people);note&&note(.3+.18*(S.findIndex(s=>s[0]==view)+1));const k=(b-a)/(70*70-35*35),f=a-k*35*35;const fit=ms=>k<=1e-7?100:Math.sqrt(Math.max(0,(ms-f)/k));
    const r60=fit(10.5),r30=fit(21);best={view,people,r60,r30,f,k,a,b};if(r30>=62)break}
  const q=v=>Math.max(30,Math.min(100,Math.round(v/5)*5));O.view=best.view;O.people=best.people;if(best.r60>=75){O.fps=60;O.res=q(Math.min(best.r60,90))}else{O.fps=30;O.res=q(Math.min(best.r30,85))}
  O.relief=best.r30<45?0:1;O.shadow=best.r30<45?1:2;O.mirror=best.r30<36?0:1;O.auto=1;O.fresh=false;save();return best}
/** keeps an eye on the pace while he plays: too many late pictures and the picture gets a little smaller */
export class Pace{constructor(apply){this.apply=apply;this.L=[];this.iv=[];this.hz=60;this.last=0;this.bad=0;this.ft=16;this.js=5;this.hold=2}
  /** true when this moment of the screen should show a new picture */
  due(now){const d=now-(this.rl||now);this.rl=now;if(d>3&&d<40){this.iv.push(d);if(this.iv.length>50){this.hz=Math.min(165,Math.max(30,1000/med(this.iv)));this.iv=[]}}const step=1000/O.fps;if(this.last&&now-this.last<step-500/this.hz)return false;return true}
  /** how long this picture stands for: whole steps of the screen, so that nothing trembles */
  dt(now){const raw=this.last?now-this.last:1000/O.fps;this.last=now;const u=1000/this.hz,k=Math.max(1,Math.round(raw/u));const s=Math.abs(k*u-raw)<u*.45?k*u:raw;return Math.min(.066,Math.max(.004,s/1000))}
  note(raw,js,play){if(raw>400||!play)return;this.js+=(js-this.js)*.05;this.ft+=(raw-this.ft)*.05;this.L.push(raw);if(this.L.length<Math.round(O.fps*2.5))return;const step=1000/O.fps,late=this.L.filter(x=>x>step*1.35).length/this.L.length;this.lost=late;this.L=[];if(!O.auto)return;if(this.hold>0){this.hold--;return}
    if(late>.18){this.bad++;if(this.bad>1){this.bad=0;this.hold=1;if(O.res>40){O.res-=O.res>70?10:5}else if(O.fps==60)O.fps=30;else if(O.view>50)O.view-=20;else if(O.people>8)O.people-=6;else if(O.relief)O.relief=0;else return;if(O.fps==60&&O.res<55){O.fps=30;O.res=75}this.apply();save()}}else this.bad=0}}
