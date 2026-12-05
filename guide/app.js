import * as store from './storage.js?v=28.0';
import {renderDashboard,hydrateDashboard,cleanupDashboard,dashboardSelection} from './dashboard.js?v=27.0';
import {renderStays,renderStayDetail,buildStayEntries} from './stays-ui.js?v=27.0';
import {initNotifications,renderNotifications,bindNotifications,refreshNotificationProfile} from './notifications.js?v=28.0';
import * as deviceAuth from './device-auth.js?v=28.0';
import {renderLoginPage,bindLoginPage} from './login-ui.js?v=28.0';
import {initPWA} from './pwa.js?v=28.0';

const app=document.getElementById('app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=v=>{try{const u=new URL(v,location.href);return ['https:','http:','blob:'].includes(u.protocol)?u.href:'#';}catch{return '#';}};
const fmt=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:2});
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const short=iso=>iso.slice(5).replace('-','/');
const external=(label,url,cls='btn small')=>`<a class="${cls}" href="${esc(safeURL(url))}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const mapURL=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const ICONS={notifications:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M9 21h6"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',days:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16M8 14h3m2 0h3M8 17h3"/>',stays:'<path d="m2 20 10-17 10 17ZM12 3v17M8 20l4-7 4 7"/>',tours:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6Z"/>',map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/>',budget:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10V5l14-2v3m0 8h4v4h-4Z"/>',docs:'<path d="M6 3h9l4 4v14H6ZM14 3v5h5M9 12h7m-7 4h7"/>',checks:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/>',food:'<path d="M5 3v7m3-7v7m-6-7v7q3 5 6 0M5 14v7m12-18v18m0-18c-5 3-5 9 0 9"/>',more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',settings:'<path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.5 5.5l2 2m9 9 2 2m0-13-2 2m-9 9-2 2"/><circle cx="12" cy="12" r="5"/>',cloud:'<path d="M6 18a5 5 0 1 1 1-10 6 6 0 0 1 12 2 4 4 0 0 1-1 8Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>'};
const icon=k=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${ICONS[k]||ICONS.info}</svg>`;
const navItems=[['home','오늘'],['days','하루 일정'],['stays','전체 숙박'],['tours','관광·체험'],['map','여행 지도'],['budget','여행 경비'],['more','자료·준비']];
let data,state,urls=[],noticeTimer,weatherToken=0,currentPage='home';
let noteRevision=0,expenseSaving=false,storeRenderTimer,needsStoreRender=false,lastRenderedState='';
const pendingNotes=new Map(),noteSaves=new Map();
const expenseDrafts=new Map();
const disclosureState=new Map();
let lastRenderedRoute='';
let authSession=null,authTransition=false,authWork=Promise.resolve(),authEpoch=0;
let cleanupLogin,cleanupInstall,lastLoginError='',legacySnapshot=null,legacyAttachments=[],legacyCount=0;
const uiContext=()=>({data,state,esc,external,icon,badge,chosenCamp,campGroup,sleepOf,docsFor,docRows,heading,panel,checkRows,short,fmt,mapURL,campCard,sources,stayEntryFor:d=>buildStayEntries(uiContext()).find(entry=>entry.days.some(x=>x.id===d.id))});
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
function viewFingerprint(value){return JSON.stringify({profile:value.profile,checks:value.checks,notes:value.notes,camps:value.camps,expenses:value.expenses,persistent:value.persistent,connection:value.connection});}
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
  cleanupLogin?.();cleanupLogin=null;cleanupInstall?.();cleanupInstall=null;
  cleanupDashboard();clearTimeout(storeRenderTimer);needsStoreRender=false;
  urls.forEach(u=>URL.revokeObjectURL(u));urls=[];weatherToken++;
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
}
function renderLocked(){
  document.body.classList.add('is-locked');
  document.getElementById('schedule-alert')?.remove();
  if(!authTransition&&app.querySelector('#device-login-form'))return;
  releaseView();
  document.title=(authTransition?'여행 수첩 준비':'로그인')+' · hansTrip';
  if(authTransition){app.innerHTML='<section class="auth-loading" id="main-content" role="status"><img class="loading-mark" src="./assets/icon-192.png" alt=""><h1>내 여행 수첩을 여는 중</h1><p>이름별로 보관한 기록을 준비하고 있습니다.</p></section>';return;}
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
    render();window.scrollTo(0,0);
  }});
  if(location.hash==='#install')requestAnimationFrame(()=>app.querySelector('[data-install-card]')?.scrollIntoView({block:'start'}));
}
function queueAuthSession(next){
  const epoch=++authEpoch;
  captureExpenseDraft();
  authTransition=true;authSession=null;renderLocked();
  const task=authWork.catch(()=>{}).then(async()=>{
    await flushPendingNotes();
    if(epoch!==authEpoch)return;
    if(store.getState().connection.status==='signed-in')await store.disconnectCloud();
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
const campKeys={s15:'tekapo',s21:'wanaka',s23:'haast',s24:'franz-josef',s26:'punakaiki',s27:'arthurs-pass',s28:'christchurch'};
const notify=message=>{clearTimeout(noticeTimer);document.getElementById('notice').textContent=message;noticeTimer=setTimeout(()=>document.getElementById('notice').textContent='',5500);};
const panel=(title,body,cls='')=>`<section class="panel ${cls}"><h2>${title}</h2>${body}</section>`;
const heading=(label,title,description='',action='')=>`<div class="pagehead" id="main-content"><div><span class="small-label">${esc(label)}</span><h1>${esc(title)}</h1>${description?`<p>${esc(description)}</p>`:''}</div>${action}</div>`;
const sources=items=>items?.length?`<div class="source-links">${[...new Map(items.map(s=>[s.url,s])).values()].map(s=>external(s.label,s.url,'')).join('')}</div>`:'';
const badge=(value)=>`<span class="pill ${value==='confirmed'?'confirmed':value==='candidate'?'candidate':'plan'}">${value==='confirmed'?'예약 확인':value==='candidate'?'미예약 후보':'이동'}</span>`;
function todayIndex(){return dashboardSelection(data.days,'',new Date()).day?.dayIndex-1||0;}
const day=n=>data.days[Math.max(0,Math.min(18,(Number(n)||1)-1))];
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
function meals(d){return Object.entries(d.meals).map(([k,v])=>`<div class="meal-row"><strong>${({breakfast:'아침',lunch:'점심',dinner:'저녁'})[k]}</strong><span>${esc(v)}</span></div>`).join('');}
function home(arg=''){return renderDashboard(uiContext(),arg);}
function resourceGrid(){return `<div class="resource-grid">${[['notifications','설치·알림','앱 설치와 일정 알림'],['docs','서류함','예약·결제 증빙 22건'],['budget','경비 기록','확인액과 추가 지출'],['food','식사·장보기','날짜별 식사와 기존 자료'],['checks','준비물·확인','예약·차량·여행 준비'],['map','지도·동선','방문지와 길찾기'],['settings','저장·동기화','기기 저장과 백업']].map(([id,title,desc])=>`<a class="resource-card" href="#${id}">${icon(id)}<span><b>${title}</b><small>${desc}</small></span></a>`).join('')}</div>`;}
function daysPage(){return heading('19 DAYS ON THE ROAD','하루 일정','날짜를 열면 동선·관광·숙박·식사·서류를 함께 볼 수 있습니다.',`<a class="btn soft" href="#map">전체 지도</a>`)+`<div class="panel route-list">${data.days.map(d=>dayRow(d)).join('')}</div><p class="meta" style="margin-top:15px">운전시간은 계획용 근사값입니다. 사진 정차·식사·장보기·산책 시간은 별도로 확보합니다.</p>`;}
function stayPanel(d){
  const entry=buildStayEntries(uiContext()).find(x=>(x.days||[]).some(day=>day.id===d.id)),g=campGroup(d),c=data.confirmedStays.find(x=>x.key===d.stay);
  const id=entry?.id||(d.stay==='flight'||d.stay==='end'?d.stay+'-'+d.id:d.stay);
  return `<div class="mini-heading"><h2>오늘 밤</h2>${badge(d.status)}</div><a class="stay-name stay-title-link" href="#stay/${esc(id)}">${esc(sleepOf(d))}</a><p class="stay-info">${g?'미예약 · 선택한 후보':c?esc(c.note):d.stay==='gz'?'광저우 호텔 · 예약 확인':'항공 이동·귀가'}</p><div class="actions"><a class="btn small soft" href="#stay/${esc(id)}">숙박·바우처</a><a class="btn small" href="#stays">전체 숙박</a></div>`;
}
function tourCard(t,dates=[],region=''){
  return `<article class="tour-card compact-tour"><div class="pills"><span class="pill plan">선택 체험</span>${dates.map(x=>`<a class="pill" href="#day/${data.days.find(d=>d.id===x)?.dayIndex||1}">${short(x)}</a>`).join('')}</div><details class="plain-disclosure" data-detail-key="tour-${esc(t.name)}"><summary><h3 class="tour-title">${esc(t.name)}</h3><span class="duration">${esc(t.duration||'상품별 확인')}</span></summary><div class="disclosure-body"><p>${esc(t.whatToEnjoy||'')}</p><div class="when"><b>추천 시간</b><br>${esc(t.when||region)}</div>${t.note?`<p class="note">${esc(t.note)}</p>`:''}</div></details><div class="actions">${(t.links||[]).map(s=>external(s.label,s.url)).join('')}</div></article>`;
}
function dayDetail(n){
 const d=day(n),rs=dayResearch(d),rows=docsFor(d),next=data.days[d.dayIndex];
 const reminders=data.checks.filter(x=>x.dayId===d.id||x.due===d.id);
 const highlightRows=rs.flatMap(r=>r.highlights).map((h,i)=>`<details class="info-disclosure" data-detail-key="highlight-${i}"><summary><b>${esc(h.name)}</b><span>${esc(h.duration||'볼거리 안내')}</span></summary><div class="disclosure-body"><p>${esc(h.whatToDo)}</p>${h.note?`<p class="meta">${esc(h.note)}</p>`:''}</div></details>`).join('');
 return `${dateStrip(d)}<header class="day-header compact-day-header" id="main-content"><span class="small-label">DAY ${String(d.dayIndex).padStart(2,'0')} · 2026.${d.date.replace('/','.')} (${d.dow})</span><h1>${esc(d.title)}</h1><p class="subtitle">${esc(d.subtitle)}</p><div class="pills"><span class="pill">${esc(d.drive)}</span>${badge(d.status)}</div><div class="day-toolbar"><div class="actions"><a class="btn small soft" href="#home/${d.dayIndex}">이날 요약</a><a class="btn small" href="#map/${d.dayIndex}">지도·길찾기</a></div><div class="actions">${d.dayIndex>1?`<a class="btn small" href="#day/${d.dayIndex-1}">전날</a>`:''}${next?`<a class="btn small" href="#day/${next.dayIndex}">다음 날</a>`:''}</div></div></header>
 ${d.dayIndex===8?`<div class="notice-box green compact-callout"><strong>07:50 Lakeview 리셉션 도착 · 08:00 출발</strong><span>07:55까지 준비 · 17:30 전후 복귀 예정 · 확인 바우처 1인분</span></div>`:''}
 <div class="day-layout"><div class="day-content">${panel('시간순 일정',`<p class="meta compact-hint">제목을 누르면 설명과 지도가 열립니다.</p><div class="compact-timeline">${d.timeline.map((s,i)=>`<details class="timeline-disclosure" data-detail-key="timeline-${i}"><summary><span class="timeline-time">${esc(s.time)}</span><span><b>${esc(s.title)}</b><small>${esc(s.kind)}</small></span></summary><div class="disclosure-body"><p>${esc(s.detail)}</p>${s.query?external('장소 지도',mapURL(s.query),'btn small'):''}</div></details>`).join('')}</div><details class="plain-disclosure schedule-notes" data-detail-key="day-context"><summary>하루 설명·시간 기준</summary><div class="disclosure-body"><p>${esc(d.summary)}</p><p class="meta">${esc(d.timelineLabel)}</p>${d.dayIndex===8?`<p>Te Anau Lakeview Holiday Park & Marakura Motels 정문 인근 Reception에서 픽업합니다. 시내 정류장까지 걸어갈 필요가 없습니다. 운영사 메일·클룩 바우처 대조 기준이며 일행 2명분은 별도 확인이 필요합니다.</p>`:''}</div></details>`)}
 ${highlightRows?panel('볼거리·즐길 거리',highlightRows+`<details class="plain-disclosure schedule-notes" data-detail-key="sight-sources"><summary>운영·주차 안내와 출처</summary><div class="disclosure-body">${rs.map(r=>`${r.parkingNote?`<p>${esc(typeof r.parkingNote==='string'?r.parkingNote:JSON.stringify(r.parkingNote))}</p>`:''}${r.accessStatus?`<p class="meta">${esc(typeof r.accessStatus==='string'?r.accessStatus:JSON.stringify(r.accessStatus))}</p>`:''}${sources(r.sources)}`).join('')}</div></details>`,'stack'):''}
 ${d.dayIndex===8?panel('밀포드에서 볼 것',`<div>${data.milford.viewingTips.map((v,i)=>`<details class="info-disclosure" data-detail-key="milford-${i}"><summary><b>${esc(v.place)}</b></summary><div class="disclosure-body"><p>${esc(v.detail)}</p></div></details>`).join('')}</div><details class="plain-disclosure schedule-notes" data-detail-key="milford-sources"><summary>상품 포함 사항·운영 안내·출처</summary><div class="disclosure-body"><p class="meta">${esc(data.milford.viewingTipsNote||'')}</p><p>${esc(data.milford.optionalAfterTour.note)}</p>${sources(data.milford.sources)}</div></details>`,'stack'):''}
 ${rs.some(r=>r.optionalTours.length)?`<details class="panel stack section-disclosure" data-detail-key="optional-tours"><summary><h2>선택 체험</h2><span>${rs.flatMap(r=>r.optionalTours).length}개 · 필요한 것만 골라보기</span></summary><div class="disclosure-body"><p class="meta">시간·날씨·컨디션에 맞춰 선택합니다. 날짜별 좌석과 최종가격은 판매처에서 확인하세요.</p><div class="tour-grid">${rs.flatMap(r=>r.optionalTours).map(t=>tourCard(t)).join('')}</div></div></details>`:''}
 <details class="panel stack section-disclosure" data-detail-key="day-note"><summary><h2>메모·비 오는 날 대안</h2><span>${noteValue(d.id)?'저장된 메모 있음':'필요할 때 펼치기'}</span></summary><div class="disclosure-body"><p class="notice-box">${esc(d.rainPlan)}</p><form class="note-form" data-note-form="${d.id}"><label class="sr-only" for="day-note">${d.date} 메모</label><textarea id="day-note" data-note="${d.id}" data-note-profile="${esc(state.profile)}" maxlength="12000" placeholder="오늘 바꾼 계획과 기억을 적어두세요.">${esc(noteValue(d.id))}</textarea><div class="actions"><button type="submit" class="btn soft">메모 저장</button><span class="meta">입력 후 자동 저장</span></div></form></div></details>
 </div><aside class="day-side"><section class="panel">${stayPanel(d)}</section><section class="panel"><h2>방문일 날씨</h2><div class="weather-panel" id="weather-${d.dayIndex}"><p class="meta">예보를 확인하고 있습니다.</p></div></section>${panel('관련 서류',rows.length?docRows(rows):'<p class="meta">연결된 예약 서류가 없습니다.</p>')}${panel('확인할 일',checkRows(reminders)+`<a class="text-link" href="#notifications/${d.dayIndex}">이날 알림 설정</a>`)}<details class="panel section-disclosure" data-detail-key="day-meals"><summary><h2>식사·다음 날 준비</h2></summary><div class="disclosure-body">${meals(d)}<p class="stay-info" style="margin-top:12px">${esc(d.tomorrow)}</p></div></details></aside></div>`;
}
function campCard(c,g){const selected=chosenCamp(g)?.id===c.id;return `<article class="camp-card compact-camp ${selected?'is-selected':''}"><div class="rank-row"><span class="rank">${c.rank}순위${g.key==='tekapo'&&c.rank===1?' · 최우선':''}</span><span class="pill candidate">미예약</span></div><details class="plain-disclosure" data-detail-key="camp-${esc(c.id)}"><summary><h3>${esc(c.name)}</h3><span class="meta">추천 이유·시설 보기</span></summary><div class="disclosure-body">${c.popularity?external(c.popularity.display,c.popularity.sourceUrl,'popularity'):''}<p>${esc(c.summary)}</p><ul class="facilities">${c.facilities.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p><b>추천 이유</b><br>${esc(c.rankReason)}</p><p>${esc(c.booking)}</p><p>${esc(c.caution)}</p>${c.estimatedPrice?`<p>${esc(c.estimatedPrice)}</p>`:''}${sources(c.sources)}</div></details><div class="actions">${external('시설·예약',c.url)}${external('지도',mapURL(c.mapQuery))}</div><button class="btn choose ${selected?'selected':'soft'}" data-camp-group="${g.key}" data-camp-id="${c.id}">${selected?'현재 내 후보':'내 후보로 선택'}</button></article>`;}

function staysPage(key){return renderStays(uiContext(),key);}
function toursPage(n=0){const chosen=n?day(n):null,rs=chosen?dayResearch(chosen):data.attractions;const list=[];for(const r of rs)for(const t of r.optionalTours){const k=t.name+'|'+t.links?.[0]?.url;const old=list.find(x=>x.key===k);if(old)old.dates=[...new Set([...old.dates,...r.dates])];else list.push({...t,key:k,dates:r.dates,region:r.region});}return heading('A LITTLE MORE TO EXPERIENCE','관광·체험','무엇을 보고 즐길지, 어느 날 넣을지 함께 정리했습니다.')+`<div class="controls"><label for="tour-date">이용 날짜</label>${daySelect('tour-date',Number(n))}</div>${!chosen||chosen.dayIndex===8?`<div class="event-banner">${icon('tours')}<div><h3>12/20 밀포드사운드 · 예약 일정</h3><p>Fiordland Tours · 08:00 출발 · 자연 크루즈 1시간 45분 · 모닝티와 점심 포함.</p><a class="text-link" href="#day/8">메일·바우처를 반영한 하루 보기</a></div></div>`:''}<div class="notice-box">선택 관광은 기본 일정과 교체하거나 여유 시간에 넣습니다. 12/18은 곤돌라·루지와 TSS Earnslaw 중 하나, 12/16은 긴 트레킹과 빙하호 보트 중 주력 코스를 고르세요. 표시된 링크는 실제 상품·운영사 페이지이며 날짜별 공실·현재 판매가는 미확인입니다.</div><div class="tour-grid">${list.map(t=>tourCard(t,t.dates,t.region)).join('')}</div>${!list.length?'<p class="empty">이 날짜는 별도 유료 체험보다 이동과 기본 관광을 중심으로 계획했습니다.</p>':''}<div class="section-heading"><h2>무료 산책·관광포인트도 함께</h2></div><div class="panel route-list">${rs.map(r=>dayRow(data.days.find(d=>d.id===r.dates[0]),false)).join('')}</div>`;}
function pointsOf(d){const pts=(d.mapPoints||[]).map(p=>({...p}));const g=campGroup(d);if(g){const c=chosenCamp(g),i=pts.findIndex(p=>p.type==='stay');const p={name:c.name,type:'stay',query:c.mapQuery,description:'미예약 후보 · 선택은 예약이 아님',time:''};if(i>=0)pts[i]=p;else pts.push(p);}return pts;}
function routeURL(d){let pts=pointsOf(d);const previous=data.days[d.dayIndex-2];if(previous&&d.km>0){const p=pointsOf(previous).find(x=>x.type==='stay');if(p)pts=[{...p,name:'출발 · '+p.name},...pts];}const names=pts.map(p=>p.query||p.name).filter((v,i,a)=>i===0||v!==a[i-1]);if(names.length<2)return mapURL(names[0]||d.title);const u=new URL('https://www.google.com/maps/dir/');u.searchParams.set('api','1');u.searchParams.set('origin',names[0]);u.searchParams.set('destination',names.at(-1));u.searchParams.set('travelmode','driving');if(names.length>2)u.searchParams.set('waypoints',names.slice(1,-1).slice(0,8).join('|'));return u.href;}
function mapSVG(selected=0){const geo=data.map.geo;const xy=p=>[geo.dx+(p.lon-geo.lonmin)*geo.fac*geo.sc,geo.dy+(geo.latmax-p.lat)*geo.sc];const pins=data.days.filter(d=>d.primary&&d.dayIndex>=3&&d.dayIndex<=18);const trail=pins.map(d=>xy(d.primary).join(',')).join(' ');return `<div class="map-frame"><svg role="img" aria-label="뉴질랜드 남섬 여행지 위치 지도. 숫자는 여행 일차입니다." viewBox="305 315 310 270"><rect x="280" y="290" width="380" height="330" fill="#e1eef0"/>${data.map.coastline}<polyline points="${trail}" fill="none" stroke="#719783" stroke-width="1.5" stroke-dasharray="3 3"/>${pins.map(d=>{const [x,y]=xy(d.primary);return `<a class="map-button" href="#map/${d.dayIndex}" aria-label="${esc(d.date+' '+d.title)}"><circle cx="${x}" cy="${y}" r="${selected===d.dayIndex?8:6.5}" fill="${selected===d.dayIndex?'#c79037':'#286149'}" stroke="white" stroke-width="1.2"/><text x="${x}" y="${y+2.5}" text-anchor="middle" fill="white" font-size="7.5" font-weight="700">${d.dayIndex}</text></a>`;}).join('')}<text class="map-label" x="526" y="438">Christchurch</text><text class="map-label" x="410" y="490">Queenstown</text><text class="map-label" x="363" y="466">Milford</text><text class="map-label" x="493" y="401">West Coast</text></svg><div class="map-caption">숫자 = 여행 일차 · 점선은 방문지 연결이며 실제 도로가 아닙니다. 길찾기는 아래 Google 지도를 이용하세요. 지형: 기존 v25 지도.</div></div>`;}
function mapPage(n=0){const d=n?day(n):null;return heading('FOLLOW OUR ROUTE','여행 지도','날짜를 고르면 그날의 방문지와 길찾기를 볼 수 있습니다.')+`<div class="controls"><label for="map-date">방문 날짜</label>${daySelect('map-date',Number(n))}</div><div class="map-layout">${mapSVG(Number(n))}<section class="panel map-list">${d?`<h2>${esc(d.date+' '+d.title)}</h2><p class="meta">${esc(d.drive)}${d.km?' · 계획 약 '+d.km+'km':''}</p>${d.dayIndex===8?'<p class="notice-box green">이날은 투어 차량으로 이동합니다. 캠퍼밴은 Lakeview 야영장에 둡니다.</p>':''}<div class="actions">${external(d.dayIndex===8?'투어 경유지 지도':'오늘 경로 열기',routeURL(d),'btn primary')}<a class="btn" href="#day/${d.dayIndex}">상세 일정</a></div><div class="map-points">${pointsOf(d).map(p=>`<div class="map-point"><span class="small-label">${esc(p.time||({stay:'숙박',sight:'관광',break:'휴식',transfer:'이동'})[p.type]||'방문')}</span><h3>${esc(p.name)}</h3><p>${esc(p.description||'')}</p>${external('장소 지도',mapURL(p.query||p.name),'btn small')}</div>`).join('')}</div>`:data.days.slice(2,18).map(d=>`<a class="day-row" href="#map/${d.dayIndex}"><span class="date-stamp"><strong>${d.date}</strong>DAY ${d.dayIndex}</span><span><b>${esc(d.title)}</b><small>${esc(sleepOf(d))}</small></span></a>`).join('')}</section></div><div class="actions" style="margin-top:18px">${external('NZTA 도로·통제', 'https://www.journeys.nzta.govt.nz/journey-planner')}<a class="btn" href="../legacy.html#nz-map-section">기존 확대 지도·날씨</a></div>`;}
function ledgerTable(rows){return `<div class="table-wrap"><table class="data-table"><thead><tr><th>항목</th><th>상태·근거</th><th>금액</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.label)}</b><br><span class="meta">${r.date?short(r.date):'날짜 미확인'}</span></td><td><span class="pill ${r.kind==='confirmed'?'confirmed':'plan'}">${r.kind==='confirmed'?'증빙 확인':'계획·환산'}</span><div class="meta">${esc(r.note)}</div></td><td class="amount">${won(r.amount)}</td></tr>`).join('')}</tbody></table></div>`;}
function budgetPage(){const baseline=data.ledger.filter(r=>r.kind==='confirmed').reduce((s,r)=>s+r.amount,0);const sums={};for(const e of state.expenses)sums[e.currency]=(sums[e.currency]||0)+e.amount;return heading('TRAVEL BUDGET','경비와 기록','기존 영수증 확인액을 보존하고, 여행 중 추가 지출을 따로 기록합니다.')+`<div class="stat-grid"><div class="stat-card"><span class="small-label">기존 증빙 확인액 · 항공 제외</span><strong class="amount">${won(baseline)}</strong><p>밀포드·NZeTA는 확인된 각 1인분만 포함</p></div><div class="stat-card"><span class="small-label">추가로 기록한 지출</span><strong class="amount">${state.expenses.length}건</strong><p>${Object.entries(sums).map(([c,v])=>esc(c)+' '+fmt(v)).join(' · ')||'아직 기록이 없습니다.'}</p></div><div class="stat-card"><span class="small-label">기존 계획 환율</span><strong class="amount">${fmt(data.fx.value)}원</strong><p>1 NZD · v25 기준값 · 실시간 환율 아님</p></div></div><div class="notice-box">밀포드 3인·NZeTA 3인 환산액은 결제가 확인된 총액과 구분했습니다. 추가 지출 목록에 같은 영수증을 다시 입력하면 중복될 수 있습니다. 통화가 다른 추가 지출은 통화별로 합산합니다.</div><div class="grid">${panel('새 지출 기록',`<form id="expense-form" class="form-grid"><label>여행 날짜<select name="date">${data.days.map(d=>`<option value="${d.id}">${d.date}</option>`).join('')}</select></label><label>통화<select name="currency"><option>NZD</option><option>KRW</option><option>CNY</option><option>USD</option></select></label><label class="wide">항목<input name="label" maxlength="200" required placeholder="예: 테카포 장보기"></label><label>금액<input type="number" name="amount" min="0.01" max="1000000000" step="0.01" required inputmode="decimal" placeholder="0.00"></label><label>분류<select name="category"><option>식비</option><option>숙박</option><option>주유·교통</option><option>관광·입장</option><option>쇼핑</option><option>기타</option></select></label><label class="wide">메모<input name="note" maxlength="2000" placeholder="선택 사항"></label><button class="btn primary" type="submit">지출 저장</button></form>`)}${panel('추가 지출 내역',state.expenses.length?`<div class="table-wrap"><table class="data-table"><thead><tr><th>항목</th><th>금액</th><th>관리</th></tr></thead><tbody>${[...state.expenses].reverse().map(e=>`<tr><td><b>${esc(e.label)}</b><div class="meta">${esc(e.date)} · ${esc(e.category)}<br>${esc(e.note)}</div></td><td class="amount">${esc(e.currency)} ${fmt(e.amount)}</td><td><button class="btn small danger" data-delete-expense="${esc(e.id)}" aria-label="${esc(e.label)} 지출 삭제">삭제</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">새 지출을 입력하면 이곳에 쌓입니다.</p>')}</div><div class="section-heading"><h2>기존 경비 원장</h2><a class="text-link" href="../legacy.html#nz-budget-section">전체 예상 경비 계산기</a></div><section class="panel">${ledgerTable(data.ledger)}<p class="budget-note" style="margin-top:14px">원장 출처: 기존 v25 영수증·바우처 대조 자료. 항공은 사용자 구매가 약 155만원/인 기준이며 위 증빙 합계에는 포함하지 않았습니다.</p></section><div class="notice-box"><b>추가 주차 예산</b><br>DOC는 2026년 12월부터 Blue Pools·Castle Hill·Devils Punchbowl·Tasman Glacier 등 일부 주차장 유료화를 안내합니다. 대부분 30분 NZ$2.50, 하루 NZ$20 기준이며 현장 표지를 확인하세요. 실결제액으로 미리 합산하지 않았습니다.${sources([{label:'DOC 2026.11.16 발표',url:'https://www.doc.govt.nz/news/media-releases/2026-media-releases/start-of-car-park-fees-at-various-doc-sites'}])}</div>`;}
function docsPage(n=0){
  const d=n?day(n):null,rows=d?docsFor(d):data.docs,files=store.getAttachments().filter(f=>!d||f.date===d.date||f.date===d.id),canStoreFiles=state.attachmentsAvailable!==false;
  return heading('KEEP IT CLOSE','서류함','기존 예약 증빙과 기기에 추가한 파일을 날짜별로 모았습니다.')+`<div class="controls"><label for="doc-date">이용 날짜</label>${daySelect('doc-date',Number(n))}</div><div class="grid">${panel('예약·결제 증빙 '+rows.length+'건',`<p class="meta">Google Drive 원본을 엽니다. 해당 파일에 접근 권한이 있는 계정이 필요합니다.</p>${docRows(rows)||'<p class="empty">이 날짜에 연결된 예약 서류가 없습니다.</p>'}`)}${panel('내 기기에 보관',`<p class="meta">PDF·사진 원본은 파일 보관을 지원하는 브라우저에 저장됩니다. 파일당 최대 10MB. 다른 기기로 자동 전송되지 않습니다.</p>${!canStoreFiles?'<p class="notice-box">이 브라우저의 파일 보관 기능을 현재 사용할 수 없습니다. 기존 예약 서류는 Drive 링크로 열어주세요.</p>':d?`<label class="btn soft" style="cursor:pointer">${icon('docs')} 파일 추가<input class="sr-only" id="file-upload" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" data-day="${d.id}"></label>`:'<p class="notice-box">위에서 이용 날짜를 선택하면 파일을 추가할 수 있습니다.</p>'}${localDocRows(files)||`<p class="meta" style="margin-top:15px">${canStoreFiles?'추가한 기기 파일이 없습니다.':'저장된 기기 파일을 현재 불러올 수 없습니다.'}</p>`}`)}</div>`;
}
function checksPage(){const done=data.checks.filter(c=>state.checks[c.id]).length;return heading('BEFORE WE GO','준비물·확인할 일','권장 확인일 순서입니다. 완료 표시는 저장되며 언제든 다시 바꿀 수 있습니다.')+`<section class="panel"><div class="progress-row"><strong>${done} / ${data.checks.length} 완료</strong><span class="meta">예약·차량·이동 준비</span></div><div class="progress"><span style="width:${100*done/data.checks.length}%"></span></div>${checkRows([...data.checks].sort((a,b)=>a.due.localeCompare(b.due)))}</section>`;}
function foodPage(n=0){const d=n?day(n):data.days[Math.max(2,todayIndex())];const foods=data.food.tastes.filter(t=>t.country==='nz');return heading('EAT WELL, TRAVEL WELL','식사·장보기','아침은 편하게, 점심은 가볍게, 저녁은 여유 있게.')+`<div class="controls"><label for="food-date">날짜</label>${daySelect('food-date',d.dayIndex,null)}</div><div class="grid">${panel(d.date+' 식사 계획',meals(d))}${panel('장보기 시점',`<p><b>12/15</b> 인수 후 첫 장보기<br><b>12/19·22</b> 테아나우·와나카에서 보충<br><b>12/24</b> 크리스마스 대비 26일까지 식품·연료 준비<br><b>12/28</b> 남은 식재료 정리</p><p class="meta">기존 레시피는 4인분 기준이 섞여 있습니다. 성인 3명 분량으로 조절하고 장보기 가격은 과거 조사값임을 확인하세요.</p><div class="actions"><a class="btn soft" href="../legacy.html#nz-grocery-section">장보기 품목·계산</a><a class="btn" href="../legacy.html#nz-planner-section">기존 식단 편집</a></div>`)}</div><div class="section-heading"><h2>그날의 식사 메모</h2></div><section class="panel"><form class="note-form" data-note-form="food-${d.id}"><label class="sr-only" for="meal-note">식사 메모</label><textarea id="meal-note" data-note="food-${d.id}" data-note-profile="${esc(state.profile)}" maxlength="12000" placeholder="오늘 장볼 것, 저녁 메뉴, 식당을 기록하세요.">${esc(noteValue('food-'+d.id))}</textarea><div class="actions"><button class="btn soft">메모 저장</button></div></form></section><div class="section-heading"><h2>남섬에서 맛보고 싶은 것</h2></div><div class="food-cards">${foods.filter(t=>t.days?.length).map(t=>`<article class="food-card"><h3>${esc(t.name)}</h3><p>${esc(t.description)}</p><label class="check-row"><input type="checkbox" data-check="taste-${esc(t.id)}" ${state.checks['taste-'+t.id]?'checked':''}><span class="check-title">맛봤어요</span></label></article>`).join('')}</div><div class="section-heading"><h2>간단한 캠퍼밴 요리</h2><a class="text-link" href="../legacy.html#nz-food-section">모든 요리·식당 자료</a></div><div class="food-cards">${data.food.recipes.slice(0,6).map(r=>`<article class="food-card"><h3>${esc(r.name)}</h3><span class="duration">약 ${r.mins}분 · 기존 4인분 재료 참고</span><details><summary>재료·만드는 순서</summary><ul>${r.ingredients.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><ol>${r.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details></article>`).join('')}</div>`;}
function morePage(){return heading('EVERYTHING IN ONE PLACE','자료·준비','여행 중 필요한 자료와 기록을 여기서 찾으세요.')+resourceGrid()+`<div class="section-heading"><h2>기존 전체 자료</h2></div><section class="panel"><p>항공 정보, 전체 경비 계산, 장보기 표, 식단 편집과 확대 지도는 기존 자료에도 보존했습니다.</p><div class="actions">${[['nz-air-section','항공·광저우'],['nz-budget-section','예상 경비 계산'],['nz-grocery-section','장보기 계산'],['nz-planner-section','식단 편집'],['nz-map-section','확대 지도·날씨']].map(([id,label])=>`<a class="btn" href="../legacy.html#${id}">${label}</a>`).join('')}</div></section>`;}
function settingsPage(){const s=state.connection;return heading('SAVE YOUR JOURNEY','저장·백업·동기화','기기 저장, 계정 연결, Firebase 작업 위치를 확인합니다.')+`${accountPanel()}<section class="panel settings-section"><h2>현재 저장 상태</h2><p><span class="pill ${s.status==='signed-in'?'confirmed':'plan'}">${esc(s.label)}</span></p><p>${state.persistent?'체크·메모·후보·추가 경비는 현재 브라우저에 저장됩니다.':'기기 저장을 사용할 수 없습니다. 입력한 내용은 백업 파일로 내려받아 보관하세요.'}</p>${state.backend==='localstorage'?'<p class="meta">메모·체크·후보·경비는 브라우저의 대체 저장소에 보관합니다. 새로고침 후에도 유지되며 JSON 백업으로 옮길 수 있습니다.</p>':''}${s.pending?`<p class="notice-box">동기화 대기 ${s.pending}건 · 연결이 복구되면 다시 시도합니다.</p>`:''}${s.error?`<p class="notice-box">${esc(s.error)}</p>`:''}<p class="meta">일정 화면을 새로 열거나 외부 지도·상품·Drive 서류·날씨를 조회할 때 인터넷이 필요합니다. ${state.persistent?'이미 연 화면의 체크·메모는 현재 기기에 저장할 수 있습니다.':'현재 입력은 백업으로 내려받아 보관하세요.'}</p></section><section class="panel settings-section"><h2>내 기록 백업</h2><p>체크·메모·후보 선택·추가 지출을 JSON으로 내보내거나 같은 여행의 백업을 가져올 수 있습니다. 가져오기는 같은 항목을 갱신하며 다른 항목은 유지합니다.</p><p class="notice-box"><b>PDF·사진 원본은 JSON 백업에 포함되지 않습니다.</b> 원본 파일을 별도로 보관하세요.</p><div class="actions"><button class="btn primary" id="export-data">백업 내보내기</button><label class="btn" style="cursor:pointer">백업 가져오기<input id="import-data" class="sr-only" type="file" accept="application/json,.json"></label></div></section><section class="panel settings-section"><h2>계정 동기화</h2>${s.status==='local-only'?`<p>Firebase 연결은 아직 설정되지 않았습니다. ${state.persistent?'현재 기기 저장 기능은 사용할 수 있습니다.':'현재 기록은 백업으로 보관하세요.'}</p>`:s.status==='signed-in'?`<p>인증된 여행 구성원으로 연결되어 있습니다. 역할: ${esc(s.role)}. 체크·메모는 개인 기록, 후보·추가 경비는 여행 공동 기록입니다.</p><div class="actions"><button class="btn primary" id="sync-now">지금 동기화</button><button class="btn" id="disconnect-cloud">Google 계정 연결 해제</button></div>`:`<p>설정된 Firebase에 Google 계정으로 로그인합니다. 여행 구성원으로 등록된 계정만 연결할 수 있습니다.</p><p class="meta">기기의 기존 기록은 자동 업로드하지 않습니다. 로그인 전 백업을 내보낸 뒤 로그인한 상태에서 가져오면 옮길 수 있습니다.</p><div class="actions"><button class="btn primary" id="connect-cloud">Google 계정으로 연결</button></div>`}</section><section class="panel settings-section"><h2>Firebase 작업은 어디에 있나요?</h2><p><b>GitHub의 Sangho1978/naju17 저장소</b> 안에 연결 코드와 데이터베이스·알림 서버 설계를 작성했습니다. 현재 웹 설정은 비어 있어 Firebase Console의 실제 프로젝트·데이터베이스와 연결된 상태는 아닙니다.</p><div class="actions"><a class="btn soft" href="#notifications">앱 설치·일정 알림</a>${external('Firebase 작업 폴더','https://github.com/Sangho1978/naju17/tree/main/firebase')}${external('프런트 연결 설정','https://github.com/Sangho1978/naju17/blob/main/guide/firebase-config.js')}</div></section><details class="panel settings-section" data-detail-key="firebase-files"><summary>작성한 파일과 연결 순서</summary><div class="disclosure-body"><ul class="source-code-list"><li><code>guide/firebase-config.js</code><span>실제 프로젝트 설정을 넣을 위치 · 현재 null</span></li><li><code>guide/storage.js</code><span>기기 저장과 계정별 Firestore·Storage 연동</span></li><li><code>firebase/firestore.rules · storage.rules</code><span>여행 구성원과 개인 자료 접근 권한</span></li><li><code>firebase/functions/index.js</code><span>일정 알림 등록과 서버 푸시 발송</span></li><li><code>guide/notifications.js · sw.js</code><span>알림 설정 화면·휴대폰 푸시 수신</span></li><li><code>firebase/README.md · firebase.json</code><span>데이터 구조·설정·배포 순서</span></li></ul></div><p style="margin-top:16px">공개 여행안내는 정적 데이터, 개인 체크·메모와 공동 후보·경비는 Firestore, 비공개 첨부는 Storage로 나눴습니다. 비회원 접근과 브라우저에서의 권한 변경은 차단합니다.</p><div class="actions">${external('연결 가이드·데이터 구조','https://github.com/Sangho1978/naju17/blob/main/firebase/README.md')}${external('Firestore 규칙','https://github.com/Sangho1978/naju17/blob/main/firebase/firestore.rules')}</div><p class="meta" style="margin-top:12px">Firebase 프로젝트 연결·보안규칙 배포·실제 계정 동기화 검증은 설정 후 진행해야 합니다.</p></details>`;}
function sourcesPage(){const all=[...data.attractions.flatMap(x=>x.sources),...data.campGroups.flatMap(g=>g.candidates.flatMap(c=>c.sources)),...data.milford.sources];const unique=[...new Map(all.map(s=>[s.url,s])).values()];return heading('SOURCES & NOTES','정보 출처','2026년 12월 5일 확인. 실시간 운영·공실은 방문 전 공식 안내를 확인하세요.')+`<section class="panel"><h2>일정과 예약 근거</h2><p>기존 v25 일정·22개 Drive 증빙 연결을 보존했습니다. 밀포드 12/20은 운영사 픽업 메일과 클룩 PDF 바우처를 대조했습니다. 중간 관광의 시각은 추천 계획이며 실제 운행·기상에 따라 조정합니다.</p><p>캠핑장 평판의 추천 비율은 CamperMate 표시값입니다. 전국 전체 인기순위나 별점으로 바꾸지 않았으며 조회 시점의 후기 수는 약수로 표시했습니다.</p><p>지도 점선은 방문지의 연결입니다. 차량 길이·도로 통제·교통을 반영한 실제 경로와 다를 수 있으므로 길찾기와 NZTA 안내를 확인합니다.</p></section><section class="panel stack"><h2>사진</h2><p>대표 사진: Bonito Coquito, <i>Hooker Valley Track, Mount Cook, New Zealand</i>, 2016년 10월 29일. 실제 방문일의 사진이나 실시간 현장 상태가 아닙니다. 웹 화면에서 크기·표시 영역을 조정했습니다.</p><div class="actions">${external('사진 원본·작가','https://commons.wikimedia.org/wiki/File:Hooker_Valley_Track,_Mount_Cook,_New_Zealand.jpg')}${external('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/')}</div></section><section class="panel stack"><h2>관광·캠핑장 근거 ${unique.length}개</h2><ul class="source-list">${unique.map(s=>`<li>${external(s.label,s.url,'')}</li>`).join('')}</ul></section>`;}
async function weather(d){const target=document.getElementById('weather-'+d.dayIndex);if(!target)return;const token=++weatherToken;const point=d.primary;if(!point){target.innerHTML='<p class="meta">항공 이동일입니다. 항공사 운항 안내와 공항 날씨를 확인하세요.</p>';return;}const localToday=new Intl.DateTimeFormat('sv-SE',{timeZone:'Pacific/Auckland',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());const delta=(Date.parse(d.id+'T12:00:00Z')-Date.parse(localToday+'T12:00:00Z'))/86400000;if(delta<0||delta>15){target.innerHTML=`<p class="meta">${d.date} 방문일은 현재 16일 예보 범위 밖입니다. 여행일이 가까워지면 다시 확인하세요.</p>${external('지역 예보 확인','https://www.metservice.com/','text-link')}`;return;}const key='wx26:'+d.id+':'+point.lat+':'+point.lon;let cached;try{cached=JSON.parse(sessionStorage.getItem(key)||'null');}catch{}try{let result=cached?.data;if(!cached||Date.now()-cached.time>30*60*1000){const u=new URL('https://api.open-meteo.com/v1/forecast');u.search=new URLSearchParams({latitude:point.lat,longitude:point.lon,daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',timezone:'Pacific/Auckland',forecast_days:'16'});const response=await fetch(u,{signal:AbortSignal.timeout(10000),credentials:'omit'});if(!response.ok)throw Error('weather');result=await response.json();try{sessionStorage.setItem(key,JSON.stringify({time:Date.now(),data:result}));}catch{}}if(token!==weatherToken||!document.contains(target))return;const i=result.daily?.time?.indexOf(d.id);if(i==null||i<0)throw Error('no date');const code=result.daily.weather_code[i];const label=code===0?'맑음':code<=3?'구름':code<50?'안개':code<70?'비':code<80?'눈':code<90?'소나기':'뇌우';const min=result.daily.temperature_2m_min[i],max=result.daily.temperature_2m_max[i],rain=result.daily.precipitation_probability_max[i];target.innerHTML=`<span class="pill plan">${d.date} 방문일 예보</span><div class="weather-values"><strong>${Math.round(min)}° / ${Math.round(max)}°</strong><span>${label}</span></div><p class="meta">${esc(point.name)} 인근 · 강수확률 ${rain??'–'}%<br>Open-Meteo 예보 · 날씨는 바뀔 수 있습니다.</p>${external('예보 제공','https://open-meteo.com/','text-link')}`;}catch{if(token===weatherToken&&document.contains(target))target.innerHTML=`<p class="meta">지금은 예보를 불러오지 못했습니다.</p>${external('MetService에서 확인','https://www.metservice.com/','text-link')}`;}}
function route(){const [raw,arg]=location.hash.slice(1).split('/');return {page:raw==='install'?'notifications':['home','day','days','stays','stay','notifications','tours','map','budget','docs','checks','food','more','settings','sources'].includes(raw)?raw:'home',arg:arg||''};}
function updateStatus(){
  state=store.getState();
  const el=document.getElementById('save-status');
  el.textContent=!state.persistent?'기기 저장 실패':state.connection.pending?'동기화 대기 '+state.connection.pending+'건':state.connection.label;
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
  return `<section class="panel settings-section account-panel"><div class="mini-heading"><h2>내 로그인</h2><span class="pill plan">이 기기 간편 로그인</span></div><p class="account-name">${esc(authSession.name)} 님</p><p>이름과 전화번호 뒤 4자리로 이 기기의 내 기록을 엽니다. ${authSession.remember?'로그인 유지는 최대 30일입니다.':'현재 브라우저 세션에서만 로그인을 유지합니다.'}</p><div class="actions"><button class="btn" id="account-logout">로그아웃·이름 바꾸기</button><a class="btn soft" href="#install">앱 설치</a></div><p class="meta">다른 기기에서는 처음 한 번 등록해야 합니다. 기록은 자동 동기화되지 않으며 아래 백업으로 옮길 수 있습니다. 이 로그인은 전화번호 소유 확인이나 Firebase 회원 인증을 대신하지 않습니다.</p></section>${legacyCount||legacyAttachments.length?`<details class="panel settings-section" data-detail-key="legacy-device-records"><summary>이름 등록 전 기기 기록 · ${legacyCount}개${legacyAttachments.length?' / 파일 '+legacyAttachments.length+'개':''}</summary><div class="disclosure-body"><p>기존 공용 기록의 원본을 보존했습니다. 필요한 경우 내 이름의 수첩으로 복사하거나 별도 백업을 받을 수 있습니다. 같은 항목은 기존 값으로 갱신되며, 파일은 아래에서 각각 저장하세요.</p><div class="actions"><button class="btn soft" id="import-legacy">내 기록으로 복사</button><button class="btn" id="export-legacy">기존 기록 백업</button></div>${files}</div></details>`:''}`;
}
function render(){
 if(!data)return;
 if(!authSession||authTransition){renderLocked();return;}
 document.body.classList.remove('is-locked');
 document.getElementById('member-name').textContent=authSession.name+' 님';
 for(const element of app.querySelectorAll('details[data-detail-key]'))disclosureState.set(lastRenderedRoute+'|'+element.dataset.detailKey,element.open);
 captureExpenseDraft();releaseView();updateStatus();refreshNotificationProfile(state);
 const {page,arg}=route();currentPage=page;const active=page==='day'?'days':page==='stay'?'stays':['docs','checks','food','settings','sources','notifications'].includes(page)?'more':page;
 document.getElementById('desktop-nav').innerHTML=navItems.map(([k,t])=>`<a href="#${k}" ${active===k?'aria-current="page"':''}>${icon(k)}${t}</a>`).join('');
 document.getElementById('mobile-nav').innerHTML=[['home','오늘'],['days','일정'],['stays','숙박'],['map','지도'],['more','더보기']].map(([k,t])=>`<a href="#${k}" ${(k===active||(k==='more'&&['tours','budget'].includes(active)))?'aria-current="page"':''}>${icon(k)}${t}</a>`).join('');
 const views={home:()=>home(arg),days:daysPage,day:()=>dayDetail(arg),stays:()=>staysPage(arg),stay:()=>renderStayDetail(uiContext(),arg),notifications:()=>renderNotifications(uiContext(),arg),tours:()=>toursPage(Number(arg)||0),map:()=>mapPage(Number(arg)||0),budget:budgetPage,docs:()=>docsPage(Number(arg)||0),checks:checksPage,food:()=>foodPage(Number(arg)||0),more:morePage,settings:settingsPage,sources:sourcesPage};
 app.innerHTML=views[page]();lastRenderedRoute=page+'/'+arg;
 for(const element of app.querySelectorAll('details[data-detail-key]')){const open=disclosureState.get(lastRenderedRoute+'|'+element.dataset.detailKey);if(open!==undefined)element.open=open;}
 document.title=(page==='day'?day(arg).date+' '+day(arg).title:({home:'오늘 여행',days:'하루 일정',stays:'전체 숙박',stay:'숙박 상세',notifications:'설치·일정 알림',tours:'관광·체험',map:'여행 지도',budget:'경비와 기록',docs:'서류함',checks:'준비물·확인',food:'식사·장보기',more:'자료·준비',settings:'저장·동기화',sources:'정보 출처'})[page])+' · hansTrip';
 if(page==='day'){const activeDate=app.querySelector('.date-strip [aria-current]');if(activeDate){const strip=activeDate.parentElement;strip.scrollLeft=Math.max(0,activeDate.offsetLeft-strip.offsetLeft-strip.clientWidth/2+32);}void weather(day(arg));}
 if(page==='home')void hydrateDashboard(uiContext(),arg);
 if(page==='budget')restoreExpenseDraft();
 if(page==='notifications')cleanupInstall=bindNotifications(uiContext(),arg);
 refreshNotificationProfile(state);
 lastRenderedState=viewFingerprint(state);
}
app.addEventListener('change',async e=>{
  if(!authSession||authTransition)return;
  const el=e.target;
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
      await store.setExpense({...values,id:crypto.randomUUID(),amount:Number(values.amount)});
      expenseDrafts.delete(savingProfile);delete form.dataset.dirty;render();notify('추가 지출을 저장했습니다.');
    }
  }catch(error){notify(error.message||'입력 내용을 확인하세요.');}
  finally{if(savingExpense){expenseSaving=false;if(submit&&submit.isConnected)submit.disabled=false;}scheduleStoreRender();}
});
app.addEventListener('click',async e=>{
  if(!authSession||authTransition)return;
  const button=e.target.closest('button');if(!button)return;
  try{
    if(button.id==='account-logout'){await logout();return;}
    if(button.id==='export-legacy'){downloadBackup(legacySnapshot,'hansTrip-before-login');notify('이름 등록 전 기기 기록을 백업했습니다.');return;}
    if(button.id==='import-legacy'){
      button.disabled=true;await flushPendingNotes();await store.importData(legacySnapshot);render();notify('이름 등록 전 기록을 내 수첩에 복사했습니다.');return;
    }
    if(button.dataset.campGroup){await store.selectCamp(button.dataset.campGroup,button.dataset.campId);render();notify('내 후보에 반영했습니다. 숙박 예약은 별도로 진행하세요.');}
    if(button.dataset.deleteExpense){await store.deleteExpense(button.dataset.deleteExpense);render();notify('추가 지출을 삭제했습니다.');}
    if(button.dataset.deleteFile){await store.deleteAttachment(button.dataset.deleteFile);render();notify('이 기기에 보관한 사본을 삭제했습니다.');}
    if(button.id==='export-data'){
      await flushPendingNotes();
      const b=await store.exportData();const url=URL.createObjectURL(new Blob([JSON.stringify(b,null,2)],{type:'application/json'}));
      const a=document.createElement('a');a.href=url;a.download='hansTrip-backup-'+new Date().toISOString().slice(0,10)+'.json';
      a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);notify('기록 백업을 내려받았습니다. PDF·사진 원본은 포함되지 않습니다.');
    }
    if(['connect-cloud','disconnect-cloud','sync-now'].includes(button.id)){
      button.disabled=true;await flushPendingNotes();
      await ({'connect-cloud':store.connectCloud,'disconnect-cloud':store.disconnectCloud,'sync-now':store.syncNow})[button.id]();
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
    const response=await fetch('./trip-data.json?v=27.0',{signal:controller.signal});
    if(!response.ok)throw Error('일정 파일을 불러오지 못했습니다. 잠시 후 다시 열어주세요.');
    return await response.json();
  }catch(error){
    if(error.name==='AbortError')throw Error('연결이 느려 일정을 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 열어주세요.');
    throw error;
  }finally{clearTimeout(timer);}
}
async function init(){
  initPWA();
  try{
    const [itinerary]=await Promise.all([loadTripData(),store.initStore(),deviceAuth.initDeviceAuth().catch(error=>{lastLoginError=error.message;return null;})]);
    data=itinerary;
    legacySnapshot=await store.exportData();legacyAttachments=store.getAttachments();
    legacyCount=Object.keys(legacySnapshot.checks||{}).length+Object.keys(legacySnapshot.notes||{}).length+Object.keys(legacySnapshot.camps||{}).length+(legacySnapshot.expenses||[]).length;
    initNotifications({data,store,notify,render,isActive:()=>!!authSession&&!authTransition});
    for(const g of data.campGroups)for(const c of g.candidates)c.id=c.id||g.key+'-'+asciiSlug(c.name);
    state=store.getState();store.onChange(storeChanged);
    deviceAuth.onDeviceAuthChange(next=>{void queueAuthSession(next);});
    const restored=deviceAuth.getDeviceSession();
    if(restored)await queueAuthSession(restored);else render();
  }catch(error){
    app.innerHTML=`<section class="loading-panel"><h1>수첩을 열지 못했습니다</h1><p>${esc(error.message)}</p><div class="actions"><button class="btn" onclick="location.reload()">다시 불러오기</button><a class="btn" href="../legacy.html">기존 전체 자료</a></div></section>`;
  }
}
void init();
