let installPrompt=null,registrationPromise=null;
export function isInstalled(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}
export function platformName(){return /iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'ios':/Android/i.test(navigator.userAgent)?'android':'desktop';}
export function initPWA(){
  addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;dispatchEvent(new Event('hanstrip-install-state'));});
  addEventListener('appinstalled',()=>{installPrompt=null;dispatchEvent(new Event('hanstrip-install-state'));});
  void serviceWorkerRegistration().catch(()=>{});
}
export async function serviceWorkerRegistration(){
  if(!('serviceWorker' in navigator))throw Error('이 브라우저는 앱 알림을 지원하지 않습니다.');
  if(!registrationPromise)registrationPromise=(async()=>{
    const registration=await navigator.serviceWorker.register('./sw.js?v=27.0',{scope:'./',updateViaCache:'none'});
    if(registration.active)return registration;
    return await Promise.race([
      new Promise((resolve,reject)=>{const worker=registration.installing||registration.waiting;if(!worker){reject(Error('앱 준비를 마친 뒤 다시 시도하세요.'));return;}const update=()=>{if(worker.state==='activated')resolve(registration);if(worker.state==='redundant')reject(Error('앱 알림 준비를 다시 확인하세요.'));};worker.addEventListener('statechange',update);update();}),
      new Promise((_,reject)=>setTimeout(()=>reject(Error('앱 설치 준비가 지연되고 있습니다. 새로고침 후 다시 시도하세요.')),10000))
    ]);
  })().catch(error=>{registrationPromise=null;throw error;});
  return registrationPromise;
}
export async function installApp(){
  if(isInstalled())return '이미 홈 화면 앱으로 열려 있습니다.';
  if(installPrompt){const prompt=installPrompt;installPrompt=null;await prompt.prompt();const result=await prompt.userChoice;return result.outcome==='accepted'?'설치를 진행합니다. 홈 화면에서 hansTrip을 열어주세요.':'설치는 브라우저 메뉴에서도 할 수 있습니다.';}
  return platformName()==='ios'?'Safari 공유 메뉴에서 ‘홈 화면에 추가’를 선택한 뒤 새 아이콘으로 열어주세요.':'브라우저 메뉴에서 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요.';
}
export function canPromptInstall(){return !!installPrompt;}
