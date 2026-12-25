/* يربط اللعبة بـ Supabase بدل Claude: نفس الواجهة claude.use(...) */
(function(){
  const uid=()=>(window.crypto&&crypto.randomUUID)?crypto.randomUUID().replace(/-/g,''):(Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)).slice(0,32);
  const SUPA_URL='https://uitwqjlrogdzrbtygcaa.supabase.co';
  const SUPA_KEY='sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu';
  const BUCKET='couple';

  function showLogin(){
    location.replace('../'); // الدخول والرابط الخاص من صفحة المنصة
  }
  // الرمز السري واسم اللاعب من الرابط: ...#k=SECRET&p=h
  const hp=new URLSearchParams(location.hash.slice(1));
  let K=null;
  try{
    if(hp.get('k'))localStorage.setItem('mk_room',hp.get('k'));
    if(hp.get('p')==='h'||hp.get('p')==='l')localStorage.setItem('mk_me',hp.get('p'));
    K=localStorage.getItem('mk_room');
  }catch(e){K=hp.get('k')}
  if(hp.get('k'))history.replaceState(null,'',location.pathname+location.search);
  window.ROOM_OK=!!(K&&K.length>=20);
  window.blobUrl=id=>`${SUPA_URL}/storage/v1/object/public/${BUCKET}/${encodeURIComponent(K)}/${id}.jpg`;
  if(!window.supabase){window.__diag&&__diag('nosb','supabase missing');window.claude={use:async()=>null};return}
  if(!window.ROOM_OK){window.claude={use:()=>new Promise(()=>{})};const go=()=>showLogin();if(document.body)go();else document.addEventListener('DOMContentLoaded',go);return}

  const sb=window.supabase.createClient(SUPA_URL,SUPA_KEY,{global:{headers:{'x-room':K}},auth:{persistSession:false}});
  const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
  const cache=new Map();           // path -> data
  const docL=new Map();            // path -> Set(fn)
  const colL=new Set();            // {col, q, fn}
  const err=c=>({code:c,message:c});
  let loaded=false;
  const myKey=Math.random().toString(36).slice(2);

  const dsnap=p=>{const d=cache.get(p);return{id:p.split('/').pop(),exists:d!==undefined,data:()=>clone(d),metadata:{fromCache:false,hasPendingWrites:false}}};
  const parentOf=p=>p.slice(0,p.lastIndexOf('/'));
  function qsnap(l){
    let docs=[...cache.keys()].filter(p=>parentOf(p)===l.col).map(dsnap);
    if(l.q.order){const[f,d]=l.q.order;docs.sort((a,b)=>{const x=a.data()[f],y=b.data()[f];return(x>y?1:x<y?-1:0)*(d==='desc'?-1:1)})}
    else docs.sort((a,b)=>a.id<b.id?-1:1);
    if(l.q.limit)docs=docs.slice(0,l.q.limit);
    return{docs,size:docs.length,empty:!docs.length,docChanges:()=>[],metadata:{fromCache:false,hasPendingWrites:false}};
  }
  function notify(p){
    if(!loaded)return;
    setTimeout(()=>{
      (docL.get(p)||[]).forEach(fn=>{try{fn(dsnap(p))}catch(e){console.error(e)}});
      colL.forEach(l=>{if(parentOf(p)===l.col)try{l.fn(qsnap(l))}catch(e){console.error(e)}});
    },0);
  }
  function apply(p,d){const old=cache.get(p);if(JSON.stringify(old)===JSON.stringify(d))return;if(d==null)cache.delete(p);else cache.set(p,d);notify(p)}

  async function loadAll(){
    const{data,error}=await sb.from('couple_kv').select('path,data').eq('room',K).limit(5000);
    if(error)throw error;
    const seen=new Set();
    for(const r of data){seen.add(r.path);if(loaded)apply(r.path,r.data);else cache.set(r.path,r.data)}
    if(loaded)for(const p of[...cache.keys()])if(!seen.has(p))apply(p,null);
    if(!loaded){loaded=true;docL.forEach((s,p)=>s.forEach(fn=>setTimeout(()=>fn(dsnap(p)),0)));colL.forEach(l=>setTimeout(()=>l.fn(qsnap(l)),0))}
  }

  // القناة الحيّة: تغييرات + مين فاتح + قلوب
  const ch=sb.channel('couple-'+K,{config:{broadcast:{self:false},presence:{key:myKey}}});
  const roomL={on:new Map(),peers:new Set()};
  let myPres={},peers=[];
  ch.on('broadcast',{event:'w'},({payload})=>{if(payload&&typeof payload.p==='string')apply(payload.p,payload.d==null?null:payload.d)});
  ch.on('broadcast',{event:'e'},({payload})=>{const fns=roomL.on.get(payload&&payload.t);if(fns)fns.forEach(fn=>fn({topic:payload.t,data:payload.d,isMe:false,sameTab:false,kind:'viewer',guest:false,by:null,peer:'x'}))});
  ch.on('presence',{event:'sync'},()=>{
    const st=ch.presenceState();peers=[];
    for(const k in st){const m=st[k][st[k].length-1]||{};peers.push({peer:k,isMe:k===myKey,sameTab:k===myKey,kind:'viewer',guest:false,by:null,presence:m.pres||{},updatedAt:Date.now()})}
    roomL.peers.forEach(fn=>fn({peers,joined:peers,left:[],updated:[]}));
  });
  ch.subscribe(st=>{if(st==='SUBSCRIBED'){ch.track({pres:myPres}).catch(()=>{});if(loaded)loadAll().catch(()=>{})}});
  const bcast=(p,d)=>ch.send({type:'broadcast',event:'w',payload:{p,d}}).catch(()=>{});

  const ready=loadAll();
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')loadAll().catch(()=>{})});
  setInterval(()=>{if(document.visibilityState==='visible')loadAll().catch(()=>{})},20000);

  async function put(p,d){
    apply(p,d);
    const{error}=await sb.from('couple_kv').upsert({room:K,path:p,data:d,updated_at:new Date().toISOString()});
    if(error)throw err('unavailable');
    bcast(p,d);
  }
  const merge=(a,b)=>{for(const k in b){const v=b[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&a[k]&&typeof a[k]==='object'&&!Array.isArray(a[k]))merge(a[k],v);else if(v&&v.__delete__)delete a[k];else a[k]=v}return a};
  function docRef(p){
    return{id:p.split('/').pop(),path:p,
      get:async()=>{await ready;return dsnap(p)},
      set:async d=>put(p,clone(d)),
      update:async d=>{await ready;const cur=cache.get(p);if(cur===undefined)throw err('invalid_argument');return put(p,merge(clone(cur),clone(d)))},
      delete:async()=>{apply(p,null);await sb.from('couple_kv').delete().eq('room',K).eq('path',p);bcast(p,null)},
      acquire:async()=>({acquired:true}),
      onSnapshot:(fn)=>{if(!docL.has(p))docL.set(p,new Set());docL.get(p).add(fn);if(loaded)setTimeout(()=>fn(dsnap(p)),0);return()=>docL.get(p).delete(fn)},
      collection:c=>colRef(p+'/'+c)};
  }
  function colRef(c,q={}){
    const self={path:c,
      orderBy:(f,d)=>colRef(c,{...q,order:[f,d||'asc']}),
      limit:n=>colRef(c,{...q,limit:n}),
      where:()=>self,
      get:async()=>{await ready;return qsnap({col:c,q})},
      onSnapshot:fn=>{const l={col:c,q,fn};colL.add(l);if(loaded)setTimeout(()=>fn(qsnap(l)),0);return()=>colL.delete(l)},
      doc:id=>docRef(c+'/'+(id||uid())),
      add:async d=>{const r=docRef(c+'/'+uid());await r.set(d);return r}};
    return self;
  }
  const db={doc:docRef,collection:colRef};

  const room={
    presence:async patch=>{myPres={...myPres,...patch};await ch.track({pres:myPres}).catch(()=>{})},
    onPeers:fn=>{roomL.peers.add(fn);setTimeout(()=>fn({peers,joined:peers,left:[],updated:[]}),0);return()=>roomL.peers.delete(fn)},
    on:(t,fn)=>{if(!roomL.on.has(t))roomL.on.set(t,new Set());roomL.on.get(t).add(fn);return()=>roomL.on.get(t).delete(fn)},
    emit:async(t,d)=>{await ch.send({type:'broadcast',event:'e',payload:{t,d}})},
    peers:()=>peers,connected:()=>true
  };

  const assets={
    upload:async blob=>{const id=uid();const{error}=await sb.storage.from(BUCKET).upload(`${K}/${id}.jpg`,blob,{contentType:'image/jpeg',upsert:false});if(error)throw err('unavailable');return{id,url:window.blobUrl(id),contentType:'image/jpeg'}},
    delete:async()=>{}
  };

  // الصوت: من المتصفح نفسه
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const dictation=SR?(()=>{let rec=null,fin=[],par=[],sta=[];const emit=(a,x)=>a.forEach(f=>f(x));
    return{
      start:async()=>{rec=new SR();rec.lang='ar-JO';rec.interimResults=true;rec.continuous=true;
        rec.onresult=e=>{let interim='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)emit(fin,{text:r[0].transcript});else interim+=r[0].transcript}emit(par,{text:interim})};
        rec.onend=()=>emit(sta,{state:'idle',reason:'stopped'});rec.onerror=()=>emit(sta,{state:'idle',reason:'error'});
        rec.start();emit(sta,{state:'listening'})},
      stop:async()=>{if(rec)rec.stop()},
      onFinal:f=>fin.push(f),onPartial:f=>par.push(f),onState:f=>sta.push(f)}})():null;
  const tts=window.speechSynthesis?{
    speak:(text)=>new Promise((res,rej)=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ar';const v=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang));if(v)u.voice=v;u.onend=res;u.onerror=rej;speechSynthesis.speak(u)}),
    stop:()=>speechSynthesis.cancel(),onState:()=>{}
  }:null;

  // الحكم الذكي ساكن على Netlify، ونفس القضية ظاهرة هناك لأنه الحفظ واحد
  let jp='';try{jp=localStorage.getItem('mk_me')||''}catch(e){}
  window.JUDGE_AWAY='https://hamoud-w-lulu.netlify.app/#k='+encodeURIComponent(K)+'&p='+jp;
  const sample=null;

  const caps={db,room,assets,dictation,tts,sample,user:null};
  window.claude={use:async n=>{if(n==='db'){try{await ready}catch(e){return null}}return caps[n]??null}};
})();
