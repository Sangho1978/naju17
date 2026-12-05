const CACHE='hanstrip-guide-v26-2';
const FILES=['./','./index.html','./style.css?v=26.1','./app.js?v=26.1','./storage.js','./firebase-config.js','./trip-data.json?v=26.1','./manifest.webmanifest','./assets/icon.svg','./assets/mount-cook.jpg'];
const allowed=new Set(FILES.map(x=>new URL(x,self.registration.scope).pathname));
function deadline(promise,ms){
  let timer;
  return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Resource timeout')),ms);})]).finally(()=>clearTimeout(timer));
}
self.addEventListener('install',event=>event.waitUntil(
  deadline(caches.open(CACHE).then(cache=>cache.addAll(FILES)),25000).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  deadline(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hanstrip-guide-')&&k!==CACHE).map(k=>caches.delete(k)))),3000).catch(()=>{}).then(()=>self.clients.claim())
));
async function refresh(event){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
    const response=await fetch(event.request,{signal:controller.signal});
    if(response.ok){
      // Finish the network body before clearing its deadline, then cache a copy.
      await response.clone().arrayBuffer();
      const copy=response.clone();
      event.waitUntil(deadline(caches.open(CACHE).then(cache=>cache.put(event.request,copy)),3000).catch(()=>{}));
    }
    return response;
  }finally{clearTimeout(timer);}
}
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==location.origin||!allowed.has(url.pathname))return;
  event.respondWith((async()=>{
    const cached=await deadline(caches.open(CACHE).then(cache=>cache.match(event.request,{ignoreSearch:true})),1000).catch(()=>null);
    if(cached){event.waitUntil(refresh(event).catch(()=>{}));return cached;}
    try{return await refresh(event);}
    catch{return new Response('Offline asset unavailable',{status:503});}
  })());
});
