const CACHE='nour-offline-v106';
const ASSETS=[
'./','./index.html','./nour.html','./sw.js','./manifest.json',
'./quran.json','./adhan.mp3',
'./icon-180.png','./icon-192.png','./icon-512.png','./nour.png',
'./bg.css','./clock.js','./quran_loader.js','./fix.js','./content.js',
'./community.js','./compass.js','./tasbih_fix.js','./mousaly.js',
'./nour_extra.js','./extra_sections.js','./nour_features.js',
'./visitors.js','./autoupdate.js','./audio/ruqyah/afasy.mp3','./audio/ruqyah/minshawi.mp3','./audio/ruqyah/husary.mp3','./audio/ruqyah/basit.mp3','./audio/ruqyah/nufais.mp3'
];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>{
  return Promise.all(ASSETS.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r);}).catch(()=>{})));
 }).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin!==self.location.origin)return;
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{
  if(res.ok&&res.status!==206){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}
  return res;
 }).catch(()=>caches.match('./index.html'))));
});
