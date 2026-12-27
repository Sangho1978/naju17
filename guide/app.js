import {cyclingEntry,renderCyclingGuide,mountCyclingGuide} from './wanaka-cycling.js?v=48.6';
import {renderDayRecommendations,renderRecommendations,recCategory,recLabel} from './trip-recommendations.js?v=50.1';
import {applyCoastalGuide,coastalGuide} from './coastal-guide.js?v=49.0';
import {applyHolidayPlan,holidayInfo,holidayPhoto,holidayGallery,remainingHTML,mountRemaining,finaleHTML,mountFinale} from './north-holiday.js?v=50.9';
let cleanupRemaining;
import {routeOverview} from './route-overview.js?v=50.0';
import {editorial,category} from './day-editorial.js?v=49.0';
import {localGuide,northGuide,placeDetails} from './local-guide.js?v=48.7';
import {routeData} from './simple-route.js?v=48.8';
let baseTripData;const routeChoice=2;
import {JOURNAL_URL} from './journal-link.js?v=31.0';
import * as store from './storage.js?v=48.2';
import {legacyReturnDestination} from './entry-routing.js?v=30.0';
import {firebaseConfig,cloudDeployment} from './firebase-config.js?v=29.0';
import {cloudStatusLabel,renderCloudConnection,renderBackendInfo} from './cloud-ui.js?v=30.0';
import {renderDashboard,hydrateDashboard,cleanupDashboard,dashboardSelection} from './dashboard.js?v=48.8';
import {renderStays,renderStayDetail,buildStayEntries} from './stays-ui.js?v=27.0';
import {initNotifications,renderNotifications,bindNotifications,refreshNotificationProfile} from './notifications.js?v=29.0';
import * as deviceAuth from './device-auth.js?v=28.0';
import {renderLoginPage,bindLoginPage} from './login-ui.js?v=31.0';
import {initPWA} from './pwa.js?v=28.0';
import {renderDayWeather,hydrateDayWeather} from './weather-ui.js?v=32.0';
import {renderPreparation,bindPreparation} from './prep-ui.js?v=48.0';
import {mealRowFor,MEALS} from './meal-planner.js?v=47.9';
import {renderMarkets,renderGolf,renderDaySupplies,renderDayGolf,roadMapTabs,bindRoadbook} from './roadbook-ui.js?v=49.0';
import {applyRoadbookTripUpdates,applyQueenstownWeatherPlan,applyWanakaTransitPlan} from './roadbook-trip-updates.js?v=48.7';
import {expenseDate,buildExpenseRecord,calculateSettlement,calculatePayerSpending} from './expense-model.js?v=50.7';
import {verifiedNzReceipts,isPriorNzReceipt,isSupersededNzReceipt,verifiedNzLedgerDetails,nzStatementAudit} from './nz-receipts.js?v=51.0';

const app=document.getElementById('app');
const postLoginDestination=legacyReturnDestination(location.href,location.search);
function continueAfterLogin(){
  if(!postLoginDestination||!authSession||authTransition)return false;
  location.replace(postLoginDestination);return true;
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=v=>{try{const u=new URL(v,location.href);return ['https:','http:','blob:'].includes(u.protocol)?u.href:'#';}catch{return '#';}};
const fmt=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:2});
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const short=iso=>iso.slice(5).replace('-','/');
const external=(label,url,cls='btn small')=>`<a class="${cls}" href="${esc(safeURL(url))}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const mapURL=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const ICONS={recommendations:'<path d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.2-5.5-3-5.5 3 1.1-6.2L3 9.5l6.3-.9Z"/>',journal:'<path d="M4 6h4l2-3h4l2 3h4v15H4Z"/><circle cx="12" cy="13" r="4"/>',notifications:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M9 21h6"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',days:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16M8 14h3m2 0h3M8 17h3"/>',stays:'<path d="m2 20 10-17 10 17ZM12 3v17M8 20l4-7 4 7"/>',tours:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6Z"/>',map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/>',budget:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10V5l14-2v3m0 8h4v4h-4Z"/>',docs:'<path d="M6 3h9l4 4v14H6ZM14 3v5h5M9 12h7m-7 4h7"/>',checks:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/>',food:'<path d="M5 3v7m3-7v7m-6-7v7q3 5 6 0M5 14v7m12-18v18m0-18c-5 3-5 9 0 9"/>',more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',settings:'<path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.5 5.5l2 2m9 9 2 2m0-13-2 2m-9 9-2 2"/><circle cx="12" cy="12" r="5"/>',cloud:'<path d="M6 18a5 5 0 1 1 1-10 6 6 0 0 1 12 2 4 4 0 0 1-1 8Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>'};
const icon=k=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${ICONS[k]||ICONS.info}</svg>`;
const navItems=[['remaining','남은 여행'],['days','하루 일정'],['home','오늘 홈'],['recommendations','추천'],['stays','전체 숙박'],['map','여행 지도'],['tours','관광·체험'],['budget','여행 경비'],['more','자료·준비']];
let data,state,urls=[],noticeTimer,currentPage='home';
let noteRevision=0,expenseSaving=false,storeRenderTimer,needsStoreRender=false,lastRenderedState='';
const pendingNotes=new Map(),noteSaves=new Map();
const expenseDrafts=new Map();
const disclosureState=new Map();
let lastRenderedRoute='';
let authSession=null,authTransition=false,authWork=Promise.resolve(),authEpoch=0;
let cleanupCycling,cleanupLogin,cleanupInstall,cleanupDayWeather,cleanupPreparation,cleanupRoadbook,lastLoginError='',legacySnapshot=null,legacyAttachments=[],legacyCount=0;
const uiContext=()=>{const profile=state?.profile;return {data,state,saveMeal:(id,value)=>store.setNote(id,value,{expectedProfile:profile}),readNote:id=>noteValue(id),saveShopping:async(id,value)=>{await flushPendingNotes();return store.setNote(id,value,{expectedProfile:profile});},refreshShopping:()=>{const r=route();if(!authTransition&&store.getState().profile===profile&&r.page==='checks'&&r.arg==='shopping')render();},notify,esc,external,icon,badge,chosenCamp,campGroup,sleepOf,docsFor,docRows,heading,panel,checkRows,short,fmt,mapURL,campCard,sources,stayEntryFor:d=>buildStayEntries(uiContext()).find(entry=>entry.days.some(x=>x.id===d.id))};};
const legacyCampNames={
  'tekapo-1':'Lake McGregor Campervan Site','tekapo-2':'Lakes Edge Holiday Park','tekapo-3':'Fairlie Holiday Park',
  'wanaka-1':'Tasman Holiday Parks – Wānaka (구 Wanaka TOP 10)','wanaka-2':'Hampshire Holiday Parks – Wānaka','wanaka-3':'Sundale Holiday Park & Retreat — Wānaka',
  'haast-1':'Haast River Motels & Holiday Park','haast-2':'Haast Lodge Backpackers & Motor Park','haast-3':'Pleasant Flat Campsite (DOC)',
  'franz-josef-1':'Rainforest Retreat – Holiday Park','franz-josef-2':'Franz Josef TOP 10 Holiday Park','franz-josef-3':'Orange Sheep Campervan Park',
  'punakaiki-1':'Punakaiki Beach Camp','punakaiki-2':'Greymouth Seaside TOP 10 Holiday Park','punakaiki-3':'Coast Road Holiday Park',
  'arthurs-pass-1':'Jacksons Retreat Alpine Holiday Park','arthurs-pass-2':'Klondyke Corner Campsite (DOC)','arthurs-pass-3':'Avalanche Creek Shelter Campsite (DOC)',
  'christchurch-1':'North South Holiday Park','christchurch-2':'Tasman Holiday Parks – Christchurch','christchurch-3':'Christchurch Spencer Beach TOP 10 Holiday Park'
};
const defaultCampIds={wanaka:'wanaka-hampshire-wanaka','arthurs-pass':'arthurs-pass-klondyke-corner'};
const asciiSlug=name=>String(name).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const noteKey=(profile,id)=>profile+'\u0000'+id;
const noteValue=id=>pendingNotes.get(noteKey(state.profile,id))?.value??state.notes[id]??'';
function queueNote(element,debounce=true){
  const profile=element.dataset.noteProfile||store.getState().profile,id=element.dataset.note;
  const key=noteKey(profile,id),old=pendingNotes.get(key);
  if(old)clearTimeout(old.timer);
  const record={id,profile,value:element.value,revision:++noteRevision,timer:null};
  if(!old&&record.value===(store.getState().profile===profile?store.getState().notes[id]||'':undefined))return key;
  pendingNotes.set(key,record);
  const form=element.closest('form');if(form)form.dataset.dirty='true';
  if(debounce)record.timer=setTimeout(()=>flushNote(key).catch(error=>notify(error.message)),500);
  return key;
}
function flushNote(key){
  if(noteSaves.has(key))return noteSaves.get(key);
  if(!pendingNotes.has(key))return Promise.resolve();
  const task=(async()=>{
    while(pendingNotes.has(key)){
      const record=pendingNotes.get(key);clearTimeout(record.timer);
      await store.setNote(record.id,record.value,{expectedProfile:record.profile});
      if(pendingNotes.get(key)?.revision===record.revision)pendingNotes.delete(key);
      if(!pendingNotes.has(key))for(const element of app.querySelectorAll('textarea[data-note]')){
        if(element.dataset.note===record.id&&element.dataset.noteProfile===record.profile&&element.value===record.value){const form=element.closest('form');if(form)delete form.dataset.dirty;}
      }
    }
  })().finally(()=>{noteSaves.delete(key);scheduleStoreRender();});
  noteSaves.set(key,task);return task;
}
async function flushPendingNotes(){
  const profile=store.getState().profile;
  await Promise.all([...pendingNotes.entries()].filter(([,record])=>record.profile===profile).map(([key])=>flushNote(key)));
}
function viewFingerprint(value){return JSON.stringify({profile:value.profile,checks:value.checks,notes:value.notes,camps:value.camps,expenses:value.expenses,persistent:value.persistent,connection:value.connection,cloudPreparation:value.cloudPreparation});}
function isEditing(){
  const active=document.activeElement;
  return expenseSaving||[...pendingNotes.values()].some(x=>x.profile===state.profile)||
    !!app.querySelector('form[data-dirty="true"]')||
    (active&&app.contains(active)&&active.matches('textarea,select,input:not([type="checkbox"]):not([type="file"]):not([type="submit"]):not([type="button"]),[contenteditable="true"]'));
}
function scheduleStoreRender(){
  if(!data||!authSession||authTransition)return;
  needsStoreRender=needsStoreRender||viewFingerprint(store.getState())!==lastRenderedState;
  if(!needsStoreRender)return;
  clearTimeout(storeRenderTimer);
  storeRenderTimer=setTimeout(()=>{updateStatus();if(needsStoreRender&&!isEditing())render();},0);
}
function storeChanged(){updateStatus();scheduleStoreRender();}
function releaseView(){
  cleanupRemaining?.();cleanupRemaining=null;
  cleanupCycling?.();cleanupCycling=null;
  cleanupPreparation?.();cleanupPreparation=null;cleanupRoadbook?.();cleanupRoadbook=null;
  cleanupLogin?.();cleanupLogin=null;cleanupInstall?.();cleanupInstall=null;
  cleanupDashboard();cleanupDayWeather?.();cleanupDayWeather=null;clearTimeout(storeRenderTimer);needsStoreRender=false;
  urls.forEach(u=>URL.revokeObjectURL(u));urls=[];
}
function captureExpenseDraft(){
  const form=app.querySelector('#expense-form[data-dirty="true"]');
  if(form&&!expenseSaving)expenseDrafts.set(store.getState().profile,Object.fromEntries(new FormData(form)));
}
function restoreExpenseDraft(){
  const form=app.querySelector('#expense-form'),draft=expenseDrafts.get(state.profile);
  if(!form||!draft)return;
  for(const [key,value] of Object.entries(draft))if(form.elements.namedItem(key))form.elements.namedItem(key).value=value;
  form.dataset.dirty='true';
  const entry=app.querySelector('#expense-entry');if(entry)entry.open=true;
}
function renderLocked(){
  document.body.classList.add('is-locked');
  document.getElementById('schedule-alert')?.remove();
  if(!authTransition&&app.querySelector('#device-login-form'))return;
  releaseView();
  document.title=(authTransition?'여행 수첩 준비':'로그인')+' · snuTrip';
  if(authTransition){app.innerHTML='<section class="auth-loading" id="main-content" role="status"><img class="loading-mark" src="./assets/icon-192.png" alt=""><h1>내 여행 수첩을 여는 중</h1></section>';return;}
  app.innerHTML=renderLoginPage({error:lastLoginError,legacyCount});
  cleanupLogin=bindLoginPage({container:app,auth:deviceAuth,notify,onSubmit:async({registering,credentials,carryLegacy})=>{
    history.replaceState(null,'','#home');
    const next=await (registering?deviceAuth.registerDeviceAccount(credentials):deviceAuth.signInDeviceAccount(credentials));
    await authWork;
    if(!authSession||authSession.id!==next.id)throw Error('로그인을 마치지 못했습니다. 다시 시도해 주세요.');
    if(registering&&carryLegacy&&legacySnapshot){
      try{await store.importData(legacySnapshot);notify('기존 기기 기록을 내 수첩에 복사했습니다.');}
      catch(error){notify('로그인했습니다. 기존 기록은 저장·백업에서 다시 가져올 수 있습니다. '+error.message);}
    }
    if(continueAfterLogin())return;
    render();window.scrollTo(0,0);
  }});
  if(location.hash==='#install')requestAnimationFrame(()=>app.querySelector('[data-install-card]')?.scrollIntoView({block:'start'}));
}
function queueAuthSession(next){
  const epoch=++authEpoch;
  store.cancelPendingCloudConnection();
  captureExpenseDraft();
  authTransition=true;authSession=null;renderLocked();
  const task=authWork.catch(()=>{}).then(async()=>{
    await flushPendingNotes();
    if(epoch!==authEpoch)return;
    await store.disconnectCloud();
    if(epoch!==authEpoch)return;
    if(next)await store.activateDeviceProfile(next.id);
    if(epoch!==authEpoch)return;
    authSession=next;authTransition=false;lastLoginError='';
    disclosureState.clear();lastRenderedRoute='';lastRenderedState='';
    render();
  });
  authWork=task;
  void task.catch(error=>{
    if(epoch!==authEpoch)return;
    authTransition=false;authSession=null;lastLoginError=error.message||'내 기록을 열지 못했습니다. 다시 로그인해 주세요.';
    releaseView();app.innerHTML='';renderLocked();
  });
  return task;
}
async function logout(){
  if(authTransition)return;
  try{
    if(expenseSaving){notify('지출을 저장하는 중입니다. 잠시 후 로그아웃해 주세요.');return;}
    if(app.querySelector('#expense-form[data-dirty="true"]')){notify('입력 중인 지출을 먼저 저장해 주세요.');return;}
    await flushPendingNotes();deviceAuth.signOutDeviceAccount();await authWork;
    history.replaceState(null,'','#home');window.scrollTo(0,0);
  }catch(error){notify(error.message||'기록을 저장한 뒤 다시 로그아웃해 주세요.');}
}
const campKeys={s15:'tekapo',s21:'wanaka',s23:'haast',s24:'franz-josef',s26:'punakaiki',s27:'arthurs-pass',s28:'christchurch',s26north:'nelson',s27north:'blenheim',s28north:'kaikoura',s25west:'westport',s26abel:'abel-tasman',s27picton:'picton'};
const notify=message=>{clearTimeout(noticeTimer);document.getElementById('notice').textContent=message;noticeTimer=setTimeout(()=>document.getElementById('notice').textContent='',5500);};
const panel=(title,body,cls='')=>`<section class="panel ${cls}"><h2>${title}</h2>${body}</section>`;
const heading=(label,title,description='',action='')=>`<div class="pagehead" id="main-content"><div><span class="small-label">${esc(label)}</span><h1>${esc(title)}</h1>${description?`<p>${esc(description)}</p>`:''}</div>${action}</div>`;
const sources=items=>items?.length?`<div class="source-links">${[...new Map(items.map(s=>[s.url,s])).values()].map(s=>external(s.label,s.url,'')).join('')}</div>`:'';
const badge=(value)=>`<span class="pill ${value==='confirmed'?'confirmed':value==='candidate'?'candidate':'plan'}">${value==='confirmed'?'예약 확인':value==='candidate'?'미예약 후보':'이동'}</span>`;
function todayIndex(){return dashboardSelection(data.days,'',new Date()).day?.dayIndex-1||0;}
const day=n=>data.days[Math.max(0,Math.min(18,(Number(n)||1)-1))];

function enrichRoute(base,n){
 const d=structuredClone(n===2?base:routeData(base,n));
 const add=(date,index,time,name,detail,query,lat,lon,url,price,duration)=>{
 const day=d.days.find(x=>x.id==='2026-12-'+date);if(!day)return;
 const row={time,title:name,detail:detail+' · '+price,kind:'추천',query};
 day.timeline.splice(index,0,row);
 day.mapPoints ||= []; const p={name,query,lat,lon,type:'sight',time,description:detail}; const stay=day.mapPoints.findIndex(x=>x.type==='stay');day.mapPoints.splice(stay<0?day.mapPoints.length:stay,0,p);
 day.highlights ||= [];day.highlights.push(name);
 day.sources ||= [];day.sources.push({label:name,url});
 d.attractions.push({id:'local-'+date+'-'+index,dates:[day.id],region:day.region,title:name,summary:detail,highlights:[{name,whatToDo:detail,duration}],optionalTours:[{name,duration,whatToEnjoy:detail,when:time,note:price+' · 710원/NZD 기준 예산, 운영·예약 미확인',links:[{label:'공식 안내·예약',url}]}],sources:[{label:name,url}]});
 };
 add(17,3,'13:30–14:00','크롬웰 체리 직판장','Jones Family Fruit Stall에서 제철 체리와 과일 구매. 목요일에는 일요시장 대신 직판장.','Jones Family Fruit Stall Cromwell',-45.064,169.186,'https://www.cromwell.org.nz/section/orchards-and-fruit-stalls','3인 장보기 NZ$20–40 (14,200–28,400원)','30분');
 add(18,0,'09:00–09:25','퀸즈타운 워터프런트 마켓','Earnslaw Park 특별 금요일 시장 운영 확인 후 방문. 미운영 시 19일 아침 대체.','Earnslaw Park Queenstown',-45.033,168.659,'https://www.queenstownmarket.nz/','입장 무료','25분');
 add(19,0,'09:00–09:45','Remarkables Market 토요시장','체크아웃 후 농산물·치즈·커피·공예품 구경. 밀포드 샌드위치 회신 마감 15시 유지.','Remarkables Market Queenstown',-45.026,168.753,'https://remarkablesmarket.com/','입장 무료','45분');
 const q=d.days.find(x=>x.id.endsWith('-19'));q.timeline[1].time='10:00 전후';q.timeline[3].time='12:30–14:00';
 const bungyDay=d.days.find(x=>x.id.endsWith('-17'));
 const bungyName='Kawarau Bridge Bungy (43m)';
 d.attractions.push({id:'recommendation-kawarau-bungy',dates:[bungyDay.id,'2026-12-18'],region:'Gibbston Valley · Queenstown',title:bungyName,summary:'세계 최초 상업 번지점프의 장소. 17일 SH6 이동 중 선택, 18일 대안.',highlights:[{name:bungyName,whatToDo:'43m 점프 또는 무료 관람. 17일 체크인 시간 허용 시만, 아니면 18일 글레노키 대신.',duration:'자가 이동 약 1.5시간'}],optionalTours:[{name:bungyName,duration:'자가 이동 약 1.5시간',whatToEnjoy:'성인 개인 체중 35–160kg, 10세 이상. 건강·위험 고지와 예약·체중 조건 확인. 음주 후 참여 금지. 15분 전 체크인, 현장 주차 안내.',when:'17일 오후 선택 / 18일 대안',note:'성인 NZ$320부터 (3인 NZ$960부터) · 좌석 및 최종가 미확인',links:[{label:'공식 안내·예약',url:'https://www.bungy.co.nz/queenstown/kawarau-bungy-centre/kawarau-bridge-bungy/'},{label:'번지 높이·가격 비교',url:'https://www.bungy.co.nz/compare/'}]}],sources:[{label:'AJ Hackett 공식',url:'https://www.bungy.co.nz/queenstown/kawarau-bungy-centre/'}]});
 const fruitStop=bungyDay.timeline.find(x=>x.title==='크롬웰 체리 직판장');if(fruitStop)fruitStop.detail+=' · 다음 SH6 카와라우 번지점프(43m)는 14시대 예약과 숙박 체크인 시간 허용 시 선택. 아래 오늘의 추천에서 자세히 확인.';
 const creek=bungyDay.timeline.find(x=>x.title==='Creeksyde 체크인');if(creek)creek.detail+=' 번지점프 선택 시 체크인 지연 가능 여부 확인; 기존 숙박·전원 연결 우선.';

 const result=applyWanakaTransitPlan(applyQueenstownWeatherPlan(n===2?applyCoastalGuide(d):d));return n===2?applyHolidayPlan(result):result;
}

const dayResearch=d=>data.attractions.filter(a=>a.dates.includes(d.id));
const campGroup=d=>data.campGroups.find(g=>g.key===campKeys[d.stay]);
function chosenCamp(g){if(!g)return null;const selected=state.camps[g.key];return g.candidates.find(c=>c.id===selected)||g.candidates.find(c=>c.name===legacyCampNames[selected])||g.candidates.find(c=>c.id===defaultCampIds[g.key])||g.candidates[0];}
function sleepOf(d){const g=campGroup(d);return g?chosenCamp(g).name:d.sleep;}
function checkRows(rows){return rows.map(r=>`<label class="check-row"><input type="checkbox" data-check="${esc(r.id)}" ${state.checks[r.id]?'checked':''}><span><span class="check-title">${esc(r.title)}</span><small>${short(r.due)} 확인 권장 · 12/${r.day} 일정</small></span></label>`).join('')||'<p class="meta">이 날짜에 추가 확인할 항목이 없습니다.</p>';}
function dayRow(d,showStatus=true){return `<a class="day-row" href="#day/${d.dayIndex}"><span class="date-stamp"><strong>${d.date}</strong>${d.dow}요일</span><span><b>${esc(d.title)}</b><small>${esc(d.drive)}</small></span>${showStatus?badge(d.status):''}</a>`;}
function daySelect(id,selected=0,allLabel='전체 날짜'){return `<select id="${id}" aria-label="날짜 선택">${allLabel?`<option value="0">${allLabel}</option>`:''}${data.days.map(d=>`<option value="${d.dayIndex}" ${selected===d.dayIndex?'selected':''}>${d.date} (${d.dow}) · ${esc(d.title)}</option>`).join('')}</select>`;}
function docsFor(d){return data.docs.filter(r=>r[3].includes(d.date));}
function docRows(rows){return rows.map(([name,id,type,dates])=>`<a class="doc-row" href="https://drive.google.com/file/d/${encodeURIComponent(id)}/view" target="_blank" rel="noopener noreferrer">${icon('docs')}<span><b>${esc(name)}</b><small>${esc(type)} · ${esc(dates.join(' · '))}</small></span></a>`).join('');}
function localDocRows(rows){return rows.map(f=>{const url=URL.createObjectURL(f.blob);urls.push(url);return `<div class="doc-row">${icon('docs')}<a href="${esc(url)}" target="_blank" rel="noopener"><b>${esc(f.name)}</b><small>${esc(f.date)} · 이 기기 파일</small></a><button class="btn small danger" data-delete-file="${esc(f.id)}" aria-label="${esc(f.name)} 기기 보관 삭제">삭제</button></div>`;}).join('');}
function dateStrip(d){return `<div class="date-strip" aria-label="날짜 이동">${data.days.map(x=>`<a href="#day/${x.dayIndex}" ${x.id===d.id?'aria-current="date"':''}><b>${x.date}</b>${x.dow}요일</a>`).join('')}</div>`;}
function meals(d){const plan=mealRowFor(uiContext(),d),menu=plan?Object.fromEntries(MEALS.map(k=>[k,plan[k].text])):d.meals;return Object.entries(menu).map(([k,v])=>`<div class="meal-row"><strong>${({breakfast:'아침',lunch:'점심',dinner:'저녁'})[k]}</strong><span>${esc(v)}</span></div>`).join('')+`<p class="meta"><a class="text-link" href="#food/${d.dayIndex}">이날 식단 편집</a></p>`;}
function home(arg=''){return `<section class="panel holiday-home"><h2>12/25~30 남은 여행</h2><p>12/28 카이코우라 자전거 17.4km · 크레이피시 점심 · 29일 차량 반납</p><div class="actions"><a class="btn primary" href="#day/16">12/28 자전거·점심 일정</a><a class="btn primary" href="#remaining">사진·지도·즐길거리 한눈에 →</a><a class="btn" href="#christchurch">12/29–30 반납·쇼핑·공항 →</a></div></section>`+renderDashboard({...uiContext(),routeChoice},arg)+cyclingEntry()+`<section class="panel snu-rec-intro"><h2>뉴질랜드 꼭 먹고·해볼 것·선물</h2><p>날짜별로 정리한 먹거리, 체험, 와이너리, 현지 장보기, 선물 추천을 확인하세요.</p><a class="btn primary" href="#recommendations">전체 추천 보기</a></section>`;}
function resourceGrid(){return `<div class="resource-grid"><a class="resource-card journal-resource" href="${JOURNAL_URL}" target="_blank" rel="noopener noreferrer">${icon('journal')}<span><b>공개 여행일지</b><small>매일의 사진과 이야기</small></span></a>${[['recommendations','먹거리·체험·쇼핑 추천','다섯 색상으로 정리한 날짜별 추천·공식 안내'],['markets','구간별 마트','위치·구매 시점·수량·가격 비교'],['golf','골프·장비 대여','추천일·9/18홀·3인 비용'],['cycling','와나카 자전거','12/22 추천 코스·GPS·대여소'],['checks/packing','준비물·장보기','3인 수량·식품 반입·가격 비교'],['checks/meals','식단 편집','19일 식단·메뉴 선택 및 직접 편집'],['notifications','설치·알림','앱 설치와 일정 알림'],['docs','서류함','예약·결제 증빙 22건'],['budget','경비 기록','확인액과 추가 지출'],['checks/meals','하루 식단','직접 준비·외식·투어 포함 식사'],['map','지도·동선','방문지와 길찾기'],['settings','저장·동기화','기기 저장과 백업']].map(([id,title,desc])=>`<a class="resource-card" href="#${id}">${icon(id.split('/')[0])}<span><b>${title}</b><small>${desc}</small></span></a>`).join('')}</div>`;}
function daysPage(){
 const groups=[['광저우 경유',0,2],['테카포에서 밀포드까지',2,8],['와나카와 서해안',8,12],[routeChoice===2?'서해안·아벨태즈먼·카이코우라':'빙하에서 아서스패스까지',12,16],['도시 산책과 귀국',16,19]];
 return '<header class="book-intro" id="main-content"><span>2026.12.13 — 12.31</span><h1>남섬 여행 일정</h1><p>광저우 경유 · 성인 3명 · 캠퍼밴 로드트립</p><a class="btn soft" href="#recommendations">먹거리·체험·와이너리·쇼핑 추천</a></header>'+groups.map(([name,start,end])=>`<section class="book-chapter"><h2>${name}</h2><div class="book-grid">${data.days.slice(start,end).map(d=>{const h=holidayPhoto(Number(d.id.slice(-2))),v=h?{...editorial(d,routeChoice),...h,theme:d.subtitle,condition:'기상·예약·물때가 맞지 않으면',alternative:d.rainPlan}:editorial(d,routeChoice);return `<a class="book-card" href="#day/${d.dayIndex}"><img loading="lazy" src="${v.src}" alt="${v.caption}"><div><small>${d.date} (${d.dow}) · ${d.dayIndex===8?'예약 패키지 · 1인 확인':esc(d.region)}</small><b>${v.theme}</b><span>${esc(d.title)} ›</span></div></a>`}).join('')}</div></section>`).join('');
}
function stayPanel(d){
  const entry=buildStayEntries(uiContext()).find(x=>(x.days||[]).some(day=>day.id===d.id)),g=campGroup(d),c=data.confirmedStays.find(x=>x.key===d.stay);
  const id=entry?.id||(d.stay==='flight'||d.stay==='end'?d.stay+'-'+d.id:d.stay);
  return `<div class="mini-heading"><h2>오늘 밤</h2>${badge(d.status)}</div><a class="stay-name stay-title-link" href="#stay/${esc(id)}">${esc(sleepOf(d))}</a><p class="stay-info">${g?'미예약 · 선택한 후보':c?esc(c.note):d.stay==='gz'?'광저우 호텔 · 예약 확인':'항공 이동·귀가'}</p><div class="actions"><a class="btn small soft" href="#stay/${esc(id)}">숙박·바우처</a><a class="btn small" href="#stays">전체 숙박</a></div>`;
}
function tourCard(t,dates=[],region=''){
  return `<article class="tour-card compact-tour"><div class="pills"><span class="pill plan">선택 체험</span>${dates.map(x=>`<a class="pill" href="#day/${data.days.find(d=>d.id===x)?.dayIndex||1}">${short(x)}</a>`).join('')}</div><details class="plain-disclosure" data-detail-key="tour-${esc(t.name)}"><summary><h3 class="tour-title">${esc(t.name)}</h3><span class="duration">${esc(t.duration||'상품별 확인')}</span></summary><div class="disclosure-body"><p>${esc(t.whatToEnjoy||'')}</p><div class="when"><b>추천 시간</b><br>${esc(t.when||region)}</div>${t.note?`<p class="note">${esc(t.note)}</p>`:''}</div></details><div class="actions">${(t.links||[]).map(s=>external(s.label,s.url)).join('')}</div></article>`;
}
// Approximate city and airport centres are labelled separately from a venue entrance.
const overviewStops={
 'Guangzhou Baiyun International Airport':[23.392,113.299],'Beijing Road Guangzhou':[23.123,113.269],
 'Huacheng Square Guangzhou':[23.119,113.324],'Incheon International Airport':[37.46,126.441],
 '호키티카 그린스톤·점심':[-42.717,170.962],'팬케이크 록':[-42.115,171.327],
 '넬슨 시내·공예품':[-41.274,173.284],'웨스트포트 경유':[-41.754,171.6],
 '넬슨 출발':[-41.274,173.284],'블레넘 출발':[-41.513,173.959],
 '크라이스트처치 이동 (반납시간 우선)':[-43.531,172.636]
};
function mapStops(d){
 const milford=[2,4,5,0,7];
 const points=d.mapPoints?.length?d.mapPoints:d.timeline.flatMap(s=>{const xy=overviewStops[s.query];return xy?[{name:s.title+' · 지역 대표 위치',lat:xy[0],lon:xy[1],query:s.query}]:[];});
 return points.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)).map((p,i)=>{
 const index=d.timeline.findIndex(s=>s.query && s.query===p.query);
 const step=d.dayIndex===8?milford[i]:index+1;
 return {...p,step,label:step||'•'};
 });
}
function dailyMap(d){
 const pts=mapStops(d);
 if(!pts.length)return '<p class="meta">방문지는 일정의 장소 지도에서 확인하세요.</p>';
 return '<div id="daily-leaflet" class="daily-map-frame" aria-label="방문지 지도"></div><p class="meta">'+(d.cyclingRoute?.length?'녹색 선: 자전거 계산 경로(17.4km) · 절벽은 도보만 · 현장 공유도로 안내 우선':'숫자는 일정 번호 · 점은 주변 참고 장소')+'</p><div class="daily-map-links">'+pts.map((p,i)=>'<button class="btn small" data-map-pin="'+i+'">'+p.label+' '+esc(p.name)+'</button>').join('')+'</div>';
}
function mountDailyMap(d){
 const el=document.getElementById('daily-leaflet');if(!el)return;
 const pts=mapStops(d);
 const openStep=p=>{if(!p.step)return;app.querySelector('[data-book-tab=schedule]')?.click();const row=app.querySelector('[data-detail-key="timeline-'+(p.step-1)+'"]');if(row){row.open=true;row.scrollIntoView({block:'center'});}};
 if(!window.L){el.textContent='지도를 로드하지 못했습니다. 아래 장소 버튼으로 지도를 여세요.';app.querySelectorAll('[data-map-pin]').forEach((b,i)=>b.onclick=()=>window.open(mapURL(pts[i].query||pts[i].name),'_blank','noopener'));return;}
 const m=L.map(el,{scrollWheelZoom:false});
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19}).addTo(m);
 if(d.cyclingRoute?.length)L.polyline(d.cyclingRoute,{color:'#17834c',weight:4,opacity:.85}).addTo(m).bindTooltip('자전거 기본 경로 · 약 17.4km');
 const markers=pts.map(p=>L.marker([p.lat,p.lon],{title:p.name,icon:L.divIcon({className:'trip-pin-v44',html:'<span style="display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:'+(p.type==='paua'?'#de851b':'#203e35')+';color:white;border:2px solid white;box-sizing:border-box;font:700 13px/1 Arial">'+String(p.label)+'</span>',iconSize:[28,28],iconAnchor:[14,14]})}).addTo(m).bindPopup(esc(p.name)+(p.description?'<br>'+esc(p.description):'')).on('click',()=>openStep(p)));
 const fit=()=>{m.invalidateSize();m.fitBounds(L.latLngBounds(pts.map(p=>[p.lat,p.lon])),{padding:[25,25],maxZoom:13});};
 fit();app.querySelector('.map-drawer')?.addEventListener('toggle',e=>{if(e.currentTarget.open)fit()});
 app.querySelectorAll('[data-map-pin]').forEach((b,i)=>b.onclick=()=>{m.setView(markers[i].getLatLng(),Math.max(m.getZoom(),12));markers[i].openPopup();openStep(pts[i]);});
}
function dailyGuide(d){const n=Number(d.id.slice(-2)),coast=holidayInfo(n)?{...holidayInfo(n),theme:holidayInfo(n).subtitle,eat:holidayInfo(n).eat+' · 마실 것: '+holidayInfo(n).drink}:coastalGuide(n);if(coast)return '<section class="local-guide panel"><h2>'+esc(coast.theme)+'</h2>'+[['무엇을 볼까',coast.see],['무엇을 맛볼까',coast.eat],['무엇을 체험할까',coast.do],['유명한 동선 후보 · 일정 조정 시',coast.extra],['장보기',coast.shop]].map(([k,v])=>'<div class="guide-line"><b>'+esc(k)+'</b><span>'+esc(v)+'</span></div>').join('')+external('공식 관광·상품 안내',coast.link)+(n>=29?'<div class="actions"><a class="btn primary" href="#christchurch">반납·시내 관광·쇼핑·공항 상세 지도</a></div>':'')+'</section>';const g=(routeChoice===2?northGuide[n]:null)||localGuide[n];if(!g)return '';return '<section class="local-guide panel"><h2>'+esc(g[0])+'</h2>'+[...(placeDetails[n]?[['지역 특징',placeDetails[n][0]],['유명한 인근 후보 · 선택',placeDetails[n][1]]]:[]),['꼭 할 일',g[1]],['시장·장보기',g[2]],['포토 명소',g[3]],['먹거리·특산품',g[4]]].map(([k,v])=>'<div class="guide-line"><b>'+k+'</b><span>'+esc(v)+'</span></div>').join('')+external('지역 정보',g[5])+'</section>';}
function dayDetail(n){
 const d=day(n),rs=dayResearch(d),rows=docsFor(d),next=data.days[d.dayIndex];
 const reminders=data.checks.filter(x=>x.dayId===d.id||x.due===d.id);
 const highlightRows=rs.flatMap(r=>r.highlights).map((h,i)=>`<details class="info-disclosure" data-detail-key="highlight-${i}"><summary><b>${esc(h.name)}</b><span>${esc(h.duration||'볼거리 안내')}</span></summary><div class="disclosure-body"><p>${esc(h.whatToDo)}</p>${h.note?`<p class="meta">${esc(h.note)}</p>`:''}</div></details>`).join('');
 const h=holidayPhoto(Number(d.id.slice(-2))),v=h?{...editorial(d,routeChoice),...h,theme:d.subtitle,condition:'기상·예약·물때가 맞지 않으면',alternative:d.rainPlan}:editorial(d,routeChoice);
 return `${dateStrip(d)}<header class="book-hero" id="main-content"><img src="${v.src}" alt="${v.caption}"><div class="book-overlay"><small>${d.date} (${d.dow}) · DAY ${d.dayIndex}</small><h1>${v.theme}</h1><p>${esc(d.title)} · ${esc(d.drive)}</p></div><a class="book-credit" href="${v.credit}" target="_blank" rel="noopener">사진 · ${v.caption} ↗</a></header>
 ${d.dayIndex===8?`<div class="notice-box green compact-callout"><strong>07:50 Lakeview 리셉션 도착 · 08:00 출발</strong><span>07:55까지 준비 · 17:30 전후 복귀 예정 · 확인 바우처 1인분</span></div>`:''}
 ${holidayInfo(Number(d.id.slice(-2)))?'<p><a class="btn primary" href="#remaining">남은 여행 한눈에 · 사진 & 전복 물때표</a></p>':''}
 ${cyclingEntry(d)}
 <nav class="book-tabs" aria-label="날짜별 정보">${[['schedule','시간순 일정'],['local','현지 가이드'],['stay','숙박·준비']].map(([k,label])=>`<button type="button" data-book-tab="${k}" aria-pressed="${k==='schedule'}">${label}</button>`).join('')}</nav>
 <div class="day-layout taka-layout" data-book-view="schedule"><aside class="taka-map panel"><details class="map-drawer" ${matchMedia('(min-width:761px)').matches?'open':''}><summary>방문지 지도 <small>일정 번호로 보기</small></summary><div class="taka-mapbody">${dailyMap(d)}<div class="actions">${external(d.cyclingRoute?.length?'Google 자전거 길찾기':'Google 지도 열기',routeURL(d),'btn small')}<a class="btn small" href="#map/${d.dayIndex}">지도 상세</a></div></div></details></aside><div class="day-content">${holidayGallery(Number(d.id.slice(-2)))}${panel('시간순 일정',`<div class="compact-timeline">${d.timeline.map((s,i)=>`<details class="timeline-disclosure" data-kind="${esc(s.kind)}" data-rec="${recCategory(s)}" data-detail-key="timeline-${i}"><summary><span class="taka-number">${i+1}</span><span class="timeline-time">${esc(s.time)}</span><span><b>${esc(s.title)}</b><small class="book-kind" data-package="${category(d,s,i)==='예약 패키지'}">${category(d,s,i)}</small>${recCategory(s)?`<span class="snu-rec-label" data-rec="${recCategory(s)}">${recLabel(recCategory(s))}</span>`:''}</span></summary><div class="disclosure-body"><p>${esc(s.detail)}</p>${s.query?external('장소 지도',mapURL(s.query),'btn small'):''}${/후커밸리|Hooker Valley/i.test(s.title)?`<p><a class="btn primary" href="./hooker-valley.html?v=43.0">후커밸리 트레킹 상세 가이드 →</a></p>`:''}<div class="actions"><button type="button" class="btn small soft" data-item-record="${i}">메모 · 비용 기록</button></div></div></details>`).join('')}</div><details class="plain-disclosure schedule-notes" data-detail-key="day-context"><summary>하루 설명·시간 기준</summary><div class="disclosure-body"><p>${esc(d.summary)}</p><p class="meta">${esc(d.timelineLabel)}</p>${d.dayIndex===8?`<p>Te Anau Lakeview Holiday Park & Marakura Motels 정문 인근 Reception에서 픽업합니다. 시내 정류장까지 걸어갈 필요가 없습니다. 운영사 메일·클룩 바우처 대조 기준이며 일행 2명분은 별도 확인이 필요합니다.</p>`:''}</div></details>`)}
 ${renderDayRecommendations(d,uiContext())}
 <section class="book-swap"><small>대안 코스</small><h2>${v.condition}</h2><p>${v.alternative}</p></section>
 </div><div class="day-content book-local">${dailyGuide(d)}
 ${highlightRows?panel('추가 관광 안내',highlightRows+`<details class="plain-disclosure schedule-notes" data-detail-key="sight-sources"><summary>운영·주차 안내와 출처</summary><div class="disclosure-body">${rs.map(r=>`${r.parkingNote?`<p>${esc(typeof r.parkingNote==='string'?r.parkingNote:JSON.stringify(r.parkingNote))}</p>`:''}${r.accessStatus?`<p class="meta">${esc(typeof r.accessStatus==='string'?r.accessStatus:JSON.stringify(r.accessStatus))}</p>`:''}${sources(r.sources)}`).join('')}</div></details>`,'stack'):''}
 ${d.dayIndex===8?panel('밀포드에서 볼 것',`<div>${data.milford.viewingTips.map((v,i)=>`<details class="info-disclosure" data-detail-key="milford-${i}"><summary><b>${esc(v.place)}</b></summary><div class="disclosure-body"><p>${esc(v.detail)}</p></div></details>`).join('')}</div><details class="plain-disclosure schedule-notes" data-detail-key="milford-sources"><summary>상품 포함 사항·운영 안내·출처</summary><div class="disclosure-body"><p class="meta">${esc(data.milford.viewingTipsNote||'')}</p><p>${esc(data.milford.optionalAfterTour.note)}</p>${sources(data.milford.sources)}</div></details>`,'stack'):''}
 ${rs.some(r=>r.optionalTours.length)?`<details class="panel stack section-disclosure" data-detail-key="optional-tours"><summary><h2>선택 체험</h2><span>${rs.flatMap(r=>r.optionalTours).length}개 · 필요한 것만 골라보기</span></summary><div class="disclosure-body"><p class="meta">시간·날씨·컨디션에 맞춰 선택합니다. 날짜별 좌석과 최종가격은 판매처에서 확인하세요.</p><div class="tour-grid">${rs.flatMap(r=>r.optionalTours).map(t=>tourCard(t)).join('')}</div></div></details>`:''}
 <details class="panel stack section-disclosure" data-detail-key="day-note"><summary><h2>메모·비 오는 날 대안</h2><span>${noteValue(d.id)?'저장된 메모 있음':'필요할 때 펼치기'}</span></summary><div class="disclosure-body"><p class="notice-box">${esc(d.rainPlan)}</p><form class="note-form" data-note-form="${d.id}"><label class="sr-only" for="day-note">${d.date} 메모</label><textarea id="day-note" data-note="${d.id}" data-note-profile="${esc(state.profile)}" maxlength="12000" placeholder="오늘 바꾼 계획과 기억을 적어두세요.">${esc(noteValue(d.id))}</textarea><div class="actions"><button type="submit" class="btn soft">메모 저장</button><span class="meta">입력 후 자동 저장</span></div></form></div></details>
 </div><aside class="day-side"><section class="panel">${stayPanel(d)}</section>${renderDaySupplies(uiContext(),d)}${renderDayGolf(uiContext(),d)}${renderDayWeather(uiContext(),d)}${panel('관련 서류',rows.length?docRows(rows):'<p class="meta">연결된 예약 서류가 없습니다.</p>')}${panel('확인할 일',checkRows(reminders)+`<a class="text-link" href="#notifications/${d.dayIndex}">이날 알림 설정</a>`)}<details class="panel section-disclosure" data-detail-key="day-meals"><summary><h2>식사·다음 날 준비</h2></summary><div class="disclosure-body">${meals(d)}<p class="stay-info" style="margin-top:12px">${esc(d.tomorrow)}</p></div></details></aside></div>`;
}
function campCard(c,g){const selected=chosenCamp(g)?.id===c.id;return `<article class="camp-card compact-camp ${selected?'is-selected':''}"><div class="rank-row"><span class="rank">${c.rank}순위${g.key==='tekapo'&&c.rank===1?' · 최우선':''}</span><span class="pill candidate">미예약</span></div><details class="plain-disclosure" data-detail-key="camp-${esc(c.id)}"><summary><h3>${esc(c.name)}</h3><span class="meta">추천 이유·시설 보기</span></summary><div class="disclosure-body">${c.popularity?external(c.popularity.display,c.popularity.sourceUrl,'popularity'):''}<p>${esc(c.summary)}</p><ul class="facilities">${c.facilities.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p><b>추천 이유</b><br>${esc(c.rankReason)}</p><p>${esc(c.booking)}</p><p>${esc(c.caution)}</p>${c.estimatedPrice?`<p>${esc(c.estimatedPrice)}</p>`:''}${sources(c.sources)}</div></details><div class="actions">${external('시설·예약',c.url)}${external('지도',mapURL(c.mapQuery))}</div><button class="btn choose ${selected?'selected':'soft'}" data-camp-group="${g.key}" data-camp-id="${c.id}">${selected?'현재 내 후보':'내 후보로 선택'}</button></article>`;}

function staysPage(key){return renderStays(uiContext(),key);}
function toursPage(n=0){const chosen=n?day(n):null,rs=chosen?dayResearch(chosen):data.attractions;const list=[];for(const r of rs)for(const t of r.optionalTours){const k=t.name+'|'+t.links?.[0]?.url;const old=list.find(x=>x.key===k);if(old)old.dates=[...new Set([...old.dates,...r.dates])];else list.push({...t,key:k,dates:r.dates,region:r.region});}return heading('A LITTLE MORE TO EXPERIENCE','관광·체험','무엇을 보고 즐길지, 어느 날 넣을지 함께 정리했습니다.')+`<div class="actions" style="margin-bottom:18px"><a class="btn soft" href="#recommendations/experience">추천 체험·번지점프</a><a class="btn soft" href="#recommendations/wine">와이너리</a><a class="btn soft" href="#golf">골프장·장비 대여 비용</a><a class="btn soft" href="#cycling">와나카 자전거 코스·대여</a></div><div class="controls"><label for="tour-date">이용 날짜</label>${daySelect('tour-date',Number(n))}</div>${!chosen||chosen.dayIndex===8?`<div class="event-banner">${icon('tours')}<div><h3>12/20 밀포드사운드 · 예약 일정</h3><p>Fiordland Tours · 08:00 출발 · 자연 크루즈 1시간 45분 · 모닝티와 점심 포함.</p><a class="text-link" href="#day/8">메일·바우처를 반영한 하루 보기</a></div></div>`:''}<div class="notice-box">선택 관광은 기본 일정과 교체하거나 여유 시간에 넣습니다. 12/18은 곤돌라·루지와 TSS Earnslaw 중 하나, 12/16은 오전 후커밸리, 오후 전망대 또는 예약 가능한 빙하호 보트를 선택하세요. 표시된 링크는 실제 상품·운영사 페이지이며 날짜별 공실·현재 판매가는 미확인입니다.</div><div class="tour-grid">${list.map(t=>tourCard(t,t.dates,t.region)).join('')}</div>${!list.length?'<p class="empty">이 날짜는 별도 유료 체험보다 이동과 기본 관광을 중심으로 계획했습니다.</p>':''}<div class="section-heading"><h2>무료 산책·관광포인트도 함께</h2></div><div class="panel route-list">${rs.map(r=>dayRow(data.days.find(d=>d.id===r.dates[0]),false)).join('')}</div>`;}
function pointsOf(d){const pts=(d.mapPoints||[]).map(p=>({...p}));const g=campGroup(d);if(g){const c=chosenCamp(g),i=pts.findIndex(p=>p.type==='stay');const p={name:c.name,type:'stay',query:c.mapQuery,description:'미예약 후보 · 선택은 예약이 아님',time:'',lat:c.lat,lon:c.lon};if(i>=0)pts[i]=pts[i].name===c.name?{...pts[i],query:c.mapQuery}:p;else pts.push(p);}return pts;}
function routeURL(d){if(d.id==='2026-12-28'&&d.cyclingRoute?.length){const names=d.mapPoints.filter(p=>p.travelMode==='cycling').map(p=>p.query||p.name);const u=new URL('https://www.google.com/maps/dir/');u.searchParams.set('api','1');u.searchParams.set('origin',names[0]);u.searchParams.set('destination',names.at(-1));u.searchParams.set('travelmode','bicycling');u.searchParams.set('waypoints',names.slice(1,-1).join('|'));return u.href;}if(d.id==='2026-12-29'||d.id==='2026-12-30'){const u=new URL('https://www.google.com/maps/dir/');u.searchParams.set('api','1');u.searchParams.set('origin',d.id==='2026-12-29'?'Kaikoura TOP 10 Holiday Park, Kaikoura':'189 Hereford Street, Christchurch');u.searchParams.set('destination',d.id==='2026-12-29'?'159 Orchard Road, Christchurch':'Christchurch Airport');u.searchParams.set('travelmode','driving');return u.href;}let pts=pointsOf(d).filter(p=>!p.optional&&!['walking','water'].includes(p.travelMode));const previous=data.days[d.dayIndex-2];if(previous&&d.km>0&&d.id!=='2026-12-25'){const p=pointsOf(previous).find(x=>x.type==='stay');if(p)pts=[{...p,name:'출발 · '+p.name},...pts];}const names=pts.map(p=>p.query||p.name).filter((v,i,a)=>i===0||v!==a[i-1]);if(names.length<2)return mapURL(names[0]||d.title);const u=new URL('https://www.google.com/maps/dir/');u.searchParams.set('api','1');u.searchParams.set('origin',names[0]);u.searchParams.set('destination',names.at(-1));u.searchParams.set('travelmode','driving');if(names.length>2)u.searchParams.set('waypoints',names.slice(1,-1).slice(0,8).join('|'));return u.href;}
function mapPage(n=0){const d=n?day(n):null;return heading('FOLLOW OUR ROUTE','여행 지도','날짜를 고르면 그날의 방문지와 길찾기를 볼 수 있습니다.') +roadMapTabs('route')+`<div class="actions"><a href="#remaining" class="btn primary">남은 여행·전복 후보 지도</a><a href="#cycling" class="btn soft">와나카 자전거 코스 지도</a></div>`+`<div class="controls"><label for="map-date">방문 날짜</label>${daySelect('map-date',Number(n))}</div><div class="map-layout">${d?.cyclingRoute?.length?'<section class="panel">'+dailyMap(d)+'</section>':routeOverview(data.map,routeChoice,Number(n))}<section class="panel map-list">${d?`<h2>${esc(d.date+' '+d.title)}</h2><p class="meta">${esc(d.drive)}${d.km?' · 계획 약 '+d.km+'km':''}</p>${d.dayIndex===8?'<p class="notice-box green">이날은 투어 차량으로 이동합니다. 캠퍼밴은 Lakeview 야영장에 둡니다.</p>':''}<div class="actions">${external(d.cyclingRoute?.length?'자전거 길찾기':d.dayIndex===8?'투어 경유지 지도':'오늘 경로 열기',routeURL(d),'btn primary')}<a class="btn" href="#day/${d.dayIndex}">상세 일정</a></div><div class="map-points">${renderDaySupplies(uiContext(),d)}${pointsOf(d).map(p=>`<div class="map-point"><span class="small-label">${esc(p.optional?'선택 · '+(p.type==='paua'?'전복 후보':'우회'):p.time||({stay:'숙박',sight:'관광',break:'휴식',transfer:'이동'})[p.type]||'방문')}</span><h3>${esc(p.name)}</h3><p>${esc(p.description||'')}</p>${external('장소 지도',mapURL(p.query||p.name),'btn small')}</div>`).join('')}</div>`:data.days.slice(2,18).map(d=>`<a class="day-row" href="#map/${d.dayIndex}"><span class="date-stamp"><strong>${d.date}</strong>DAY ${d.dayIndex}</span><span><b>${esc(d.title)}</b><small>${esc(sleepOf(d))}</small></span></a>`).join('')}</section></div><div class="actions" style="margin-top:18px">${external('NZTA 도로·통제', 'https://www.journeys.nzta.govt.nz/journey-planner')}<a class="legacy-button" href="../legacy.html#nz-map-section" target="_blank" rel="noopener noreferrer">기존 확대 지도·날씨</a></div>`;}
function ledgerTable(rows){return `<div class="budget-cards">${rows.map((r,i)=>`<article class="budget-card"><div class="budget-card-head"><b class="budget-card-title">${esc(r.label)}</b><strong class="budget-card-amount amount">${won(r.amount)}</strong></div><div class="budget-card-meta"><span>${r.date?short(r.date):'날짜 미확인'}</span><span class="pill ${r.kind==='confirmed'?'confirmed':'plan'}">${r.kind==='confirmed'?'증빙 확인':'계획·환산'}</span></div>${r.note?`<details class="budget-note-disclosure" data-detail-key="ledger-${i}"><summary>근거 보기</summary><p>${esc(r.note)}</p></details>`:''}</article>`).join('')}</div>`;}
// Confirmed receipts from the December 11 shared preparation purchases.
const preparationReceiptGroups=[{"key":"receipt-20261211-coupang","date":"2026-12-11","vendor":"쿠팡","known":[49810,35550],"items":[["kimchi-soup","동결건조 김칫국","국·육수",12650,"10개","예찬원 50g × 2상자"],["crab-soup","홍게된장국","국·육수",14460,"20개","신송 50g × 4상자"],["stock","멸치디포리 육수링","국·육수",6690,"40개","백설 80g × 2봉"],["sugar","하얀설탕","양념·조미료",1750,"400g","백설"]]},{"key":"receipt-20261211-mart","date":"2026-12-11","vendor":"365 식자재마트","known":[31740],"items":[["neoguri","얼큰한 너구리","라면·즉석밥",4800,"5봉","멀티팩 1개"],["ojingeo","오징어짬뽕","라면·즉석밥",5500,"5봉","멀티팩 1개"],["pancake","부침가루","식재료·반찬",2400,"500g","오뚜기"],["seaweed","자른 미역","식재료·반찬",3200,"50g","오뚜기"],["ssamjang","순창 쌈장","양념·조미료",2000,"170g × 2",""],["noodles","국수 중면","식재료·반찬",2900,"700g","오뚜기"],["herbsalt","허브맛솔트","양념·조미료",4000,"50g","백설"],["pepper","순후추","양념·조미료",2300,"20g","오뚜기"],["salt","히말라야 꽃소금","양념·조미료",3900,"160g",""],["bag","종량제 봉투","캠핑·생활",740,"20L × 1",""]]},{"key":"receipt-20261212-daiso","date":"2026-12-12","vendor":"다이소","known":[24200,18200],"items":[["soy","샘표 진간장 금F3","양념·조미료",2000,"250mL",""],["tuna","동원 참치액 진","양념·조미료",2000,"240g",""],["gim","두 번 구운 김밥김","식재료·반찬",2000,"23g / 10매",""],["paperbag","종이봉투","캠핑·생활",200,"1개",""],["heartglasses","하트 틴트 파티안경","파티·촬영",1000,"1개",""],["xmasglasses","크리스마스 파티안경","파티·촬영",1000,"1개",""],["balloon0","숫자 은박풍선 0","파티·촬영",500,"1팩",""],["balloon2","숫자 은박풍선 2","파티·촬영",1000,"2팩",""],["curtain","파티커튼","파티·촬영",1000,"1개",""],["heartballoon","하트 풍선","파티·촬영",1000,"6개입 1팩",""],["tablecloth","파티용 테이블보","파티·촬영",1000,"1개",""],["xmasfelt","크리스마스 펠트용품","파티·촬영",2000,"1개","영수증 상품명 일부 잘림"],["balloon7","숫자 은박풍선 7","파티·촬영",500,"1팩",""],["insulation","단열시트","캠핑·생활",3000,"1개",""]]},{"key":"receipt-20261213-individual","date":"2026-12-13","vendor":"개별구매","known":[],"items":[["jin","진라면 매운맛","라면·즉석밥",2440,"120g × 4봉","10/25 주문 5봉 3,050원 중 4봉 비례 배분 (610원/봉)"],["rice","햇반 백미밥","라면·즉석밥",7470,"210g × 6개 가격 기준","표시가격 7,470원 그대로 반영; 실제 결제 증빙 미확인, 기존 검역 반입 수량과 별개"]]}];
const preparationReceipts=preparationReceiptGroups.flatMap(g=>g.items.map(([key,label,category,amount,qty,detail])=>({id:g.key+'-'+key,receiptId:g.key,date:g.date,label,amount,currency:'KRW',category,vendor:g.vendor,note:qty+(detail?' · '+detail:''),payer:'한상호',split:'all'})));
const verifiedGuangzhouExpenses=[{"id":"receipt-gz-20261213-didi","date":"2026-12-13","label":"광저우 공항 디디택시","amount":16540,"currency":"KRW","localAmount":83.3,"localCurrency":"CNY","category":"주유·교통","vendor":"DiDi Taxi","payer":"한상호","split":"all","note":"카드 영수증 원화환산액 16,540원 · 현지 결제 83.30위안 · 12/13"},{"id":"receipt-gz-20261213-dinner","date":"2026-12-13","label":"광저우 첫날 저녁식사","amount":87946,"currency":"KRW","localAmount":442.9,"localCurrency":"CNY","category":"식비","vendor":"광저우 서팡제 상업관리","payer":"한상호","split":"all","note":"카드 영수증 원화환산액 87,946원 · 현지 결제 442.90위안 · 12/13"},{"id":"receipt-gz-20261214-dimsum","date":"2026-12-14","label":"녹운다거 딤섬 점심","amount":242,"currency":"CNY","category":"식비","vendor":"禄运茶居（领展店）","payer":"정형모","split":"all","note":"종이 영수증과 알리페이 일치 · 3인 식사 · 13:08 결제 · 원화 증빙 미확인"},{"id":"receipt-gz-20261214-citytour","date":"2026-12-14","label":"광저우 클룩 시티투어","amount":21900,"currency":"KRW","category":"관광·입장","vendor":"Klook","payer":"정형모","split":"all","note":"결제완료 21,900원 · 12/14 이용일 기준 (결제일·인원수 증빙 미확인) · 밀포드사운드와 별도"}];
const guangzhouReferenceRecords=[{"date":"2026-12-13","label":"광저우 숙소 보증금","amount":61358,"currency":"KRW","localAmount":309,"localCurrency":"CNY","payer":"한상호","note":"카드 영수증 원화환산액 · 반환 여부 미확인 · 공동/개인 경비 합계 제외","kind":"deposit"},{"date":"2026-12-13","label":"복권 수입 · 알리페이 입금","amount":470,"currency":"CNY","payer":"복권 수입","note":"복권 수입 470위안 · 정산 제외","kind":"in"},{"date":"2026-12-13","label":"동북식 바비큐 식당","amount":209,"currency":"CNY","payer":"복권 수입","note":"복권 수입에서 사용 · 공동/개인 경비 제외","kind":"out"},{"date":"2026-12-14","label":"스타벅스","amount":143.5,"currency":"CNY","payer":"복권 수입","note":"복권 수입에서 사용 · 공동/개인 경비 제외","kind":"out"},{"date":"2026-12-14","label":"활판인쇄 문화 체험","amount":90,"currency":"CNY","payer":"복권 수입","note":"복권 수입에서 사용 · 공동/개인 경비 제외","kind":"out"}];
// Match only the exact date, currency, amount and identifying merchant/label of known receipts.
function isPriorGuangzhouReceipt(e){
 const text=[e.label,e.vendor,e.note].join(' '),date=String(e.date||'').replace(/^12\//,'2026-12-'),value=Number(e.amount);
 const is=(day,krw,cny,pattern)=>date==='2026-12-'+day&&pattern.test(text)&&((e.currency==='KRW'&&value===krw)||(e.currency==='CNY'&&value===cny));
 return is('13',16540,83.3,/디디|didi|공항.?택시/i)||is('13',87946,442.9,/저녁|서팡제/i)||is('13',61358,309,/보증금|deposit/i)||is('14',null,242,/딤섬|녹운|록운|禄运|祿運/i)||is('14',21900,null,/시티.?투어|city.?tour|클룩|klook/i)||is('13',null,470,/알리페이|alipay|입금/i)||is('13',null,209,/바비큐|바베큐|동북|东北|烧烤/i)||is('14',null,143.5,/스타벅스|starbucks|星巴克/i)||is('14',null,90,/활판|인쇄|印匠|活版/i);
}
const expenseNames=['한상호','류준호','정형모'];
const expenseCategories=['식비','라면·즉석밥','국·육수','양념·조미료','식재료·반찬','파티·촬영','캠핑·생활','숙박','주유·교통','관광·입장','쇼핑','기타'];
const budgetFilters={vendor:'',category:'',split:''};
const expenseSourcePrefix='구매처: ';
function budgetFields(record,fallback={}){
 const original=String(record.note??''),cut=original.indexOf('\n');
 const prefixed=original.startsWith(expenseSourcePrefix)&&cut>=0;
 const vendor=prefixed?original.slice(expenseSourcePrefix.length,cut).trim():String(record.vendor||fallback.vendor||'').trim();
 return {...record,localAmount:record.localAmount??fallback.localAmount,localCurrency:record.localCurrency??fallback.localCurrency,vendor:vendor||'미기재',note:prefixed?original.slice(cut+1):original};
}
const personalUnitAllocations=[{ledgerId:'milford1',label:'밀포드사운드 투어 (잠정)',vendor:'Milford Sound',category:'관광·입장'},{ledgerId:'nzeta1',label:'NZeTA 전자여행허가 (잠정)',vendor:'NZeTA',category:'기타'}];
const personSuffix=['han','ryu','jung'];
function provisionalPersonalUnits(){
 return personalUnitAllocations.flatMap(spec=>{
  const r=data.ledger.find(e=>e.id===spec.ledgerId&&e.kind==='confirmed');if(!r)return [];
  const v=verifiedNzLedgerDetails[spec.ledgerId];
  return expenseNames.map((payer,i)=>({id:'ledger-'+spec.ledgerId+'-'+personSuffix[i],date:r.date||'2026-12-13',label:spec.label,amount:r.amount,currency:r.currency||'KRW',category:spec.category,vendor:spec.vendor,localAmount:v?.localAmount,localCurrency:v?.localCurrency,payer,split:'personal',note:'12/28 사용자 요청: 확인된 1인 단가를 세 명에게 각각 잠정 반영. 개별 실결제액·결제일·실제 결제자는 미확인; 기존 미지정 1인분 및 나머지 계획액을 중복 합산하지 않음.'}));
 });
}
function normalizePersonalUnitRecord(e){
 const spec=personalUnitAllocations.find(x=>e.id==='ledger-'+x.ledgerId);
 if(!spec)return e;
 const r=data.ledger.find(x=>x.id===spec.ledgerId);
 if(!r)return e;
 const i=expenseNames.indexOf(e.payer);
 if(i>=0&&e.split==='personal')return {...e,id:'ledger-'+spec.ledgerId+'-'+personSuffix[i]};
 if(i<0&&e.split==='personal'&&e.currency===(r.currency||'KRW')&&Number(e.amount)===r.amount)return null;
 return e;
}
function isPriorPersonalUnitCopy(e,seeds){
 if(e.split!=='personal')return false;
 const label=[e.label,e.vendor].join(' ');
 return seeds.some(r=>r.id!==e.id&&r.payer===e.payer&&(r.id.startsWith('ledger-milford1-')?/밀포드|milford/i.test(label):r.id.startsWith('ledger-nzeta1-')?/nzeta|nze\s*ta|전자여행허가|뉴질랜드.*비자/i.test(label):false)&&((e.currency===r.currency&&Number(e.amount)===r.amount)||(e.currency===r.localCurrency&&Number(e.amount)===r.localAmount)));
}
function seededExpenses(){
 const base=data.ledger.filter(r=>r.kind==='confirmed'&&!personalUnitAllocations.some(spec=>spec.ledgerId===r.id)).map(r=>{
  const verified=verifiedNzLedgerDetails[r.id];
  return {id:'ledger-'+r.id,date:r.date||'2026-12-13',label:r.label,amount:r.amount,currency:r.currency||'KRW',category:r.id==='rental'?'주유·교통':'숙박',vendor:verified?.vendor||r.vendor||'미기재',localAmount:verified?.localAmount??r.localAmount,localCurrency:verified?.localCurrency??r.localCurrency,note:r.note+(verified?' · '+verified.note:'')+(r.date?'':' · 결제일 미확인(12/13 이용일 표시)'),payer:'한상호',split:'all'};
 });
 return [...base,...provisionalPersonalUnits(),...preparationReceipts,...verifiedGuangzhouExpenses,...verifiedNzReceipts];
}
function expenseRecords(){
 const seeds=seededExpenses(),seedById=new Map(seeds.map(e=>[e.id,e])),groups=new Map(preparationReceiptGroups.map(g=>[g.key,g]));
 // Keep device data intact; recognised previous duplicate rows are replaced only in the view.
 const saved=[...(state.expenses||[])].sort((x,y)=>Number(!personalUnitAllocations.some(s=>x.id==='ledger-'+s.ledgerId))-Number(!personalUnitAllocations.some(s=>y.id==='ledger-'+s.ledgerId))).map(normalizePersonalUnitRecord).filter(Boolean).filter(e=>e.id!=='receipt-20261213-individual-canned-kimchi'&&!isSupersededNzReceipt(e)&&(seedById.has(e.id)||(!isPriorGuangzhouReceipt(e)&&!isPriorNzReceipt(e)&&!isPriorPersonalUnitCopy(e,seeds))));
 const uniqueSaved=Array.from(new Map(saved.map(e=>[e.id,e])).values());
 const itemEdited=new Set(uniqueSaved.map(e=>seedById.get(e.id)?.receiptId).filter(Boolean));
 // Recognised previous whole-receipt rows are replaced in the view, not deleted from device data.
 const legacyOverrides=new Map(uniqueSaved.filter(e=>groups.has(e.id)&&!itemEdited.has(e.id)&&!(e.currency==='KRW'&&groups.get(e.id).known.includes(e.amount))).map(e=>[e.id,e]));
 const activeSaved=uniqueSaved.filter(e=>!groups.has(e.id)||legacyOverrides.has(e.id));
 const savedIds=new Set(activeSaved.map(e=>e.id));
 return [...seeds.filter(e=>!savedIds.has(e.id)&&!legacyOverrides.has(e.receiptId)).map(e=>budgetFields(e)),...activeSaved.map(e=>budgetFields(e,seedById.get(e.id)||groups.get(e.id)||{}))];
}
function expenseTotals(records){const result={};for(const e of records)result[e.currency]=(result[e.currency]||0)+e.amount;return Object.entries(result).map(([c,v])=>esc(c)+' '+fmt(v)).join(' · ')||'0원';}
function budgetConverted(records){
 const rate=Number(data.fx.value);
 return records.filter(e=>e.currency==='KRW'||(e.currency==='NZD'&&rate>0)).map(e=>({...e,amount:e.currency==='NZD'?Math.round(e.amount*rate):e.amount,currency:'KRW'}));
}
function budgetWonTotal(records){return budgetConverted(records).reduce((sum,e)=>sum+Math.round(e.amount),0);}
function budgetSettlementData(records,currency,converted=false){
 return calculateSettlement(records,currency,expenseNames,converted);
}
function expenseSummary(records,currency,converted=false){
 const {scale,total,unknown,people}=budgetSettlementData(records,currency,converted);
 const amountText=v=>(v/scale).toLocaleString('ko-KR',{maximumFractionDigits:scale===1?0:2})+(currency==='KRW'?'원':'');
 return `<div class="budget-settlement"><div class="budget-settlement-total"><span>${converted?'원화 기준':esc(currency)+' 원금'}</span><strong>${amountText(total)}</strong></div><div class="budget-people">
 ${people.map(({name,paid,share,net})=>`<article class="budget-person-row"><h3>${esc(name)}</h3><div class="budget-person-paid"><span>실제 결제</span><b class="amount">${amountText(paid)}</b></div><div class="budget-person-share"><span>1/N 부담</span><b class="amount">${amountText(share)}</b></div><div class="budget-person-net ${net>0?'is-credit':net<0?'is-debit':'is-neutral'}"><span>${net>0?'받을 금액':net<0?'낼 금액':'정산 완료'}</span><strong class="amount">${amountText(Math.abs(net))}</strong></div></article>`).join('')}
 </div></div>`+(unknown?`<p class="budget-warning">결제자 미지정 ${amountText(unknown)} · 결제자를 지정해야 정산액이 확정됩니다.</p>`:'');
}
function settlement(records){
 const common=records.filter(e=>e.split==='all');
 const currencies=[...new Set(common.map(e=>e.currency))];
 const rate=Number(data.fx.value),converted=budgetConverted(common);
 return `<section class="panel budget-section budget-settlement-section"><div class="budget-section-head"><h2>3인 공동경비 정산</h2><span class="budget-tag shared">공동</span></div>
 ${converted.length?expenseSummary(converted,'KRW',true):'<p class="empty">원화로 환산할 공동 지출이 없습니다.</p>'}
 ${currencies.some(c=>c!=='KRW')?`<details class="budget-reference" data-detail-key="budget-original-currencies" open><summary>통화별 원금 정산</summary><div class="budget-reference-body">${currencies.map(c=>expenseSummary(common.filter(e=>e.currency===c),c)).join('')}</div></details>`:''}
 <p class="budget-footnote">NZ$1 = ${fmt(rate)}원 · 기존 계획 환율. 원 단위 잔여금은 구성원 표시 순서대로 배분합니다. 개인경비는 공동 정산에서 제외합니다.</p></section>`;
}
function guangzhouReferenceSection(){
 const deposit=guangzhouReferenceRecords.find(e=>e.kind==='deposit');
 const balanceRecords=guangzhouReferenceRecords.filter(e=>e.kind!=='deposit');
 const balance=balanceRecords.reduce((total,e)=>total+(e.kind==='in'?e.amount:-e.amount),0);
 const row=e=>`<article class="budget-record"><div class="budget-record-main"><b class="budget-record-title">${esc(e.label)}</b><strong class="budget-record-amount amount">${e.kind==='in'?'+':e.kind==='out'?'−':''}${e.currency==='KRW'?won(e.amount):'CNY '+fmt(e.amount)}</strong></div><div class="budget-record-meta">${e.localCurrency?'<span>현지 결제 '+esc(e.localCurrency)+' '+fmt(e.localAmount)+'</span>':''}<span>${esc(e.date)}</span><span>${e.kind==='in'?'입금 계정':'결제'} ${esc(e.payer)}</span><span class="budget-tag">정산 제외</span></div><p class="budget-footnote">${esc(e.note)}</p></article>`;
 return `<section class="panel budget-section"><div class="budget-section-head"><div><h2>보증금·알리페이 입출금</h2><p>기록만 유지 · 총 경비와 3인 분담에서 제외</p></div><span class="budget-tag">정산 제외</span></div><div class="budget-record-list">${row(deposit)}</div><details class="budget-reference" data-detail-key="gz-alipay-reference" open><summary>복권 수입 알리페이 잔액 · CNY ${fmt(balance)}</summary><div class="budget-reference-body"><div class="budget-record-list">${balanceRecords.map(row).join('')}</div><p class="budget-footnote">복권 수입 470위안 중 442.50위안 사용 · 잔액 27.50위안 (확인된 거래 기준)</p></div></details></section>`;
}

const dec28ExpenseIds=["receipt-nz-20261225-pancake-parking","receipt-nz-20261225-pancake-cafe","receipt-nz-20261225-marahau-stay","receipt-nz-20261225-kaiteriteri-stay","receipt-nz-20261226-marahau-water-taxi-1","receipt-nz-20261226-marahau-water-taxi-2","receipt-nz-20261226-marahau-coffee","receipt-nz-20261226-motueka-new-world","receipt-nz-20261226-motueka-wine","receipt-nz-20261227-riwaka-fuel","receipt-nz-20261227-richmond-soju","receipt-nz-20261227-cloudy-bay-wine","receipt-nz-20261227-kaikoura-stay","receipt-nz-20261227-kaikoura-wash","receipt-nz-20261226-icecream-ryu","receipt-nz-20261227-dryer-jung","receipt-nz-20261228-kaikoura-bike","receipt-nz-20261228-why-not-coffee"];
const newestDriveExpenseIds=["receipt-nz-20261224-fox-glacier-fuel-90","receipt-nz-20261224-greymouth-stay","receipt-nz-20261224-greymouth-new-world","receipt-nz-20261224-mobil-greymouth"];
const latestDriveExpenseIds=['receipt-nz-20261222-dryer-han','receipt-nz-20261223-camper-door-ryu','receipt-nz-20261223-franz-josef-stay','receipt-nz-20261223-fox-glacier-fuel-20','receipt-nz-20261223-fox-glacier-fuel-40','receipt-nz-20261223-franz-josef-four-square'];
const latestReconciledExpenseIds=['receipt-nz-20261218-tinco-extra','receipt-nz-20261218-aotea-extra','receipt-nz-20261221-rd-petroleum'];
function recentBudgetEvidence(records,compact=false){
 const byId=new Map(records.map(e=>[e.id,e]));
 const dec28=dec28ExpenseIds.map(id=>byId.get(id)).filter(Boolean);
 const newest=newestDriveExpenseIds.map(id=>byId.get(id)).filter(Boolean);
 const drive=latestDriveExpenseIds.map(id=>byId.get(id)).filter(Boolean);
 const statement=latestReconciledExpenseIds.map(id=>byId.get(id)).filter(Boolean);
 const count=dec28.length+newest.length+drive.length+statement.length,expected=dec28ExpenseIds.length+newestDriveExpenseIds.length+latestDriveExpenseIds.length+latestReconciledExpenseIds.length;
 const displayAmount=e=>e.currency==='KRW'?won(e.amount):esc(e.currency)+' '+fmt(e.amount);
 const mini=rows=>'<div class="recent-expense-grid">'+rows.map(e=>`<article class="recent-expense-row"><div><strong>${esc(e.label)}</strong><small>${esc(e.date)} · ${esc(e.payer||'미지정')} · ${e.split==='all'?'공동':e.split==='personal'?'개인':'미지정'}</small></div><div class="recent-expense-amount"><strong>${displayAmount(e)}</strong>${e.localCurrency&&e.localAmount!=null&&e.currency!==e.localCurrency?`<small>${esc(e.localCurrency)} ${fmt(e.localAmount)}</small>`:''}</div></article>`).join('')+'</div>';
 const group=(title,rows,total)=>`<div class="recent-expense-group"><h3>${title} <span>${rows.length}건 · ${total}</span></h3>${compact?mini(rows):expenseList(rows,'recent-'+title)}</div>`;
 return `<section class="panel budget-section recent-expenses"><div class="budget-section-head"><div><h2>최근 영수증 반영 현황</h2><p>12/28 구글 드라이브 재대조 · 실제 결제와 잠정 입력 포함</p></div><span class="budget-tag shared">${count}/${expected}건</span></div>${count!==expected?'<p class="budget-warning">기록 수가 대조표와 달라 일부 항목 점검이 필요합니다.</p>':''}${group('12/28 영수증 · 최신 대조',dec28,expenseTotals(dec28))}${group('12/25 오전 신규 업로드',newest,expenseTotals(newest))}${group('12/24 업로드 증빙',drive,expenseTotals(drive))}${group('12/25 추가 대조',statement,expenseTotals(statement))}<p class="budget-footnote">이 목록은 총 경비에 포함된 항목의 빠른 확인용입니다. 다시 더하지 않습니다. 표시일은 업로드일이 아닌 실제 결제일입니다. 긴급출동 현지 금액은 사용자 확인액, 이전 추가 3건 원화액은 미확인입니다. 12/25 새 증빙 4건은 12/24 현지 실제 결제일 기준입니다.</p><div class="actions">${compact?'<a class="btn primary" href="#budget/recent">최근 영수증 상세·수정</a>':'<a class="btn" href="#budget">정산 개요</a>'}<a class="btn soft" href="https://drive.google.com/drive/folders/11_UV-I_ulqH2HYzKu4gDZ64Zzg-iA9dE" target="_blank" rel="noopener noreferrer">경비영수증 폴더</a></div></section>`;
}

function budgetPersonSummary(records,detailed=false){
 const airPlan=data.ledger.find(e=>e.id==='air'&&e.kind==='planning'&&e.currency==='KRW');
 const expectedAir=airPlan?Math.round(airPlan.amount/expenseNames.length):0;
 const airfareRows=records.filter(e=>/항공권|항공료|왕복\s*항공|airfare|air\s*ticket|flight\s*fare/i.test(e.label));
 const converted=budgetConverted(records),{people}=calculatePayerSpending(converted,'KRW',expenseNames,true);
 const extraCurrencies=[...new Set(records.filter(e=>e.currency!=='KRW'&&!(e.currency==='NZD'&&Number(data.fx.value)>0)).map(e=>e.currency))];
 const extraByCurrency=extraCurrencies.map(currency=>({currency,...calculatePayerSpending(records.filter(e=>e.currency===currency),currency,expenseNames)}));
 const fmtExtra=(r,field)=>r.currency+' '+fmt(r.person[field]/r.scale);
 const display=(row,extra,field)=>[row[field]===null?'—':won(row[field]),...extra.filter(r=>r.person[field]!=null&&r.person[field]!==0).map(r=>fmtExtra(r,field))].join(' · ');
 const entries=people.filter(p=>expenseNames.includes(p.name));
 const unassigned=records.filter(e=>e.split==='personal'&&!expenseNames.includes(e.payer)||!['all','personal'].includes(e.split));
 return `<section class="panel budget-section"><div class="budget-section-head"><div><h2>개인별 여행 누적 사용액</h2><p>정산 후 본인이 실제 부담하는 금액입니다. 돌려받을 공동경비는 제외합니다.</p></div><span class="budget-tag">${expenseNames.length}명</span></div>
 <div class="payer-spending-grid">${entries.map(row=>{
  const personal=records.filter(e=>e.payer===row.name&&e.split==='personal');
  const extra=extraByCurrency.map(r=>({...r,person:r.people.find(x=>x.name===row.name)}));
  const airAlready=airfareRows.some(e=>e.split==='all'||(e.split==='personal'&&e.payer===row.name));
  const airEstimate=airAlready?0:expectedAir;
  return `<article class="payer-spending-card"><div class="payer-spending-heading"><h3>${esc(row.name)}</h3></div><div class="payer-spending-total"><span>나의 누적 여행비 (정산 후)</span><strong>${display(row,extra,'burden')}</strong></div>
  <dl class="budget-summary-list"><div><dt>공동경비 1/N 부담액</dt><dd>${display(row,extra,'share')}</dd></div><div><dt>본인 개인경비 (잠정 포함)</dt><dd>${display(row,extra,'personal')}</dd></div><div><dt>공동경비 실제 결제액 (정산 전)</dt><dd>${display(row,extra,'common')}</dd></div>${expectedAir?`<div><dt>왕복 항공료 ${airAlready?'기록 있음':'계획 추정'}</dt><dd>${airAlready?'누적액에 반영':won(airEstimate)}</dd></div><div class="payer-final"><dt>1인 여행 예상비 (항공 포함)</dt><dd>${display({...row,burden:row.burden+airEstimate},extra,'burden')}</dd></div>`:''}</dl>
  ${detailed?`<details class="budget-reference" data-detail-key="${esc('payer-personal-'+row.name)}" open><summary>개인경비 상세 · ${personal.length}건</summary><div class="budget-reference-body">${expenseList(personal,'payer-personal-'+row.name)}</div></details>`:''}</article>`;
 }).join('')}</div>${unassigned.length?`<p class="budget-warning">결제자·분담 미지정 ${unassigned.length}건 · ${expenseTotals(unassigned)}: 개인별 누적액에 배분하지 않았습니다.</p>`:''}<p class="budget-footnote">누적 사용액 = 공동경비 ÷ 3(원 단위 잔여 배분) + 본인 개인경비. 새 경비 추가·수정 시 자동 재계산됩니다. 밀포드·NZeTA는 1인 증빙 단가를 3인에게 잠정 배정했습니다. 기본 누적액에서 항공 계획비는 제외하고, 항공 포함 예상비는 별도 표시합니다. 실제 항공료 항목이 있으면 계획액은 중복 합산하지 않습니다. 환율이 없는 통화는 별도 표시합니다. NZ$1 = ${fmt(Number(data.fx.value))}원 (기존 앱 기준).</p>
 ${!detailed?'<div class="actions"><a class="btn primary" href="#budget/person">개인별 누적액·상세 보기</a><a class="btn soft" href="#budget/personal">개인경비만 보기</a></div>':''}</section>`;
}
function budgetPersonalOnly(records){
 const personal=records.filter(e=>e.split==='personal');
 const people=[...expenseNames,'미지정'].map(name=>({name,items:personal.filter(e=>name==='미지정'?!expenseNames.includes(e.payer):e.payer===name)}));
 return `<section class="panel budget-section"><div class="budget-section-head"><div><h2>개인경비 사용내역</h2><p>공동경비 제외 · 본인만 부담하는 비용</p></div><span class="budget-tag personal">${personal.length}건</span></div><div class="budget-settlement-total"><span>개인경비 합계 (원화 기준)</span><strong>${won(budgetWonTotal(personal))}</strong></div><p class="budget-footnote">통화별 원금: ${expenseTotals(personal)} · 결제자 미지정은 별도 표시</p>${people.map(({name,items})=>`<details class="budget-reference" data-detail-key="${esc('personal-only-'+name)}" open><summary>${esc(name)} · ${items.length}건 · ${won(budgetWonTotal(items))}</summary><div class="budget-reference-body">${expenseList(items,'personal-only-'+name)}</div></details>`).join('')}<div class="actions"><a class="btn" href="#budget/person">개인별 누적 여행비</a></div></section>`;
}

function budgetOverview(records){
 const common=records.filter(e=>e.split==='all'),personal=records.filter(e=>e.split==='personal'),unassigned=records.filter(e=>!['all','personal'].includes(e.split));
 const commonConverted=budgetConverted(common);
 const extras=records.filter(e=>!(e.currency==='KRW'||(e.currency==='NZD'&&Number(data.fx.value)>0)));
 const totals=budgetSettlementData(commonConverted,'KRW',true);
 const krwAmount=rows=>rows.length&&!budgetConverted(rows).length?'환산 미포함':won(budgetWonTotal(rows));
 return `<section class="budget-overview">
 <div class="budget-hero"><div class="budget-hero-top"><span>총 반영 경비 · 원화 기준</span><span>${records.length}건</span></div><strong class="budget-grand-total">${krwAmount(records)}</strong><p>항공·계획비 제외${extras.length?' · 미환산 통화 별도':''}</p>${records.some(e=>e.currency!=='KRW')?`<div class="budget-hero-original">통화별 원금 ${expenseTotals(records)}</div>`:''}</div>
 <div class="budget-kpis"><div class="budget-kpi shared"><span>공동경비</span><strong>${krwAmount(common)}</strong><small>${common.length}건 · 3인 분담</small></div><div class="budget-kpi personal"><span>개인경비</span><strong>${krwAmount(personal)}</strong><small>${personal.length}건 · 별도 정산</small></div><div class="budget-kpi split"><span>1인 공동 부담액</span><strong>${commonConverted.length?(totals.remainder?'약 ':'')+won(Math.round(totals.total/3)):(common.length?'환산 미포함':'0원')}</strong><small>3인 N분의 1</small></div></div>
 <p class="budget-footnote">12/28 신규 영수증 18건 NZD 1,396.04 (1,009,011원) 반영. Why Not Cafe 커피 추가, 아이스크림·건조기 추정액을 카드 증빙 금액으로 정정. 네비스 번지점프 개인경비 수정. 밀포드·NZeTA 3인 개인경비 잠정 반영. 리와카 주유 NZD 250 및 MOBIL 300은 선승인/환불 확인 시 수정.</p>
 ${unassigned.length?`<p class="budget-warning">분담 미지정 ${unassigned.length}건 · ${expenseTotals(unassigned)} (공동/개인 소계에 미포함)</p>`:''}
 ${extras.length?`<p class="budget-warning">환율 미입력으로 원화 합계에서 제외: ${expenseTotals(extras)}. 아래 통화별 원금 정산에는 반영됩니다.</p>`:''}
 </section>
 ${budgetPersonSummary(records)}
 ${recentBudgetEvidence(records,true)}
 ${settlement(records)}
 ${guangzhouReferenceSection()}
 <details class="panel budget-section budget-fold" data-detail-key="budget-evidence"><summary><span><strong>증빙·예산 참고자료</strong><small>계획비는 실제 지출과 구분</small></span></summary><div class="budget-reference-body"><a class="btn soft" href="../legacy.html#nz-budget-section" target="_blank" rel="noopener noreferrer">전체 예상 경비 계산기</a>${ledgerTable(data.ledger.filter(r=>!['milford2','nzeta2'].includes(r.id)))}<p class="budget-footnote">증빙 확인 항목은 이미 반영된 항목입니다. 밀포드·NZeTA는 기존 1인 증빙 단가를 세 명에게 각각 잠정 개인경비로 반영했습니다. 나머지 2인 계획비는 이중 합산하지 않습니다. 개별구매 반영액에는 지정 수량의 비례 배분 및 햇반 표시가격이 포함됩니다.</p><p class="budget-footnote"><b>추가 주차 예산:</b> DOC는 2026년 12월부터 일부 주차장 유료화를 안내합니다. 대부분 30분 NZ$2.50, 하루 NZ$20 기준이며 현장 안내를 확인하세요. 실결제에 미합산.${sources([{label:'DOC 2026.11.16 발표',url:'https://www.doc.govt.nz/news/media-releases/2026-media-releases/start-of-car-park-fees-at-various-doc-sites'}])}</p></div></details>`;
}
function expenseList(records,scope='main'){
 const seedIds=new Set([...seededExpenses().map(e=>e.id),...preparationReceiptGroups.map(g=>g.key)]);
 const byDate=e=>String(e.date||'').replace(/^12\//,'2026-12-');
 const ordered=[...records].reverse().sort((a,b)=>byDate(b).localeCompare(byDate(a)));
 return ordered.length?`<div class="budget-record-list">${ordered.map(e=>{
 const type=e.split==='all'?'shared':e.split==='personal'?'personal':'unknown';
 const qty=e.receiptId&&e.note?String(e.note).split(' · ')[0]:'';
 return `<article class="budget-record">
 <div class="budget-record-main"><b class="budget-record-title">${esc(e.label)}${qty?` <small class="budget-qty">${esc(qty)}</small>`:''}</b><strong class="budget-record-amount amount">${e.currency==='KRW'?fmt(e.amount)+'원':esc(e.currency)+' '+fmt(e.amount)}</strong></div>
 <div class="budget-record-meta">${e.localCurrency&&e.localAmount!=null?`<span>현지 결제 ${esc(e.localCurrency)} ${fmt(e.localAmount)}</span>`:''}<span>${esc(e.vendor||'미기재')}</span><span>${esc(e.category||'기타')}</span><span>${esc(e.date)}</span><span>결제 ${esc(e.payer||'미지정')}</span>${scope!=='main'?`<span class="budget-tag ${type}">${type==='shared'?'공동':type==='personal'?'개인':'미지정'}</span>`:''}</div>
 <div class="budget-record-bottom">${e.note?`<details class="budget-record-note" data-detail-key="${esc(JSON.stringify(['expense-note',scope,e.id]))}"><summary>상세 메모</summary><p>${esc(e.note)}</p></details>`:'<span></span>'}<div class="budget-record-actions"><button type="button" class="btn small" data-edit-expense="${esc(e.id)}" aria-label="${esc(e.label)} 수정">수정</button>${seedIds.has(e.id)?'':`<button type="button" class="btn small danger" data-delete-expense="${esc(e.id)}" aria-label="${esc(e.label)} 삭제">삭제</button>`}</div></div>
 </article>`;
 }).join('')}</div>`:'<p class="empty">기록된 지출이 없습니다.</p>';
}
function expenseGroupSummary(records,key,title){
 const grouped=new Map();
 for(const e of records){const group=(key==='date'?String(e.date||'').replace(/^12\//,'2026-12-'):e[key])||(key==='category'?'기타':'미기재');if(!grouped.has(group))grouped.set(group,[]);grouped.get(group).push(e);}
 const groups=[...grouped].sort(([a],[b])=>a==='미기재'?1:b==='미기재'?-1:key==='date'?b.localeCompare(a):a.localeCompare(b,'ko'));
 return `<section class="panel budget-section budget-group-section"><div class="budget-section-head"><h2>${esc(title)}</h2><span class="budget-tag">${groups.length}${key==='category'?'개 분류':key==='date'?'일':'곳'}</span></div>
 ${groups.length?`<div class="budget-group-list" ${key==='date'?'style="display:grid;gap:12px"':''}>${groups.map(([group,items])=>`<details class="budget-group-detail" ${key==='date'?'style="border:1px solid #a9c6bb;border-radius:12px;overflow:hidden"':''} data-detail-key="${esc(JSON.stringify(['expense-group',key,group]))}"><summary ${key==='date'?'style="background:#e7f1ec;padding:14px;cursor:pointer;color:#194c43"':''}><span class="budget-group-name"><b>${esc(key==='date'&&/^2026-12-\d{2}$/.test(group)?'12월 '+Number(group.slice(-2))+'일 ('+['일','월','화','수','목','금','토'][new Date(group+'T12:00:00').getDay()]+')':group)}</b><small>${items.length}건${key==='date'?' · 눌러서 상세 보기':''}</small></span><strong class="amount budget-group-total">${key==='date'?won(budgetWonTotal(items)):expenseTotals(items)}</strong></summary><div class="budget-group-body">${expenseList(items,JSON.stringify([key,group]))}</div></details>`).join('')}</div>`:'<p class="empty">해당 지출이 없습니다.</p>'}</section>`;
}
function budgetFilterPanel(records,filtered){
 const options=(items,value)=>'<option value="">전체</option>'+items.map(n=>'<option value="'+esc(n)+'"'+(value===n?' selected':'')+'>'+esc(n)+'</option>').join('');
 const splitOptions=[['','전체'],['all','공동경비'],['personal','개인경비'],['unassigned','미지정']].map(([v,n])=>'<option value="'+v+'"'+(budgetFilters.split===v?' selected':'')+'>'+n+'</option>').join('');
 const filterCount=Object.values(budgetFilters).filter(Boolean).length;
 return `<details class="panel budget-section budget-fold budget-filter" data-detail-key="budget-filters"><summary><span><strong>조회 필터${filterCount?' · '+filterCount+'개 적용':''}</strong><small>${filtered.length}건 · ${expenseTotals(filtered)}</small></span></summary><div class="budget-filter-body form-grid"><label>구매처<select id="budget-filter-vendor">${options([...new Set(records.map(e=>e.vendor||'미기재'))],budgetFilters.vendor)}</select></label><label>카테고리<select id="budget-filter-category">${options([...new Set(records.map(e=>e.category||'기타'))],budgetFilters.category)}</select></label><label>분담<select id="budget-filter-split">${splitOptions}</select></label><div class="actions"><button class="btn soft" id="budget-filter-reset" type="button">전체 보기</button></div></div></details>`;
}
function expenseForm(records){return `<form id="expense-form" class="form-grid" novalidate><input type="hidden" name="id" value=""><label>지출일 / 이용일<input type="date" name="date" min="2026-12-01" max="2026-12-31" value="${esc(expenseDate())}" required></label><label>통화<select name="currency"><option>NZD</option><option>KRW</option><option>CNY</option><option>USD</option></select></label><label class="wide">항목<input name="label" maxlength="200" required placeholder="예: 테카포 장보기"></label><label>금액<input type="text" name="amount" maxlength="24" required inputmode="decimal" placeholder="예: 12.50 또는 1,200"></label><label>결제자<select name="payer" required><option value="">선택하세요</option>${expenseNames.map(n=>'<option>'+n+'</option>').join('')}<option>미지정</option></select></label><label>분담<select name="split" required><option value="all">3인 공동 (1/N)</option><option value="personal">개인 지출</option></select></label><label>카테고리<select name="category">${[...new Set([...expenseCategories,...records.map(e=>e.category).filter(Boolean)])].map(n=>'<option>'+esc(n)+'</option>').join('')}</select></label><label class="wide">구매처<input name="vendor" maxlength="80" placeholder="예: PAK’nSAVE, 개별구매"></label><label class="wide">메모<input name="note" maxlength="1900" placeholder="수량·단가·증빙 등"></label><p class="wide budget-form-status" id="expense-form-status" role="status" aria-live="polite">결제자·금액·분담을 입력 후 저장하세요.</p><button class="btn primary" type="submit">지출 저장</button><button class="btn" type="button" id="cancel-expense-edit">취소·접기</button></form>`;}
function openExpenseEntry(focusName='label'){
 const entry=app.querySelector('#expense-entry'),form=app.querySelector('#expense-form');
 if(!entry||!form)return;
 entry.open=true;
 entry.scrollIntoView({behavior:'auto',block:'start'});
 // Prevent the focusing action from undoing the scroll to the editor.
 form.elements.namedItem(focusName)?.focus({preventScroll:true});
}

function budgetRecordSection(records,title,type){
 return `<section class="panel budget-section budget-record-section ${type}"><div class="budget-section-head"><div><h2>${esc(title)} <small>${records.length}건</small></h2><p>${expenseTotals(records)}</p></div><span class="budget-tag ${type}">${type==='shared'?'공동':type==='personal'?'개인':'미지정'}</span></div>${expenseList(records)}</section>`;
}
function budgetPage(arg=''){
 const records=expenseRecords();
 const tab=['person','personal','recent','vendor','category','records'].includes(arg)?arg:'overview';
 const filtered=records.filter(e=>(!budgetFilters.vendor||e.vendor===budgetFilters.vendor)&&(!budgetFilters.category||(e.category||'기타')===budgetFilters.category)&&(!budgetFilters.split||(budgetFilters.split==='unassigned'?!['all','personal'].includes(e.split):e.split===budgetFilters.split)));
 const tabs=[['overview','개요'],['person','개인별 누적액'],['personal','개인경비'],['recent','최근 영수증'],['vendor','구매처'],['category','카테고리'],['records','일자별']];
 const nav=`<nav class="budget-tabs" aria-label="경비 메뉴">${tabs.map(([key,label])=>`<a href="#budget${key==='overview'?'':'/'+key}" ${key===tab?'aria-current="page"':''}>${label}</a>`).join('')}</nav>`;
 let content;
 if(tab==='overview')content=budgetOverview(records);
 else if(tab==='person')content=budgetPersonSummary(records,true);
 else if(tab==='personal')content=budgetPersonalOnly(records);
 else if(tab==='recent')content=recentBudgetEvidence(records);
 else if(tab==='vendor')content=budgetFilterPanel(records,filtered)+expenseGroupSummary(filtered,'vendor','구매처별 지출');
 else if(tab==='category')content=budgetFilterPanel(records,filtered)+expenseGroupSummary(filtered,'category','카테고리별 지출');
 else{
  content=budgetFilterPanel(records,filtered)+expenseGroupSummary(filtered,'date','일자별 사용내역')+(!Object.values(budgetFilters).some(Boolean)?guangzhouReferenceSection():'');
 }
 return heading('','경비와 정산','','<button type="button" class="btn primary budget-add" id="open-expense-entry">+ 지출 추가</button>')+nav+
 `<details id="expense-entry" class="panel budget-section budget-fold budget-entry" data-detail-key="expense-entry"><summary><span><strong>지출 추가 / 수정</strong></span></summary><div class="budget-entry-body">${expenseForm(records)}</div></details>`+content;
}
function docsPage(n=0){
  const d=n?day(n):null,rows=d?docsFor(d):data.docs,files=store.getAttachments().filter(f=>!d||f.date===d.date||f.date===d.id),canStoreFiles=state.attachmentsAvailable!==false;
  return heading('KEEP IT CLOSE','서류함','기존 예약 증빙과 기기에 추가한 파일을 날짜별로 모았습니다.')+`<div class="controls"><label for="doc-date">이용 날짜</label>${daySelect('doc-date',Number(n))}</div><div class="grid">${panel('예약·결제 증빙 '+rows.length+'건',`<p class="meta">Google Drive 원본을 엽니다. 해당 파일에 접근 권한이 있는 계정이 필요합니다.</p>${docRows(rows)||'<p class="empty">이 날짜에 연결된 예약 서류가 없습니다.</p>'}`)}${panel('내 기기에 보관',`<p class="meta">PDF·사진 원본은 파일 보관을 지원하는 브라우저에 저장됩니다. 파일당 최대 10MB. 다른 기기로 자동 전송되지 않습니다.</p>${!canStoreFiles?'<p class="notice-box">이 브라우저의 파일 보관 기능을 현재 사용할 수 없습니다. 기존 예약 서류는 Drive 링크로 열어주세요.</p>':d?`<label class="btn soft" style="cursor:pointer">${icon('docs')} 파일 추가<input class="sr-only" id="file-upload" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" data-day="${d.id}"></label>`:'<p class="notice-box">위에서 이용 날짜를 선택하면 파일을 추가할 수 있습니다.</p>'}${localDocRows(files)||`<p class="meta" style="margin-top:15px">${canStoreFiles?'추가한 기기 파일이 없습니다.':'저장된 기기 파일을 현재 불러올 수 없습니다.'}</p>`}`)}</div>`;
}
function checksPage(){const done=data.checks.filter(c=>state.checks[c.id]).length;return heading('BEFORE WE GO','준비물·확인할 일','권장 확인일 순서입니다. 완료 표시는 저장되며 언제든 다시 바꿀 수 있습니다.')+`<section class="panel"><div class="progress-row"><strong>${done} / ${data.checks.length} 완료</strong><span class="meta">예약·차량·이동 준비</span></div><div class="progress"><span style="width:${100*done/data.checks.length}%"></span></div>${checkRows([...data.checks].sort((a,b)=>a.due.localeCompare(b.due)))}</section>`;}
function foodPage(n=0){
 const d=n?day(n):data.days[Math.max(2,todayIndex())];
 const view=renderPreparation(uiContext(),'meals',n);
 const notes=`<details class="panel section-disclosure" data-detail-key="food-records"><summary><h2>식사 메모·맛본 음식 기록</h2></summary><div class="disclosure-body"><div class="controls"><label for="food-date">날짜</label>${daySelect('food-date',d.dayIndex,null)}</div><form class="note-form" data-note-form="food-${d.id}"><label class="sr-only" for="meal-note">식사 메모</label><textarea id="meal-note" data-note="food-${d.id}" data-note-profile="${esc(state.profile)}" maxlength="12000" placeholder="오늘 장볼 것, 저녁 메뉴, 식당을 기록하세요.">${esc(noteValue('food-'+d.id))}</textarea><div class="actions"><button class="btn soft">메모 저장</button></div></form><div class="food-cards">${data.food.tastes.filter(t=>t.country==='nz'&&t.days?.length).map(t=>`<article class="food-card"><h3>${esc(t.name)}</h3><p>${esc(t.description)}</p><label class="check-row"><input type="checkbox" data-check="taste-${esc(t.id)}" ${state.checks['taste-'+t.id]?'checked':''}><span class="check-title">맛봤어요</span></label></article>`).join('')}</div><a class="legacy-button" href="../legacy.html#nz-food-section" target="_blank" rel="noopener noreferrer">기존 레시피 보기</a></div></details>`;
 return view+notes;
}
function morePage(){return heading('EVERYTHING IN ONE PLACE','자료·준비','여행 중 필요한 자료와 기록을 여기서 찾으세요.')+`<div class="resource-grid"><a class="resource-card" href="./medications.html">${icon('info')}<span><b>상비약·입국 신고</b><small>세관용 영문 목록·신고 유의사항·인쇄</small></span></a></div>`+resourceGrid()+`<div class="legacy-toolbar"><a class="legacy-button" href="../legacy.html" target="_blank" rel="noopener noreferrer" aria-label="기존 자료 보기 · 새 창">기존 자료 보기</a></div>`;}
function settingsPage(){
  const s=state.connection;
  return heading('SAVE YOUR JOURNEY','저장·백업·동기화','내 기록의 저장 상태와 기기 간 연결을 확인합니다.')+`
    ${accountPanel()}
    <section class="panel settings-section"><h2>현재 저장 상태</h2>
      <p><span class="pill ${s.status==='signed-in'?'confirmed':'plan'}">${esc(cloudStatusLabel(s))}</span></p>
      <p>${state.persistent?'체크·메모·후보·추가 경비를 현재 브라우저에 보관합니다.':'기기 저장을 사용할 수 없습니다. 입력한 내용은 백업 파일로 내려받아 보관하세요.'}</p>
      ${state.backend==='localstorage'?'<p class="meta">텍스트 기록은 브라우저의 대체 저장소에 보관합니다. 새로고침 후에도 유지되며 JSON 백업으로 옮길 수 있습니다.</p>':''}
      ${s.pending?`<p class="notice-box">동기화 대기 ${s.pending}건 · 연결이 복구되면 다시 시도합니다.</p>`:''}
      ${s.error?`<p class="notice-box">${esc(s.error)}</p>`:''}
      <p class="meta">새 일정 화면·지도·상품·Drive 서류·날씨를 열 때는 인터넷이 필요합니다.</p>
    </section>
    ${renderCloudConnection({state,esc})}
    <section class="panel settings-section"><h2>내 기록 백업</h2>
      <p>체크·메모·후보 선택·추가 지출을 JSON 파일로 내보내거나 같은 여행의 백업을 가져옵니다. 가져오기는 같은 항목을 갱신하며 다른 항목은 유지합니다.</p>
      <p class="notice-box"><b>PDF·사진 원본은 JSON 백업에 포함되지 않습니다.</b> 원본 파일을 별도로 보관하세요.</p>
      <div class="actions"><button class="btn primary" id="export-data">백업 내보내기</button><label class="btn" style="cursor:pointer">백업 가져오기<input id="import-data" class="sr-only" type="file" accept="application/json,.json"></label></div>
    </section>
    ${renderBackendInfo({esc,external})}`;
}
function sourcesPage(){const all=[...data.attractions.flatMap(x=>x.sources),...data.campGroups.flatMap(g=>g.candidates.flatMap(c=>c.sources)),...data.milford.sources];const unique=[...new Map(all.map(s=>[s.url,s])).values()];return heading('SOURCES & NOTES','정보 출처','2026년 12월 5일 확인. 실시간 운영·공실은 방문 전 공식 안내를 확인하세요.')+`<section class="panel"><h2>일정과 예약 근거</h2><p>기존 v25 일정·22개 Drive 증빙 연결을 보존했습니다. 밀포드 12/20은 운영사 픽업 메일과 클룩 PDF 바우처를 대조했습니다. 중간 관광의 시각은 추천 계획이며 실제 운행·기상에 따라 조정합니다.</p><p>캠핑장 평판의 추천 비율은 CamperMate 표시값입니다. 전국 전체 인기순위나 별점으로 바꾸지 않았으며 조회 시점의 후기 수는 약수로 표시했습니다.</p><p>지도 점선은 방문지의 연결입니다. 차량 길이·도로 통제·교통을 반영한 실제 경로와 다를 수 있으므로 길찾기와 NZTA 안내를 확인합니다.</p></section><section class="panel stack"><h2>사진</h2><p>대표 사진: Bonito Coquito, <i>Hooker Valley Track, Mount Cook, New Zealand</i>, 2016년 10월 29일. 실제 방문일의 사진이나 실시간 현장 상태가 아닙니다. 웹 화면에서 크기·표시 영역을 조정했습니다.</p><div class="actions">${external('사진 원본·작가','https://commons.wikimedia.org/wiki/File:Hooker_Valley_Track,_Mount_Cook,_New_Zealand.jpg')}${external('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/')}</div></section><section class="panel stack"><h2>관광·캠핑장 근거 ${unique.length}개</h2><ul class="source-list">${unique.map(s=>`<li>${external(s.label,s.url,'')}</li>`).join('')}</ul></section>`;}
function route(){const [raw,arg]=location.hash.slice(1).split('/');return {page:raw==='install'?'notifications':['home','day','days','stays','stay','notifications','tours','map','markets','golf','budget','docs','checks','food','more','settings','sources','recommendations','cycling','remaining','christchurch'].includes(raw)?raw:'home',arg:arg||''};}
function updateStatus(){
  state=store.getState();
  const el=document.getElementById('save-status');
  el.textContent=!state.persistent?'기기 저장 실패':state.connection.pending?'동기화 대기 '+state.connection.pending+'건':cloudStatusLabel(state.connection);
  el.title=state.connection.error||(!state.persistent?'입력은 화면에 남아 있습니다. 백업을 내려받아 보관하세요.':'저장·백업 설정');
  el.dataset.state=!state.persistent||state.connection.status==='error'?'error':state.connection.status;
}
function downloadBackup(snapshot,prefix){
  if(!snapshot)throw Error('백업할 기록이 없습니다.');
  const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download=prefix+'-'+new Date().toISOString().slice(0,10)+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
function accountPanel(){
  const files=legacyAttachments.map(file=>{const url=URL.createObjectURL(file.blob);urls.push(url);return `<a class="doc-row" href="${esc(url)}" target="_blank" rel="noopener"><span><b>${esc(file.name)}</b><small>${esc(file.date)} · 이름 등록 전 보관한 원본 사본</small></span></a>`;}).join('');
  return `<section class="panel settings-section account-panel"><div class="mini-heading"><h2>내 계정</h2></div><p class="account-name">${esc(authSession.name)} 님</p><div class="actions"><button class="btn" id="account-logout">로그아웃</button><a class="btn soft" href="#install">앱 설치</a></div></section>${legacyCount||legacyAttachments.length?`<details class="panel settings-section" data-detail-key="legacy-device-records"><summary>이름 등록 전 기기 기록 · ${legacyCount}개${legacyAttachments.length?' / 파일 '+legacyAttachments.length+'개':''}</summary><div class="disclosure-body"><p>기존 공용 기록의 원본을 보존했습니다. 필요한 경우 내 이름의 수첩으로 복사하거나 별도 백업을 받을 수 있습니다. 같은 항목은 기존 값으로 갱신되며, 파일은 아래에서 각각 저장하세요.</p><div class="actions"><button class="btn soft" id="import-legacy">내 기록으로 복사</button><button class="btn" id="export-legacy">기존 기록 백업</button></div>${files}</div></details>`:''}`;
}
function render(){
 if(!data)return;
 if(!authSession||authTransition){renderLocked();return;}
 document.body.classList.remove('is-locked');
 document.getElementById('member-name').textContent=authSession.name+' 님';
 for(const element of app.querySelectorAll('details[data-detail-key]'))disclosureState.set(lastRenderedRoute+'|'+element.dataset.detailKey,element.open);
 captureExpenseDraft();releaseView();updateStatus();refreshNotificationProfile(state);
 const {page,arg}=route();currentPage=page;document.body.dataset.view=page;const active=page==='markets'?'map':['golf','cycling'].includes(page)?'tours':page==='day'?'days':page==='stay'?'stays':['docs','checks','food','settings','sources','notifications'].includes(page)?'more':page;
 document.getElementById('desktop-nav').innerHTML=navItems.map(([k,t])=>`<a href="#${k}" ${k==='days'?'class="nav-priority"':''} ${active===k?'aria-current="page"':''}>${icon(k)}${t}</a>`).join('')+`<a class="journal-nav" href="${JOURNAL_URL}" target="_blank" rel="noopener noreferrer">${icon('journal')}공개 여행일지</a>`;
 document.getElementById('mobile-nav').innerHTML=[['days','하루 일정'],['home','오늘 홈'],['recommendations','추천'],['stays','숙박'],['map','지도'],['more','더보기']].map(([k,t])=>`<a href="#${k}" ${k==='days'?'class="nav-priority"':''} ${(k===active||(k==='more'&&['tours','budget'].includes(active)))?'aria-current="page"':''}>${icon(k)}${t}</a>`).join('');
 const views={christchurch:finaleHTML,remaining:remainingHTML,home:()=>home(arg),recommendations:()=>renderRecommendations(arg,uiContext()),days:daysPage,day:()=>dayDetail(arg),stays:()=>staysPage(arg),stay:()=>renderStayDetail(uiContext(),arg),notifications:()=>renderNotifications(uiContext(),arg),tours:()=>toursPage(Number(arg)||0),map:()=>mapPage(Number(arg)||0),markets:()=>renderMarkets(uiContext(),arg),golf:()=>renderGolf(uiContext(),arg),cycling:renderCyclingGuide,budget:()=>budgetPage(arg),docs:()=>docsPage(Number(arg)||0),checks:()=>renderPreparation(uiContext(),arg||'packing'),food:()=>foodPage(Number(arg)||0),more:morePage,settings:settingsPage,sources:sourcesPage};
 app.innerHTML=views[page]();lastRenderedRoute=page+'/'+arg;
 document.querySelector('.topbar .route-switch')?.remove();
 for(const element of app.querySelectorAll('details[data-detail-key]')){const open=disclosureState.get(lastRenderedRoute+'|'+element.dataset.detailKey);if(open!==undefined)element.open=open;}
 document.title=(page==='day'?day(arg).date+' '+day(arg).title:({christchurch:'크라이스트처치 마지막 이틀',remaining:'남은 여행 한눈에',home:'오늘 여행',recommendations:'먹거리·체험·쇼핑 추천',days:'하루 일정',stays:'전체 숙박',stay:'숙박 상세',notifications:'설치·일정 알림',tours:'관광·체험',map:'여행 지도',markets:'구간별 마트·장보기',golf:'골프·장비 대여',cycling:'와나카 자전거 코스',budget:'경비와 기록',docs:'서류함',checks:'여행 준비·장보기',food:'식사·장보기',more:'자료·준비',settings:'저장·동기화',sources:'정보 출처'})[page])+' · snuTrip';
 if(page==='day'){
  app.querySelectorAll('[data-book-tab]').forEach(button=>button.onclick=()=>{
   app.querySelector('.taka-layout').dataset.bookView=button.dataset.bookTab;
   app.querySelectorAll('[data-book-tab]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
  });
  mountDailyMap(day(arg));const activeDate=app.querySelector('.date-strip [aria-current]');if(activeDate){const strip=activeDate.parentElement;strip.scrollLeft=Math.max(0,activeDate.offsetLeft-strip.offsetLeft-strip.clientWidth/2+32);}cleanupDayWeather=hydrateDayWeather(app,uiContext(),day(arg));}
 if(page==='map'&&Number(arg)&&day(arg)?.cyclingRoute?.length)mountDailyMap(day(arg));
 if(page==='remaining')cleanupRemaining=mountRemaining();
 if(page==='christchurch')cleanupRemaining=mountFinale();
 if(page==='cycling')cleanupCycling=mountCyclingGuide(app);
 if(page==='home')void hydrateDashboard(uiContext(),arg);
 if(page==='budget')restoreExpenseDraft();
 if(page==='notifications')cleanupInstall=bindNotifications(uiContext(),arg);
 if(page==='checks'||page==='food')cleanupPreparation=bindPreparation(app,uiContext());
 if(['markets','golf','checks'].includes(page))cleanupRoadbook=bindRoadbook(app,uiContext());
 refreshNotificationProfile(state);
 lastRenderedState=viewFingerprint(state);
}
app.addEventListener('change',async e=>{
  if(!authSession||authTransition)return;
  const el=e.target;
  const filterKey={'budget-filter-vendor':'vendor','budget-filter-category':'category','budget-filter-split':'split'}[el.id];
  if(filterKey){budgetFilters[filterKey]=el.value;render();return;}
  const selectors={'tour-date':'tours','map-date':'map','doc-date':'docs','food-date':'food'};
  if(selectors[el.id]){location.hash=selectors[el.id]+'/'+el.value;return;}
  try{
    if(el.dataset.check){await store.setCheck(el.dataset.check,el.checked);if(currentPage==='checks')render();}
    if(el.id==='file-upload'&&el.files[0]){
      const f=el.files[0];
      await store.addAttachment({id:crypto.randomUUID(),name:f.name,date:el.dataset.day,blob:f});
      render();notify('파일을 이 기기에 보관했습니다.');
    }
    if(el.id==='import-data'&&el.files[0]){
      const importingProfile=store.getState().profile,importingEpoch=authEpoch;
      await flushPendingNotes();
      const f=el.files[0];if(f.size>3*1024*1024)throw Error('3MB 이하의 여행 수첩 백업을 선택하세요.');
      const result=JSON.parse(await f.text());
      if(!authSession||authTransition||authEpoch!==importingEpoch||store.getState().profile!==importingProfile)throw Error('이름이 바뀌어 백업 가져오기를 중단했습니다. 현재 이름에서 다시 선택하세요.');
      await store.importData(result);
      render();notify('백업의 기록을 가져왔습니다. 첨부파일 원본은 별도로 보관하세요.');
    }
  }catch(error){
    if(el.dataset.check)el.checked=!!store.getState().checks[el.dataset.check];
    updateStatus();notify(error.message||'저장하지 못했습니다.');
  }
});
app.addEventListener('input',e=>{
  if(!authSession||authTransition)return;
  const el=e.target;
  if(el.dataset.note){queueNote(el);return;}
  const form=el.closest('form');if(form)form.dataset.dirty='true';
});
app.addEventListener('focusout',e=>{
  if(!authSession||authTransition)return;
  const el=e.target;
  if(el.dataset.note){const key=queueNote(el,false);void flushNote(key).catch(error=>notify(error.message)).finally(scheduleStoreRender);}
  else scheduleStoreRender();
});
app.addEventListener('submit',async e=>{
  if(e.target.id==='device-login-form'||!authSession||authTransition)return;
  e.preventDefault();
  const form=e.target;
  if(form.id==='expense-form'&&expenseSaving)return;
  const submit=form.querySelector('button[type="submit"],button:not([type])');
  const savingExpense=form.id==='expense-form';
  const savingProfile=store.getState().profile;
  if(savingExpense){expenseSaving=true;if(submit)submit.disabled=true;}
  try{
    if(form.dataset.noteForm){
      const key=queueNote(form.querySelector('textarea'),false);await flushNote(key);notify('메모를 저장했습니다.');
    }
    if(savingExpense){
      const values=Object.fromEntries(new FormData(form));
      const status=form.querySelector('#expense-form-status');
      if(status)status.textContent='저장 중…';
      const record=buildExpenseRecord(values,expenseNames);
      // Retain this ID even if a storage write fails after updating the in-memory record.
      form.elements.namedItem('id').value=record.id;form.dataset.dirty='true';
      expenseDrafts.set(savingProfile,Object.fromEntries(new FormData(form)));
      await store.setExpense(record,{expectedProfile:savingProfile});
      if(store.getState().profile!==savingProfile)throw Error('저장 계정이 변경되었습니다. 기존 계정에서 확인하세요.');
      expenseDrafts.delete(savingProfile);delete form.dataset.dirty;
      Object.assign(budgetFilters,{vendor:'',category:'',split:''});
      const entry=app.querySelector('#expense-entry');if(entry)entry.open=false;
      if(route().page==='budget'&&route().arg)location.hash='budget';else render();
      const total=store.getState();
      notify('지출 저장 완료 · '+record.currency+' '+fmt(record.amount)+' · '+(record.split==='all'?'3인 공동 정산 반영':'개인 경비 반영')+(total.connection.pending?' · 동기화 대기':'')+'.');
      app.querySelector('.budget-hero')?.scrollIntoView({block:'start'});
    }
  }catch(error){const message=error.message||'입력 내용을 확인하세요.';if(savingExpense){const status=form.querySelector('#expense-form-status');if(status)status.textContent=message;form.dataset.dirty='true';}notify(message);}
  finally{if(savingExpense){expenseSaving=false;if(submit&&submit.isConnected)submit.disabled=false;}scheduleStoreRender();}
});
app.addEventListener('click',async e=>{
  if(!authSession||authTransition)return;
  const button=e.target.closest('button');if(!button)return;
  try{
    if(button.dataset.itemRecord!==undefined){const d=day(route().arg),i=Number(button.dataset.itemRecord),s=d.timeline[i],key='activity-'+routeChoice+'-'+d.id+'-'+(s.recordKey??i);const memo=prompt('관광 메모',noteValue(key));if(memo===null)return;await store.setNote(key,memo,{expectedProfile:state.profile});const amount=prompt('실제 추가 지출 NZD (없으면 비워두세요)','');if(amount!==null&&amount.trim()){const payer=prompt('결제자 (한상호 / 류준호 / 정형모)','한상호');if(payer===null){notify('메모만 저장했습니다.');return;}await store.setExpense(buildExpenseRecord({date:d.id,label:s.title,amount,currency:'NZD',category:'관광·입장',note:memo,payer,split:confirm('3인 공동 지출인가요?')?'all':'personal'},expenseNames),{expectedProfile:state.profile});}notify('기록을 저장했습니다.');return;}
    if(button.id==='account-logout'){await logout();return;}
    if(button.id==='export-legacy'){downloadBackup(legacySnapshot,'hansTrip-before-login');notify('이름 등록 전 기기 기록을 백업했습니다.');return;}
    if(button.id==='import-legacy'){
      button.disabled=true;await flushPendingNotes();await store.importData(legacySnapshot);render();notify('이름 등록 전 기록을 내 수첩에 복사했습니다.');return;
    }
    if(button.dataset.campGroup){await store.selectCamp(button.dataset.campGroup,button.dataset.campId);render();notify('내 후보에 반영했습니다. 숙박 예약은 별도로 진행하세요.');}
    if(button.id==='budget-filter-reset'){Object.assign(budgetFilters,{vendor:'',category:'',split:''});render();return;}
    if(button.id==='open-expense-entry'){openExpenseEntry();return;}
    if(button.id==='cancel-expense-edit'){const f=app.querySelector('#expense-form');if(!f)return;expenseDrafts.delete(state.profile);f.reset();f.elements.namedItem('id').value='';delete f.dataset.dirty;const entry=app.querySelector('#expense-entry');if(entry){entry.open=false;entry.querySelector('summary')?.focus({preventScroll:true});}notify('입력 내용을 취소했습니다.');return;}
    if(button.dataset.editExpense){const record=expenseRecords().find(x=>x.id===button.dataset.editExpense);const f=app.querySelector('#expense-form');if(!record||!f)return;for(const [k,v] of Object.entries(record)){const field=f.elements.namedItem(k);if(field)field.value=k==='date'&&/^12\//.test(v)?'2026-'+v.replace('/','-'):v;}f.dataset.dirty='true';openExpenseEntry('payer');notify('구매처·카테고리·결제자와 분담을 수정한 뒤 저장하세요.');return;}
    if(button.dataset.deleteExpense){await store.deleteExpense(button.dataset.deleteExpense);render();notify('추가 지출을 삭제했습니다.');}
    if(button.dataset.deleteFile){await store.deleteAttachment(button.dataset.deleteFile);render();notify('이 기기에 보관한 사본을 삭제했습니다.');}
    if(button.id==='export-data'){
      await flushPendingNotes();
      const b=await store.exportData();const url=URL.createObjectURL(new Blob([JSON.stringify(b,null,2)],{type:'application/json'}));
      const a=document.createElement('a');a.href=url;a.download='hansTrip-backup-'+new Date().toISOString().slice(0,10)+'.json';
      a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);notify('기록 백업을 내려받았습니다. PDF·사진 원본은 포함되지 않습니다.');
    }
    if(button.id==='prepare-cloud'){
      button.disabled=true;await store.prepareCloud();render();return;
    }
    if(button.id==='connect-cloud'){
      const profile=store.getState().profile;
      if([...pendingNotes.values()].some(record=>record.profile===profile)){
        await flushPendingNotes();notify('메모를 저장했습니다. Google 계정으로 연결을 다시 눌러주세요.');return;
      }
      button.disabled=true;
      // The prepared SDK opens the popup in this click's user activation.
      await store.connectCloud();render();notify('Google 계정과 여행 기록을 연결했습니다.');return;
    }
    if(['disconnect-cloud','sync-now'].includes(button.id)){
      button.disabled=true;await flushPendingNotes();
      await ({'disconnect-cloud':store.disconnectCloud,'sync-now':store.syncNow})[button.id]();
      render();notify('저장 상태를 갱신했습니다.');
    }
  }catch(error){button.disabled=false;notify(error.message||'처리하지 못했습니다.');updateStatus();scheduleStoreRender();}
});
window.addEventListener('hashchange',async()=>{
  if(location.hash==='#main-content')return;
  if(!authSession){render();if(location.hash==='#install')app.querySelector('[data-install-card]')?.scrollIntoView({block:'start'});return;}
  const requestedHash=location.hash;
  try{await flushPendingNotes();}catch(error){notify(error.message);}
  if(location.hash!==requestedHash)return;
  render();window.scrollTo(0,0);
});
window.addEventListener('pagehide',()=>{void flushPendingNotes().catch(()=>{});});
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden')void flushPendingNotes().catch(()=>{});
  else{if(authSession)deviceAuth.getDeviceSession();scheduleStoreRender();}
});
document.getElementById('member-logout').addEventListener('click',()=>void logout());
async function loadTripData(){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
  try{
    const response=await fetch('./trip-data.json?v=34.0',{signal:controller.signal});
    if(!response.ok)throw Error('일정 파일을 불러오지 못했습니다. 잠시 후 다시 열어주세요.');
    return applyRoadbookTripUpdates(await response.json());
  }catch(error){
    if(error.name==='AbortError')throw Error('연결이 느려 일정을 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 열어주세요.');
    throw error;
  }finally{clearTimeout(timer);}
}
async function init(){
  initPWA();
  try{
    const [itinerary]=await Promise.all([loadTripData(),store.initStore(),deviceAuth.initDeviceAuth().catch(error=>{lastLoginError=error.message;return null;})]);
    baseTripData=itinerary;data=enrichRoute(baseTripData,routeChoice);
    legacySnapshot=await store.exportData();legacyAttachments=store.getAttachments();
    legacyCount=Object.keys(legacySnapshot.checks||{}).length+Object.keys(legacySnapshot.notes||{}).length+Object.keys(legacySnapshot.camps||{}).length+(legacySnapshot.expenses||[]).length;
    initNotifications({data,store,notify,render,isActive:()=>!!authSession&&!authTransition});
    for(const g of data.campGroups)for(const c of g.candidates)c.id=c.id||g.key+'-'+asciiSlug(c.name);
    state=store.getState();store.onChange(storeChanged);
    if(firebaseConfig?.projectId&&cloudDeployment.googleSignInEnabled)void store.prepareCloud();
    deviceAuth.onDeviceAuthChange(next=>{void queueAuthSession(next);});
    const restored=deviceAuth.getDeviceSession();
    if(restored){await queueAuthSession(restored);continueAfterLogin();}else render();
  }catch(error){
    app.innerHTML=`<section class="loading-panel"><h1>수첩을 열지 못했습니다</h1><p>${esc(error.message)}</p><div class="actions"><button class="btn" onclick="location.reload()">다시 불러오기</button></div></section>`;
  }
}
void init();

