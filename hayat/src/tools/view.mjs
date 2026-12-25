import {launch,serve,bundle,wait} from './lib.mjs'; import fs from 'fs';
const S=eval("("+fs.readFileSync(process.argv[2])+")");0&&JSON.parse(fs.readFileSync(process.argv[2])); const only=process.argv[3]; const port=8100+Math.floor(Math.random()*800);
bundle('/home/user/hayat/tools/view.js','/home/user/hayat/dist/view.js'); fs.writeFileSync('/home/user/hayat/dist/view.html','<body style="margin:0;background:#222"><script src=view.js></script>');
const s=await serve('/home/user/hayat/dist',port), b=await launch(), p=await b.newPage(); p.on('console',m=>console.log(m.text().slice(0,1200))); p.on('pageerror',e=>console.log('ERR',e.message.slice(0,500))); await p.goto(`http://localhost:${port}/view.html`); await p.evaluate(()=>go());
for(const k in S){ if(only&&!only.split(',').includes(k))continue; const t=Date.now(); const q=await p.evaluate(o=>shot(o),S[k]); const d=await p.evaluate(()=>r.domElement.toDataURL('image/jpeg',.9)); fs.writeFileSync(`/home/user/hayat/shots/${k}.jpg`,Buffer.from(d.split(',')[1],'base64')); console.log(k,q,Date.now()-t); }
await b.close(); s.close();
