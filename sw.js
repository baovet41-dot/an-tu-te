const V='vd-v16';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
 ...[1,2,3,4,5,6,7,8].map(i=>`img/m${i}.webp`),...[1,2,3,4,5,6,7,8].map(i=>`img/f${i}.webp`),
 'img/logo.webp','img/nen.webp','img/troi.webp',...['banh-mi','banh-xeo','cafe','com-ga','com-tam','pho-nho','pho','tra-sua','xien'].map(n=>`img/mon/${n}.webp`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('fonts.g'))){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
