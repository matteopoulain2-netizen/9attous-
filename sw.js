/* 9attous : garde les cinq fichiers sur l'appareil pour marcher sans connexion */
const VERSION='9attous-5a2c6a8a3e',FICHIERS=['./','index.html','manifest.json','icone.png','sons.bin'];
self.addEventListener('install',e=>e.waitUntil(
  caches.open(VERSION).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('9attous-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(VERSION).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(x=>x||fetch(r)));
});
