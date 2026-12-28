// Individual payer view: derives the list from the existing rendered, synced ledger.
// No additional receipt data is stored or sent by this module.
const PAYER_ROUTE='#budget/records/payer';
let exchangeRate=null,rateStarted=false,sourceSequence=0;
const fmt=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:2});
const money=n=>Math.round(n).toLocaleString('ko-KR')+'원';
export function parsePaymentAmount(value){
 const s=String(value??'').trim();
 let m=s.match(/^([\d,]+(?:\.\d+)?)원$/);
 if(m)return {currency:'KRW',amount:Number(m[1].replace(/,/g,''))};
 m=s.match(/^([A-Z]{3})\s+([\d,]+(?:\.\d+)?)$/);
 if(m)return {currency:m[1],amount:Number(m[2].replace(/,/g,''))};
 return null;
}
export function summarizePayments(records,rate){
 const currencies=new Map(),extras=new Map();
 let won=0,count=0;
 for(const r of records){
  if(!r.payment||!Number.isFinite(r.payment.amount))continue;
  const {currency,amount}=r.payment;
  count++;
  currencies.set(currency,(currencies.get(currency)||0)+amount);
  if(currency==='KRW')won+=Math.round(amount);
  else if(currency==='NZD'&&Number(rate)>0)won+=Math.round(amount*rate);
  else extras.set(currency,(extras.get(currency)||0)+amount);
 }
 return {won,count,currencies,extras};
}
function element(tag,cls='',value){
 const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=value;return n;
}
function routeIsPayer(){return location.hash===PAYER_ROUTE||location.hash.startsWith(PAYER_ROUTE+'/');}
function payableText(total){
 return [money(total.won),...[...total.extras].map(([c,v])=>c+' '+fmt(v))].join(' · ');
}
function originalText(total){return [...total.currencies].map(([c,v])=>c==='KRW'?money(v):c+' '+fmt(v)).join(' · ')||'0원';}
function payerNames(root){
 const select=root.querySelector('#expense-form select[name="payer"]');
 return [...(select?.options||[])].map(o=>o.value.trim()).filter(v=>v&&v!=='미지정');
}
function collectRecords(section){
 const records=[];
 for(const group of section.querySelectorAll('.budget-group-detail')){
  let date='';
  try{const key=JSON.parse(group.dataset.detailKey||'[]');if(key[1]==='date')date=key[2];}catch{}
  for(const node of group.querySelectorAll('.budget-record')){
   const meta=node.querySelector('.budget-record-meta');
   if(!meta?.querySelector('.budget-tag.shared'))continue;
   const payer=[...meta.querySelectorAll('span')].map(n=>n.textContent.trim()).find(v=>v.startsWith('결제 '))?.slice(3).trim()||'미지정';
   const payment=parsePaymentAmount(node.querySelector('.budget-record-amount')?.textContent);
   records.push({node,payer,date:date||'일자 미지정',payment});
  }
 }
 return records;
}
function payerHref(index){return PAYER_ROUTE+'/'+index;}
function addNavigation(root){
 const nav=root.querySelector('.budget-tabs');
 if(nav&&!nav.querySelector('.payer-view-nav')){
  const a=element('a','payer-view-nav','결제자별 공통경비');a.href=PAYER_ROUTE+'/0';
  const person=nav.querySelector('a[href="#budget/person"]');
  if(person)person.after(a);else nav.append(a);
 }
 if(routeIsPayer()&&nav){
  const active=nav.querySelector('a[href="#budget/records"][aria-current="page"]');active?.removeAttribute('aria-current');
  const link=nav.querySelector('.payer-view-nav');if(link?.getAttribute('aria-current')!=='page')link?.setAttribute('aria-current','page');
 }
 const names=payerNames(root);
 for(const card of root.querySelectorAll('.payer-spending-card')){
  if(card.querySelector('.payer-view-link'))continue;
  const name=card.querySelector('.payer-spending-heading h3')?.textContent.trim();
  const index=names.indexOf(name);if(index<0)continue;
  const a=element('a','btn primary payer-view-link','이 사람이 결제한 공통경비 보기');a.href=payerHref(index);
   // Keep the existing details and settlement totals intact.
  const list=card.querySelector('.budget-summary-list');if(list)list.after(a);else card.append(a);
 }
}
function cloneRecord(r){
 const node=r.node.cloneNode(true);
 for(const el of node.querySelectorAll('[data-detail-key]'))el.dataset.detailKey='payer-view:'+el.dataset.detailKey;
 return node;
}
function buildView(root,source){
 const filtered=['budget-filter-vendor','budget-filter-category','budget-filter-split'].some(id=>root.querySelector('#'+id)?.value);
 if(filtered){root.querySelector('#budget-filter-reset')?.click();return;}
 const records=collectRecords(source),names=payerNames(root);
 for(const r of records)if(!names.includes(r.payer))names.push(r.payer);
 if(!names.length)return;
 const raw=Number(location.hash.split('/')[3]||0);
 const chosen=Number.isInteger(raw)&&raw>=0&&raw<names.length?raw:0;
 const signature=chosen+'|'+String(exchangeRate);
 const old=root.querySelector('.payer-view-section');
 if(old?.dataset.signature===signature&&old.dataset.sourceVersion===source.dataset.payerSourceVersion)return;
 old?.remove();
 if(!source.dataset.payerSourceVersion)source.dataset.payerSourceVersion=String(++sourceSequence);
 const section=element('section','panel budget-section payer-view-section');
 section.dataset.signature=signature;section.dataset.sourceVersion=source.dataset.payerSourceVersion;
 const head=element('div','budget-section-head'),left=element('div');
 left.append(element('h2','','결제자별 공통경비 지출내역'),element('p','meta','실제로 본인이 결제한 공동비용만 표시합니다. 개인지출과 1/N 분담액은 별도입니다.'));
 const back=element('a','btn soft','1인당 총 여행비');back.href='#budget/person';head.append(left,back);
 const cards=element('div','payer-view-cards');
 names.forEach((name,i)=>{
  const subset=records.filter(r=>r.payer===name),total=summarizePayments(subset,exchangeRate);
  const a=element('a','payer-view-card'+(i===chosen?' is-current':''));a.href=payerHref(i);
  if(i===chosen)a.setAttribute('aria-current','page');
  a.append(element('span','payer-view-name',name),element('strong','payer-view-total',payableText(total)),element('small','',subset.length+'건 · '+(i===chosen?'선택됨':'상세 보기')));
  cards.append(a);
 });
 const name=names[chosen],selected=records.filter(r=>r.payer===name),total=summarizePayments(selected,exchangeRate);
 const hero=element('div','payer-view-hero');
 hero.append(element('span','',name+' · 실제 공통경비 결제액'),element('strong','',payableText(total)),element('small','',selected.length+'건 · '+originalText(total)));
 const tool=element('div','payer-view-detail-head'),title=element('h3','',name+' 결제내역 · 날짜별');
 const toggle=element('button','btn small','모두 펼치기');toggle.type='button';tool.append(title,toggle);
 section.append(head,cards,hero,tool);
 const days=element('div','payer-view-days'),groups=new Map();
 for(const row of selected){if(!groups.has(row.date))groups.set(row.date,[]);groups.get(row.date).push(row);}
 [...groups].sort(([a],[b])=>b.localeCompare(a)).forEach(([date,list],i)=>{
  const d=element('details','budget-group-detail payer-view-day');d.dataset.detailKey='payer-view-day:'+chosen+':'+date;if(i===0)d.open=true;
  const sum=element('summary'),heading=element('span','budget-group-name'),st=summarizePayments(list,exchangeRate);
  heading.append(element('b','',date),element('small','',list.length+'건'));
  sum.append(heading,element('strong','amount budget-group-total',payableText(st)));
  const body=element('div','budget-group-body'),nodeList=element('div','budget-record-list');for(const r of list)nodeList.append(cloneRecord(r));
  body.append(nodeList);d.append(sum,body);days.append(d);
 });
 if(!selected.length)days.append(element('p','empty','이 결제자의 공통경비 지출내역이 없습니다.'));
 toggle.disabled=groups.size===0;
 toggle.addEventListener('click',()=>{
  const details=[...days.querySelectorAll('.payer-view-day')],expand=details.some(d=>!d.open);
  details.forEach(d=>d.open=expand);toggle.textContent=expand?'모두 접기':'모두 펼치기';
 });
 section.append(days,element('p','budget-footnote',exchangeRate>0?'원화 결제액은 장부 원화 금액을 사용합니다. NZD 단독 결제만 기존 장부 환율 NZ$1 = '+fmt(exchangeRate)+'원으로 환산했습니다. 기타 통화는 원금별로 별도 표시합니다.':'원화 결제와 외화 원금을 구분해 표시합니다. 기존 장부 환율을 확인하지 못한 외화는 임의 환산하지 않습니다.'));
 source.classList.add('payer-view-source-hidden');
 root.querySelector('.budget-filter')?.classList.add('payer-view-source-hidden');
 // Hide only the non-settlement reference panel; never alter the source records.
 for(const panel of root.querySelectorAll('section.budget-section')){
  if(panel.querySelector('.budget-section-head h2')?.textContent.includes('보증금·알리페이'))panel.classList.add('payer-view-source-hidden');
 }
 source.before(section);
}
function enhance(){
 const root=document.getElementById('app');if(!root||document.body.dataset.view!=='budget'||!location.hash.startsWith('#budget'))return;
 addNavigation(root);
 if(!routeIsPayer()){
  root.querySelector('.payer-view-section')?.remove();
  for(const n of root.querySelectorAll('.payer-view-source-hidden'))n.classList.remove('payer-view-source-hidden');
  return;
 }
 const source=root.querySelector('.budget-group-section');
 if(!source||!source.querySelector('[data-detail-key]')&&!source.querySelector('.empty'))return;
 const key=source.querySelector('.budget-group-detail')?.dataset.detailKey;
 if(key){try{if(JSON.parse(key)[1]!=='date')return;}catch{return;}}
 if(!rateStarted){
  rateStarted=true;
  fetch('./trip-data.json?v=34.0').then(r=>{if(!r.ok)throw Error('rate unavailable');return r.json();}).then(data=>{const rate=Number(data?.fx?.value);if(rate>0){exchangeRate=rate;schedule();}}).catch(()=>{});
 }
 buildView(root,source);
}
let scheduled=false;
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;enhance();});}}
if(typeof document!=='undefined'){
 const root=document.getElementById('app');
 if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
 window.addEventListener('hashchange',schedule);schedule();
}
