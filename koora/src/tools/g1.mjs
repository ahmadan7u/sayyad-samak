// لقطات من اللعبة: node g1.mjs [q] ثم سيناريو
import {serve,launch,wait} from './lib.mjs'; import fs from 'fs'; import {execSync} from 'child_process';
execSync('/home/user/koora/build.sh'); const s=await serve('/home/user/koora/dist',8821),b=await launch(),p=await b.newPage();const errs=[];p.on('console',m=>{const t=m.text();if(!/GPU stall|404/.test(t)){errs.push(t);console.log('LOG',t.slice(0,600))}});p.on('pageerror',e=>{errs.push(e.message);console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join('|'))});
await p.setViewport({width:851,height:392,isMobile:true,hasTouch:true,deviceScaleFactor:+(process.env.DPR||1.25)});const q=process.argv[2]||0;await p.goto('http://localhost:8821/?test&q='+q);await p.waitForFunction('window.__ready',{timeout:60000});
let n=0;const shot=async t=>{await p.screenshot({path:`/tmp/g${n++}.jpg`,type:'jpeg',quality:88});console.log(n-1,t)};const T=(k,dt=1/30)=>p.evaluate((k,dt)=>{const r=__k.view.r,o=r.render;r.render=()=>{};for(let i=0;i<k;i++){if(i===k-1)r.render=o;__k.tick(dt)}r.render=o},k,dt);
const mod=await import(process.argv[3]);await mod.default({p,T,shot,wait});console.log('errors',errs.length);await b.close();s.close();
