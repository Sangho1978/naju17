/** Shared, browser-side weather and reference-rate data.
 * Weather: https://open-meteo.com/en/docs
 * FX: https://www.exchangerate-api.com/docs/free and https://frankfurter.dev/
 * A successful HTTP request never changes the provider's observation date.
 */
const HOUR=3600000, DAY=24*HOUR;
const CACHE_PREFIX='hanstrip-live-v2:', PREF_KEY='hanstrip-live-refresh-hours';
const MAX_RECORDS=32, MAX_STORAGE_CHARS=1800000, REQUEST_TIMEOUT=10000;
const memory=new Map(), pending=new Map();
let preference=6;
export const REFRESH_EVENT='hanstrip:live-refresh-change';
export const FX_CHECK_HOURS=1;

function announcePreference(hours){
  if(typeof window!=='undefined'&&typeof CustomEvent!=='undefined')window.dispatchEvent(new CustomEvent(REFRESH_EVENT,{detail:{hours}}));
}
export function getRefreshHours(){
  try{const saved=Number(localStorage.getItem(PREF_KEY));if([1,6,24].includes(saved))preference=saved;}catch{}
  return preference;
}
export function setRefreshHours(hours){
  const value=Number(hours);if(![1,6,24].includes(value))throw new RangeError('Refresh interval must be 1, 6 or 24 hours.');
  const changed=getRefreshHours()!==value;preference=value;
  try{localStorage.setItem(PREF_KEY,String(value));}catch{}
  if(changed)announcePreference(value);
  return value;
}
if(typeof window!=='undefined')window.addEventListener('storage',event=>{if(event.key===PREF_KEY){preference=[1,6,24].includes(Number(event.newValue))?Number(event.newValue):6;announcePreference(getRefreshHours());}});

function localDate(at,timezone){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(at)).map(x=>[x.type,x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}
const finite=value=>Number.isFinite(value)?value:null;
function validDate(value){return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value+'T00:00:00Z'))&&new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value;}
function readCache(key){
  let value=memory.get(key);
  if(!value)try{value=JSON.parse(localStorage.getItem(CACHE_PREFIX+key)||'null');}catch{}
  if(!value||!Number.isFinite(value.fetchedAt)||value.fetchedAt>Date.now()+5*60000||!value.data)return null;
  memory.set(key,value);return value;
}
function pruneCache(){
  const entries=[...memory.entries()].sort((a,b)=>b[1].fetchedAt-a[1].fetchedAt);
  entries.slice(MAX_RECORDS).forEach(([key])=>memory.delete(key));
  try{
    const records=[];let size=0;
    for(let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);if(!key?.startsWith(CACHE_PREFIX))continue;
      const raw=localStorage.getItem(key)||'';let at=0;try{at=JSON.parse(raw).fetchedAt||0;}catch{}
      records.push({key,at,size:raw.length});size+=raw.length;
    }
    records.sort((a,b)=>a.at-b.at);
    while(records.length&&(records.length>MAX_RECORDS||size>MAX_STORAGE_CHARS||records[0].at<Date.now()-14*DAY)){
      const old=records.shift();size-=old.size;localStorage.removeItem(old.key);memory.delete(old.key.slice(CACHE_PREFIX.length));
    }
  }catch{}
}
function writeCache(key,value){
  memory.set(key,value);
  try{localStorage.setItem(CACHE_PREFIX+key,JSON.stringify(value));}catch{
    // Storage may be disabled or full; in-memory results still work this visit.
  }
  pruneCache();return value;
}
function abortError(){return new DOMException('Request cancelled.','AbortError');}
function assertNotAborted(signal){if(signal?.aborted)throw abortError();}

/** Deduplicate identical requests while keeping each caller's cancellation independent. */
function sharedRequest(key,signal,run){
  assertNotAborted(signal);
  let entry=pending.get(key);
  if(!entry||entry.controller.signal.aborted){
    entry={controller:new AbortController(),consumers:0,done:false,promise:null};
    pending.set(key,entry);
    entry.promise=Promise.resolve().then(()=>run(entry.controller.signal)).finally(()=>{
      entry.done=true;if(pending.get(key)===entry)pending.delete(key);
    });
  }
  entry.consumers++;
  return new Promise((resolve,reject)=>{
    let done=false;
    const finish=(fn,value)=>{
      if(done)return;done=true;signal?.removeEventListener('abort',cancel);entry.consumers--;
      fn(value);
      if(!entry.done&&entry.consumers===0)entry.controller.abort();
    };
    const cancel=()=>finish(reject,abortError());
    signal?.addEventListener('abort',cancel,{once:true});
    entry.promise.then(value=>finish(resolve,value),error=>finish(reject,error));
    if(signal?.aborted)cancel();
  });
}
async function fetchJSON(url,signal){
  assertNotAborted(signal);
  const controller=new AbortController(),cancel=()=>controller.abort();
  signal?.addEventListener('abort',cancel,{once:true});
  const timeout=setTimeout(cancel,REQUEST_TIMEOUT);
  try{
    const response=await fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-store'});
    if(!response.ok)throw new Error('HTTP '+response.status);
    return await response.json();
  }finally{clearTimeout(timeout);signal?.removeEventListener('abort',cancel);}
}

/** Only exact provider-returned dates are eligible. No nearest-date substitution. */
export function forecastForVisitDate(data,date){
  if(!validDate(date)||!Array.isArray(data?.daily?.time))return null;
  const daily=data.daily,index=daily.time.indexOf(date);
  if(index<0)return null;
  const min=finite(daily.temperature_2m_min?.[index]),max=finite(daily.temperature_2m_max?.[index]);
  if(min===null||max===null)return null;
  return {date,min,max,code:finite(daily.weather_code?.[index]),rain:finite(daily.precipitation_probability_max?.[index])};
}
export function hourlyForVisitDate(data,date){
  if(!validDate(date)||!Array.isArray(data?.hourly?.time))return [];
  const hourly=data.hourly,rows=[];
  hourly.time.forEach((time,index)=>{
    if(typeof time!=='string'||!time.startsWith(date+'T')||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(time))return;
    const temperature=finite(hourly.temperature_2m?.[index]);if(temperature===null)return;
    rows.push({time,hour:time.slice(11,16),temperature,apparentTemperature:finite(hourly.apparent_temperature?.[index]),rain:finite(hourly.precipitation_probability?.[index]),code:finite(hourly.weather_code?.[index]),wind:finite(hourly.wind_speed_10m?.[index])});
  });
  return rows;
}
function weatherEnvelope(value,status){
  return {data:value.data,fetchedAt:value.fetchedAt,checkedAt:value.checkedAt||value.fetchedAt,expiresAt:value.failedCheck?value.retryAfter:value.fetchedAt+getRefreshHours()*HOUR,retryAfter:value.retryAfter||null,status,source:'Open-Meteo',sourceUrl:'https://open-meteo.com/'};
}
function weatherDataValid(data){return Array.isArray(data?.daily?.time)&&data.daily.time.some(date=>forecastForVisitDate(data,date))&&Array.isArray(data?.hourly?.time);}
export async function getWeatherForecast(point,{force=false,signal}={}){
  assertNotAborted(signal);
  const lat=point?.lat,lon=point?.lon,timezone=String(point?.timezone||'Pacific/Auckland');
  if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat < -90||lat > 90||lon < -180||lon > 180)throw new TypeError('Valid weather coordinates are required.');
  const today=localDate(Date.now(),timezone),key=`weather:${lat.toFixed(5)}:${lon.toFixed(5)}:${timezone}`;
  const cached=readCache(key),usable=cached&&weatherDataValid(cached.data);
  if(usable&&!force&&cached.failedCheck&&Date.now()<cached.retryAfter)return weatherEnvelope(cached,'stale');
  if(usable&&!force&&!cached.failedCheck&&cached.localDate===today&&Date.now()<cached.fetchedAt+getRefreshHours()*HOUR)return weatherEnvelope(cached,'cache');
  return sharedRequest(key,signal,async requestSignal=>{
    try{
      const url=new URL('https://api.open-meteo.com/v1/forecast');
      url.search=new URLSearchParams({latitude:String(lat),longitude:String(lon),timezone,forecast_days:'16',current:'temperature_2m,weather_code',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',hourly:'temperature_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m',temperature_unit:'celsius',wind_speed_unit:'kmh'}).toString();
      const data=await fetchJSON(url,requestSignal);assertNotAborted(requestSignal);
      if(!weatherDataValid(data))throw new Error('Weather response has no usable daily/hourly forecast.');
      const now=Date.now(),value=writeCache(key,{data,fetchedAt:now,localDate:localDate(now,timezone)});
      return weatherEnvelope(value,'fresh');
    }catch(error){
      assertNotAborted(requestSignal);
      if(usable){const retained=writeCache(key,{...cached,checkedAt:Date.now(),failedCheck:true,retryAfter:Date.now()+5*60000});return weatherEnvelope(retained,'stale');}
      throw error;
    }
  });
}

function rateValid(data,base){
  return data&&data.base===base&&data.quote==='KRW'&&Number.isFinite(data.rate)&&data.rate>0&&validDate(String(data.asOf).slice(0,10));
}
function sourceIsStale(rate,now=Date.now()){
  if(rate.source==='ExchangeRate-API')return now>rate.sourceUpdatedAt+48*HOUR||(Number.isFinite(rate.nextUpdateAt)&&now>rate.nextUpdateAt+3*HOUR);
  // Daily central-bank reference rates can stay unchanged over a weekend.
  return now-Date.parse(rate.asOf.slice(0,10)+'T00:00:00Z')>4*DAY;
}
function rateEnvelope(value,status){
  const sourceStale=sourceIsStale(value.data);
  return {...value.data,fetchedAt:value.fetchedAt,checkedAt:value.checkedAt||value.fetchedAt,expiresAt:value.expiresAt,status,sourceStale};
}
function parseOpenRate(json,base){
  const updated=Number(json?.time_last_update_unix)*1000,next=Number(json?.time_next_update_unix)*1000;
  if(json?.result!=='success'||json.base_code!==base||!Number.isFinite(json.rates?.KRW)||json.rates.KRW<=0||!Number.isFinite(updated)||updated<=0||updated>Date.now()+5*60000)throw new Error('Invalid FX source response.');
  return {base,quote:'KRW',rate:json.rates.KRW,asOf:new Date(updated).toISOString(),sourceUpdatedAt:updated,nextUpdateAt:Number.isFinite(next)&&next>updated?next:null,source:'ExchangeRate-API',sourceUrl:'https://www.exchangerate-api.com'};
}
function parseFrankfurterRate(json,base){
  if(String(json?.base).toUpperCase()!==base||String(json?.quote).toUpperCase()!=='KRW'||!Number.isFinite(json?.rate)||json.rate<=0||!validDate(json?.date)||json.date>new Date(Date.now()).toISOString().slice(0,10))throw new Error('Invalid fallback reference rate.');
  return {base,quote:'KRW',rate:json.rate,asOf:json.date,sourceUpdatedAt:null,nextUpdateAt:null,source:'Frankfurter',sourceUrl:'https://frankfurter.dev/'};
}
function compareRateRecency(a,b){
  const dates=String(a.asOf).slice(0,10).localeCompare(String(b.asOf).slice(0,10));
  if(dates)return dates;
  // A date-only source has no observation hour. Compare hours only when both
  // sources actually provide them, without inventing midnight for Frankfurter.
  return Number.isFinite(a.sourceUpdatedAt)&&Number.isFinite(b.sourceUpdatedAt)?a.sourceUpdatedAt-b.sourceUpdatedAt:0;
}
function newestRate(rates){
  return rates.filter(Boolean).sort((a,b)=>compareRateRecency(b,a)||((b.source==='ExchangeRate-API')-(a.source==='ExchangeRate-API')))[0]||null;
}
export async function getExchangeRate(base='NZD',{force=false,signal}={}){
  assertNotAborted(signal);base=String(base).toUpperCase();
  if(!['NZD','CNY'].includes(base))throw new RangeError('Only NZD and CNY are configured.');
  const key='fx:'+base+':KRW',cached=readCache(key),usable=cached&&rateValid(cached.data,base);
  if(usable&&!force&&Date.now()<cached.expiresAt)return rateEnvelope(cached,cached.failedCheck?'stale':'cache');
  return sharedRequest(key,signal,async requestSignal=>{
    let primary=null,fallback=null;
    try{primary=parseOpenRate(await fetchJSON('https://open.er-api.com/v6/latest/'+base,requestSignal),base);}catch{assertNotAborted(requestSignal);}
    // Query a second provider if primary is missing/overdue, or on explicit refresh.
    // Comparing source dates also prevents replacing a newer saved quote with an older response.
    const utcToday=new Date(Date.now()).toISOString().slice(0,10);
    if(!primary||sourceIsStale(primary)||primary.asOf.slice(0,10)<utcToday||force){
      try{fallback=parseFrankfurterRate(await fetchJSON('https://api.frankfurter.dev/v2/rate/'+base.toLowerCase()+'/krw',requestSignal),base);}catch{assertNotAborted(requestSignal);}
    }
    assertNotAborted(requestSignal);
    const latest=newestRate([primary,fallback]),best=usable&&(!latest||compareRateRecency(cached.data,latest)>0)?cached.data:latest,now=Date.now();
    if(!best)throw new Error('Both exchange-rate providers are unavailable.');
    if(!latest||compareRateRecency(best,latest)>0){
      const retained=writeCache(key,{...cached,checkedAt:now,expiresAt:now+15*60000,failedCheck:true});
      return rateEnvelope(retained,'stale');
    }
    const next=best.nextUpdateAt,expiresAt=Number.isFinite(next)&&next>now?Math.min(now+FX_CHECK_HOURS*HOUR,next):now+FX_CHECK_HOURS*HOUR;
    const value=writeCache(key,{data:best,fetchedAt:now,checkedAt:now,expiresAt,failedCheck:false});
    return rateEnvelope(value,'fresh');
  });
}
