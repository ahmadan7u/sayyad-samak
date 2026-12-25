// تطبيق المنصة: بيحفظ ملفات المنصة نفسها بس (الصفحة، hub.js، hub/). الألعاب ما بتنحفظ هون أبدًا، فكل تحديث إلها بيوصل فورًا
const C = 'hub-1', ROOT = new URL('./', self.location).pathname, SHELL = ['./', 'hub.js', 'manifest.webmanifest'];
const own = p => p === '' || p === 'index.html' || p === 'hub.js' || p === 'supabase.js' || p === 'manifest.webmanifest' ? 1 : p.startsWith('hub/') ? 2 : 0;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'no-cache' })))).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('hub-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
const OFF = '<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ما في نت</title><body style="margin:0;min-height:100vh;display:grid;place-content:center;gap:14px;text-align:center;background:#22070f;color:#fff3f6;font:18px system-ui"><p style="margin:0">ما في نت هلأ، واللعبة بدها نت لتفتح.</p><button onclick="location.reload()" style="font:600 18px system-ui;border:0;border-radius:12px;padding:12px 20px;background:#ffc23d;color:#3b0a1e">جرّب كمان مرة</button><a href="' + ROOT + '" style="color:inherit">كل الألعاب</a>';
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(ROOT)) return;
  const p = u.pathname.slice(ROOT.length), k = own(p), key = ROOT + (p === 'index.html' ? '' : p);
  if (!k) { if (r.mode === 'navigate') e.respondWith(fetch(r).catch(() => new Response(OFF, { headers: { 'content-type': 'text/html;charset=utf-8' } }))); return; }
  const net = fetch(r.url.split('#')[0], { cache: 'no-cache' }).then(async a => { if (a.ok) { const c = await caches.open(C); await c.put(key, a.clone()); } return a; }), old = () => caches.open(C).then(c => c.match(key));
  if (k === 2) { e.waitUntil(net.catch(() => {})); e.respondWith(old().then(o => o || net)); return; } // الصور والخطوط: المحفوظ فورًا، والجديد للمرة الجاي
  const slow = new Promise(ok => setTimeout(ok, 4000)).then(old).then(o => o || net); // الصفحة: الجديد أول، والمحفوظ إذا النت بطيء أو مقطوع
  e.waitUntil(net.catch(() => {})); e.respondWith(Promise.race([net, slow]).catch(() => old().then(o => o || Response.error())));
});
