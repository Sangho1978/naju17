import {getInstallState,initPWA,installApp} from './pwa.js?v=28.0';

const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bindings=new WeakMap(),handledClick=Symbol('install-ui-click');
const shareIcon='<svg class="install-ui-inline-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 15V3m-4 4 4-4 4 4M7 10H4v11h16V10h-3"/></svg>';
const appURL=()=>new URL('./',import.meta.url).href;
const APPLE_HELP='https://support.apple.com/ko-kr/guide/iphone/iphea86e5236/27/ios/27';
const CHROME_HELP='https://support.google.com/chrome/answer/9658361?hl=ko&co=GENIE.Platform%3DAndroid';

function iosSteps(){
  return `<ol class="install-ui-steps"><li><span>1</span><div><b>Safari에서 이 페이지를 열어요</b><p>공유 ${shareIcon}를 누르세요. 공유 버튼이 숨겨져 있으면 페이지 메뉴에서 공유를 찾으세요.</p></div></li><li><span>2</span><div><b>홈 화면에 추가</b><p>공유 목록에서 <strong>홈 화면에 추가</strong>를 선택하세요. <strong>웹 앱으로 열기</strong>가 보이면 켠 뒤 <strong>추가</strong>를 누르세요.</p></div></li><li><span>3</span><div><b>새 hansTrip 아이콘으로 실행</b><p>홈 화면으로 돌아가 초록색 hansTrip 아이콘을 누르면 앱으로 열립니다.</p></div></li></ol><p class="install-ui-help">‘홈 화면에 추가’가 없으면 공유 목록 맨 아래의 ‘동작 편집’에서 추가할 수 있어요. <a href="${APPLE_HELP}" target="_blank" rel="noopener noreferrer">Apple 안내</a></p>`;
}

function androidSteps(){
  return `<ol class="install-ui-steps"><li><span>1</span><div><b>Chrome에서 이 페이지를 열어요</b><p>다른 앱 안에서 보고 있다면 주소를 복사해 Chrome 주소창에 붙여 넣으세요.</p></div></li><li><span>2</span><div><b>오른쪽 위 더보기 ⋮ → 설치</b><p><strong>설치 및 바로가기 만들기 → 설치</strong>를 선택하세요. 버전에 따라 <strong>앱 설치</strong> 또는 <strong>홈 화면에 추가</strong>로 표시됩니다.</p></div></li><li><span>3</span><div><b>설치 확인 후 hansTrip 실행</b><p>브라우저의 확인 창을 완료하고 홈 화면이나 앱 목록에서 hansTrip을 열어주세요.</p></div></li></ol><p class="install-ui-help">설치 메뉴가 없으면 Chrome에서 다시 열어 확인하세요. <a href="${CHROME_HELP}" target="_blank" rel="noopener noreferrer">Google 설치 안내</a></p>`;
}

function installContents(state,options,e=escapeHTML){
  const id=options.id,compact=options.compact,installed=state.standalone||state.installedInSession;
  const badge=state.standalone?'홈 화면 앱 실행 중':state.installedInSession?'설치 완료':state.prompting?'설치 확인 중':state.status==='requested'?'설치 요청됨':state.canPrompt?'바로 설치 가능':state.platform==='ios'?'iPhone·iPad':state.platform==='android'?'Android':'PC·휴대폰';
  const intro=state.standalone?'홈 화면 앱으로 열려 있어요. 다음에도 hansTrip 아이콘을 눌러 바로 시작하세요.':state.installedInSession?'이 브라우저 탭에서는 설치가 완료됐어요. 홈 화면이나 앱 목록의 hansTrip 아이콘으로 열어주세요.':'홈 화면에 hansTrip을 추가하면 오늘 일정과 숙박 바우처를 바로 열 수 있어요.';
  const manualOpen=!installed&&!state.canPrompt&&!state.prompting;
  const browserNotice=state.status==='secure-required'?'설치는 보안 연결(HTTPS)에서 진행해 주세요.':state.inAppBrowser||state.embedded?`지금은 앱 안의 브라우저일 수 있어요. 주소를 복사해 ${state.platform==='ios'?'Safari':'Chrome'}에서 열어주세요.`:state.platform==='ios'&&state.browserLabel!=='Safari'?'아래 단계는 Safari 기준입니다. 주소를 복사해 Safari에서 열면 따라 하기 쉬워요.':'';
  const guide=state.platform==='ios'?iosSteps():state.platform==='android'?androidSteps():`<p class="install-ui-help">PC에서는 Chrome·Edge 주소창의 설치 아이콘이나 브라우저 메뉴를 확인하세요. 휴대폰에서는 이 주소를 열고 아래 순서를 따르면 됩니다.</p><details class="install-ui-device" data-install-device="ios"><summary>iPhone·iPad에 설치하기</summary>${iosSteps()}</details><details class="install-ui-device" data-install-device="android"><summary>Android에 설치하기</summary>${androidSteps()}</details>`;
  const guideLabel=state.platform==='ios'?'Safari에서 홈 화면에 추가':state.platform==='android'?'Android 설치 순서':'PC·휴대폰 설치 방법';
  return `<div class="install-ui-heading"><img src="${e(new URL('./assets/icon-192.png',import.meta.url).href)}" width="46" height="46" alt="" class="install-ui-app-icon"><div><h2 id="install-ui-title-${e(id)}">hansTrip을 홈 화면에</h2><span class="install-ui-badge ${installed?'install-ui-badge-installed':''}">${e(badge)}</span></div></div><p class="install-ui-intro">${e(intro)}</p>${browserNotice?`<p class="install-ui-browser-note">${e(browserNotice)}</p>`:''}${state.status==='requested'?'<p class="install-ui-browser-note">설치가 진행 중일 수 있어요. 완료되면 홈 화면이나 앱 목록에서 hansTrip을 확인하세요.</p>':''}${!installed?`<div class="install-ui-actions">${state.canPrompt||state.prompting?`<button type="button" class="install-ui-button install-ui-button-primary" data-install-action="prompt" ${state.prompting?'disabled':''}>${state.prompting?'설치 창에서 확인 중…':state.platform==='desktop'?'이 컴퓨터에 앱 설치':'hansTrip 앱 설치'}</button>`:`<button type="button" class="install-ui-button install-ui-button-primary" data-install-action="instructions" aria-controls="install-ui-guide-${e(id)}">${state.platform==='ios'?'iPhone 설치 단계 보기':state.platform==='android'?'Android 설치 단계 보기':'설치 방법 보기'}</button>`}<button type="button" class="install-ui-button" data-install-action="copy">앱 주소 복사</button></div><div class="install-ui-copy-field" data-install-copy-field hidden><label>앱 주소 · 길게 눌러 복사<input type="text" readonly value="${e(appURL())}" aria-label="hansTrip 설치 주소"></label></div><details class="install-ui-guide" id="install-ui-guide-${e(id)}" data-install-help data-detail-key="install-ui-guide-${e(id)}" ${manualOpen?'open':''}><summary>${e(guideLabel)}</summary><div class="install-ui-guide-body">${guide}</div></details>`:''}<p class="install-ui-status" data-install-message role="status" aria-live="polite"></p>${!compact?'<p class="install-ui-footnote">앱을 새로 열 때 인터넷 연결이 필요합니다. 여행 알림은 로그인 후 ‘설치·일정 알림’에서 별도로 켤 수 있어요.</p>':''}`;
}

/** ctx only needs esc (optional). No account data or login state is read. */
export function renderInstallCard(ctx={},options={}){
  const e=ctx.esc||escapeHTML,id=String(options.id||'main').replace(/[^a-zA-Z0-9_-]/g,'-');
  const settings={id,compact:!!options.compact};
  return `<section class="install-ui-card ${settings.compact?'install-ui-compact':''}" data-install-card data-install-id="${e(id)}" data-install-compact="${settings.compact?'true':'false'}" aria-labelledby="install-ui-title-${e(id)}">${installContents(getInstallState(),settings,e)}</section>`;
}

/** Bind after inserting card HTML. Returns cleanup; safe to bind each render. */
export function bindInstallCard(container=globalThis.document,{notify}={}){
  if(!container?.addEventListener)return ()=>{};
  bindings.get(container)?.();initPWA();
  let active=true;
  const cards=()=>[...(container.matches?.('[data-install-card]')?[container]:[]),...container.querySelectorAll('[data-install-card]')];
  const find=id=>cards().find(card=>card.dataset.installId===id&&card.isConnected);
  const showMessage=(id,message)=>{const card=find(id);if(card)card.querySelector('[data-install-message]').textContent=message;};
  const update=()=>{
    if(!active)return;
    const state=getInstallState();
    for(const card of cards()){
      if(!card.isConnected)continue;
      const guideOpen=card.querySelector('[data-install-help]')?.open;
      const openedDevices=[...card.querySelectorAll('[data-install-device][open]')].map(node=>node.dataset.installDevice);
      const message=card.querySelector('[data-install-message]')?.textContent||'';
      const copyVisible=card.querySelector('[data-install-copy-field]')?.hidden===false;
      const activeAction=card.contains(document.activeElement)?document.activeElement?.dataset.installAction:null;
      card.innerHTML=installContents(state,{id:card.dataset.installId,compact:card.dataset.installCompact==='true'});
      const guide=card.querySelector('[data-install-help]');if(guide&&guideOpen!==undefined)guide.open=guideOpen;
      for(const node of card.querySelectorAll('[data-install-device]'))node.open=openedDevices.includes(node.dataset.installDevice);
      card.querySelector('[data-install-message]').textContent=message;
      if(copyVisible&&card.querySelector('[data-install-copy-field]'))card.querySelector('[data-install-copy-field]').hidden=false;
      if(activeAction)card.querySelector(`[data-install-action="${activeAction}"]`)?.focus({preventScroll:true});
    }
  };
  const click=async event=>{
    const button=event.target.closest?.('[data-install-action]'),card=button?.closest('[data-install-card]');
    if(!button||!card||!container.contains(card)||event[handledClick])return;
    event[handledClick]=true;
    const id=card.dataset.installId;
    if(button.dataset.installAction==='instructions'){
      const guide=card.querySelector('[data-install-help]');if(guide){guide.open=true;guide.querySelector('summary')?.focus({preventScroll:true});guide.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
      return;
    }
    if(button.dataset.installAction==='copy'){
      try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(appURL());if(active)showMessage(id,'앱 주소를 복사했어요. Safari 또는 Chrome 주소창에 붙여 넣으세요.');}
      catch{if(!active)return;const current=find(id),field=current?.querySelector('[data-install-copy-field]');if(field){field.hidden=false;const input=field.querySelector('input');input.focus();input.select();input.setSelectionRange?.(0,input.value.length);showMessage(id,'주소를 선택했어요. 길게 누르거나 복사 메뉴로 복사해 주세요.');}}
      return;
    }
    if(button.dataset.installAction==='prompt'){
      // No await before installApp(): Android requires the original click.
      const result=await installApp();
      if(active)showMessage(id,result);
      if(active&&typeof notify==='function')notify(result);
    }
  };
  container.addEventListener('click',click);window.addEventListener('hanstrip-install-state',update);
  const cleanup=()=>{if(!active)return;active=false;container.removeEventListener('click',click);window.removeEventListener('hanstrip-install-state',update);if(bindings.get(container)===cleanup)bindings.delete(container);};
  bindings.set(container,cleanup);update();return cleanup;
}
