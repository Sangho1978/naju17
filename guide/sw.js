// Retire only this app's old public-page cache. Private device records are untouched.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  let timer;
  try{
    await Promise.race([
      caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('hanstrip-guide-')).map(key=>caches.delete(key)))),
      new Promise(resolve=>{timer=setTimeout(resolve,2000);})
    ]);
  }catch{}finally{clearTimeout(timer);}
  await self.registration.unregister();
})()));
// No fetch listener: navigation, modules and data use ordinary network requests.
