// Shared installation state. No account data, login or notification permission.
// Docs: developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event
//       web.dev/articles/customize-install
let installPrompt=null,registrationPromise=null,listenersStarted=false;
let prompting=false,installedInSession=false,installRequested=false,lastOutcome='';
let lastStateKey='';
const installedModes=['standalone','minimal-ui','window-controls-overlay'];
const win=()=>typeof window==='undefined'?null:window;
const nav=()=>typeof navigator==='undefined'?{}:navigator;

/** Actual app launch context, not merely an accepted install prompt. */
export function isInstalled(){
  const current=win();
  return nav().standalone===true||installedModes.some(mode=>current?.matchMedia?.(`(display-mode: ${mode})`).matches===true);
}

export function platformName(){
  const current=nav(),ua=current.userAgent||'';
  if(/iPad|iPhone|iPod/.test(ua)||(current.platform==='MacIntel'&&current.maxTouchPoints>1))return 'ios';
  return /Android/i.test(ua)?'android':'desktop';
}

export function getInstallState(){
  const ua=nav().userAgent||'',platform=platformName(),standalone=isInstalled();
  const inAppBrowser=/KAKAOTALK|NAVER\(|NAVER\/|Instagram|FBAN|FBAV|Line\/|MicroMessenger|DaumApps|\bGSA\/|; wv[;)]/i.test(ua);
  let embedded=false;try{embedded=!!win()&&window.self!==window.top;}catch{embedded=true;}
  const secureContext=!win()||window.isSecureContext!==false;
  const browserLabel=/SamsungBrowser/i.test(ua)?'삼성 인터넷':/Edg|EdgiOS/i.test(ua)?'Edge':/CriOS|Chrome/i.test(ua)?'Chrome':/FxiOS|Firefox/i.test(ua)?'Firefox':/Safari/i.test(ua)?'Safari':'브라우저';
  const canPrompt=!!installPrompt&&!prompting&&!standalone&&!installedInSession&&secureContext&&!embedded;
  const status=standalone?'standalone':installedInSession?'installed':prompting?'prompting':installRequested?'requested':!secureContext?'secure-required':embedded||inAppBrowser?'browser-required':canPrompt?'ready':'manual';
  return {platform,standalone,installedInSession,canPrompt,prompting,status,inAppBrowser,embedded,secureContext,browserLabel,lastOutcome};
}

function emitInstallState(force=false){
  const current=win();if(!current)return;
  const state=getInstallState(),key=JSON.stringify(state);
  if(!force&&key===lastStateKey)return;
  lastStateKey=key;
  current.dispatchEvent(new CustomEvent('hanstrip-install-state',{detail:state}));
}

function captureInstallEvents(){
  const current=win();if(!current||listenersStarted)return;
  listenersStarted=true;
  current.addEventListener('beforeinstallprompt',event=>{
    if(typeof event.prompt!=='function')return;
    event.preventDefault();installPrompt=event;
    // A fresh browser event is stronger evidence than an earlier install in
    // this tab: the user may have removed the app without closing this page.
    installedInSession=false;installRequested=false;lastOutcome='';
    emitInstallState();
  });
  current.addEventListener('appinstalled',()=>{
    installPrompt=null;installedInSession=true;installRequested=false;lastOutcome='installed';
    emitInstallState();
  });
  for(const mode of installedModes){
    const query=current.matchMedia?.(`(display-mode: ${mode})`);
    if(query?.addEventListener)query.addEventListener('change',()=>emitInstallState());
    else query?.addListener?.(()=>emitInstallState());
  }
  current.addEventListener('pageshow',()=>emitInstallState());
  current.addEventListener('focus',()=>emitInstallState());
  if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')emitInstallState();});
  lastStateKey=JSON.stringify(getInstallState());
}

/** Idempotent. Call at bootstrap, before the login gate or trip-data loading. */
export function initPWA(){
  captureInstallEvents();
  void serviceWorkerRegistration().catch(()=>{});
}

function waitUntilActive(registration){
  if(registration.active?.state==='activated')return Promise.resolve(registration);
  return new Promise((resolve,reject)=>{
    const watched=new Set();let settled=false,timer;
    const finish=error=>{
      if(settled)return;settled=true;clearTimeout(timer);
      registration.removeEventListener('updatefound',check);
      for(const worker of watched)worker.removeEventListener('statechange',check);
      error?reject(error):resolve(registration);
    };
    const check=()=>{
      if(registration.active?.state==='activated'){finish();return;}
      const workers=[registration.installing,registration.waiting,registration.active].filter(Boolean);
      for(const worker of workers){
        if(worker.state==='activated'){finish();return;}
        if(!watched.has(worker)){watched.add(worker);worker.addEventListener('statechange',check);}
      }
      if(workers.length&&workers.every(worker=>worker.state==='redundant'))finish(Error('앱 준비를 완료하지 못했습니다. 새로고침 후 다시 시도하세요.'));
    };
    timer=setTimeout(()=>finish(Error('앱 준비가 지연되고 있습니다. 인터넷 연결을 확인한 뒤 다시 시도하세요.')),10000);
    registration.addEventListener('updatefound',check);check();
  });
}

export async function serviceWorkerRegistration(){
  if(!('serviceWorker' in nav()))throw Error('이 브라우저는 홈 화면 앱 알림을 지원하지 않습니다.');
  if(win()?.isSecureContext===false)throw Error('보안 연결(HTTPS)에서 앱을 열어주세요.');
  if(!registrationPromise){
    registrationPromise=(async()=>{
      const registration=await nav().serviceWorker.register(new URL('./sw.js?v=28.0',import.meta.url).href,{scope:new URL('./',import.meta.url).href,updateViaCache:'none'});
      return await waitUntilActive(registration);
    })().catch(error=>{registrationPromise=null;throw error;});
  }
  return registrationPromise;
}

/** Call directly from a click handler: prompt() requires a live user gesture. */
export async function installApp(){
  captureInstallEvents();
  if(isInstalled())return '이미 홈 화면 앱으로 열려 있습니다.';
  if(installedInSession)return '설치가 완료됐습니다. 홈 화면의 hansTrip 아이콘으로 열어주세요.';
  if(prompting)return '브라우저 설치 창에서 선택을 완료해 주세요.';
  const state=getInstallState();
  if(!state.canPrompt){
    if(state.platform==='ios')return 'Safari의 공유 메뉴에서 ‘홈 화면에 추가’를 선택하세요. ‘웹 앱으로 열기’가 보이면 켜고 추가한 뒤, 홈 화면의 hansTrip 아이콘으로 열어주세요.';
    if(state.platform==='android')return 'Chrome에서 더보기(⋮) → ‘설치 및 바로가기 만들기’ → ‘설치’를 선택하세요. 버전에 따라 ‘앱 설치’ 또는 ‘홈 화면에 추가’로 표시됩니다.';
    return '브라우저 주소창의 설치 아이콘 또는 메뉴의 앱 설치 항목을 이용하세요. 휴대폰에서는 아래 기기별 설치 안내를 따라주세요.';
  }
  const deferred=installPrompt;installPrompt=null;prompting=true;lastOutcome='';
  try{
    // Do this before any await or rendering callback, preserving user activation.
    const promptResult=deferred.prompt();emitInstallState();
    const result=await promptResult;
    const choice=deferred.userChoice?await deferred.userChoice:result;
    if(choice?.outcome==='accepted'){
      installRequested=!installedInSession;lastOutcome=installedInSession?'installed':'accepted';
      return installedInSession?'설치가 완료됐습니다. 홈 화면의 hansTrip 아이콘으로 열어주세요.':'설치를 요청했습니다. 설치가 끝나면 홈 화면의 hansTrip 아이콘으로 열어주세요.';
    }
    installRequested=false;lastOutcome='dismissed';
    return '이번에는 설치하지 않았습니다. 원할 때 브라우저 메뉴에서 다시 설치할 수 있습니다.';
  }catch{
    installRequested=false;lastOutcome='error';
    return '설치 창을 열지 못했습니다. 아래 브라우저 메뉴 안내로 설치해 주세요.';
  }finally{prompting=false;emitInstallState();}
}

export function canPromptInstall(){return getInstallState().canPrompt;}

// Retain early browser events even while the login screen is being prepared.
captureInstallEvents();
