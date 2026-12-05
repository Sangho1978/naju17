import {journalDayURL,journalWriteURL} from './journal-link.js?v=31.0';
/* Today dashboard. No state writes: data-check is handled by app.js.
 * API documentation: https://open-meteo.com/en/docs and https://frankfurter.dev/
 * Clock changes follow the existing flight plan, not live aircraft position.
 */
const SEOUL='Asia/Seoul', CHINA='Asia/Shanghai', NZ='Pacific/Auckland';
const DAY=86400000, WEATHER_TTL=30*60*1000, FX_TTL=6*60*60*1000;
const CACHE_VERSION='hans-dash-v1:';
const memoryCache=new Map();
let activeSession=null, renderSerial=0;

export function dateInZone(now=new Date(),timezone=SEOUL){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(now));
  const values=Object.fromEntries(parts.map(p=>[p.type,p.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

/** Interpret a local wall-clock date/time with its explicit IANA time zone. */
export function zonedDateTimeToEpoch(date,time,timezone=SEOUL){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(String(date))||!/^\d{1,2}:\d{2}$/.test(String(time)))return null;
  const [year,month,day]=date.split('-').map(Number),[hour,minute]=time.split(':').map(Number);
  if(hour>23||minute>59||month<1||month>12||day<1||day>31)return null;
  const wall=Date.UTC(year,month-1,day,hour,minute);
  if(new Date(wall).toISOString().slice(0,10)!==date)return null;
  const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  let guess=wall;
  for(let i=0;i<3;i++){
    const p=Object.fromEntries(formatter.formatToParts(new Date(guess)).map(x=>[x.type,x.value]));
    const displayed=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second);
    const next=guess+wall-displayed;
    if(next===guess)break;
    guess=next;
  }
  const p=Object.fromEntries(formatter.formatToParts(new Date(guess)).map(x=>[x.type,x.value]));
  return +p.year===year&&+p.month===month&&+p.day===day&&+p.hour===hour&&+p.minute===minute?guess:null;
}

function clockTime(value){return String(value||'').match(/(?:^|[^\d])(\d{1,2}:\d{2})(?!\d)/)?.[1]||null;}
function eventPosition(day,event){return (day.timeline||[]).findIndex(x=>x===event||(x.title===event.title&&x.time===event.time));}

/** Flight days contain clocks in more than one country. Explicit metadata wins. */
export function timelineEventZone(day,event){
  if(event?.timezone)return event.timezone;
  if(day?.id==='2026-12-13'){
    const arrival=(day.timeline||[]).findIndex(x=>/광저우 도착/.test(x.title));
    const index=eventPosition(day,event||{});
    if((arrival>=0&&index>=arrival)||/광저우 도착|호텔 체크인|베이징루|화청/.test(event?.title||''))return CHINA;
    return SEOUL;
  }
  if(day?.id==='2026-12-31')return /인천 도착|귀가|영수증|사진.*정리/.test(event?.title||'')?SEOUL:CHINA;
  return day?.timezone||NZ;
}

/** Returns the first HH:MM in an event, or null for an untimed plan. */
export function timelineEventInstant(day,event){
  const time=clockTime(event?.time);
  return time?zonedDateTimeToEpoch(event.date||day.id,time,timelineEventZone(day,event)):null;
}

function findEventInstant(days,date,pattern){
  const day=days.find(d=>d.id===date),event=day?.timeline?.find(e=>pattern.test(e.title));
  return event?timelineEventInstant(day,event):null;
}

/**
 * currentIndex is zero-based, -1 outside the trip. There is no nearest-day clamp.
 * Overnight flights retain the departure clock until the planned arrival; the
 * final China transfer day uses a clearly labelled China clock before ICN arrival.
 */
export function tripClockContext(days,now=new Date()){
  const at=new Date(now).getTime(),seoulDate=dateInZone(at,SEOUL);
  const first=days[0],last=days[days.length-1];
  if(!first||!last)return {phase:'before',todayId:seoulDate,timezone:SEOUL,currentDay:null,currentIndex:-1,clockLabel:'한국 시각',inTransit:false,daysUntil:0};
  const phase=seoulDate<first.id?'before':seoulDate>last.id?'after':'during';
  let timezone=SEOUL,clockLabel='한국 시각',inTransit=false;
  if(phase==='during'){
    // These flight boundaries are the itinerary's planned local arrival times.
    const chinaArrival=findEventInstant(days,'2026-12-13',/광저우 도착/);
    const nzArrival=findEventInstant(days,'2026-12-15',/도착/);
    const koreaArrival=findEventInstant(days,'2026-12-31',/인천 도착/);
    const chinaTransfer=zonedDateTimeToEpoch('2026-12-31','00:00',CHINA);
    if(chinaArrival!==null&&at>=chinaArrival){timezone=CHINA;clockLabel='중국 시각';}
    if(nzArrival!==null&&at>=nzArrival){timezone=NZ;clockLabel='뉴질랜드 시각';}
    if(days.some(d=>d.id==='2026-12-31')&&at>=chinaTransfer){timezone=CHINA;clockLabel='광저우 환승 기준';}
    if(koreaArrival!==null&&at>=koreaArrival){timezone=SEOUL;clockLabel='한국 시각';}
    const outbound=findEventInstant(days,'2026-12-14',/출발/);
    const inbound=findEventInstant(days,'2026-12-30',/광저우행 출발/);
    const firstFlight=findEventInstant(days,'2026-12-13',/인천 출발/);
    if((firstFlight!==null&&chinaArrival!==null&&at>=firstFlight&&at<chinaArrival)||
       (outbound!==null&&nzArrival!==null&&at>=outbound&&at<nzArrival)||
       (inbound!==null&&koreaArrival!==null&&at>=inbound&&at<koreaArrival)){
      inTransit=true;clockLabel=timezone===CHINA?'이동·환승 중 · 중국 시각':timezone===NZ?'이동 중 · NZ 출발지 시각':'이동 중 · 한국 시각';
    }
    // Ordinary itinerary dates retain their explicit zone. Do not let a future
    // NZ midnight select 12/15 while it is still 12/14 in departing Guangzhou.
    const candidate=days.find(d=>d.id===dateInZone(at,timezone));
    if(candidate&&!['2026-12-13','2026-12-14','2026-12-15','2026-12-30','2026-12-31'].includes(candidate.id)){
      timezone=candidate.timezone||timezone;clockLabel=zoneLabel(timezone)+' 시각';
    }
  }
  const todayId=dateInZone(at,timezone);
  const currentIndex=phase==='during'?days.findIndex(d=>d.id===todayId):-1;
  return {phase,todayId,timezone,currentDay:currentIndex>=0?days[currentIndex]:null,currentIndex,clockLabel,inTransit,daysUntil:Math.max(0,Math.round((Date.parse(first.id+'T00:00:00Z')-Date.parse(seoulDate+'T00:00:00Z'))/DAY))};
}

export function dashboardSelection(days,arg='',now=new Date()){
  const clock=tripClockContext(days,now);
  const selected=String(arg).match(/^\d+$/)?days.find(d=>d.dayIndex===Number(arg)):null;
  const day=selected||clock.currentDay||(clock.phase==='after'?days[days.length-1]:days[0]);
  const isToday=clock.phase==='during'&&!!clock.currentDay&&day?.id===clock.todayId;
  return {clock,day,isToday,isPreview:!isToday,explicit:!!selected};
}

export function forecastForDate(result,iso){
  const index=result?.daily?.time?.indexOf(iso);
  if(index==null||index<0)return null;
  const read=k=>result.daily[k]?.[index];
  if(!Number.isFinite(read('temperature_2m_min'))||!Number.isFinite(read('temperature_2m_max')))return null;
  return {date:iso,min:read('temperature_2m_min'),max:read('temperature_2m_max'),code:read('weather_code'),rain:read('precipitation_probability_max')};
}

function zoneLabel(zone){return ({[SEOUL]:'한국',[CHINA]:'중국',[NZ]:'뉴질랜드'})[zone]||zone;}
function shortDate(iso){return iso?.slice(5).replace('-','/')||'';}
function timeText(now,zone){return new Intl.DateTimeFormat('ko-KR',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(now));}
function stamp(now,zone){return new Intl.DateTimeFormat('ko-KR',{timeZone:zone,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(now));}
function dateText(now,zone){return new Intl.DateTimeFormat('ko-KR',{timeZone:zone,year:'numeric',month:'long',day:'numeric',weekday:'short'}).format(new Date(now));}
function asArray(value){return Array.isArray(value)?value:[];}
function safeExternal(ctx,label,url,cls='dash-link'){return ctx.external(label,url,cls);}

function clockMarkup(ctx,clock,now){
  return `<span class="dash-eyebrow">${ctx.esc(clock.clockLabel)}</span><strong class="dash-clock-time">${timeText(now,clock.timezone)}</strong><span class="dash-muted">${dateText(now,clock.timezone)}</span>`;
}

function nextMarkup(ctx,selection,now){
  const {day,isToday,clock}=selection,e=ctx.esc;
  if(clock.phase==='after'&&!selection.explicit)return `<span class="dash-eyebrow">여행을 다녀온 뒤</span><strong>사진과 기록을 한곳에 모아두세요</strong><p>경비를 마무리하고 수첩을 백업한 뒤, 날짜를 골라 하루씩 돌아볼 수 있습니다.</p><div class="dash-links"><a href="#budget">경비 정리</a><a href="#settings">백업·저장</a></div>`;
  const events=asArray(day.timeline).map((event,index)=>({event,index,at:timelineEventInstant(day,event)})).filter(x=>x.at!==null);
  const next=isToday?events.filter(x=>x.at>=+new Date(now)).sort((a,b)=>a.at-b.at)[0]:events[0];
  if(!next)return `<span class="dash-eyebrow">${isToday?'남은 하루':'일정 미리보기'}</span><strong>${isToday?'정해진 시각 이후에는 여유 있게':'순서대로 보는 하루'}</strong><p>시간이 정해지지 않은 선택 일정과 저녁 계획은 아래 시간표에서 확인하세요.</p><a class="dash-link" href="#day/${day.dayIndex}">하루 상세 열기</a>`;
  const delta=Math.max(0,Math.ceil((next.at-+new Date(now))/60000));
  const countdown=isToday?(delta<60?`${delta}분 뒤`:delta<1440?`${Math.floor(delta/60)}시간 ${delta%60}분 뒤`:''):'미리보기';
  const zone=timelineEventZone(day,next.event);
  return `<div class="dash-next-top"><span class="dash-eyebrow">${isToday?'다음 시각 있는 일정':'첫 시각 있는 일정 · 미리보기'}</span><span class="dash-chip">${e(countdown)}</span></div><a class="dash-next-title" href="#day/${day.dayIndex}"><span>${e(next.event.time)}</span> ${e(next.event.title)}</a><p>${e(zoneLabel(zone))} 현지 시각 · ${e(next.event.kind||'계획')}${isToday?' · 시각 없는 일정은 아래 순서도 확인':''}</p>`;
}

function taskMarkup(ctx,selection){
  const {clock,day,isToday,explicit}=selection,e=ctx.esc,checks=asArray(ctx.data.checks),done=ctx.state.checks||{};
  let title,rows,note;
  if(clock.phase==='before'&&!explicit){
    title='오늘 할 준비';rows=checks.filter(x=>!done[x.id]&&x.due<=clock.todayId);
    if(rows.length)note='권장 확인일이 지난 준비부터 정리해요.';
    else {rows=checks.filter(x=>!done[x.id]).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,4);note='가까운 권장 확인일 순서로 미리 준비해요.';}
  }else if(isToday){title='오늘 할 일';rows=checks.filter(x=>x.due<=clock.todayId||x.dayId===day.id);note='오늘 일정과 아직 남아 있는 준비를 함께 확인해요.';}
  else {title=shortDate(day.id)+' 확인할 일';rows=checks.filter(x=>x.dayId===day.id||x.due===day.id);note=clock.phase==='after'?'완료한 일과 남아 있는 기록을 돌아보세요.':'선택한 날짜에 필요한 준비입니다.';}
  rows.sort((a,b)=>Number(!!done[a.id])-Number(!!done[b.id])||a.due.localeCompare(b.due));
  const pending=rows.filter(x=>!done[x.id]).length;
  const row=r=>`<label class="dash-check"><input type="checkbox" data-check="${e(r.id)}" ${done[r.id]?'checked':''}><span><b>${e(r.title)}</b><small>${shortDate(r.due)} 확인 권장 · ${shortDate(r.dayId)} 일정</small></span></label>`;
  return `<section class="dash-card dash-check-card"><div class="dash-section-head"><h2 data-dash-tasks-label>${e(title)}</h2><span class="dash-count">${pending}개 남음</span></div><p class="dash-muted">${e(note)}</p>${rows.length?rows.slice(0,4).map(row).join(''):'<p class="dash-empty">연결된 준비를 모두 확인했어요.</p>'}${rows.length>4?`<details class="dash-details" data-detail-key="dash-more-tasks-${e(day.id)}"><summary>나머지 ${rows.length-4}개 확인</summary>${rows.slice(4).map(row).join('')}</details>`:''}<a class="dash-link" href="#checks">준비 목록 전체</a></section>`;
}

function stayMarkup(ctx,selection){
  const {day,isToday}=selection,e=ctx.esc,g=ctx.campGroup(day),candidate=g?ctx.chosenCamp(g):null;
  const confirmed=asArray(ctx.data.confirmedStays).find(s=>s.key===day.stay);
  const entry=ctx.stayEntryFor?.(day),docs=entry?.documents||ctx.docsFor(day),mainDocs=[...docs].sort((a,b)=>(a[2]==='영수증')-(b[2]==='영수증'));
  const title=isToday?'오늘 밤 숙소':shortDate(day.id)+' 밤 숙소';
  const note=candidate?candidate.booking:confirmed?.note||(['flight','end'].includes(day.stay)?'항공 이동 또는 귀가 일정입니다.':'숙박 안내와 바우처를 확인하세요.');
  return `<section class="dash-card dash-stay-card"><div class="dash-section-head"><h2 data-dash-stay-label>${e(title)}</h2>${ctx.badge(day.status)}</div><h3 class="dash-stay-name">${entry?.id?`<a href="#stay/${e(entry.id)}">${e(ctx.sleepOf(day))}</a>`:e(ctx.sleepOf(day))}</h3>${candidate?'<span class="dash-warning">선택된 후보 · 예약 완료 아님</span>':''}${g?`<a class="dash-link" href="#stays/${e(g.key)}">이 지역 숙박 후보 3곳</a>`:confirmed?.link?safeExternal(ctx,'숙소 안내',confirmed.link):''}${note?`<details class="dash-details" data-detail-key="dash-stay-${e(day.id)}"><summary>입장·예약 확인 사항</summary><p>${e(note)}</p></details>`:''}<div class="dash-voucher-head"><b>바로 꺼낼 바우처</b><a class="dash-link" href="${entry?.id?'#stay/'+e(entry.id):'#docs/'+day.dayIndex}">${docs.length?docs.length+'건 보기':'숙박 확인'}</a></div>${mainDocs.slice(0,2).map(([name,id,type])=>`<a class="dash-voucher" href="https://drive.google.com/file/d/${encodeURIComponent(id)}/view" target="_blank" rel="noopener noreferrer">${ctx.icon('docs')}<span><b>${e(name)}</b><small>${e(type)}</small></span><span aria-hidden="true">↗</span></a>`).join('')||'<p class="dash-muted">이 숙박에 연결된 예약 서류가 없습니다.</p>'}<a class="dash-link" href="#stays">전체 숙박 보기</a></section>`;
}

function dayMarkup(ctx,selection){
  const {day,isToday,clock}=selection,e=ctx.esc;
  const label=isToday?'오늘 일정':clock.phase==='after'?'이날 일정 돌아보기':'여행일 미리보기';
  return `<section class="dash-card dash-day-card"><div class="dash-section-head"><span class="dash-eyebrow" data-dash-day-label>${label} · DAY ${day.dayIndex}</span><a class="dash-link" href="#day/${day.dayIndex}">상세 보기</a></div><h2 class="dash-day-title"><a href="#day/${day.dayIndex}">${e(day.date)} (${e(day.dow)}) · ${e(day.title)}</a></h2><p class="dash-muted">${e(day.subtitle||day.region)}</p><div class="dash-day-meta"><span>${e(day.drive)}</span>${day.km?`<span>약 ${e(day.km)} km</span>`:''}</div><div class="dash-timetable">${asArray(day.timeline).map((event,index)=>`<details class="dash-step" data-detail-key="dash-step-${e(day.id)}-${index}"><summary><span class="dash-step-time">${e(event.time)}${timelineEventZone(day,event)!==(day.timezone||NZ)?`<small>${zoneLabel(timelineEventZone(day,event))} 시각</small>`:''}</span><span class="dash-step-title">${e(event.title)}<small>${e(event.kind||'계획')}</small></span><span class="dash-step-expand" aria-hidden="true">+</span></summary><div class="dash-step-body"><p>${e(event.detail)}</p>${event.query?safeExternal(ctx,'장소 지도',ctx.mapURL(event.query)):''}</div></details>`).join('')}</div><details class="dash-details" data-detail-key="dash-day-more-${e(day.id)}"><summary>하루 요약·대안·다음 날 준비</summary>${day.summary?`<p>${e(day.summary)}</p>`:''}${day.rainPlan?`<p><b>비가 오면</b><br>${e(day.rainPlan)}</p>`:''}${day.tomorrow?`<p><b>다음 날 준비</b><br>${e(day.tomorrow)}</p>`:''}<p class="dash-muted">${e(day.timelineLabel||'항공·예약 확정 시각을 우선하고 계획 시각은 현장 상황에 맞춰 조정합니다.')}</p></details><div class="dash-links"><a href="#map/${day.dayIndex}">이날 지도</a><a href="#food/${day.dayIndex}">식사 계획</a><a href="#tours/${day.dayIndex}">관광·체험</a></div></section>`;
}

export function renderDashboard(ctx,arg=''){
  const now=new Date(),selection=dashboardSelection(ctx.data.days,arg,now),{clock,day,isToday}=selection,e=ctx.esc;
  if(!day)return '<section class="dash-root dash-card"><h1>등록된 여행 일정이 없습니다.</h1></section>';
  const serial=++renderSerial;
  const title=clock.phase==='before'?`출발 D−${clock.daysUntil}`:clock.phase==='after'?'여행을 잘 다녀왔어요':isToday?'오늘의 여행':'다른 날을 살펴보고 있어요';
  const intro=clock.phase==='before'?'오늘은 준비를 정리하고, 첫날 계획을 미리 살펴보세요.':clock.phase==='after'?'2026.12.13—12.31 · 날짜를 골라 여행과 기록을 돌아보세요.':isToday?day.region:`${day.date} (${day.dow}) 일정 미리보기 · 실제 오늘은 ${shortDate(clock.todayId)}`;
  return `<div class="dash-root" data-dashboard="${serial}" data-selected-day="${e(day.id)}"><header class="dash-heading" id="main-content"><div><span class="dash-eyebrow">hansTrip · 2026.12.13—12.31</span><h1 data-dash-context-title>${e(title)}</h1><p>${e(intro)}</p></div><a class="dash-action" href="#notifications">${ctx.icon('clock')} 일정 알림</a></header><div class="dash-live-strip"><section class="dash-stat dash-clock" data-dash-clock>${clockMarkup(ctx,clock,now)}</section><section class="dash-stat" data-dash-weather aria-label="날씨"><span class="dash-eyebrow">${e(day.date)} ${isToday?'오늘 날씨':'여행일 예보'}</span><strong class="dash-stat-loading">예보 범위 확인 중</strong><small>Open-Meteo</small></section><section class="dash-stat" data-dash-fx aria-label="환율"><span class="dash-eyebrow">최근 기준환율</span><strong class="dash-stat-loading">환율 조회 중</strong><small>Frankfurter · 시장 실시간 환율 아님</small></section></div><div class="dash-date-controls"><label for="dash-date">일정 날짜<select id="dash-date" data-dash-date>${ctx.data.days.map(d=>`<option value="${d.dayIndex}" ${d.id===day.id?'selected':''}>${e(d.date)} (${e(d.dow)}) · ${e(d.region)}</option>`).join('')}</select></label>${selection.explicit||!isToday?`<a class="dash-action" href="#home" data-dash-return>${clock.phase==='before'?'오늘의 준비로':clock.phase==='after'?'여행 회고 홈':'실제 오늘로'}</a>`:'<span class="dash-today-chip">오늘 일정</span>'}</div><div class="dash-date-change" data-dash-date-change hidden></div><section class="dash-next" data-dash-next>${nextMarkup(ctx,selection,now)}</section><div class="dash-grid">${dayMarkup(ctx,selection)}<div class="dash-side">${taskMarkup(ctx,selection)}${stayMarkup(ctx,selection)}</div></div><section class="dash-journal" aria-labelledby="dash-journal-title"><div><span class="dash-eyebrow">공개 여행일지</span><h2 id="dash-journal-title">${e(day.date)}, 사진으로 남기는 하루</h2><p>오늘의 사진과 짧은 이야기를 모아 두세요.</p></div><div class="actions"><a class="btn" href="${journalDayURL(day.id)}" target="_blank" rel="noopener noreferrer">이날 일지 보기</a><a class="btn journal-write" href="${journalWriteURL(day.id)}" target="_blank" rel="noopener noreferrer">사진·글 올리기</a></div></section><nav class="dash-shortcuts" aria-label="여행 바로가기"><a href="#days">${ctx.icon('days')}<span>전체 일정</span></a><a href="#docs/${day.dayIndex}">${ctx.icon('docs')}<span>서류함</span></a><a href="#budget">${ctx.icon('budget')}<span>경비 기록</span></a><a href="#notifications">${ctx.icon('clock')}<span>일정 알림</span></a></nav><details class="dash-footnote" data-detail-key="dash-criteria"><summary>시간·날씨·환율 표시 기준</summary><p>출발 전과 귀국 후에는 한국 시각을 사용합니다. 여행 중 시각은 계획된 지역과 항공 도착 시각을 따르며 위치를 추적하지 않습니다. 광저우 환승은 중국 시각, 뉴질랜드는 서머타임이 반영된 현지 시각입니다. 항공편 변경은 전자항공권과 항공사 안내를 우선하세요.</p><p>날씨는 표시된 일정 대표지점의 Open-Meteo 예측모델이며 관측소의 실측값이나 현재 GPS 위치가 아닙니다. 선택 날짜가 예보 범위를 벗어나면 다른 날짜의 날씨로 바꾸지 않습니다. 환율은 일별·수시 발표 기준환율이며 실제 카드·환전 수수료는 포함하지 않습니다.</p></details></div>`;
}

// Airport coordinates: Korean Aviation Portal's airport fact sheets. Only
// geographic coordinates are used from these older PDFs, never terminal advice.
const AIRPORTS={
  ICN:{name:'인천국제공항',lat:37.4625,lon:126.439167,timezone:SEOUL,source:'https://www.airportal.go.kr/file/htmlOpen/upload/airport/ICN_%EC%9D%B8%EC%B2%9C%EA%B3%B5%ED%95%AD.pdf'},
  CAN:{name:'광저우 바이윈공항',lat:23.392436,lon:113.298786,timezone:CHINA,source:'https://www.airportal.go.kr/file/htmlOpen/upload/airport/CAN_Guangzhou%20Baiyun%20International%20Airport.pdf'}
};

function weatherPoint(selection){
  const {day,clock,isToday}=selection;
  if(day.id==='2026-12-13')return isToday&&clock.timezone===CHINA?AIRPORTS.CAN:AIRPORTS.ICN;
  if(day.id==='2026-12-14')return AIRPORTS.CAN;
  if(day.id==='2026-12-31')return isToday&&clock.timezone===SEOUL?AIRPORTS.ICN:AIRPORTS.CAN;
  const point=day.primary||asArray(day.mapPoints).find(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon));
  return point?{...point,timezone:day.timezone||NZ,source:null}:null;
}

function readCache(key){
  let value=memoryCache.get(key);
  if(!value)try{value=JSON.parse(localStorage.getItem(CACHE_VERSION+key)||'null');}catch{}
  return value&&Number.isFinite(value.fetchedAt)&&Number.isFinite(value.expiresAt)&&value.data?value:null;
}
function saveCache(key,data,ttl){
  const value={data,fetchedAt:Date.now(),expiresAt:Date.now()+ttl};memoryCache.set(key,value);
  try{localStorage.setItem(CACHE_VERSION+key,JSON.stringify(value));}catch{}
  return value;
}
async function fetchJSON(url,session){
  const controller=new AbortController();session.controllers.add(controller);
  const timer=setTimeout(()=>controller.abort(),10000);
  try{const response=await fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-store'});if(!response.ok)throw new Error('HTTP '+response.status);return await response.json();}
  finally{clearTimeout(timer);session.controllers.delete(controller);}
}
function alive(session){return activeSession===session&&session.root.isConnected&&session.root.dataset.dashboard===session.serial;}
function weatherLabel(code){
  if(code===0)return '맑음';if([1,2,3].includes(code))return '구름';if([45,48].includes(code))return '안개';
  if([51,53,55,56,57].includes(code))return '이슬비';if([61,63,65,66,67].includes(code))return '비';
  if([71,73,75,77,85,86].includes(code))return '눈';if([80,81,82].includes(code))return '소나기';
  if([95,96,99].includes(code))return '뇌우';return '예보';
}
function cacheMeta(ctx,value,zone,source,ttl){
  return `<p class="dash-meta">조회 ${ctx.esc(stamp(value.fetchedAt,zone))} · ${zoneLabel(zone)} 시각<br>캐시 ${ttl} · ${ctx.esc(stamp(value.expiresAt,zone))}까지${Date.now()>value.expiresAt?' (만료)':''}</p>${source}`;
}

function weatherUnavailable(ctx,selection,point,message,failed=false){
  const isLocalToday=selection.isToday&&point&&dateInZone(new Date(),point.timezone)===selection.day.id;
  return `<span class="dash-eyebrow">${ctx.esc(selection.day.date)} ${isLocalToday?'오늘 날씨':'여행일 예보'}</span><strong class="dash-stat-message">${ctx.esc(message)}</strong><small>${ctx.esc(point?.name||'일정 지역')}${point?' · '+zoneLabel(point.timezone):''}</small><details class="dash-stat-details" data-detail-key="dash-weather-${ctx.esc(selection.day.id)}"><summary>${failed?'조회 상태·다시 시도':'예보 범위·출처'}</summary><p>${failed?'지금은 날씨 서비스에 연결하지 못했습니다.':'오늘부터 최대 16일 범위에서 선택 날짜가 실제 응답에 있을 때만 표시합니다.'}</p>${safeExternal(ctx,'Open-Meteo','https://open-meteo.com/en/docs')}${failed?'<button class="dash-retry" type="button" data-dash-refresh="weather">다시 조회</button>':''}</details>`;
}

function weatherMarkup(ctx,selection,point,cached,status){
  const daily=forecastForDate(cached.data,selection.day.id),e=ctx.esc;
  if(!daily)return weatherUnavailable(ctx,selection,point,'선택 날짜 예보 없음');
  const current=cached.data.current;
  const isLocalToday=selection.isToday&&dateInZone(new Date(),point.timezone)===selection.day.id;
  const canShowCurrent=isLocalToday&&Number.isFinite(current?.temperature_2m)&&String(current.time).slice(0,10)===selection.day.id;
  const title=status==='stale'?'저장된 날씨 · 갱신 실패':isLocalToday?'오늘 날씨':'여행일 예보';
  return `<span class="dash-eyebrow">${e(selection.day.date)} ${title}</span><strong class="dash-weather-value">${canShowCurrent?Math.round(current.temperature_2m)+'°':Math.round(daily.min)+'° / '+Math.round(daily.max)+'°'}<span>${weatherLabel(canShowCurrent?current.weather_code:daily.code)}</span></strong><small>${e(point.name)} · ${canShowCurrent?'최저 '+Math.round(daily.min)+'° / 최고 '+Math.round(daily.max)+'° · ':''}${Number.isFinite(daily.rain)?'강수 '+daily.rain+'%':''}</small><details class="dash-stat-details" data-detail-key="dash-weather-${e(selection.day.id)}"><summary>${status==='stale'?'이전 조회값':status==='cache'?'저장된 최신 조회':'조회 완료'} · 기준·출처</summary><p>일정 대표지점의 예측모델입니다.${canShowCurrent?` 모델 기준 ${e(current.time.replace('T',' '))} (${zoneLabel(point.timezone)})`:' 선택 날짜의 하루 예보입니다.'}</p>${cacheMeta(ctx,cached,point.timezone,safeExternal(ctx,'Open-Meteo 예보','https://open-meteo.com/en/docs'),'30분')}${point.source?safeExternal(ctx,'공항 좌표 근거',point.source):'<p class="dash-meta">좌표: 여행 일정에 저장된 지도 지점</p>'}<button class="dash-retry" type="button" data-dash-refresh="weather">새로 조회</button></details>`;
}

async function loadWeather(session,force=false){
  const request=++session.weatherRequest,{ctx}=session,clock=tripClockContext(ctx.data.days,new Date());
  const selection={...session.selection,clock,isToday:clock.phase==='during'&&session.selection.day.id===clock.todayId},point=weatherPoint(selection),target=session.root.querySelector('[data-dash-weather]');
  const set=html=>{if(alive(session)&&request===session.weatherRequest)target.innerHTML=html;};
  if(!point){set(weatherUnavailable(ctx,selection,null,'지역 좌표 확인 필요'));return;}
  const localToday=dateInZone(new Date(),point.timezone),delta=Math.round((Date.parse(selection.day.id+'T00:00:00Z')-Date.parse(localToday+'T00:00:00Z'))/DAY);
  if(delta<0){set(weatherUnavailable(ctx,selection,point,'지난 날짜 · 현재 예보 없음'));return;}
  if(delta>15){set(weatherUnavailable(ctx,selection,point,'아직 예보 범위 밖'));return;}
  const key=`weather:${localToday}:${point.lat}:${point.lon}:${point.timezone}`,cached=readCache(key);
  if(cached&&!force&&cached.expiresAt>Date.now()&&forecastForDate(cached.data,selection.day.id)){set(weatherMarkup(ctx,selection,point,cached,'cache'));return;}
  if(force)set(`<span class="dash-eyebrow">${ctx.esc(selection.day.date)} 날씨</span><strong class="dash-stat-loading">다시 조회 중</strong><small>${ctx.esc(point.name)}</small>`);
  try{
    const url=new URL('https://api.open-meteo.com/v1/forecast');
    url.search=new URLSearchParams({latitude:point.lat,longitude:point.lon,current:'temperature_2m,weather_code',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',timezone:point.timezone,forecast_days:'16'});
    const result=await fetchJSON(url,session);
    if(!forecastForDate(result,selection.day.id)){set(weatherUnavailable(ctx,selection,point,'선택 날짜 예보 없음'));return;}
    const value=saveCache(key,result,WEATHER_TTL);set(weatherMarkup(ctx,selection,point,value,'fresh'));
  }catch{set(cached&&forecastForDate(cached.data,selection.day.id)?weatherMarkup(ctx,selection,point,cached,'stale'):weatherUnavailable(ctx,selection,point,'날씨 조회 실패',true));}
}

function validRate(result,base){return result&&Number.isFinite(result.rate)&&result.rate>0&&/^\d{4}-\d{2}-\d{2}$/.test(result.date)&&String(result.base).toUpperCase()===base&&String(result.quote).toUpperCase()==='KRW';}
async function fetchRate(session,base,force){
  const key='fx:'+base+':KRW',cached=readCache(key);
  if(cached&&!force&&cached.expiresAt>Date.now()&&validRate(cached.data,base))return {base,cached,status:'cache'};
  try{const data=await fetchJSON('https://api.frankfurter.dev/v2/rate/'+base.toLowerCase()+'/krw',session);if(!validRate(data,base))throw new Error('Invalid reference rate');return {base,cached:saveCache(key,data,FX_TTL),status:'fresh'};}
  catch{return cached&&validRate(cached.data,base)?{base,cached,status:'stale'}:{base,cached:null,status:'failed'};}
}
function fxMarkup(ctx,selection,rows){
  const e=ctx.esc,fmt=v=>Number(v).toLocaleString('ko-KR',{minimumFractionDigits:2,maximumFractionDigits:2});
  return `<span class="dash-eyebrow">최근 기준환율 · 시장 실시간 아님</span>${rows.map(row=>`<div class="dash-fx-line"><b>1 ${row.base}</b><strong>${row.cached?fmt(row.cached.data.rate)+'원':row.base==='NZD'?fmt(Number(ctx.data.fx?.value)||709.42)+'원':'조회 실패'}</strong></div><small class="dash-fx-status">${row.cached?`${e(row.cached.data.date)} 기준 · ${row.status==='stale'?'이전 조회값 · 갱신 실패':row.status==='cache'?'캐시 사용':'조회 완료'}`:row.base==='NZD'?'계획환율 · 실시간 아님 · API 조회 실패':'CNY 기준환율을 불러오지 못했습니다.'}</small>`).join('')}<details class="dash-stat-details" data-detail-key="dash-fx-${e(selection.day.id)}"><summary>환율 출처·조회 시각</summary><p>Frankfurter의 공식 기관 자료 기반 참고 환율입니다. 실제 결제·환전 수수료는 별도입니다.</p>${rows.map(row=>row.cached?`<b>1 ${row.base} → KRW</b>${cacheMeta(ctx,row.cached,selection.clock.timezone,'','6시간')}`:row.base==='NZD'?`<p class="dash-meta">NZD ${e(ctx.data.fx?.label||'기존 계획값')}. 기준환율 조회가 실패하여 계획값을 표시합니다.</p>`:'').join('')}${safeExternal(ctx,'Frankfurter 출처·API','https://frankfurter.dev/')}<button class="dash-retry" type="button" data-dash-refresh="fx">새로 조회</button></details>`;
}
async function loadFx(session,force=false){
  const request=++session.fxRequest,{selection,ctx}=session,target=session.root.querySelector('[data-dash-fx]');
  const currencies=['NZD'];if(selection.clock.timezone===CHINA||/광저우/.test(selection.day.region))currencies.push('CNY');
  const rows=await Promise.all(currencies.map(base=>fetchRate(session,base,force)));
  if(alive(session)&&request===session.fxRequest)target.innerHTML=fxMarkup(ctx,selection,rows);
}

export function cleanupDashboard(){
  if(!activeSession)return;
  const session=activeSession;activeSession=null;
  clearInterval(session.timer);session.controllers.forEach(c=>c.abort());
  session.root.removeEventListener('change',session.change);session.root.removeEventListener('click',session.click);
  document.removeEventListener('visibilitychange',session.visibility);
}

export function hydrateDashboard(ctx,arg=''){
  cleanupDashboard();
  const root=document.querySelector('[data-dashboard]');if(!root)return;
  const selection=dashboardSelection(ctx.data.days,arg,new Date());
  const session={ctx,selection,root,serial:root.dataset.dashboard,controllers:new Set(),weatherRequest:0,fxRequest:0,timer:null};
  activeSession=session;
  const refreshToday=()=>{if(location.hash==='#home'||!location.hash)window.dispatchEvent(new Event('hashchange'));else location.hash='#home';};
  session.change=event=>{if(event.target.matches('[data-dash-date]'))location.hash='#home/'+event.target.value;};
  session.click=event=>{
    const button=event.target.closest('[data-dash-refresh],[data-dash-return],[data-dash-today-refresh]');if(!button)return;
    if(button.hasAttribute('data-dash-return')||button.hasAttribute('data-dash-today-refresh')){event.preventDefault();refreshToday();return;}
    if(button.dataset.dashRefresh==='weather')void loadWeather(session,true);
    if(button.dataset.dashRefresh==='fx')void loadFx(session,true);
  };
  const tick=()=>{
    if(!alive(session))return;
    const now=new Date(),current=tripClockContext(ctx.data.days,now);
    root.querySelector('[data-dash-clock]').innerHTML=clockMarkup(ctx,current,now);
    const changed=current.todayId!==selection.clock.todayId||current.phase!==selection.clock.phase||current.timezone!==selection.clock.timezone;
    if(changed){
      const notice=root.querySelector('[data-dash-date-change]');notice.hidden=false;
      notice.innerHTML='현지 날짜 또는 시각 기준이 바뀌었습니다. <button class="dash-retry" type="button" data-dash-today-refresh>오늘 일정 새로 보기</button>';
      root.querySelector('[data-dash-day-label]').textContent=shortDate(selection.day.id)+' 일정 · 화면을 새로 확인해 주세요';
      root.querySelector('[data-dash-stay-label]').textContent=shortDate(selection.day.id)+' 밤 숙소';
      root.querySelector('[data-dash-tasks-label]').textContent=shortDate(selection.day.id)+' 준비 목록';
      root.querySelector('[data-dash-context-title]').textContent='현지 시각 기준이 바뀌었어요';
      const todayChip=root.querySelector('.dash-today-chip');if(todayChip)todayChip.hidden=true;
      const weatherTitle=root.querySelector('[data-dash-weather]>.dash-eyebrow');if(weatherTitle)weatherTitle.textContent=selection.day.date+' · 표시 중인 날짜의 날씨';
    }
    if(current.phase==='before')root.querySelector('[data-dash-context-title]').textContent='출발 D−'+current.daysUntil;
    // Only the clock and next-event panel change on the timer. Checkboxes,
    // selected dates, open details and every editable field remain in place.
    root.querySelector('[data-dash-next]').innerHTML=nextMarkup(ctx,{...selection,isToday:selection.day.id===current.todayId&&current.phase==='during',clock:current},now);
  };
  session.visibility=()=>{if(document.visibilityState==='visible'&&alive(session)){tick();void loadWeather(session);void loadFx(session);}};
  root.addEventListener('change',session.change);root.addEventListener('click',session.click);
  document.addEventListener('visibilitychange',session.visibility);
  session.timer=setInterval(()=>{if(document.visibilityState!=='hidden')tick();},30000);
  void loadWeather(session);void loadFx(session);
  return cleanupDashboard;
}
