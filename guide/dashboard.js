import {editorial,category} from './day-editorial.js?v=48.8';
import {renderDaySupplies} from './roadbook-ui.js?v=48.8';
import {journalDayURL,journalWriteURL} from './journal-link.js?v=31.0';
import {getExchangeRate,REFRESH_EVENT} from './live-data.js?v=32.0';
import {renderVisitWeather,hydrateVisitWeather} from './weather-ui.js?v=32.0';
/* Today dashboard. No state writes: data-check is handled by app.js.
 * API documentation: https://open-meteo.com/en/docs and https://frankfurter.dev/
 * Clock changes follow the existing flight plan, not live aircraft position.
 */
const SEOUL='Asia/Seoul', CHINA='Asia/Shanghai', NZ='Pacific/Auckland';
const DAY=86400000;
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

export function dualClockContext(now=new Date()){
  const wall=zone=>{
    const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(x=>[x.type,x.value]));
    return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute);
  };
  return {korea:{date:dateInZone(now,SEOUL),time:timeText(now,SEOUL)},newZealand:{date:dateInZone(now,NZ),time:timeText(now,NZ)},aheadHours:(wall(NZ)-wall(SEOUL))/3600000};
}
function clockMarkup(ctx,clock,now){
  const both=dualClockContext(now),e=ctx.esc;
  return `<div class="dash-clock-pair"><div class="dash-clock-place"><span class="dash-eyebrow">한국 · 서울</span><strong class="dash-clock-time">${e(both.korea.time)}</strong><span class="dash-clock-date">${e(dateText(now,SEOUL))}</span></div><div class="dash-clock-place dash-clock-nz"><span class="dash-eyebrow">뉴질랜드 · 남섬</span><strong class="dash-clock-time">${e(both.newZealand.time)}</strong><span class="dash-clock-date">${e(dateText(now,NZ))}</span></div></div><div class="dash-clock-note"><span>뉴질랜드가 ${both.aheadHours}시간 빨라요</span>${clock.timezone===CHINA?`<span class="dash-transit-clock">광저우 ${e(timeText(now,CHINA))} · ${e(shortDate(dateInZone(now,CHINA)))}</span>`:'<span>현지 시차 자동 반영</span>'}</div>`;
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
  return `<section class="dash-card dash-day-card"><div class="dash-section-head"><span class="dash-eyebrow" data-dash-day-label>${label} · DAY ${day.dayIndex}</span><a class="dash-link" href="#day/${day.dayIndex}">상세 보기</a></div><h2 class="dash-day-title"><a href="#day/${day.dayIndex}">${e(day.date)} (${e(day.dow)}) · ${e(day.title)}</a></h2><p class="dash-muted">${e(day.subtitle||day.region)}</p><div class="dash-day-meta"><span>${e(day.drive)}</span>${day.km?`<span>약 ${e(day.km)} km</span>`:''}</div><div class="dash-timetable">${asArray(day.timeline).map((event,index)=>`<details class="dash-step" data-detail-key="dash-step-${e(day.id)}-${index}"><summary><span class="dash-step-time">${e(event.time)}${timelineEventZone(day,event)!==(day.timezone||NZ)?`<small>${zoneLabel(timelineEventZone(day,event))} 시각</small>`:''}</span><span class="dash-step-title">${e(event.title)}<small>${e(category(day,event,index))}</small></span><span class="dash-step-expand" aria-hidden="true">+</span></summary><div class="dash-step-body"><p>${e(event.detail)}</p>${event.query?safeExternal(ctx,'장소 지도',ctx.mapURL(event.query)):''}</div></details>`).join('')}</div><details class="dash-details" data-detail-key="dash-day-more-${e(day.id)}"><summary>하루 요약·대안·다음 날 준비</summary>${day.summary?`<p>${e(day.summary)}</p>`:''}${day.rainPlan?`<p><b>비가 오면</b><br>${e(day.rainPlan)}</p>`:''}${day.tomorrow?`<p><b>다음 날 준비</b><br>${e(day.tomorrow)}</p>`:''}<p class="dash-muted">${e(day.timelineLabel||'항공·예약 확정 시각을 우선하고 계획 시각은 현장 상황에 맞춰 조정합니다.')}</p></details><div class="dash-links"><a href="#map/${day.dayIndex}">이날 지도</a><a href="#food/${day.dayIndex}">식사 계획</a><a href="#tours/${day.dayIndex}">관광·체험</a></div></section>`;
}

export function renderDashboard(ctx,arg=''){
  const now=new Date(),selection=dashboardSelection(ctx.data.days,arg,now),{clock,day,isToday}=selection,e=ctx.esc;
  if(!day)return '<section class="dash-root dash-card"><h1>등록된 여행 일정이 없습니다.</h1></section>';
  const serial=++renderSerial;
  const title=clock.phase==='before'?`출발 D−${clock.daysUntil}`:clock.phase==='after'?'여행을 잘 다녀왔어요':isToday?'오늘의 여행':'선택한 날의 여행';
  const intro=clock.phase==='before'?'가장 먼저 하루 일정을 확인하고, 방문일 날씨와 준비를 살펴보세요.':clock.phase==='after'?'2026.12.13—12.31 · 날짜를 골라 여행과 기록을 돌아보세요.':isToday?day.region:`${day.date} (${day.dow}) 일정 미리보기 · 실제 오늘은 ${shortDate(clock.todayId)}`;
  return `<div class="dash-root" data-dashboard="${serial}" data-selected-day="${e(day.id)}">
    <header class="book-hero home-cover" id="main-content"><img src="${editorial(day,ctx.routeChoice).src}" alt="${editorial(day,ctx.routeChoice).caption}"><div class="book-overlay"><small>2026.12.13 — 12.31 · <span data-dash-context-title>${e(title)}</span></small><h1>${editorial(day,ctx.routeChoice).theme}</h1><p>${day.date} (${day.dow}) · ${e(day.title)}</p><a href="#day/${day.dayIndex}">이날 일정 보기 →</a></div></header>
    <nav class="book-tools" aria-label="여행 도구"><a href="#days">전체 일정</a><a href="#markets">장보기</a><a href="#budget">비용 정산</a><button type="button" data-dash-weather-jump>날씨</button></nav>
    <div class="dash-live-strip"><section class="dash-stat dash-clock" data-dash-clock aria-label="한국과 뉴질랜드 현재 시각">${clockMarkup(ctx,clock,now)}</section><section class="dash-stat" data-dash-fx aria-label="최신 확인 환율"><span class="dash-eyebrow">NZD → KRW · 기준환율</span><strong class="dash-stat-loading">최신 환율 확인 중</strong><small>환율 기준 시각과 확인 시각을 함께 표시합니다.</small></section></div>
    <div class="dash-date-controls"><label for="dash-date">하루 일정<select id="dash-date" data-dash-date>${ctx.data.days.map(d=>`<option value="${d.dayIndex}" ${d.id===day.id?'selected':''}>${e(d.date)} (${e(d.dow)}) · ${e(d.region)}</option>`).join('')}</select></label>${selection.explicit||!isToday?`<a class="dash-action" href="#home" data-dash-return>${clock.phase==='before'?'오늘의 준비로':clock.phase==='after'?'여행 회고 홈':'실제 오늘로'}</a>`:'<span class="dash-today-chip">오늘 일정</span>'}</div>
    <div class="dash-date-change" data-dash-date-change hidden></div><section class="dash-next" data-dash-next>${nextMarkup(ctx,selection,now)}</section>
    <div class="dash-grid">${dayMarkup(ctx,selection)}<div class="dash-side">${taskMarkup(ctx,selection)}${renderDaySupplies(ctx,day)}${stayMarkup(ctx,selection)}</div></div>
    <div class="dash-visit-weather" id="visit-weather">${renderVisitWeather(ctx,day.id)}</div>
    <section class="dash-journal" aria-labelledby="dash-journal-title"><div><span class="dash-eyebrow">공개 여행일지</span><h2 id="dash-journal-title">${e(day.date)}, 사진으로 남기는 하루</h2><p>오늘의 사진과 짧은 이야기를 모아 두세요.</p></div><div class="actions"><a class="btn" href="${journalDayURL(day.id)}" target="_blank" rel="noopener noreferrer">이날 일지 보기</a><a class="btn journal-write" href="${journalWriteURL(day.id)}" target="_blank" rel="noopener noreferrer">사진·글 올리기</a></div></section>
    <nav class="dash-shortcuts" aria-label="여행 바로가기"><a href="#markets">${ctx.icon('map')}<span>구간별 마트</span></a><a href="#golf">${ctx.icon('tours')}<span>골프·대여 비용</span></a><a href="#checks/packing">${ctx.icon('checks')}<span>준비물·장보기</span></a><a href="#docs/${day.dayIndex}">${ctx.icon('docs')}<span>서류함</span></a><a href="#budget">${ctx.icon('budget')}<span>경비 기록</span></a><a href="#notifications">${ctx.icon('clock')}<span>일정 알림</span></a></nav>
    <details class="dash-footnote" data-detail-key="dash-criteria"><summary>시간·날씨·환율 표시 기준</summary><p>한국과 뉴질랜드 시계를 함께 표시하며 서머타임과 날짜 차이를 자동 반영합니다. 오늘 일정과 알림은 계획된 방문 지역·항공 도착 시각을 따릅니다. 광저우 환승 일정은 중국 시각입니다.</p><p>날씨는 표시된 일정 대표지점의 Open-Meteo 예측모델입니다. 방문 날짜가 예보 범위 밖이면 다른 날짜의 날씨로 대신하지 않습니다. 자동 조회는 앱을 보는 동안 실행하며, 다시 열면 갱신 여부를 확인합니다. 환율은 제공처가 발표한 기준환율이며 실제 카드·환전 수수료는 별도입니다.</p></details>
  </div>`;
}

function alive(session){return activeSession===session&&session.root.isConnected&&session.root.dataset.dashboard===session.serial;}
function fxSourceStamp(value){
  if(/^\d{4}-\d{2}-\d{2}$/.test(value))return value.replaceAll('-','.')+' 기준';
  return Number.isFinite(Date.parse(value))?stamp(Date.parse(value),SEOUL)+' 한국 시각 기준':'기준 시각 확인 불가';
}
function fxMarkup(ctx,rows){
  const e=ctx.esc,fmt=v=>Number(v).toLocaleString('ko-KR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const problem=rows.some(row=>!row.value||row.value.status==='stale'||row.value.sourceStale);
  return `<div class="dash-fx-heading"><span class="dash-eyebrow">환율 · 1시간마다 최신 여부 확인</span><button class="dash-retry" type="button" data-dash-refresh="fx" aria-label="환율 지금 새로 확인">새로고침</button></div>${rows.map(({base,value})=>value?`<div class="dash-fx-line"><b>1 ${e(base)}</b><strong>${fmt(value.rate)}<span>원</span></strong></div><small class="dash-fx-status ${value.status==='stale'||value.sourceStale?'is-stale':''}">${e(fxSourceStamp(value.asOf))}${value.status==='stale'?' · 갱신 실패, 이전 값':value.sourceStale?' · 제공처 갱신 지연':''}</small><small class="dash-fx-checked">마지막 확인 ${e(stamp(value.checkedAt||value.fetchedAt,SEOUL))} 한국 · ${value.status==='cache'?'저장된 조회값':e(value.source)}</small>`:`<div class="dash-fx-line"><b>1 ${e(base)}</b><strong class="dash-fx-unavailable">조회 불가</strong></div><small class="dash-fx-status is-stale">연결을 확인하고 새로고침해 주세요.</small>`).join('')}<div class="dash-fx-attribution">${[...new Map(rows.filter(row=>row.value).map(row=>[row.value.source,row.value])).values()].map(value=>safeExternal(ctx,value.source==='ExchangeRate-API'?'Rates By Exchange Rate API':value.source,value.sourceUrl,'')).join('')}</div><details class="dash-stat-details" data-detail-key="dash-fx-sources"><summary>${problem?'조회 상태와 출처':'출처·다음 갱신'}</summary><p>앱은 1시간마다 최신 여부를 확인합니다. 기본 제공처의 환율 발표는 하루 1회이며, 확인 버튼을 눌러도 발표 전에는 같은 환율일 수 있습니다. 실제 결제·환전 수수료는 별도입니다.</p>${rows.map(({base,value})=>value?`<p class="dash-meta"><b>${e(base)} · ${e(value.source)}</b><br>환율 ${e(fxSourceStamp(value.asOf))}<br>조회 성공 ${e(stamp(value.fetchedAt,SEOUL))} 한국${value.nextUpdateAt?`<br>제공처 다음 갱신 예정 ${e(stamp(value.nextUpdateAt,SEOUL))} 한국`:''}</p>${safeExternal(ctx,value.source==='ExchangeRate-API'?'Rates By Exchange Rate API':value.source+' 출처',value.sourceUrl)}`:'').join('')}<p class="dash-meta">앱을 다시 열면 갱신 여부를 확인합니다. 조회 실패 시 이전 환율은 상태를 표시하고 보관하며, 계획용 환율로 바꾸지 않습니다.</p></details>`;
}
async function loadFx(session,force=false){
  if(session.fxLoading||!alive(session))return;
  session.fxLoading=true;
  const request=++session.fxRequest,{selection,ctx}=session,target=session.root.querySelector('[data-dash-fx]');
  const controller=new AbortController();session.controllers.add(controller);
  const wasOpen=!!target.querySelector('details[open]');
  target.setAttribute('aria-busy','true');
  const button=target.querySelector('[data-dash-refresh="fx"]');if(button){button.disabled=true;button.textContent='확인 중…';}
  const currencies=['NZD'];if(selection.clock.timezone===CHINA||/광저우/.test(selection.day.region))currencies.push('CNY');
  try{
    const rows=await Promise.all(currencies.map(async base=>{try{return {base,value:await getExchangeRate(base,{force,signal:controller.signal})};}catch{return {base,value:null};}}));
    if(!alive(session)||request!==session.fxRequest)return;
    target.innerHTML=fxMarkup(ctx,rows);
    if(wasOpen)target.querySelector('details').open=true;
    const retryAt=Date.now()+5*60*1000;
    session.nextFxCheckAt=Math.max(Date.now()+60000,Math.min(...rows.map(row=>row.value&&row.value.status!=='stale'?row.value.expiresAt:retryAt)));
  }finally{session.controllers.delete(controller);session.fxLoading=false;if(alive(session))target.removeAttribute('aria-busy');}
}

export function cleanupDashboard(){
  if(!activeSession)return;
  const session=activeSession;activeSession=null;
  clearInterval(session.timer);session.cleanupWeather?.();session.controllers.forEach(c=>c.abort());
  session.root.removeEventListener('change',session.change);session.root.removeEventListener('click',session.click);
  document.removeEventListener('visibilitychange',session.visibility);
  window.removeEventListener(REFRESH_EVENT,session.preference);
}

export function hydrateDashboard(ctx,arg=''){
  cleanupDashboard();
  const root=document.querySelector('[data-dashboard]');if(!root)return;
  const selection=dashboardSelection(ctx.data.days,arg,new Date());
  const session={ctx,selection,root,serial:root.dataset.dashboard,controllers:new Set(),fxRequest:0,fxLoading:false,nextFxCheckAt:0,timer:null,cleanupWeather:null};
  activeSession=session;
  const refreshToday=()=>{if(location.hash==='#home'||!location.hash)window.dispatchEvent(new Event('hashchange'));else location.hash='#home';};
  session.change=event=>{if(event.target.matches('[data-dash-date]'))location.hash='#home/'+event.target.value;};
  session.click=event=>{
    const button=event.target.closest('[data-dash-refresh],[data-dash-return],[data-dash-today-refresh],[data-dash-weather-jump]');if(!button)return;
    if(button.hasAttribute('data-dash-weather-jump')){session.root.querySelector('#visit-weather')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});return;}
    if(button.hasAttribute('data-dash-return')||button.hasAttribute('data-dash-today-refresh')){event.preventDefault();refreshToday();return;}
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
    }
    if(current.phase==='before')root.querySelector('[data-dash-context-title]').textContent='출발 D−'+current.daysUntil;
    // Only the clock and next-event panel change on the timer. Checkboxes,
    // selected dates, open details and every editable field remain in place.
    root.querySelector('[data-dash-next]').innerHTML=nextMarkup(ctx,{...selection,isToday:selection.day.id===current.todayId&&current.phase==='during',clock:current},now);
  };
  session.visibility=()=>{if(document.visibilityState==='visible'&&alive(session)){tick();if(Date.now()>=session.nextFxCheckAt)void loadFx(session);}};
  root.addEventListener('change',session.change);root.addEventListener('click',session.click);
  document.addEventListener('visibilitychange',session.visibility);
  session.preference=()=>{session.nextFxCheckAt=0;if(document.visibilityState!=='hidden')void loadFx(session);};
  window.addEventListener(REFRESH_EVENT,session.preference);
  session.timer=setInterval(()=>{if(document.visibilityState!=='hidden'){tick();if(Date.now()>=session.nextFxCheckAt)void loadFx(session);}},30000);
  session.cleanupWeather=hydrateVisitWeather(root,ctx,selection.day.id);
  void loadFx(session);
  return cleanupDashboard;
}

