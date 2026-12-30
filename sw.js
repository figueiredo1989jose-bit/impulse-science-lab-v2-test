const PREFIX = 'impulse-science-';
const CACHE = PREFIX + 'v2-rc1-' + self.registration.scope;
const urls = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
const shell=urls[0];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k.endsWith(self.registration.scope)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){
  const u=new URL(r.url), scope=new URL(self.registration.scope);
  if(u.pathname!==scope.pathname&&u.pathname!==new URL(shell).pathname)return;
  e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(shell,res.clone());}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match(shell)).then(res=>res||Response.error())));
 }else if(urls.includes(r.url)){
  e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(r,res.clone());}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match(r)).then(res=>res||Response.error())));
 }
});
