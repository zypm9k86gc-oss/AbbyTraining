const VERSION="abbytraining-v22";const FILES=["./","./index.html","./app.js?v=22","./cloud.js?v=22","./reminders.js?v=22","./shared.js?v=22","./supabase-config.js?v=22","./style.css?v=22","./manifest.webmanifest","./assets/abby-portrait.webp","./assets/abby-kalender.webp","./assets/abby-uebungen.webp","./assets/icon-192.png","./assets/icon-512.png","./assets/uebung-01.webp","./assets/uebung-02.webp","./assets/uebung-03.webp","./assets/uebung-04.webp","./assets/uebung-05.webp","./assets/uebung-06.webp","./assets/uebung-07.webp","./assets/uebung-08.webp","./assets/uebung-09.webp","./assets/uebung-10.webp","./assets/uebung-11.webp","./assets/uebung-12.webp?v=18"];
const sdk="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.105.0";
// Reuse unchanged artwork and the pinned SDK from the previous release.
// New artwork must get a new URL. Keep all exercises available offline.
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 const old=(await caches.keys()).filter(k=>k.startsWith('abbytraining-')&&k!==VERSION);
 async function reuse(file){
   for(const name of old){
     const hit=await caches.match(file,{cacheName:name});
     if(hit){await cache.put(file,hit);return}
   }
   await cache.add(file);
 }
 await Promise.all([
   cache.addAll(FILES.filter(f=>!f.startsWith('./assets/'))),
   ...FILES.filter(f=>f.startsWith('./assets/')).map(reuse),
   reuse(sdk).catch(()=>{})
 ]);
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('abbytraining-')&&k!==VERSION).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET"||!(req.url===sdk||req.url.startsWith(self.registration.scope)))return;
 const url=new URL(req.url);
 const navigation=req.mode==="navigate";
 const immutable=req.url===sdk||url.searchParams.has('v')||url.pathname.includes('/assets/');
 event.respondWith((async()=>{
   const cache=await caches.open(VERSION);
   if(immutable){
     const hit=await cache.match(req);
     if(hit)return hit;
   }
   try{
     const response=await fetch(req);
     if(response.ok||req.url===sdk&&response.type==="opaque"){
       const key=navigation?'./index.html':req;
       await cache.put(key,response.clone()).catch(()=>{});
     }
     return response;
   }catch{
     return await cache.match(navigation?'./index.html':req)||Response.error();
   }
 })());
});
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('AbbyTraining',{
 body:'Zeit für eine kleine Trainingseinheit mit Abby.',icon:'./assets/icon-192.png',tag:'abby-training'
})));
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.openWindow(self.registration.scope));
});
