import {timelineEventInstant,timelineEventZone,zonedDateTimeToEpoch} from './dashboard.js?v=27.0';

export const LEAD_MINUTES=[10,30,60,120];
const defaultTaskIds=new Set(['v1-13-0','v1-20-10','v1-29-17','v1-30-19','v26-mcgregor','v26-glentanner-type','v26-pending-camps','v26-christmas','v26-doc-booking','v26-airbnb-guests','v26-luggage30']);
const titleId=title=>{let h=2166136261;for(const ch of String(title).normalize('NFC')){h^=ch.codePointAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
const taskAlias=(day,item)=>day.id==='2026-12-19'&&/샌드위치/.test(item.title)?'v26-milford-lunch':null;
const phaseZone=date=>date<'2026-12-14'?'Asia/Seoul':date==='2026-12-14'?'Asia/Shanghai':date<'2026-12-31'?'Pacific/Auckland':'Asia/Seoul';
export const zoneLabel=zone=>({'Asia/Seoul':'한국','Asia/Shanghai':'중국','Pacific/Auckland':'뉴질랜드'})[zone]||zone;
export function buildReminderEvents(data,overrides={}){
 const events=[];
 for(const day of data.days){
  (day.timeline||[]).forEach((item,index)=>{
   const original=timelineEventInstant(day,item);if(!Number.isFinite(original))return;
   const timeZone=timelineEventZone(day,item),id=item.id||`timeline-${day.id}-${titleId(item.title)}`;
   const localTime=(String(item.time).match(/\b([0-2]?\d:[0-5]\d)/)||[])[1];if(!localTime)return;
   const selectedTime=/^([01]\d|2[0-3]):[0-5]\d$/.test(overrides[id]||'')?overrides[id]:localTime.padStart(5,'0');
   const epoch=overrides[id]?zonedDateTimeToEpoch(day.id,selectedTime,timeZone):original;
   if(!Number.isFinite(epoch))return;
   const isSuggested=/전후|이후|권장|선택|예정|목표|경|[–~]|\d{1,2}:\d{2}\s*-\s*\d/.test(item.time+' '+item.kind)||!/확정|항공|마감|픽업|집결/.test(item.kind+' '+item.title);
   events.push({id,title:item.title,dayId:day.id,dayIndex:day.dayIndex,startsAt:new Date(epoch).toISOString(),timeZone,localTime:selectedTime,isSuggested,defaultSelected:!isSuggested||/Reception|공항 도착|집결|반납/.test(item.title),detail:item.detail||'',source:'timeline',checkId:taskAlias(day,item)});
  });
 }
 for(const task of data.checks||[]){
  if(events.some(event=>event.checkId===task.id))continue;
  // A preparation title may mention tomorrow's pickup time; only an explicit
  // deadline or a dedicated reminder time belongs to this task's due date.
  const statedTime=task.reminderTime||task.time||'';
  const given=/^([01]\d|2[0-3]):[0-5]\d$/.test(statedTime)?statedTime:(task.title.match(/\b((?:[01]?\d|2[0-3]):[0-5]\d)\s*까지/)||[])[1];
  const id='task-'+task.id,timeZone=phaseZone(task.due);
  const localTime=/^([01]\d|2[0-3]):[0-5]\d$/.test(overrides[id]||'')?overrides[id]:given?.padStart(5,'0')||'09:00';
  const epoch=zonedDateTimeToEpoch(task.due,localTime,timeZone);if(!Number.isFinite(epoch))continue;
  const targetDay=data.days.find(d=>d.id===task.dayId);
  events.push({id,title:task.title,dayId:task.due,dayIndex:targetDay?.dayIndex||1,startsAt:new Date(epoch).toISOString(),timeZone,localTime,isSuggested:!given,defaultSelected:!!given||defaultTaskIds.has(task.id),detail:given?'준비 목록에 적힌 마감 시각':'시각이 없는 준비 항목은 오전 9시로 제안합니다. 알림 시각을 바꿀 수 있습니다.',source:'task',checkId:task.id});
 }
 return events.sort((a,b)=>a.startsAt.localeCompare(b.startsAt)||a.id.localeCompare(b.id));
}
export function initialPreferences(data){return {enabled:false,leadMinutes:30,atStart:true,selectedIds:buildReminderEvents(data).filter(e=>e.defaultSelected).map(e=>e.id),overrides:{},seen:{},remoteEnabled:false,deviceKey:null,remoteRevision:null,remoteError:null};}
export function selectedEvents(data,prefs,checks={}){const selected=new Set(prefs.selectedIds||[]);return buildReminderEvents(data,prefs.overrides).filter(e=>selected.has(e.id)&&!(e.checkId&&checks[e.checkId]));}
export function deliveriesFor(events,prefs){return events.flatMap(event=>{
 const starts=Date.parse(event.startsAt),offsets=[Number(prefs.leadMinutes)];if(prefs.atStart)offsets.push(0);
 return offsets.map(offset=>({id:`${event.id}:${event.startsAt}:${offset}`,event,offset,at:starts-offset*60000}));
}).sort((a,b)=>a.at-b.at);}
const icsEscape=value=>String(value).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
const icsTime=iso=>new Date(iso).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
function fold(line){let out='',part='';for(const ch of line){if(new TextEncoder().encode(part+ch).length>74){out+=part+'\r\n';part=' '+ch;}else part+=ch;}return out+part;}
export function calendarFile(events,prefs,now=new Date()){
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//hansTrip//NZ Travel//KO','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:hansTrip 여행 알림'];
 for(const event of events){
  lines.push('BEGIN:VEVENT',`UID:${event.id}@hanstrip-nz-2026`,`DTSTAMP:${icsTime(now)}`,`DTSTART:${icsTime(event.startsAt)}`,`SUMMARY:${icsEscape(event.title)}`,`DESCRIPTION:${icsEscape(`${zoneLabel(event.timeZone)} 현지 ${event.dayId} ${event.localTime}\n${event.isSuggested?'추천 시각입니다. 실제 예약과 당일 안내를 확인하세요.\n':''}${event.detail}`)}`,`URL:https://sangho1978.github.io/naju17/guide/#day/${event.dayIndex}`);
  const offsets=[Number(prefs.leadMinutes)];if(prefs.atStart)offsets.push(0);
  for(const offset of offsets)lines.push('BEGIN:VALARM',`TRIGGER:${offset?'-PT'+offset+'M':'PT0M'}`,'ACTION:DISPLAY',`DESCRIPTION:${icsEscape(event.title)}`,'END:VALARM');
  lines.push('END:VEVENT');
 }
 lines.push('END:VCALENDAR');return lines.map(fold).join('\r\n')+'\r\n';
}
