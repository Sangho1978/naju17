// Expense entry and settlement, independent of a browser or live account.
export function expenseDate(now=new Date()){
  const date=now.toLocaleDateString('sv-SE',{timeZone:'Pacific/Auckland'});
  return date<'2026-12-01'?'2026-12-01':date>'2026-12-31'?'2026-12-31':date;
}
export function parseExpenseAmount(value,currency){
  let s=String(value??'').trim().replace(/\s/g,'');
  if(/^[0-9]{1,3}(,[0-9]{3})+(\.[0-9]{1,2})?$/.test(s))s=s.replace(/,/g,'');
  else if(/^[0-9]+,[0-9]{1,2}$/.test(s))s=s.replace(',','.');
  if(!/^[0-9]+(?:\.[0-9]{1,2})?$/.test(s))throw Error('금액을 숫자로 입력하세요. 예: 12.50 또는 1,200');
  const amount=Number(s);
  if(!Number.isFinite(amount)||amount<=0||amount>1e9)throw Error('금액은 0보다 크고 10억 이하로 입력하세요.');
  if(currency==='KRW'&&!Number.isInteger(amount))throw Error('원화 금액은 원 단위 정수로 입력하세요.');
  return amount;
}
export function buildExpenseRecord(values,names){
  const label=String(values.label??'').trim(),date=String(values.date??''),currency=String(values.currency??'');
  const payer=String(values.payer??'').trim(),split=String(values.split??'');
  if(!/^2026-12-(0[1-9]|[12]\d|3[01])$/.test(date))throw Error('12월 지출일을 선택하세요.');
  if(!label||label.length>200)throw Error('지출 항목을 입력하세요.');
  if(!['NZD','KRW','CNY','USD'].includes(currency))throw Error('통화를 선택하세요.');
  if(!names.includes(payer)&&payer!=='미지정')throw Error('결제자를 선택하세요.');
  if(!['all','personal'].includes(split))throw Error('공동 또는 개인 지출을 선택하세요.');
  const vendor=String(values.vendor??'').trim().replace(/[\r\n]/g,' ');
  const note=String(values.note??'');
  return {id:String(values.id||crypto.randomUUID()),date,label,amount:parseExpenseAmount(values.amount,currency),currency,payer,split,category:String(values.category||'기타'),note:vendor?'구매처: '+vendor+'\n'+note:note};
}
export function calculateSettlement(records,currency,names,converted=false){
  const scale=converted||currency==='KRW'?1:100;
  const paid=Object.fromEntries(names.map(n=>[n,0]));
  let total=0,unknown=0;
  for(const e of records){const amount=Math.round(e.amount*scale);total+=amount;if(names.includes(e.payer))paid[e.payer]+=amount;else unknown+=amount;}
  const base=Math.floor(total/names.length),remainder=total-base*names.length;
  return {scale,total,unknown,base,remainder,people:names.map((name,i)=>{const share=base+(i<remainder?1:0);return {name,paid:paid[name],share,net:paid[name]-share};})};
}

// Group recorded spending by payer, keeping personal costs outside the shared settlement.
export function calculatePayerSpending(records,currency,names,converted=false){
  const common=calculateSettlement(records.filter(e=>e.split==='all'),currency,names,converted);
  const {scale}=common;
  const buckets=new Map([...names,'미지정'].map(name=>[name,{name,common:0,personal:0,unassigned:0,count:0}]));
  for(const e of records){const amount=Math.round(e.amount*scale),name=names.includes(e.payer)?e.payer:'미지정',b=buckets.get(name);b.count++;b[e.split==='all'?'common':e.split==='personal'?'personal':'unassigned']+=amount;}
  const shares=new Map(common.people.map(p=>[p.name,p.share]));
  return {scale,people:[...buckets.values()].map(b=>({...b,paid:b.common+b.personal+b.unassigned,share:shares.get(b.name)??null,burden:shares.has(b.name)?shares.get(b.name)+b.personal:null})),unknownCommon:common.unknown};
}
