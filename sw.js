const CACHE='nour-v25';
const ASSETS=['./nour.html','./quran.json','./adhan.mp3','./manifest.json','./icon-192.png','./icon-512.png','./icon-180.png','./nour.png'];

self.addEventListener('install',e=>{
 e.waitUntil(
  caches.open(CACHE).then(c=>Promise.all(ASSETS.map(u=>
   fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r);}).catch(()=>{})
  ))).then(()=>self.skipWaiting())
 );
});

self.addEventListener('activate',e=>{
 e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())
 );
});

self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin!==self.location.origin)return;

 // التنقل بين الصفحات: كاش فوراً (يفتح بسرعة) + تحديث في الخلفية
 if(r.mode==='navigate'||u.pathname.endsWith('/nour.html')||u.pathname.endsWith('/index.html')){
  e.respondWith(
   caches.match(r).then(hit=>hit||caches.match('./nour.html')).then(cached=>{
    const net=fetch(r).then(res=>{
      if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}
      return res;
    }).catch(()=>null);
    return cached||net;
   })
  );
  return;
 }

 e.respondWith(
  caches.match(r).then(hit=>hit||fetch(r).then(res=>{
   if(res&&res.status!==206){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}
   return res;
  }).catch(()=>caches.match('./nour.html')))
 );
});
