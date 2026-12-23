const C='cars-v2';
const F=['./','./index.html','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin&&u.hostname!=='www.gstatic.com')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));}
    return r;
  }).catch(()=>caches.match(e.request)));
});
