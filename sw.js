const VERSION="abbytraining-v18";const FILES=["./","./index.html","./app.js?v=18","./cloud.js?v=18","./reminders.js?v=18","./shared.js?v=18","./supabase-config.js?v=18","./style.css?v=18","./manifest.webmanifest","./assets/abby-portrait.webp","./assets/icon-192.png","./assets/icon-512.png","./assets/uebung-01.webp","./assets/uebung-02.webp","./assets/uebung-03.webp","./assets/uebung-04.webp","./assets/uebung-05.webp","./assets/uebung-06.webp","./assets/uebung-07.webp","./assets/uebung-08.webp","./assets/uebung-09.webp","./assets/uebung-10.webp","./assets/uebung-11.webp","./assets/uebung-12.webp?v=18"];
const sdk="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.105.0";
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all([c.addAll(FILES),c.add(sdk).catch(()=>{})])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("abbytraining-")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Keep app scripts and HTML fresh, but continue working offline when the network fails.
self.addEventListener("fetch",e=>{
 const req=e.request;
 if(req.url===sdk){e.respondWith(caches.open(VERSION).then(async c=>await c.match(sdk)||fetch(req)));return}
 if(!req.url.startsWith(self.registration.scope))return;
 if(req.method!=="GET"||new URL(req.url).origin!==location.origin)return;
 const url=new URL(req.url);
 const fresh=req.mode==="navigate"||/\.(?:js|css|html|webmanifest)$/.test(url.pathname);
 const network=()=>fetch(req).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(VERSION).then(cache=>cache.put(req,copy)).catch(()=>{})}
   return response;
 });
 if(fresh){e.respondWith(network().catch(async()=>await caches.match(req)||Response.error()));return}
 e.respondWith(caches.match(req).then(hit=>hit||network()));
});

self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('AbbyTraining',{
 body:'Zeit für eine kleine Trainingseinheit mit Abby.',icon:'./assets/icon-192.png',tag:'abby-training'
})));
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.openWindow(self.registration.scope));
});
