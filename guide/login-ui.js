import {JOURNAL_URL} from './journal-link.js?v=31.0';
import {renderInstallCard,bindInstallCard} from './install-ui.js?v=28.0';

const members=['한상호','정형모','류준호'];
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function renderLoginPage({error='',legacyCount=0}={}){
 return `<div class="login-root" id="main-content">
 <header class="login-header"><a class="login-brand" href="#home"><img src="./assets/icon-192.png" alt="">hansTrip<span>NEW ZEALAND</span></a><a class="login-install-link" href="#install" data-login-install>앱 설치</a></header>
 <div class="login-layout"><section class="login-story" aria-label="뉴질랜드 남섬 여행"><img class="login-landscape" src="./assets/mount-cook.jpg" alt="후커밸리 산책로와 아오라키 마운트쿡의 설산"><div class="login-story-content"><span class="login-eyebrow">SOUTH ISLAND ROAD TRIP</span><h1>우리의<br> 남섬 여행</h1><div class="login-trip-meta"><span>2026.12.13 — 12.31</span><span>Maui River · 3명</span></div></div><a class="login-photo-credit" href="https://commons.wikimedia.org/wiki/File:Hooker_Valley_Track,_Mount_Cook,_New_Zealand.jpg" target="_blank" rel="noopener noreferrer">사진 Bonito Coquito · CC BY-SA 4.0</a></section>
 <div class="login-right"><section class="login-card" aria-labelledby="login-title"><span class="login-kicker">SIGN IN</span><h2 id="login-title">여행 수첩 로그인</h2>
 <form id="device-login-form" novalidate><div class="login-field"><label for="login-name">이름</label><input id="login-name" name="name" type="text" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="30" required placeholder="이름"></div>
 <div class="login-field"><label for="login-pin">비밀번호</label><div class="login-password"><input id="login-pin" name="pin" type="password" autocomplete="current-password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" minlength="4" required placeholder="비밀번호"><button type="button" id="login-show-pin" aria-label="비밀번호 보기" aria-pressed="false">보기</button></div></div>
 <div id="login-enrollment" class="login-enrollment" hidden><div class="login-field"><label for="login-pin-confirm">비밀번호 확인</label><input id="login-pin-confirm" name="confirmation" type="password" autocomplete="new-password" inputmode="numeric" pattern="[0-9]{4}" minlength="4" maxlength="4" placeholder="비밀번호 확인"></div>${legacyCount?`<label class="login-choice login-legacy"><input type="checkbox" name="carryLegacy"><span>이전 기록 ${legacyCount}개 가져오기</span></label>`:''}</div>
 <label class="login-choice login-remember"><input type="checkbox" name="remember" checked><span>로그인 유지</span></label>
 <p id="login-error" class="login-error" role="alert" ${error?'':'hidden'}>${escape(error)}</p><button class="login-submit" type="submit">로그인</button></form></section>
 <details class="login-install-disclosure" data-login-install-panel><summary><span>앱 설치</span><small>iPhone · Android</small></summary>${renderInstallCard({esc:escape},{id:'login',compact:true})}</details></div></div>
 <footer class="login-footer"><span>2026 NEW ZEALAND</span><a class="login-journal-link" href="${JOURNAL_URL}" target="_blank" rel="noopener noreferrer">공개 여행일지</a><span>hansTrip</span></footer></div>`;
}

export function bindLoginPage({container=document,auth,onSubmit,notify}={}){
 const form=container.querySelector('#device-login-form');
 if(!form)return ()=>{};
 const name=form.elements.name,pin=form.elements.pin,confirmation=form.elements.confirmation;
 const enrollment=form.querySelector('#login-enrollment'),submit=form.querySelector('.login-submit'),error=form.querySelector('#login-error');
 const events=new AbortController();
 const on=(element,event,handler)=>element.addEventListener(event,handler,{signal:events.signal});
 let busy=false;
 const setError=message=>{error.textContent=message;error.hidden=!message;};
 const mode=()=>{
  if(busy)return;
  const normalized=String(name.value).normalize('NFC').replace(/\s+/g,'');
  let existing=null;
  try{existing=auth.findDeviceAccount(normalized);}catch(e){setError(e.message);enrollment.hidden=true;confirmation.disabled=true;submit.textContent='로그인';return null;}
  const register=members.includes(normalized)&&!existing;
  enrollment.hidden=!register;confirmation.required=register;confirmation.disabled=!register;
  if(!register){confirmation.value='';if(form.elements.carryLegacy)form.elements.carryLegacy.checked=false;}
  submit.textContent=register?'등록 후 로그인':'로그인';
  pin.autocomplete=register?'new-password':'current-password';
  return register;
 };
 const nameChanged=()=>{setError('');mode();};
 on(name,'input',nameChanged);on(name,'change',nameChanged);
 on(form.querySelector('#login-show-pin'),'click',e=>{const showing=pin.type==='password';pin.type=showing?'text':'password';e.currentTarget.textContent=showing?'숨기기':'보기';e.currentTarget.setAttribute('aria-label',showing?'비밀번호 숨기기':'비밀번호 보기');e.currentTarget.setAttribute('aria-pressed',String(showing));});
 const handle=async event=>{
  event.preventDefault();if(busy)return;
  const registering=mode(),normalized=String(name.value).normalize('NFC').replace(/\s+/g,'');
  if(registering===null)return;
  if(!members.includes(normalized)){setError('이름과 비밀번호를 확인해 주세요.');name.focus();return;}
  if(!/^[0-9]{4}$/.test(pin.value)){setError('비밀번호를 확인해 주세요.');pin.focus();return;}
  if(registering&&confirmation.value!==pin.value){setError('비밀번호가 일치하지 않습니다.');confirmation.focus();return;}
  const payload={name:normalized,pin:pin.value,confirmation:confirmation.value,remember:form.elements.remember.checked};
  const carryLegacy=registering&&!!form.elements.carryLegacy?.checked;
  busy=true;setError('');for(const field of form.elements)field.disabled=true;submit.textContent='여행 수첩을 여는 중…';
  try{await onSubmit({registering,credentials:payload,carryLegacy});}
  catch(e){if(form.isConnected){setError(e.code==='invalid-credentials'?'이름과 비밀번호를 확인해 주세요.':String(e.message||'로그인을 마치지 못했습니다. 다시 시도해 주세요.').replace(/PIN/g,'비밀번호'));pin.value='';confirmation.value='';}}
  finally{payload.pin='';payload.confirmation='';busy=false;if(form.isConnected){for(const field of form.elements)field.disabled=false;mode();}}
 };
 on(form,'submit',handle);mode();
 const cleanupInstall=bindInstallCard(container,{notify});
 const installPanel=container.querySelector('[data-login-install-panel]');
 const openInstall=()=>{if(installPanel){installPanel.open=true;installPanel.scrollIntoView({block:'nearest',behavior:globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?'auto':'smooth'});}};
 for(const link of container.querySelectorAll('[data-login-install]'))on(link,'click',openInstall);
 if(globalThis.location?.hash==='#install'&&installPanel)installPanel.open=true;
 return ()=>{events.abort();cleanupInstall?.();};
}
