import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const source=await readFile(new URL('../guide/live-data.js',import.meta.url),'utf8');
const START=Date.parse('2026-12-05T06:00:00Z'),HOUR=3600000;
let serial=0;
class Storage {
  values=new Map();get length(){return this.values.size;}
  getItem(key){return this.values.get(key)??null;}
  setItem(key,value){this.values.set(key,String(value));}
  removeItem(key){this.values.delete(key);}
  key(i){return [...this.values.keys()][i]??null;}
}
const point={lat:-45.0312,lon:168.6626,timezone:'Pacific/Auckland'};
const wx=()=>({timezone:'Pacific/Auckland',daily:{time:['2026-12-05','2026-12-06','2026-12-07'],temperature_2m_min:[4,null,7],temperature_2m_max:[18,null,21],weather_code:[0,null,3],precipitation_probability_max:[0,null,40]},hourly:{time:['2026-12-05T06:00','2026-12-05T07:00','2026-12-05T08:00','2026-12-06T06:00'],temperature_2m:[4,null,9,8],apparent_temperature:[null,null,7,6],precipitation_probability:[0,null,null,10],weather_code:[0,null,3,3],wind_speed_10m:[0,null,12,11]}});
const primary=(date='2026-12-05',rate=719.8)=>({result:'success',base_code:'NZD',time_last_update_unix:Date.parse(date+'T00:00:00Z')/1000,time_next_update_unix:(Date.parse(date+'T00:00:00Z')+24*HOUR)/1000,rates:{KRW:rate}});
const fallback=(date='2026-12-05',rate=720.1)=>({date,base:'NZD',quote:'KRW',rate});
const response=data=>({ok:true,status:200,json:async()=>structuredClone(data)});
async function environment(fn){
  const original={fetch:globalThis.fetch,localStorage:globalThis.localStorage,window:globalThis.window,dateNow:Date.now};
  let now=START,calls=[];
  const storage=new Storage();globalThis.localStorage=storage;globalThis.window=new EventTarget();Date.now=()=>now;
  globalThis.fetch=async(url,opts)=>{calls.push({url:String(url),opts});throw new Error('Offline');};
  const module=await import('data:text/javascript;base64,'+Buffer.from(source+'\n// fixture '+(++serial)).toString('base64'));
  const env={module,storage,calls,advance(ms){now+=ms;},now:()=>now,setFetch(handler){globalThis.fetch=async(url,opts)=>{calls.push({url:String(url),opts});return handler(String(url),opts);};}};
  try{await fn(env);}finally{
    globalThis.fetch=original.fetch;Date.now=original.dateNow;
    for(const key of ['window','localStorage'])if(original[key]===undefined)delete globalThis[key];else globalThis[key]=original[key];
  }
}

test('Visit-date extraction never substitutes another date or turns missing values into zero',()=>environment(async({module:m})=>{
  assert.deepEqual(m.forecastForVisitDate(wx(),'2026-12-05'),{date:'2026-12-05',min:4,max:18,code:0,rain:0});
  assert.equal(m.forecastForVisitDate(wx(),'2026-12-06'),null);
  assert.equal(m.forecastForVisitDate(wx(),'2026-12-20'),null);
  assert.equal(m.forecastForVisitDate(wx(),'2026-02-30'),null);
  const hourly=m.hourlyForVisitDate(wx(),'2026-12-05');
  assert.equal(hourly.length,2);assert.deepEqual(hourly.map(x=>x.hour),['06:00','08:00']);
  assert.equal(hourly[0].apparentTemperature,null);assert.equal(hourly[0].rain,0);assert.equal(hourly[0].wind,0);
  assert.equal(hourly[1].rain,null);assert.deepEqual(m.hourlyForVisitDate(wx(),'2026-12-20'),[]);
}));

test('Weather cadence changes take effect for existing caches and local-date rollover fetches new forecasts',()=>environment(async(e)=>{
  const m=e.module;e.setFetch(async()=>response(wx()));
  const first=await m.getWeatherForecast(point);assert.equal(first.status,'fresh');assert.equal(e.calls.length,1);
  const url=new URL(e.calls[0].url);assert.equal(url.searchParams.get('timezone'),'Pacific/Auckland');assert.equal(url.searchParams.get('forecast_days'),'16');assert.match(url.searchParams.get('hourly'),/apparent_temperature/);
  e.advance(2*HOUR);assert.equal((await m.getWeatherForecast(point)).status,'cache');assert.equal(e.calls.length,1);
  let eventHours;window.addEventListener(m.REFRESH_EVENT,event=>eventHours=event.detail.hours);m.setRefreshHours(1);assert.equal(eventHours,1);
  assert.equal((await m.getWeatherForecast(point)).status,'fresh');assert.equal(e.calls.length,2);
  m.setRefreshHours(24);e.advance(4*HOUR);assert.equal((await m.getWeatherForecast(point)).status,'fresh');assert.equal(e.calls.length,3);
  assert.throws(()=>m.setRefreshHours(3),RangeError);
  await assert.rejects(m.getWeatherForecast({lat:null,lon:120}),TypeError);
}));

test('A weather failure preserves last successful time, marks stale and backs off retry',()=>environment(async(e)=>{
  e.setFetch(async()=>response(wx()));const first=await e.module.getWeatherForecast(point);
  e.advance(HOUR);e.setFetch(async()=>{throw new Error('Offline');});
  const stale=await e.module.getWeatherForecast(point,{force:true});assert.equal(stale.status,'stale');assert.equal(stale.fetchedAt,first.fetchedAt);assert.equal(stale.checkedAt,e.now());
  const requests=e.calls.length;assert.equal((await e.module.getWeatherForecast(point)).status,'stale');assert.equal(e.calls.length,requests);
  e.advance(6*60000);await e.module.getWeatherForecast(point);assert.equal(e.calls.length,requests+1);
}));

test('Shared weather calls deduplicate but aborting one caller leaves the other running',()=>environment(async(e)=>{
  let finish,upstream;
  e.setFetch((url,{signal})=>{upstream=signal;return new Promise(resolve=>finish=()=>resolve(response(wx())));});
  const a=new AbortController(),b=new AbortController();
  const one=e.module.getWeatherForecast(point,{signal:a.signal}),two=e.module.getWeatherForecast(point,{signal:b.signal});
  await new Promise(resolve=>setImmediate(resolve));assert.equal(e.calls.length,1);
  a.abort();await assert.rejects(one,{name:'AbortError'});assert.equal(upstream.aborted,false);
  finish();assert.equal((await two).status,'fresh');
}));

test('FX shows provider observation time separately from fetch time and obeys next update',()=>environment(async(e)=>{
  e.setFetch(async()=>response(primary()));const first=await e.module.getExchangeRate('NZD');
  assert.equal(first.asOf,'2026-12-05T00:00:00.000Z');assert.equal(first.fetchedAt,START);assert.equal(first.sourceStale,false);assert.equal(first.status,'fresh');
  assert.equal(first.nextUpdateAt,Date.parse('2026-12-06T00:00:00Z'));assert.equal(first.expiresAt,START+HOUR);
  await e.module.getExchangeRate('NZD');assert.equal(e.calls.length,1);
  e.advance(HOUR+1);await e.module.getExchangeRate('NZD');assert.equal(e.calls.length,2);
}));

test('FX uses the newer fallback observation when the primary source is behind',()=>environment(async(e)=>{
  e.setFetch(async url=>response(url.includes('open.er-api')?primary('2026-12-03'):fallback('2026-12-05')));
  const rate=await e.module.getExchangeRate('NZD');assert.equal(rate.source,'Frankfurter');assert.equal(rate.asOf,'2026-12-05');assert.equal(rate.sourceUpdatedAt,null);assert.equal(rate.status,'fresh');assert.equal(e.calls.length,2);
}));

test('Successful HTTP with old FX observations reports source delay separately from query failure',()=>environment(async(e)=>{
  e.setFetch(async url=>response(url.includes('open.er-api')?primary('2026-12-01'):fallback('2026-12-01')));
  const rate=await e.module.getExchangeRate('NZD');assert.equal(rate.asOf.slice(0,10),'2026-12-01');assert.equal(rate.fetchedAt,START);assert.equal(rate.sourceStale,true);assert.equal(rate.status,'fresh');
  const cached=await e.module.getExchangeRate('NZD');assert.equal(cached.sourceStale,true);assert.equal(cached.status,'cache');
}));

test('FX does not roll back to an earlier real timestamp within the same date',()=>environment(async(e)=>{
  const newer={...primary('2026-12-05',721),time_last_update_unix:Date.parse('2026-12-05T05:00:00Z')/1000};
  e.setFetch(async()=>response(newer));const first=await e.module.getExchangeRate('NZD');
  e.advance(HOUR);e.setFetch(async url=>response(url.includes('open.er-api')?primary('2026-12-05',719):fallback('2026-12-04',718)));
  const retained=await e.module.getExchangeRate('NZD',{force:true});
  assert.equal(retained.asOf,'2026-12-05T05:00:00.000Z');assert.equal(retained.rate,721);assert.equal(retained.fetchedAt,first.fetchedAt);assert.equal(retained.checkedAt,e.now());assert.equal(retained.status,'stale');
  e.setFetch(async url=>{if(url.includes('open.er-api'))throw new Error('Primary unavailable');return response(fallback('2026-12-05',722));});
  const dateOnly=await e.module.getExchangeRate('NZD',{force:true});assert.equal(dateOnly.asOf,'2026-12-05');assert.equal(dateOnly.rate,722);assert.equal(dateOnly.status,'fresh');
}));

test('FX failure and regressing provider data preserve the newest last-good quote',()=>environment(async(e)=>{
  e.setFetch(async()=>response(primary()));const first=await e.module.getExchangeRate('NZD');
  e.advance(2*HOUR);e.setFetch(async()=>{throw new Error('Offline');});
  const stale=await e.module.getExchangeRate('NZD',{force:true});assert.equal(stale.status,'stale');assert.equal(stale.sourceStale,false);assert.equal(stale.fetchedAt,first.fetchedAt);assert.equal(stale.checkedAt,e.now());assert.equal(stale.rate,first.rate);
  const requests=e.calls.length;await e.module.getExchangeRate('NZD');assert.equal(e.calls.length,requests);
  e.setFetch(async url=>response(url.includes('open.er-api')?primary('2026-12-04',700):fallback('2026-12-04',701)));
  const retained=await e.module.getExchangeRate('NZD',{force:true});assert.equal(retained.asOf,first.asOf);assert.equal(retained.fetchedAt,first.fetchedAt);assert.equal(retained.status,'stale');
  e.setFetch(async url=>{if(url.includes('open.er-api'))throw new Error('Primary unavailable');return response(fallback('2026-12-05',721));});
  const recovered=await e.module.getExchangeRate('NZD',{force:true});assert.equal(recovered.source,'Frankfurter');assert.equal(recovered.rate,721);assert.equal(recovered.fetchedAt,e.now());assert.equal(recovered.status,'fresh');
}));

test('Invalid source currencies and total outage never become a made-up planning rate',()=>environment(async(e)=>{
  e.setFetch(async url=>response(url.includes('open.er-api')?{...primary(),base_code:'USD'}:{...fallback(),quote:'EUR'}));
  await assert.rejects(e.module.getExchangeRate('NZD'),/Both exchange-rate providers/);
  await assert.rejects(e.module.getExchangeRate('ABC'),RangeError);
  const cancelled=new AbortController();cancelled.abort();await assert.rejects(e.module.getExchangeRate('NZD',{signal:cancelled.signal}),{name:'AbortError'});
}));
