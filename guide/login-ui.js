import {renderInstallCard,bindInstallCard} from './install-ui.js?v=28.0';

const members=['한상호','정형모','류준호'];
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function renderLoginPage({error='',legacyCount=0}={}){
 return `<div class="login-root" id="main-content">
 <header class="login-header"><a class="login-brand" href="../"><img src="./assets/icon-192.png" alt="">hansTrip<span>우리의 여행 수첩</span></a><nav class="login-header-actions" aria-label="로그인 전 메뉴"><a class="login-install-link" href="#install">앱 설치</a><a class="login-entry-link" href="../">여행 입구</a></nav></header>
 <div class="login-layout"><section class="login-story" aria-label="뉴질랜드 남섬 여행"><img class="login-landscape" src="./assets/mount-cook.jpg" alt="후커밸리 산책로와 아오라키 마운트쿡의 설산"><div class="login-story-content"><span class="login-eyebrow">NEW ZEALAND · SOUTH ISLAND</span><h1>함께 떠나는 여행,<br>오늘부터 차근차근.</h1><p>오늘 일정부터 숙박 바우처까지.<br>내 이름으로 여행의 기록을 이어가세요.</p><div class="login-trip-meta"><span>2026.12.13 — 12.31</span><span>성인 3명 · Maui River</span></div></div><a class="login-photo-credit" href="https://commons.wikimedia.org/wiki/File:Hooker_Valley_Track,_Mount_Cook,_New_Zealand.jpg" target="_blank" rel="noopener noreferrer">사진 Bonito Coquito · CC BY-SA 4.0</a></section>
 <div class="login-right"><section class="login-card" aria-labelledby="login-title"><span class="login-kicker">WELCOME BACK</span><h2 id="login-title">여행 수첩 로그인</h2><p class="login-intro">이름과 전화번호 뒤 4자리를 입력하세요.</p>
 <form id="device-login-form" novalidate><div class="login-field"><label for="login-name">이름</label><input id="login-name" name="name" type="text" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="30" required placeholder="이름을 입력하세요"><div class="login-members" aria-label="일행 이름 빠른 선택">${members.map(name=>`<button type="button" data-login-name="${escape(name)}">${escape(name)}</button>`).join('')}</div></div>
 <div class="login-field"><label for="login-pin">전화번호 뒤 4자리</label><div class="login-password"><input id="login-pin" name="pin" type="password" autocomplete="current-password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" minlength="4" required placeholder="숫자 4자리" aria-describedby="login-device-note"><button type="button" id="login-show-pin" aria-label="비밀번호 보기" aria-pressed="false">보기</button></div></div>
 <div id="login-enrollment" class="login-enrollment" hidden><p class="login-enrollment-title">이 기기에서는 처음이시네요.</p><p>전화번호 뒤 4자리를 한 번 등록하면 다음부터 같은 번호로 로그인할 수 있습니다.</p><div class="login-field"><label for="login-pin-confirm">뒤 4자리 다시 입력</label><input id="login-pin-confirm" name="confirmation" type="password" autocomplete="new-password" inputmode="numeric" pattern="[0-9]{4}" minlength="4" maxlength="4" placeholder="같은 숫자 4자리"></div>${legacyCount?`<label class="login-choice login-legacy"><input type="checkbox" name="carryLegacy"><span>이 기기의 기존 기록 ${legacyCount}개 가져오기<small>체크·메모·후보·추가 경비를 복사합니다. 기존 기록과 파일 원본은 그대로 보관됩니다.</small></span></label>`:''}</div>
 <label class="login-choice login-remember"><input type="checkbox" name="remember" checked><span>이 기기에서 로그인 유지<small>함께 쓰는 기기에서는 선택을 해제하세요.</small></span></label>
 <p id="login-error" class="login-error" role="alert" ${error?'':'hidden'}>${escape(error)}</p><button class="login-submit" type="submit">로그인</button></form>
 <p class="login-device-note" id="login-device-note">이 기기의 기록을 이름별로 구분하는 간편 로그인입니다. 처음 접속할 때 한 번 등록합니다.</p>
 <details class="login-help"><summary>다른 휴대폰에서도 사용할 수 있나요?</summary><p>새 기기에서도 이름과 전화번호 뒤 4자리를 등록해 사용할 수 있습니다. 현재 기록은 기기별로 저장되며, 저장·백업에서 내보내고 가져올 수 있습니다. 전화번호의 실제 소유 여부를 확인하는 회원 인증은 아직 연결되지 않았습니다.</p></details></section>
 ${renderInstallCard({esc:escape},{id:'login',compact:true})}</div></div>
 <footer class="login-footer"><span>오늘 일정 · 날씨 · 환율 · 숙박 바우처</span><a href="../legacy.html">기존 전체 자료</a><span>공개 여행 자료는 기존 열람 범위를 유지합니다.</span></footer></div>`;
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
  submit.textContent=register?'등록하고 여행 시작':'로그인';
  pin.autocomplete=register?'new-password':'current-password';
  for(const button of form.querySelectorAll('[data-login-name]'))button.setAttribute('aria-pressed',String(button.dataset.loginName===normalized));
  return register;
 };
 const nameChanged=()=>{setError('');mode();};
 on(name,'input',nameChanged);on(name,'change',nameChanged);
 for(const button of form.querySelectorAll('[data-login-name]'))on(button,'click',()=>{if(busy)return;name.value=button.dataset.loginName;nameChanged();pin.focus();});
 on(form.querySelector('#login-show-pin'),'click',e=>{const showing=pin.type==='password';pin.type=showing?'text':'password';e.currentTarget.textContent=showing?'숨기기':'보기';e.currentTarget.setAttribute('aria-label',showing?'비밀번호 숨기기':'비밀번호 보기');e.currentTarget.setAttribute('aria-pressed',String(showing));});
 const handle=async event=>{
  event.preventDefault();if(busy)return;
  const registering=mode(),normalized=String(name.value).normalize('NFC').replace(/\s+/g,'');
  if(registering===null)return;
  if(!members.includes(normalized)){setError('일행 이름을 선택하거나 정확히 입력해 주세요.');name.focus();return;}
  if(!/^[0-9]{4}$/.test(pin.value)){setError('전화번호 뒤 4자리를 숫자로 입력해 주세요.');pin.focus();return;}
  if(registering&&confirmation.value!==pin.value){setError('입력한 두 번호가 다릅니다. 같은 숫자 4자리를 입력해 주세요.');confirmation.focus();return;}
  const payload={name:normalized,pin:pin.value,confirmation:confirmation.value,remember:form.elements.remember.checked};
  const carryLegacy=registering&&!!form.elements.carryLegacy?.checked;
  busy=true;setError('');for(const field of form.elements)field.disabled=true;submit.textContent='여행 수첩을 여는 중…';
  try{await onSubmit({registering,credentials:payload,carryLegacy});}
  catch(e){if(form.isConnected){setError(e.message||'로그인을 마치지 못했습니다. 다시 시도해 주세요.');pin.value='';confirmation.value='';}}
  finally{payload.pin='';payload.confirmation='';busy=false;if(form.isConnected){for(const field of form.elements)field.disabled=false;mode();}}
 };
 on(form,'submit',handle);mode();
 const cleanupInstall=bindInstallCard(container,{notify});
 return ()=>{events.abort();cleanupInstall?.();};
}
