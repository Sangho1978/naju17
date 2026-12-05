import {initDeviceAuth,getDeviceSession,onDeviceAuthChange} from './device-auth.js?v=28.0';
import {legacyLoginDestination,normalizeLegacyAnchor} from './entry-routing.js?v=30.0';

// This is the same device UI gate as the guide, not server authorization.
const entry=window.hansTripLegacyEntryRequest;
const requestedHref=typeof entry?.href==='string'?entry.href:location.href;
const requestedHash=typeof entry?.hash==='string'?entry.hash:location.hash;
const requestedAnchor=normalizeLegacyAnchor(requestedHash);
let ready=false,redirecting=false,anchorRestored=false;
const lock=()=>document.documentElement.classList.remove('legacy-authorized');
function requireLogin(){
  lock();
  if(redirecting)return;
  redirecting=true;
  location.replace(legacyLoginDestination(requestedHref,requestedHash));
}
function restoreRequestedAnchor(){
  if(anchorRestored)return;
  anchorRestored=true;
  const destination=requestedAnchor&&document.getElementById(requestedAnchor);
  if(!destination)return;
  // The legacy initializer sets #nz. Restore the requested section afterwards.
  const target=new URL(location.href);target.hash=requestedAnchor;
  history.replaceState(history.state,'',target.href);
  requestAnimationFrame(()=>{
    if(!redirecting&&getDeviceSession())destination.scrollIntoView({behavior:'instant',block:'start'});
  });
}
function applySession(session){
  if(!session){requireLogin();return;}
  if(!redirecting){
    document.documentElement.classList.add('legacy-authorized');
    restoreRequestedAnchor();
  }
}
onDeviceAuthChange(session=>{if(ready)applySession(session);});
window.addEventListener('pagehide',lock);
window.addEventListener('pageshow',event=>{
  lock();
  // A restored page must read persisted session/logout markers again.
  if(event.persisted){location.reload();return;}
  if(ready)applySession(getDeviceSession());
});
document.addEventListener('visibilitychange',()=>{
  if(ready&&document.visibilityState==='visible')applySession(getDeviceSession());
});
try{
  await initDeviceAuth();
  ready=true;
  applySession(getDeviceSession());
}catch{
  requireLogin();
}
