import {getRefreshHours,setRefreshHours,getWeatherForecast,forecastForVisitDate,hourlyForVisitDate,REFRESH_EVENT} from './live-data.js?v=32.0';

/* A single exact-date weather view shared by the home and day pages.
 * Integration: insert renderVisitWeather/renderDayWeather output, then hydrate
 * the section (or its parent). Call the returned cleanup when leaving the page.
 * All forecast hours are the representative point's local wall-clock hours.
 */
const NZ='Pacific/Auckland',SEOUL='Asia/Seoul',CHINA='Asia/Shanghai';
const DAY=86400000,HOUR=3600000,RETRY=5*60000;
const instances=new WeakMap();
const airports={
  ICN:{name:'인천국제공항',lat:37.4625,lon:126.439167,timezone:SEOUL},
  CAN:{name:'광저우 바이윈공항',lat:23.392436,lon:113.298786,timezone:CHINA}
};
const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shortDate=date=>String(date).slice(5).replace('-','/');
const number=(value,suffix='')=>Number.isFinite(value)?Math.round(value)+suffix:'—';
const zoneLabel=zone=>({[NZ]:'뉴질랜드',[SEOUL]:'한국',[CHINA]:'중국'})[zone]||zone;
function localDate(zone,now=Date.now()){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));
  return `${p.year}-${p.month}-${p.day}`;
}
function stamp(value,zone){return new Intl.DateTimeFormat('ko-KR',{timeZone:zone,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(value);}

/** Use the main activity's coordinates, not a drive-through stop by accident. */
export function weatherPointForDay(day){
  if(!day)return null;
  if(day.id==='2026-12-13'||day.id==='2026-12-31')return {...airports.ICN};
  if(day.id==='2026-12-14')return {...airports.CAN};
  const preferred={'2026-12-16':'마운트쿡 빌리지','2026-12-20':'밀포드사운드 선착장','2026-12-23':'하스트패스'}[day.id];
  const point=(preferred&&(day.mapPoints||[]).find(p=>p.name===preferred))||day.primary||(day.mapPoints||[]).find(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon));
  return point&&Number.isFinite(point.lat)&&Number.isFinite(point.lon)?{...point,timezone:point.timezone||day.timezone||NZ}:null;
}

function weatherState(code){
  if(code===0)return {label:'맑음',icon:'sun',tone:'sun'};
  if([1,2].includes(code))return {label:'구름 조금',icon:'cloud',tone:'cloud'};
  if(code===3)return {label:'흐림',icon:'cloud',tone:'cloud'};
  if([45,48].includes(code))return {label:'안개',icon:'fog',tone:'cloud'};
  if([51,53,55,56,57].includes(code))return {label:'이슬비',icon:'rain',tone:'rain'};
  if([61,63,65,66,67,80,81,82].includes(code))return {label:'비',icon:'rain',tone:'rain'};
  if([71,73,75,77,85,86].includes(code))return {label:'눈',icon:'snow',tone:'snow'};
  if([95,96,99].includes(code))return {label:'뇌우',icon:'storm',tone:'rain'};
  return {label:'예보',icon:'cloud',tone:'cloud'};
}
function weatherIcon(kind){
  const cloud='<path d="M7 18h11a4 4 0 0 0 .5-8A6.5 6.5 0 0 0 6 8.5 4.8 4.8 0 0 0 7 18Z"/>';
  const drawings={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',cloud,
    rain:'<path d="M6 14a4 4 0 1 1 0-8 6 6 0 0 1 11-1 4.5 4.5 0 0 1 1 9"/><path d="m7 17-1 3m6-3-1 3m6-3-1 3"/>',
    fog:cloud+'<path d="M5 21h14"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7m-12-3.5L12 6l3.3-2.5M8.7 20.5 12 18l3.3 2.5M3.6 10.5 7 9V5m10 14v-4l3.4-1.5M3.6 13.5 7 15v4m10-14v4l3.4 1.5"/>',
    storm:'<path d="M6 14a4 4 0 1 1 0-8 6 6 0 0 1 11-1 4.5 4.5 0 0 1 1 9"/><path d="m13 11-4 6h4l-2 5 6-8h-4l2-3"/>'};
  return `<svg class="wx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[kind]||drawings.cloud}</svg>`;
}
function rangeState(day,point){
  if(!point)return {kind:'missing',title:'지역 확인 필요',detail:'이 일정에는 날씨를 조회할 대표 지점이 없습니다.'};
  const delta=Math.round((Date.parse(day.id+'T00:00:00Z')-Date.parse(localDate(point.timezone)+'T00:00:00Z'))/DAY);
  if(delta<0)return {kind:'past',title:'지난 방문일',detail:'이 화면은 앞으로의 방문일 예보를 보여줍니다. 지난 날짜의 예보는 표시하지 않습니다.'};
  if(delta>15){
    const opens=new Date(Date.parse(day.id+'T00:00:00Z')-15*DAY).toISOString().slice(0,10);
    return {kind:'future',title:'예보 공개 전',detail:`${shortDate(opens)}부터 예보 범위에 들어옵니다. 날짜가 가까워지면 자동으로 조회합니다.`};
  }
  return null;
}
function cardInner(day,point,record){
  const unavailable=rangeState(day,point),daily=!unavailable&&record?.value&&forecastForVisitDate(record.value.data,day.id),state=weatherState(daily?.code);
  const status=unavailable?.title||(!record?'예보 확인 중':record.loading&&!daily?'조회 중':record.error&&!daily?'연결 확인 필요':!daily?'해당 날짜 예보 없음':record.value.status==='stale'?'저장값 · 갱신 실패':'시간별 보기');
  return `<span class="wx-date"><b>${e(day.date||shortDate(day.id))}</b><span>${e(day.dow||'')} · DAY ${e(day.dayIndex)}</span></span><strong class="wx-place">${e(point?.name||day.region)}</strong><span class="wx-card-condition ${daily?'wx-tone-'+state.tone:'wx-tone-muted'}">${daily?weatherIcon(state.icon)+'<strong>'+number(daily.min,'°')+'<span> / </span>'+number(daily.max,'°')+'</strong>':'<span class="wx-empty-icon" aria-hidden="true">—</span><strong>'+e(status)+'</strong>'}</span><span class="wx-card-rain">${daily?e(state.label)+' · 강수 '+number(daily.rain,'%'):e(zoneLabel(point?.timezone||day.timezone||NZ))+' 현지 날짜'}</span><small class="wx-card-status ${record?.value?.status==='stale'?'wx-stale':''}">${daily?e(status):unavailable?.kind==='future'?'날짜가 가까워지면 표시':unavailable?.kind==='past'?'현재 예보 제공 안 됨':'날짜별 실제 응답 확인'}</small>`;
}
function controlsMarkup(){
  return `<div class="wx-controls"><label>자동 갱신<select data-weather-frequency aria-label="날씨 자동 갱신 주기">${[[1,'1시간마다'],[6,'6시간마다'],[24,'하루 한 번']].map(([hours,label])=>`<option value="${hours}" ${hours===getRefreshHours()?'selected':''}>${label}</option>`).join('')}</select></label><button class="wx-refresh" type="button" data-weather-refresh>지금 새로고침 <span aria-hidden="true">↻</span></button></div>`;
}
function forecastFootnote(){
  return `<p class="wx-footnote">앱을 열어 둔 동안 설정한 주기로 갱신하고, 다시 열 때 갱신 시간이 지났으면 조회합니다. 이동일은 표시된 대표 지점 기준입니다. <a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener noreferrer">Open-Meteo</a> · 최대 16일 예보</p>`;
}
export function renderVisitWeather(ctx,selectedDayId){
  const days=ctx.data.days||[],selected=days.find(d=>d.id===selectedDayId)||days[0];
  if(!selected)return '';
  return `<section class="visit-weather" data-visit-weather data-weather-selected="${e(selected.id)}" aria-label="방문일별 날씨"><div class="wx-heading"><div><span class="wx-eyebrow">TRIP WEATHER</span><h2>방문일 날씨</h2><p>날짜를 좌우로 넘기고, 시간별 예보를 확인하세요.</p></div><div class="wx-arrows"><button type="button" data-weather-prev aria-label="이전 날짜들 보기">←</button><button type="button" data-weather-next aria-label="다음 날짜들 보기">→</button></div></div><div class="wx-day-track" data-weather-track aria-label="방문 날짜 선택">${days.map(day=>`<button type="button" class="wx-day-card" data-weather-day="${e(day.id)}" aria-pressed="${day.id===selected.id}" aria-label="${e(day.date+' '+(weatherPointForDay(day)?.name||day.region))} 날씨">${cardInner(day,weatherPointForDay(day))}</button>`).join('')}</div><div class="wx-hourly-panel" data-weather-hourly></div>${controlsMarkup()}<p class="wx-update-status" data-weather-update-status role="status"></p>${forecastFootnote()}</section>`;
}
export function renderDayWeather(ctx,day){
  if(!day)return '';
  return `<section class="visit-weather wx-day-detail" data-day-weather data-weather-selected="${e(day.id)}" aria-label="이날 시간별 날씨"><div class="wx-heading"><div><span class="wx-eyebrow">${e(day.date)} · VISIT WEATHER</span><h2>이날 시간별 날씨</h2></div></div><div class="wx-hourly-panel" data-weather-hourly></div>${controlsMarkup()}<p class="wx-update-status" data-weather-update-status role="status"></p>${forecastFootnote()}</section>`;
}
function hourlyMarkup(day,point,record,expanded=false){
  const unavailable=rangeState(day,point),value=record?.value,daily=value&&forecastForVisitDate(value.data,day.id),hours=value?hourlyForVisitDate(value.data,day.id):[];
  const title=`${day.date||shortDate(day.id)} (${day.dow||''}) · ${point?.name||day.region}`;
  const header=`<div class="wx-hourly-heading"><div><h3>${e(title)}</h3><p>${e(zoneLabel(point?.timezone||day.timezone||NZ))} 현지 시각 · 대표 지점 예보</p></div><a href="#day/${e(day.dayIndex)}" class="wx-day-link">하루 일정 ↗</a></div>`;
  if(unavailable)return header+`<div class="wx-unavailable"><strong>${e(unavailable.title)}</strong><p>${e(unavailable.detail)}</p></div>`;
  if(!value)return header+`<div class="wx-unavailable"><strong>${record?.error?'예보를 가져오지 못했어요':'시간별 예보를 확인하고 있어요'}</strong><p>${record?.error?'인터넷 연결을 확인한 뒤 새로고침해 주세요.':'방문 날짜와 일치하는 예보만 표시합니다.'}</p></div>`;
  if(!daily&&!hours.length)return header+'<div class="wx-unavailable"><strong>이 날짜의 예보가 아직 없어요</strong><p>서비스가 해당 방문일을 제공하면 표시합니다. 다른 날짜의 날씨를 대신 보여주지 않습니다.</p></div>';
  const state=weatherState(daily?.code),summary=daily?`<div class="wx-daily-summary wx-tone-${state.tone}">${weatherIcon(state.icon)}<strong>${number(daily.min,'°')} / ${number(daily.max,'°')}</strong><span>${e(state.label)} · 강수 ${number(daily.rain,'%')}</span></div>`:'';
  const hourly=hours.length?`<details class="wx-hour-disclosure" data-weather-hour-details ${expanded?'open':''}><summary>시간별 예보 보기 <span>${hours.length}개 시간대 · 기온·강수·바람</span></summary><div class="wx-hour-track" data-weather-hours tabindex="0" role="region" aria-label="${e(day.date)} 시간별 예보, 좌우로 스크롤"><div class="wx-hour-labels" aria-hidden="true"><span>시각</span><span>날씨</span><b>기온</b><span>체감</span><span>강수</span><span>바람</span></div>${hours.map(hour=>{const state=weatherState(hour.code);return `<div class="wx-hour wx-tone-${state.tone}" data-weather-hour="${e(hour.hour||hour.time.slice(11,16))}"><b>${e(hour.hour||hour.time.slice(11,16))}</b><span title="${e(state.label)}">${weatherIcon(state.icon)}<span class="wx-sr-only">${e(state.label)}</span></span><strong>${number(hour.temperature,'°')}</strong><span>${number(hour.apparentTemperature,'°')}</span><span class="wx-rain">${number(hour.rain,'%')}</span><span>${number(hour.wind,' km/h')}</span></div>`;}).join('')}</div><p class="wx-hour-hint">← 좌우로 넘겨 하루 전체 시간대 보기 →</p></details>`:'<p class="wx-unavailable">시간별 예보는 아직 제공되지 않았어요.</p>';
  return header+summary+(value.status==='stale'?'<p class="wx-stale-banner">갱신에 실패해 이전에 조회한 예보를 표시합니다.</p>':'')+hourly+`<p class="wx-fetched">${e(stamp(value.fetchedAt,point.timezone))} 조회 · ${e(zoneLabel(point.timezone))} 시각${value.status==='cache'?' · 저장된 조회값':''}</p>`;
}

function attachDrag(track){
  if(!track)return ()=>{};
  let pointer=null,suppressClick=false;
  const down=event=>{if(event.pointerType!=='mouse'||event.button!==0)return;suppressClick=false;pointer={id:event.pointerId,x:event.clientX,left:track.scrollLeft,dragged:false};};
  const move=event=>{if(!pointer||event.pointerId!==pointer.id)return;if(!(event.buttons&1)){cancel();return;}const delta=event.clientX-pointer.x;if(!pointer.dragged&&Math.abs(delta)<6)return;pointer.dragged=true;track.classList.add('wx-dragging');track.setPointerCapture?.(pointer.id);event.preventDefault();track.scrollLeft=pointer.left-delta;};
  const up=event=>{if(!pointer||event.pointerId!==pointer.id)return;suppressClick=pointer.dragged;track.classList.remove('wx-dragging');if(track.hasPointerCapture?.(pointer.id))track.releasePointerCapture(pointer.id);pointer=null;};
  const cancel=()=>{if(pointer&&track.hasPointerCapture?.(pointer.id))track.releasePointerCapture(pointer.id);pointer=null;suppressClick=false;track.classList.remove('wx-dragging');};
  const leave=()=>{if(pointer&&!pointer.dragged)cancel();};
  const click=event=>{if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}};
  track.addEventListener('pointerdown',down);track.addEventListener('pointermove',move);track.addEventListener('pointerup',up);track.addEventListener('pointercancel',cancel);track.addEventListener('pointerleave',leave);track.addEventListener('click',click,true);
  return ()=>{cancel();track.removeEventListener('pointerdown',down);track.removeEventListener('pointermove',move);track.removeEventListener('pointerup',up);track.removeEventListener('pointercancel',cancel);track.removeEventListener('pointerleave',leave);track.removeEventListener('click',click,true);};
}

function hydrate(rootElement,ctx,selectedDayId,singleDay){
  const selector=singleDay?'[data-day-weather]':'[data-visit-weather]';
  const root=rootElement?.matches?.(selector)?rootElement:rootElement?.querySelector?.(selector);
  if(!root)return ()=>{};
  instances.get(root)?.();
  const days=singleDay?[singleDay]:(ctx.data.days||[]),byId=new Map(days.map(d=>[d.id,d]));
  let selected=byId.get(selectedDayId)||days[0],live=true,frequency=getRefreshHours(),inFlight=0,refreshing=false,hourDragCleanup=()=>{},hoursFor='';
  const records=new Map(),queue=[],pending=new Map(),controller=new AbortController();
  const ranges=new Map(days.map(day=>[day.id,rangeState(day,weatherPointForDay(day))?.kind||'available']));
  const track=root.querySelector('[data-weather-track]'),hourPanel=root.querySelector('[data-weather-hourly]'),status=root.querySelector('[data-weather-update-status]'),refreshButton=root.querySelector('[data-weather-refresh]');
  const valid=()=>live&&root.isConnected;
  function showHours(reset=false){
    if(!valid())return;
    const oldTrack=hourPanel.querySelector('[data-weather-hours]'),oldScroll=oldTrack?.scrollLeft||0,dayChanged=hoursFor!==selected.id;
    const expanded=hourPanel.querySelector('[data-weather-hour-details]')?.open??!!singleDay;
    hourDragCleanup();hourPanel.innerHTML=hourlyMarkup(selected,weatherPointForDay(selected),records.get(selected.id),expanded);hoursFor=selected.id;
    const hours=hourPanel.querySelector('[data-weather-hours]');hourDragCleanup=attachDrag(hours);
    if(hours){
      const morning=hours.querySelector('[data-weather-hour="08:00"]');
      hours.scrollLeft=reset||dayChanged||!oldTrack?(morning?morning.offsetLeft-42:0):oldScroll;
      if(expanded)hours.dataset.initialScroll='true';
    }
  }
  function updateCard(day){
    const card=root.querySelector(`[data-weather-day="${day.id}"]`);if(card)card.innerHTML=cardInner(day,weatherPointForDay(day),records.get(day.id));
    if(selected.id===day.id)showHours();
  }
  function nextCheckAt(row){
    if(!row)return null;
    // A failed request uses the service's five-minute retry boundary. Successful
    // values continue to follow the user's current cadence, even if it changed.
    if(row.error)return row.value?.status==='stale'&&Number.isFinite(row.value.expiresAt)?row.value.expiresAt:row.attemptAt+RETRY;
    return (row.value?.fetchedAt||row.attemptAt)+frequency*HOUR;
  }
  function updateStatus(){
    if(!valid())return;
    const row=records.get(selected.id),point=weatherPointForDay(selected),unavailable=rangeState(selected,point),nextAt=nextCheckAt(row);
    status.textContent=refreshing?'방문일별 예보를 새로 확인하고 있어요.':unavailable?unavailable.kind==='future'?'방문 날짜가 예보 범위에 들어오면 자동으로 확인합니다.':unavailable.kind==='past'?'지난 방문일은 현재 예보를 제공하지 않습니다.':'대표 지점 좌표를 확인해 주세요.':row?.error?`연결 실패 · ${stamp(Math.max(Date.now(),nextAt),point.timezone)} 자동 재시도 · ${zoneLabel(point.timezone)} 시각`:nextAt?`다음 자동 확인 ${stamp(Math.max(Date.now(),nextAt),point.timezone)} · ${zoneLabel(point.timezone)} 시각`:`${frequency===24?'하루 한 번':frequency+'시간마다'} 자동 확인 · 지금 새로고침도 가능`;
    refreshButton.disabled=refreshing;
  }
  function pump(){while(live&&inFlight<3&&queue.length){const task=queue.shift();inFlight++;void task().finally(()=>{inFlight--;pump();});}}
  function loadDay(day,force=false){
    const point=weatherPointForDay(day);
    if(rangeState(day,point)){updateCard(day);return Promise.resolve();}
    if(pending.has(day.id))return pending.get(day.id);
    const existing=records.get(day.id);
    if(!force&&existing?.error&&Date.now()<nextCheckAt(existing))return Promise.resolve();
    const promise=new Promise(resolve=>queue.push(async()=>{
      if(!live){resolve();return;}
      const old=records.get(day.id);records.set(day.id,{...old,loading:true,error:false,attemptAt:Date.now(),date:localDate(point.timezone)});updateCard(day);
      try{const value=await getWeatherForecast(point,{force,signal:controller.signal});if(valid())records.set(day.id,{value,loading:false,error:value.status==='stale',attemptAt:Date.now(),date:localDate(point.timezone)});}
      catch(error){if(valid()&&error.name!=='AbortError')records.set(day.id,{...old,loading:false,error:true,attemptAt:Date.now(),date:localDate(point.timezone)});}
      finally{pending.delete(day.id);if(valid()){updateCard(day);updateStatus();}resolve();}
    }));
    pending.set(day.id,promise);pump();return promise;
  }
  async function refreshAll(force=false){
    if(!valid()||refreshing)return;
    refreshing=true;updateStatus();
    const ordered=[selected,...days.filter(d=>d.id!==selected.id)];
    await Promise.all(ordered.map(day=>loadDay(day,force)));
    if(valid()){refreshing=false;updateStatus();}
  }
  function centerCard(behavior='smooth'){
    const card=root.querySelector(`[data-weather-day="${selected.id}"]`);if(!track||!card)return;
    track.scrollTo({left:card.offsetLeft-(track.clientWidth-card.offsetWidth)/2,behavior});
  }
  function choose(id,focus=false){
    if(!byId.has(id))return;selected=byId.get(id);root.dataset.weatherSelected=id;
    root.querySelectorAll('[data-weather-day]').forEach(card=>card.setAttribute('aria-pressed',String(card.dataset.weatherDay===id)));
    showHours(true);updateStatus();centerCard();void loadDay(selected);
    if(focus)root.querySelector(`[data-weather-day="${id}"]`)?.focus({preventScroll:true});
  }
  const click=event=>{
    const card=event.target.closest('[data-weather-day]');if(card){choose(card.dataset.weatherDay);return;}
    if(event.target.closest('[data-weather-refresh]')){void refreshAll(true);return;}
    const direction=event.target.closest('[data-weather-prev]')?-1:event.target.closest('[data-weather-next]')?1:0;
    if(direction&&track)track.scrollBy({left:direction*Math.max(180,track.clientWidth*.8),behavior:'smooth'});
  };
  const key=event=>{const card=event.target.closest('[data-weather-day]');if(!card||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const index=days.findIndex(d=>d.id===card.dataset.weatherDay),next=event.key==='Home'?0:event.key==='End'?days.length-1:Math.max(0,Math.min(days.length-1,index+(event.key==='ArrowRight'?1:-1)));choose(days[next].id,true);};
  const change=event=>{if(event.target.matches('[data-weather-frequency]'))setRefreshHours(Number(event.target.value));};
  const preferences=()=>{const changed=frequency!==getRefreshHours();frequency=getRefreshHours();root.querySelector('[data-weather-frequency]').value=String(frequency);updateStatus();if(changed)checkDue();};
  function checkDue(){
    if(!valid()||document.visibilityState==='hidden'||refreshing)return;
    const now=Date.now();
    days.forEach(day=>{const kind=rangeState(day,weatherPointForDay(day))?.kind||'available';if(ranges.get(day.id)!==kind){ranges.set(day.id,kind);updateCard(day);}});
    const due=days.some(day=>{
      const point=weatherPointForDay(day),row=records.get(day.id);if(rangeState(day,point))return false;
      if(row?.error)return now>=nextCheckAt(row);
      return !row||row.date!==localDate(point.timezone)||now>=nextCheckAt(row);
    });
    if(due)void refreshAll();
  }
  const visible=()=>{if(document.visibilityState==='visible'){showHours();checkDue();}};
  const online=()=>{void refreshAll();};
  const toggle=event=>{if(!event.target.matches('[data-weather-hour-details]')||!event.target.open)return;const hours=event.target.querySelector('[data-weather-hours]');if(hours&&!hours.dataset.initialScroll){const morning=hours.querySelector('[data-weather-hour="08:00"]');if(morning)hours.scrollLeft=morning.offsetLeft-42;hours.dataset.initialScroll='true';}};
  root.addEventListener('click',click);root.addEventListener('keydown',key);root.addEventListener('change',change);
  root.addEventListener('toggle',toggle,true);
  window.addEventListener(REFRESH_EVENT,preferences);window.addEventListener('storage',preferences);window.addEventListener('online',online);document.addEventListener('visibilitychange',visible);
  const trackCleanup=attachDrag(track),timer=setInterval(checkDue,60000);
  showHours(true);centerCard('auto');void refreshAll();
  const cleanup=()=>{if(!live)return;live=false;controller.abort();clearInterval(timer);queue.splice(0).forEach(task=>void task());trackCleanup();hourDragCleanup();root.removeEventListener('click',click);root.removeEventListener('keydown',key);root.removeEventListener('change',change);root.removeEventListener('toggle',toggle,true);window.removeEventListener(REFRESH_EVENT,preferences);window.removeEventListener('storage',preferences);window.removeEventListener('online',online);document.removeEventListener('visibilitychange',visible);instances.delete(root);};
  instances.set(root,cleanup);return cleanup;
}
export function hydrateVisitWeather(rootElement,ctx,selectedDayId){return hydrate(rootElement,ctx,selectedDayId,null);}
export function hydrateDayWeather(rootElement,ctx,day){return hydrate(rootElement,ctx,day?.id,day);}
