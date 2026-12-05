import {firebaseConfig,firebaseSdkVersion,tripId,notificationConfig} from './firebase-config.js';
import {initPWA,installApp,isInstalled,platformName,serviceWorkerRegistration} from './pwa.js?v=27.0';
import {buildReminderEvents,initialPreferences,selectedEvents,deliveriesFor,calendarFile,zoneLabel,LEAD_MINUTES} from './reminder-model.js?v=27.0';

let context=null,activeProfile='',preferences=null,ticker=null,unsubscribeMessaging=null,lastChecks='',autoSyncTimer=null,cloudBusy=false;
const PREFIX='hanstrip-reminders-v1:';
const cloudConfigured=!!(firebaseConfig?.apiKey&&firebaseConfig?.projectId&&notificationConfig?.vapidKey&&!notificationConfig.vapidKey.startsWith('YOUR_'));
let ephemeral=new Map(),receiverStarting=null;
function deviceRecord(){try{return JSON.parse(localStorage.getItem('hanstrip-push-receiver')||'null');}catch{return null;}}
function saveDeviceRecord(record){try{localStorage.setItem('hanstrip-push-receiver',JSON.stringify(record));}catch{}}
const key=()=>PREFIX+activeProfile;
function loadPreferences(){
 const base=initialPreferences(context.data);let stored;
 try{stored=JSON.parse(localStorage.getItem(key())||'null');}catch{}
 stored=stored||ephemeral.get(key())||{};
 preferences={...base,...stored};
 if(!LEAD_MINUTES.includes(Number(preferences.leadMinutes)))preferences.leadMinutes=30;
 if(!Array.isArray(preferences.selectedIds))preferences.selectedIds=base.selectedIds;
 preferences.overrides=preferences.overrides&&typeof preferences.overrides==='object'?preferences.overrides:{};
 preferences.seen=preferences.seen&&typeof preferences.seen==='object'?preferences.seen:{};
}
function savePreferences(){
 ephemeral.set(key(),JSON.parse(JSON.stringify(preferences)));
 try{localStorage.setItem(key(),JSON.stringify(preferences));return true;}catch{context.notify('이 브라우저에 알림 설정을 보관하지 못했습니다. 캘린더 파일로 내보내세요.');return false;}
}
export function initNotifications(options){
 context=options;initPWA();refreshNotificationProfile(context.store.getState());
 if(deviceRecord()?.enabled)void restoreForegroundReceiver().catch(()=>{});
 if(!ticker)ticker=setInterval(checkDue,15000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkDue();});
 window.addEventListener('hanstrip-install-state',()=>{if(location.hash.startsWith('#notifications'))context.render();});
}
export function refreshNotificationProfile(state){
 if(!context)return;
 if(activeProfile!==state.profile||!preferences){
  clearTimeout(autoSyncTimer);activeProfile=state.profile;loadPreferences();lastChecks='';
 }
 const checks=JSON.stringify(state.checks);
 if(lastChecks&&checks!==lastChecks&&preferences.remoteEnabled&&state.connection.status==='signed-in'){
  const profile=activeProfile;clearTimeout(autoSyncTimer);autoSyncTimer=setTimeout(()=>{if(profile!==activeProfile)return;void saveCloudSchedule().catch(error=>{if(profile!==activeProfile)return;preferences.remoteError=error.message;savePreferences();context.notify('완료 항목의 푸시 갱신을 확인하세요: '+error.message);});},1200);
 }
 lastChecks=checks;
 if(cloudConfigured&&preferences.remoteEnabled)void restoreForegroundReceiver().catch(()=>{});
}
function selected(){return selectedEvents(context.data,preferences,context.store.getState().checks);}
function checkDue(){
 if(!context||!preferences?.enabled||preferences.remoteEnabled||deviceRecord()?.enabled||document.visibilityState==='hidden')return;
 const now=Date.now();const due=deliveriesFor(selected(),preferences).filter(item=>item.at<=now&&now-item.at<90000&&!preferences.seen[item.id]);
 if(!due.length)return;
 for(const item of due){preferences.seen[item.id]=now;showInApp(item.event.title,item.offset?`${item.offset}분 후 · ${item.event.localTime} ${zoneLabel(item.event.timeZone)} 시각`:`시작 시각 · ${item.event.localTime} ${zoneLabel(item.event.timeZone)} 시각`,item.event.dayIndex);}
 const ids=Object.keys(preferences.seen);if(ids.length>500)preferences.seen=Object.fromEntries(ids.slice(-400).map(id=>[id,preferences.seen[id]]));
 savePreferences();
}
function showInApp(title,body,dayIndex){
 let target=document.getElementById('schedule-alert');
 if(!target){
  target=document.createElement('aside');target.id='schedule-alert';target.className='schedule-alert';target.setAttribute('role','status');target.setAttribute('aria-live','polite');
  const list=document.createElement('div');list.className='schedule-alert-items';
  const close=document.createElement('button');close.textContent='닫기';close.type='button';close.addEventListener('click',()=>target.remove());target.append(list,close);document.body.append(target);
 }
 const list=target.querySelector('.schedule-alert-items'),info=document.createElement('div'),strong=document.createElement('strong'),p=document.createElement('p'),a=document.createElement('a');
 info.className='schedule-alert-item';strong.textContent=title;p.textContent=body;a.textContent='일정 보기';a.href='#day/'+dayIndex;info.append(strong,p,a);list.append(info);
}
function statusText(){
 if(preferences.remoteEnabled)return preferences.remoteError?'휴대폰 알림 등록됨 · 설정 갱신 확인 필요':'휴대폰 알림 등록됨';
 if(deviceRecord()?.enabled)return '이 기기 푸시 등록 기록 있음';
 return preferences.enabled?'앱을 열어 둔 동안 알림 켜짐':'알림 꺼짐';
}
export function renderNotifications(ctx,arg=''){
 if(!preferences)refreshNotificationProfile(context.store.getState());
 const {data,esc,heading,external}=ctx,all=buildReminderEvents(data,preferences.overrides),chosen=new Set(preferences.selectedIds),filtered=Number(arg)?all.filter(e=>e.dayIndex===Number(arg)):all;
 const current=selected(),groups=[...new Set(filtered.map(e=>e.dayId))];
 const installed=isInstalled(),platform=platformName(),signed=ctx.state.connection.status==='signed-in';
 const now=Date.now(),upcoming=deliveriesFor(current,preferences).find(e=>e.at>now);
 return heading('READY ON YOUR PHONE','앱 설치·일정 알림','30분 전과 시작 시각을 기본으로, 필요한 일정만 선택하세요.')+`
 <div class="notification-intro grid"><section class="panel"><div class="mini-heading"><h2>홈 화면에 설치</h2><span class="pill ${installed?'confirmed':'plan'}">${installed?'설치 앱으로 사용 중':'설치 가능'}</span></div><p>홈 화면 아이콘으로 오늘 일정과 숙박 바우처를 바로 엽니다.</p><button class="btn primary" id="install-app">${installed?'설치 상태 확인':'앱 설치하기'}</button><div class="install-instructions"><b>아이폰·아이패드</b><p>Safari에서 공유 → 홈 화면에 추가 → 새 아이콘으로 실행. 앱을 닫은 상태의 알림은 iOS·iPadOS 16.4 이상에서 알림을 허용해야 합니다.</p><b>안드로이드</b><p>Chrome 메뉴에서 앱 설치 또는 홈 화면에 추가를 선택하세요. 브라우저가 설치 버튼을 제공하면 위 버튼으로 진행합니다.</p></div></section>
 <section class="panel"><div class="mini-heading"><h2>현재 알림 상태</h2><span class="pill ${preferences.remoteEnabled?'confirmed':'plan'}">${esc(statusText())}</span></div><p class="notification-status-copy">${cloudConfigured?'등록된 여행 계정으로 연결한 뒤 휴대폰 알림을 켜거나 변경할 수 있습니다.':'현재 Firebase 푸시는 연결 전입니다. 지금은 앱을 열어 둔 동안의 알림과 캘린더 내보내기를 사용할 수 있습니다.'}</p>${preferences.remoteError?`<p class="notice-box">${esc(preferences.remoteError)}</p>`:''}<div class="notification-summary"><b>${current.length}개 선택</b><span>${preferences.leadMinutes}분 전${preferences.atStart?' + 시작 시각':''}</span></div><p class="meta">${upcoming?`다음 알림 대상: ${esc(upcoming.event.dayId.slice(5).replace('-','/')+' '+upcoming.event.title)}`:'앞으로 예정된 선택 알림이 없습니다.'}</p><a class="text-link" href="#settings">Firebase 작업 위치·연결 상태</a></section></div>
 <section class="panel settings-section notification-settings"><h2>언제 알려줄까요?</h2><div class="notification-options"><label>미리 알림<select id="reminder-lead">${LEAD_MINUTES.map(n=>`<option value="${n}" ${Number(preferences.leadMinutes)===n?'selected':''}>${n}분 전</option>`).join('')}</select></label><label class="notification-check"><input type="checkbox" id="reminder-start" ${preferences.atStart?'checked':''}> 시작 시각에도 한 번</label><label class="notification-check"><input type="checkbox" id="reminder-local" ${preferences.enabled?'checked':''}> 앱을 열어 둔 동안 알림</label></div><p class="meta">각 시점에 한 번 알립니다. 시각은 일정 지역 기준이며, 준비 항목에 시간이 없으면 오전 9시를 제안합니다. 아래에서 변경할 수 있습니다.</p><div class="actions"><button class="btn primary" id="enable-push" ${!cloudConfigured?'disabled':''}>휴대폰 알림 켜기·갱신</button>${preferences.remoteEnabled?'<button class="btn" id="disable-push">내 계정 알림 끄기</button>':''}<button class="btn" id="test-notification">화면 알림 테스트</button><button class="btn soft" id="export-calendar">선택 일정 캘린더로 내보내기</button></div>${cloudConfigured&&!signed?'<p class="meta">저장·동기화에서 여행 계정을 연결한 뒤 알림을 켜세요.</p>':''}${platform==='ios'&&!installed?'<p class="meta">아이폰에서는 홈 화면에 설치한 앱 안에서 알림 권한을 요청합니다.</p>':''}<p class="meta">캘린더 파일에는 선택한 일정과 사전·시작 알림이 들어갑니다. 가져온 뒤 휴대폰 캘린더의 알림 설정을 확인하세요. 앱을 새로 열 때 인터넷이 필요합니다.</p></section>
 <section class="panel settings-section"><div class="mini-heading"><h2>알림 받을 일정</h2><span class="pill">${current.length}개 선택</span></div><div class="controls"><label for="reminder-day">일정 날짜</label><select id="reminder-day"><option value="0">전체 일정</option>${data.days.map(d=>`<option value="${d.dayIndex}" ${Number(arg)===d.dayIndex?'selected':''}>${d.date} ${esc(d.title)}</option>`).join('')}</select><button class="btn small" id="reminders-default">기본 선택</button><button class="btn small" id="reminders-clear">선택 해제</button></div><p class="meta">항공·집결과 주요 준비 항목을 기본 선택했습니다. ‘추천 시각’은 예약 확정 시간이 아닙니다. 시각이 없는 자유 관광은 알림 목록에서 제외했습니다.</p><div class="reminder-days">${!groups.length?'<p class="empty">이 날짜에는 시각이 정해진 알림 대상이 없습니다. 하루 일정에서 자유 관광을 확인하세요.</p>':''}${groups.map(date=>{const events=filtered.filter(e=>e.dayId===date),number=events.filter(e=>chosen.has(e.id)&&!(e.checkId&&ctx.state.checks[e.checkId])).length;return `<details class="reminder-day" data-detail-key="reminders-${date}" ${Number(arg)?'open':''}><summary><b>${esc(date.slice(5).replace('-','/'))} · ${zoneLabel(events[0].timeZone)}</b><span>${number} / ${events.length}개 선택</span></summary><div>${events.map(e=>{const done=e.checkId&&ctx.state.checks[e.checkId];return `<div class="reminder-event ${done?'is-done':''}"><label><input type="checkbox" data-reminder-id="${esc(e.id)}" ${chosen.has(e.id)&&!done?'checked':''} ${done?'disabled':''}><span><b>${esc(e.title)}</b><small>${done?'준비 완료 · 알림 제외':`${zoneLabel(e.timeZone)} 현지 · ${e.isSuggested?'추천 시각':'일정 시각'}`}</small></span></label><label class="reminder-time"><span class="sr-only">${esc(e.title)} 알림 기준 시각</span><input type="time" data-reminder-time="${esc(e.id)}" value="${esc(e.localTime)}" ${done?'disabled':''}></label></div>`;}).join('')}</div></details>`;}).join('')}</div></section>
 <details class="panel settings-section section-disclosure" data-detail-key="notification-notes"><summary><h2>알림 동작 안내</h2></summary><div class="disclosure-body"><p>앱을 열어 둔 동안의 알림은 화면이 활성화되어 있을 때 표시됩니다. 앱 종료·잠금 상태의 자동 알림은 Firebase Cloud Messaging과 서버 스케줄러를 연결한 뒤 사용할 수 있습니다.</p><p>서버는 1분 간격으로 발송 시점을 확인합니다. 휴대폰 절전·집중 모드와 네트워크 상태에 따라 수신이 늦어질 수 있습니다. 항공 탑승과 투어 집결은 별도 기기 알람도 함께 확인하세요.</p><div class="actions">${external('iPhone 웹 앱 알림 안내','https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/','text-link')}${external('Firebase 구현 문서','https://github.com/Sangho1978/naju17/blob/main/firebase/README.md','text-link')}</div></div></details>`;
}
async function restoreForegroundReceiver(){
 if(!cloudConfigured||unsubscribeMessaging)return;
 if(receiverStarting)return receiverStarting;
 receiverStarting=(async()=>{
  const base=`https://www.gstatic.com/firebasejs/${firebaseSdkVersion}/`;
  const [appSDK,sdk]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-messaging.js')]);
  if(!(await sdk.isSupported()))return;
  if(!deviceRecord()?.enabled&&!preferences?.remoteEnabled)return;
  const app=appSDK.getApps().find(a=>a.name==='hanstrip')||appSDK.initializeApp(firebaseConfig,'hanstrip');
  unsubscribeMessaging=sdk.onMessage(sdk.getMessaging(app),payload=>{const data=payload.data||{};showInApp(payload.notification?.title||'여행 일정 알림',payload.notification?.body||'',Number(data.dayIndex)||1);});
 })().finally(()=>{receiverStarting=null;});return receiverStarting;
}
async function callable(name,payload){
 const profile=activeProfile,uid=context.store.getState().connection.uid,app=context.store.getCloudApp(),sdk=await import(`https://www.gstatic.com/firebasejs/${firebaseSdkVersion}/firebase-functions.js`);
 if(profile!==activeProfile||uid!==context.store.getState().connection.uid)throw Error('계정이 바뀌었습니다. 다시 확인하세요.');
 const result=await sdk.httpsCallable(sdk.getFunctions(app,notificationConfig.functionsRegion||'asia-northeast3'),name)({tripId,...payload});return result.data;
}
function schedulePayload(enabled=true){return {enabled,leadMinutes:Number(preferences.leadMinutes),atStart:!!preferences.atStart,events:selected().map(({id,title,dayId,startsAt,timeZone,isSuggested,dayIndex})=>({id,title,dayId,startsAt,timeZone,isSuggested,dayIndex}))};}
async function saveCloudSchedule(){
 if(!cloudConfigured||!preferences.remoteEnabled)return;
 const profile=activeProfile,result=await callable('saveReminderSettings',schedulePayload(true));
 if(profile!==activeProfile)return;
 preferences.remoteRevision=result.revision;preferences.remoteError=null;savePreferences();return result;
}
async function enablePush(){
 if(!cloudConfigured)throw Error('Firebase 푸시는 연결 전입니다. 캘린더 내보내기를 이용할 수 있습니다.');
 context.store.getCloudApp();
 if(platformName()==='ios'&&!isInstalled())throw Error('홈 화면에 추가한 hansTrip 앱으로 열어주세요.');
 if(!('Notification' in window))throw Error('이 브라우저는 알림 권한을 지원하지 않습니다.');
 const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();
 if(permission!=='granted')throw Error('브라우저·휴대폰 설정에서 hansTrip 알림을 허용해야 합니다.');
 const profile=activeProfile,registration=await serviceWorkerRegistration(),sdk=await import(`https://www.gstatic.com/firebasejs/${firebaseSdkVersion}/firebase-messaging.js`);
 if(!(await sdk.isSupported()))throw Error('현재 브라우저에서는 Firebase 푸시를 사용할 수 없습니다.');
 const app=context.store.getCloudApp(),messaging=sdk.getMessaging(app),token=await sdk.getToken(messaging,{vapidKey:notificationConfig.vapidKey,serviceWorkerRegistration:registration});
 if(profile!==activeProfile)throw Error('계정이 바뀌었습니다. 다시 확인하세요.');
 let deviceId;try{deviceId=localStorage.getItem('hanstrip-push-device-id');}catch{}if(!deviceId){deviceId=crypto.randomUUID();try{localStorage.setItem('hanstrip-push-device-id',deviceId);}catch{}}
 const registered=await callable('registerPushDevice',{token,deviceId,platform:platformName(),label:'hansTrip '+platformName()});
 if(profile!==activeProfile)throw Error('계정이 바뀌었습니다. 다시 확인하세요.');
 preferences.deviceKey=registered.deviceKey;savePreferences();
 const result=await callable('saveReminderSettings',schedulePayload(true));
 if(profile!==activeProfile)return;
 preferences.remoteEnabled=true;preferences.remoteRevision=result.revision;preferences.remoteError=null;savePreferences();
 saveDeviceRecord({enabled:true,deviceKey:registered.deviceKey,uid:context.store.getState().connection.uid});
 await restoreForegroundReceiver();
 context.notify(`${result.eventCount}개 일정의 휴대폰 알림을 등록했습니다.`);
}
async function disablePush(){
 const profile=activeProfile,deviceKey=preferences.deviceKey,payload=schedulePayload(false);
 await callable('saveReminderSettings',payload);
 if(profile!==activeProfile)throw Error('이전 계정의 알림 중지 요청을 처리했습니다. 현재 계정 상태는 다시 확인하세요.');
 if(deviceKey)await callable('unregisterPushDevice',{deviceKey});
 if(profile!==activeProfile)return;
 preferences.remoteEnabled=false;preferences.deviceKey=null;preferences.remoteError=null;savePreferences();
 if(!deviceRecord()?.deviceKey||deviceRecord().deviceKey===deviceKey)saveDeviceRecord({enabled:false});
 if(unsubscribeMessaging){unsubscribeMessaging();unsubscribeMessaging=null;}
 context.notify('내 계정의 휴대폰 푸시 알림을 껐습니다.');
}
function updateLocal(mutator){mutator();savePreferences();if(preferences.remoteEnabled){preferences.remoteError='변경한 설정을 휴대폰 알림에 갱신하세요.';savePreferences();}context.render();checkDue();}
export function bindNotifications(ctx,arg=''){
 const on=(id,type,handler)=>document.getElementById(id)?.addEventListener(type,handler);
 on('install-app','click',async()=>context.notify(await installApp()));
 on('reminder-day','change',e=>{location.hash='notifications/'+e.target.value;});
 on('reminder-lead','change',e=>updateLocal(()=>{preferences.leadMinutes=Number(e.target.value);}));
 on('reminder-start','change',e=>updateLocal(()=>{preferences.atStart=e.target.checked;}));
 on('reminder-local','change',e=>updateLocal(()=>{preferences.enabled=e.target.checked;}));
 for(const box of document.querySelectorAll('[data-reminder-id]'))box.addEventListener('change',()=>updateLocal(()=>{const ids=new Set(preferences.selectedIds);box.checked?ids.add(box.dataset.reminderId):ids.delete(box.dataset.reminderId);preferences.selectedIds=[...ids];}));
 for(const field of document.querySelectorAll('[data-reminder-time]'))field.addEventListener('change',()=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(field.value)){context.notify('알림 시각을 선택하세요.');return;}updateLocal(()=>{preferences.overrides[field.dataset.reminderTime]=field.value;});});
 on('reminders-default','click',()=>updateLocal(()=>{preferences.selectedIds=initialPreferences(context.data).selectedIds;}));
 on('reminders-clear','click',()=>updateLocal(()=>{preferences.selectedIds=[];}));
 on('test-notification','click',()=>showInApp('여행 알림 테스트',`${preferences.leadMinutes}분 전과 시작 시각의 알림을 이 화면에서 확인합니다.`,Number(arg)||1));
 on('export-calendar','click',()=>{
  const events=selected();if(!events.length){context.notify('알림 받을 일정을 먼저 선택하세요.');return;}
  const blob=new Blob([calendarFile(events,preferences)],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='hansTrip-travel-alerts-2026.ics';link.click();setTimeout(()=>URL.revokeObjectURL(url),10000);context.notify('선택 일정과 알림이 포함된 캘린더 파일을 내려받았습니다. 휴대폰 캘린더에서 가져오세요.');
 });
 for(const [id,action] of [['enable-push',enablePush],['disable-push',disablePush]])on(id,'click',async e=>{
  if(cloudBusy)return;cloudBusy=true;e.currentTarget.disabled=true;
  try{await action();}catch(error){context.notify(error.message||'알림 설정을 처리하지 못했습니다.');}finally{cloudBusy=false;context.render();}
 });
}
