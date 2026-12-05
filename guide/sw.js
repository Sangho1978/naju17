// Push-only service worker. Page requests stay on the normal network path.
// No private records or reservation files are cached by this worker.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',event=>{
  const destination=event.notification.data?.hanstripURL;
  if(!destination)return; // Firebase handles notifications carrying FCM_MSG.
  event.stopImmediatePropagation();event.notification.close();
  let url;try{url=new URL(destination,self.registration.scope);}catch{return;}
  if(url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  event.waitUntil((async()=>{const tabs=await clients.matchAll({type:'window',includeUncontrolled:true});const tab=tabs.find(x=>x.url.startsWith(self.registration.scope));if(tab){await tab.navigate(url.href);return tab.focus();}return clients.openWindow(url.href);})());
});
importScripts('./firebase-push-config.js?v=27.0');
if(self.HANSTRIP_FIREBASE_CONFIG?.apiKey&&self.HANSTRIP_FIREBASE_CONFIG?.projectId){
  const version=self.HANSTRIP_FIREBASE_SDK_VERSION;
  importScripts(`https://www.gstatic.com/firebasejs/${version}/firebase-app-compat.js`,`https://www.gstatic.com/firebasejs/${version}/firebase-messaging-compat.js`);
  firebase.initializeApp(self.HANSTRIP_FIREBASE_CONFIG);
  firebase.messaging().onBackgroundMessage(payload=>{
    // notification+data is displayed automatically by FCM. Do not display twice.
    if(payload.notification)return;
    if(payload.data?.title){return self.registration.showNotification(payload.data.title,{body:payload.data.body||'',icon:'./assets/icon-192.png',tag:payload.data.deliveryId||'hanstrip',data:{hanstripURL:'./#home'}});}
  });
}
