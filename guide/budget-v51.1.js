// Incremental receipt updates through 2026-12-29 NZDT; actual payment dates preserved.
// The existing receipt ledger remains in its original file.
import {
 verifiedNzReceipts as previousReceipts,
 isPriorNzReceipt as previousPrior,
 isSupersededNzReceipt as previousSuperseded,
 verifiedNzLedgerDetails,
 nzStatementAudit as previousAudit
} from './nz-receipts.js?v=51.8-base';
export {verifiedNzLedgerDetails};
export const addedReceipts=[
 {id:'receipt-nz-20261228-kaikoura-seafood',date:'2026-12-28',label:'카이코우라 해산물 점심',vendor:'Seafood Barbeque',amount:154901,currency:'KRW',localAmount:215,localCurrency:'NZD',category:'식비',payer:'한',split:'all'},
 {id:'receipt-nz-20261228-kaikoura-new-world',date:'2026-12-28',label:'카이코우라 저녁 장보기',vendor:'New World Kaikoura',amount:10032,currency:'KRW',localAmount:13.92,localCurrency:'NZD',category:'식재료·반찬',payer:'한',split:'all'},
 {id:'receipt-nz-20261228-kaikoura-seal-magnet',date:'2026-12-28',label:'카이코우라 물개 마그넷',vendor:'Pacific Jewels',amount:39478,currency:'KRW',localAmount:54.81,localCurrency:'NZD',category:'쇼핑·기념품',payer:'류',split:'all',note:'12/29 업로드 영수증 · 12/28 결제 · 마그넷 공통경비 기존 분류 적용'},
 {id:'receipt-kr-20261211-samsung-travel-insurance',date:'2026-12-11',label:'삼성화재 여행자보험',vendor:'삼성화재',amount:26980,currency:'KRW',category:'여행 준비·서류',payer:'한',split:'personal',note:'12/29 업로드 영수증 · 12/11 결제 · 사용자가 한 개인경비로 확정'}
];
// 12/30 receipt reconciliation. Source images, card numbers, and full names stay private.
export const closeoutReceipts=[
  {
    "id": "receipt-nz-20261229-freshchoice-jung",
    "date": "2026-12-29",
    "label": "크라이스트처치 저녁 장보기",
    "vendor": "FreshChoice City Mkt",
    "amount": 37088,
    "currency": "KRW",
    "localAmount": 51.48,
    "localCurrency": "NZD",
    "category": "식재료·반찬",
    "payer": "정",
    "split": "all",
    "note": "12/29 16:53 현지 결제 · 영수증 파일에 정 저녁마트 명시 · 공동 식재료로 분류."
  },
  {
    "id": "receipt-nz-20261229-buon-appetito",
    "date": "2026-12-29",
    "label": "리버사이드마켓 저녁",
    "vendor": "Buon Appetito",
    "amount": 39470,
    "currency": "KRW",
    "localAmount": 55.08,
    "localCurrency": "NZD",
    "category": "식비",
    "payer": "한",
    "split": "all",
    "note": "12/29 16:45 현지 결제 · 카드 메모 리버사이드마켓 저녁."
  },
  {
    "id": "receipt-nz-20261230-motu-move-han",
    "date": "2026-12-30",
    "label": "Motu Move 버스 (개인)",
    "vendor": "Motu Move",
    "amount": 2145,
    "currency": "KRW",
    "localAmount": 3,
    "localCurrency": "NZD",
    "category": "주유·교통",
    "payer": "한",
    "split": "personal",
    "note": "12/30 04:25 현지 거래 표시 · 동일 가맹점·금액·거래시각의 두 캡처는 한 건으로 처리. 공항버스 개인 메모 기준."
  },
  {
    "id": "receipt-nz-20261229-avon-scarf-ryu",
    "date": "2026-12-29",
    "label": "선물 목도리",
    "vendor": "Avon Souvenirs",
    "amount": 79175,
    "currency": "KRW",
    "localAmount": 109.9,
    "localCurrency": "NZD",
    "category": "쇼핑·기념품",
    "payer": "류",
    "split": "all",
    "note": "12/29 16:12 카드 결제 · 파일명에 류 선물 목도리 명시 · 12/30 사용자 확인 3인 공통경비."
  },
  {
    "id": "receipt-nz-20261230-bounce",
    "date": "2026-12-30",
    "label": "Bounce 짐 보관 4개",
    "vendor": "Bounce",
    "amount": 25997,
    "currency": "KRW",
    "localAmount": 36.38,
    "localCurrency": "NZD",
    "category": "캠핑·생활",
    "payer": "한",
    "split": "all",
    "note": "12/30 NZ 현지 09:39 (한국 05:39) · 해외 가맹점 날짜와 NZ 이용일 차이 · 실제 결제 NZD 36.38, 6개 견적 NZD 54.57 미합산."
  },
  {
    "id": "receipt-nz-20261230-airbnb-glass",
    "date": "2026-12-30",
    "label": "숙소 유리잔 파손 비용",
    "vendor": "Airbnb",
    "amount": 2858,
    "currency": "KRW",
    "localAmount": 4,
    "localCurrency": "NZD",
    "category": "숙박",
    "payer": "한",
    "split": "all",
    "note": "12/30 NZ 현지 09:54 (한국 05:54) · 카드 메모 숙소 유리잔 파손 · 공동경비로 잠정 분류."
  },
  {
    "id": "receipt-nz-20261230-starbucks",
    "date": "2026-12-30",
    "label": "대성당 광장 스타벅스 커피",
    "vendor": "Starbucks Cathedral Sq",
    "amount": 12863,
    "currency": "KRW",
    "localAmount": 18,
    "localCurrency": "NZD",
    "category": "식비",
    "payer": "한",
    "split": "all",
    "note": "12/30 09:55 현지 결제 · 공동 커피로 잠정 분류."
  },
  {
    "id": "receipt-nz-20261229-amberley-diesel",
    "date": "2026-12-29",
    "label": "앰벌리 NPD 디젤 주유",
    "vendor": "NPD Amberley",
    "amount": 64864,
    "currency": "KRW",
    "localAmount": 90,
    "localCurrency": "NZD",
    "category": "주유·교통",
    "payer": "한",
    "split": "all",
    "note": "12/29 12:09 현지 결제 · 디젤 주유."
  },
  {
    "id": "receipt-nz-20261229-caltex-fuel",
    "date": "2026-12-29",
    "label": "Caltex 디젤 주유·LPG 충전",
    "vendor": "Caltex Bishopdale",
    "amount": 62775,
    "currency": "KRW",
    "localAmount": 87.28,
    "localCurrency": "NZD",
    "category": "주유·교통",
    "payer": "한",
    "split": "all",
    "note": "12/29 13:43 현지 결제 · LPG NZD 20.00 포함, 디젤 NZD 67.28 · 전체 카드 결제 1건.",
    "lpgAmountNZD": 20
  },
  {
    "id": "receipt-nz-20261230-lime-auth",
    "date": "2026-12-30",
    "label": "Lime 스쿠터 선승인 (잠정)",
    "vendor": "Lime",
    "amount": 5716,
    "currency": "KRW",
    "localAmount": 8,
    "localCurrency": "NZD",
    "category": "주유·교통",
    "payer": "한",
    "split": "personal",
    "note": "12/30 08:24 현지 거래 표시 · LIME*AUTH · 실제 최종 결제 또는 선승인·환불 미확정, 개인경비 잠정 기록."
  }
];
// Cash values are reference only; a single actual KRW settlement replaces prior cash records.
export const cashSettlement={
  "id": "receipt-nz-20261230-cash-jung-settlement",
  "date": "2026-12-30",
  "label": "현금 사용 통합 정산 (정)",
  "vendor": "현금 결제",
  "amount": 111470,
  "currency": "KRW",
  "localAmount": 150,
  "localCurrency": "NZD",
  "category": "기타",
  "payer": "정",
  "split": "all",
  "note": "사용자 확정: 실제 현금 환산액 111,470원(150 NZD). 참고 내역: 12/18 세탁 NZD 12 · 기존 보고 현금 NZD 104(사용일·품목 미확인) · 12/27 아이스크림 NZD 34(추정). 합계 NZD 150은 표시만 하며, 원화 111,470원만 공통경비에 반영. 이전 개별 현금 지출은 중복 합산하지 않음."
};
export const verifiedNzReceipts=[...new Map([...previousReceipts.filter(r=>r.id!=='receipt-nz-20261218-laundry-cash'),...addedReceipts,...closeoutReceipts,cashSettlement].map(r=>[r.id,r])).values()];
export const nzStatementAudit={...previousAudit,driveDec28UploadCount:previousAudit.driveDec28UploadCount+2,driveDec28Unique:previousAudit.driveDec28Unique+2,driveDec28NZD:Math.round((previousAudit.driveDec28NZD+addedReceipts.slice(0,2).reduce((s,r)=>s+r.localAmount,0))*100)/100,driveDec28KRW:previousAudit.driveDec28KRW+addedReceipts.slice(0,2).reduce((s,r)=>s+r.amount,0),driveDec29Unique:2,driveDec29KRW:66458,driveDec29NZD:54.81,driveDec30UploadCount:46,driveDec30ReceiptImages:11,driveDec30Unique:10,driveDec30Confirmed:9,driveDec30Pending:1,driveDec30KRW:332951,driveDec30NZD:463.12};
function matchingNew(e){
 const date=String(e.date||'').replace(/^12\//,'2026-12-'),label=[e.label,e.vendor,e.note].join(' ');
 return addedReceipts.find((r,i)=>r.id!==e.id&&r.payer===e.payer&&r.date===date&&
  [/seafood\s*barbe?que|seafood\s*barbecue|카이코우라.*해산물|크레이[가-힣]*피[가-힣]*|플래터/i,/new\s*world.*kaikoura|카이코우라.*장보기/i,/pacific\s*jewels|물개.*마그넷|물개.*마그네틱/i,/삼성화재|여행자보험|samsung.*insurance/i][i].test(label)&&
  ((e.currency==='KRW'&&Number(e.amount)===r.amount)||(r.localCurrency==='NZD'&&e.currency==='NZD'&&Number(e.amount)===r.localAmount)));
}
const closeoutPatterns=[/fresh\s*choice|저녁마트|크라이스트처치.*장보기/i,/buon\s*appetito|리버사이드.*저녁/i,/motu\s*move|공항버스|시내버스/i,/avon\s*souvenirs|목도리/i,/bounce|짐\s*보관/i,/airbnb|유리잔/i,/starbucks|스타벅스/i,/npd\s*amberley|앰벌리.*주유/i,/caltex\s*bishopdale|caltex|디젤.*lpg|lpg.*주유/i,/lime|라임|스쿠터/i];
function matchingCloseout(e){
 const date=String(e.date||'').replace(/^12\//,'2026-12-'),label=[e.label,e.vendor,e.note].join(' ');
 return closeoutReceipts.some((r,i)=>r.id!==e.id&&r.payer===e.payer&&r.date===date&&closeoutPatterns[i].test(label)&&((e.currency==='KRW'&&Number(e.amount)===r.amount)||(e.currency==='NZD'&&Number(e.amount)===r.localAmount)));
}
export function isPriorNzReceipt(e){
 const label=[e.label,e.vendor,e.note].join(' ');
 const sameCash=e.id!==cashSettlement.id&&e.payer==='정'&&/현금|cash/i.test(label)&&((e.currency==='KRW'&&Number(e.amount)===111470)||(e.currency==='NZD'&&Number(e.amount)===150));
 return previousPrior(e)||Boolean(matchingNew(e))||matchingCloseout(e)||sameCash;
}
export function isSupersededNzReceipt(e){
 const value=Number(e.amount),text=[e.label,e.vendor,e.note].join(' '),date=String(e.date||'').replace(/^12\//,'2026-12-');
 // Supersede matching older cash rows in the view only; retain cloud/device records.
 if(e.id!=='receipt-nz-20261230-cash-jung-settlement'&&e.payer==='정'&&e.currency==='NZD'&&((value===12&&(e.id==='receipt-nz-20261218-laundry-cash'||(date==='2026-12-18'&&/현금|cash|세탁|laundry/i.test(text))))||(value===104&&/현금|cash/i.test(text))||(value===34&&date==='2026-12-27'&&/아이스크림|ice\s*cream|현금|cash/i.test(text))))return true;
 // User-confirmed scarf split correction; suppress exact old personal seed override only.
 if(e.id==='receipt-nz-20261229-avon-scarf-ryu'&&e.split==='personal'&&e.payer==='류'&&((e.currency==='KRW'&&Number(e.amount)===79175)||(e.currency==='NZD'&&Number(e.amount)===109.9)))return true;
 return previousSuperseded(e);
}

// Progressive enhancement for the existing live, shared-ledger-generated budget.
// It reads amounts already presented by the app; it never writes or transmits records.
const formatWon=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const amountParts=text=>{
 const krw=String(text||'').match(/([\d,]+)원/);
 const foreign=[...String(text||'').matchAll(/\b([A-Z]{3})\s+([\d,]+(?:\.\d+)?)/g)].map(m=>({currency:m[1],amount:Number(m[2].replace(/,/g,''))}));
 return {krw:krw?Number(krw[1].replace(/,/g,'')):0,foreign};
};
export function referenceTotal(text){
 const p=amountParts(text);
 // Reference estimate for the previously unconverted CNY balance; no settlement change.
 const rate=198.5670847586;
 return '약 '+formatWon(p.krw+p.foreign.filter(f=>f.currency==='CNY').reduce((s,f)=>s+f.amount*rate,0))+
  p.foreign.filter(f=>f.currency!=='CNY').map(f=>' · '+f.currency+' '+f.amount.toLocaleString('ko-KR')).join('');
}
function el(tag,className,content){const n=document.createElement(tag);if(className)n.className=className;if(content!=null)n.textContent=content;return n;}
function enhancePerson(card){
 if(card.dataset.tripBudgetV511)return;
 const list=card.querySelector('.budget-summary-list'),burden=card.querySelector('.payer-spending-total'),rows=[...(list?.children||[])];
 if(!list||!burden||!rows.length)return;
 card.dataset.tripBudgetV511='1';
 const section=card.closest('section');section?.classList.add('trip-v511-summary');
 const heading=section?.querySelector('.budget-section-head h2');
 if(heading)heading.textContent='1인당 총 여행경비';
 const intro=section?.querySelector('.budget-section-head p');
 if(intro)intro.textContent='공통경비 1/N + 개인지출 + 항공료를 함께 확인하세요.';
 const total=card.querySelector('.payer-final dd')?.textContent||burden.querySelector('strong')?.textContent||'';
 const hero=el('div','trip-v511-hero');
 hero.append(el('span','',card.querySelector('.payer-final')?'항공 포함 총 여행경비 (예상)':'현재까지 총 여행경비'),el('strong','',referenceTotal(total)));
 const fx=amountParts(total).foreign.some(f=>f.currency==='CNY');
 if(fx)hero.append(el('small','','위안화 원화환산 참고 · CNY 1 ≈ 198.57원'));
 burden.before(hero);
 burden.querySelector('span').textContent='현재 장부 부담액 (공통 + 개인)';
 rows.forEach((row,i)=>{
  const dt=row.querySelector('dt');
  if(!dt)return;
  if(i===0)dt.textContent='① 공통경비 1/N 부담액';
  if(i===1)dt.textContent='② 개인지출 (잠정 포함)';
  if(i===2){dt.textContent='내가 결제한 공통경비 (정산 전)';row.classList.add('trip-v511-paid');}
 });
 const share=amountParts(rows[0]?.querySelector('dd')?.textContent),paid=amountParts(rows[2]?.querySelector('dd')?.textContent);
 const net=paid.krw-share.krw,netRow=el('div','trip-v511-net'),netText=el('dd',net>=0?'trip-v511-credit':'trip-v511-debit');
 const balance=(v,c)=>v>0?'받을 금액 '+c:v<0?'낼 금액 '+c:'차액 없음';
 netText.append(el('span','',balance(net,formatWon(Math.abs(net)))));
 for(const cur of new Set([...share.foreign,...paid.foreign].map(f=>f.currency))){
  const delta=(paid.foreign.find(f=>f.currency===cur)?.amount||0)-(share.foreign.find(f=>f.currency===cur)?.amount||0);
  if(Math.abs(delta)>.004)netText.append(el('span',delta>0?'trip-v511-credit':'trip-v511-debit',balance(delta,cur+' '+Math.abs(delta).toFixed(2))));
 }
 netRow.append(el('dt','','공동경비 정산 차액 (잠정)'),netText);
 rows[2]?.after(netRow);
 if(!card.querySelector('details[data-detail-key]')){
  const a=el('a','btn soft trip-v511-detail','개인경비 상세 보기');a.href='#budget/person';card.append(a);
 }
}
function enhanceRecent(section){
 if(section.querySelector('.trip-v511-new-receipts'))return;
 const group=el('div','recent-expense-group trip-v511-new-receipts'),head=el('h3','','12/28~30 신규 업로드 영수증');
 head.append(el('span','',(addedReceipts.length+closeoutReceipts.length)+'건 · '+formatWon([...addedReceipts,...closeoutReceipts].reduce((s,r)=>s+r.amount,0))));
 const grid=el('div','recent-expense-grid');
 for(const e of [...addedReceipts,...closeoutReceipts]){
  const row=el('article','recent-expense-row'),left=el('div'),right=el('div','recent-expense-amount');
  left.append(el('strong','',e.label),el('small','',e.date+' · '+e.payer+' · '+(e.split==='all'?'공통':'개인')));
  right.append(el('strong','',formatWon(e.amount)));if(e.localAmount!=null)right.append(el('small','',e.localCurrency+' '+e.localAmount.toFixed(2)));
  row.append(left,right);grid.append(row);
 }
 const link=el('a','btn soft','일자별 장부에서 확인·수정');link.href='#budget/records';
 group.append(head,grid,el('p','budget-footnote','영수증 증빙 기준 표시. 장부의 수정액은 일자별 내역에 반영됩니다.'),link);
 const before=section.querySelector('.recent-expense-group');
 if(before)before.before(group);else section.append(group);
 const tag=section.querySelector('.budget-section-head .budget-tag');
 if(tag&&/^\d+\/\d+건$/.test(tag.textContent))tag.textContent=tag.textContent.replace(/\d+/g,v=>String(Number(v)+addedReceipts.length+closeoutReceipts.length));
}
function enhance(){
 if(!location.hash.startsWith('#budget'))return;
 document.querySelectorAll('.payer-spending-card').forEach(enhancePerson);
 document.querySelectorAll('.recent-expenses').forEach(enhanceRecent);
 for(const p of document.querySelectorAll('.budget-overview .budget-footnote')){
  if(p.textContent.startsWith('12/28 신규 영수증 18건'))p.textContent='12/28 업로드 21장 중 중복 1장 제외 · 고유 20건 NZD 1,624.96 (1,173,944원) 반영. 오후 신규 2건 164,933원과 12/29 업로드 2건 66,458원 추가. 12/29~30 신규 결제 10건 332,951원(라임 선승인 5,716원 잠정 포함) 추가. 주유 및 라임 선승인은 최종 전표 확인 후 정정합니다.';
 }
 const tab=document.querySelector('.budget-tabs a[href="#budget/person"]');if(tab&&tab.textContent!=='1인당 총 여행비')tab.textContent='1인당 총 여행비';
}
if(typeof document!=='undefined'){
 let scheduled=false;
 const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;enhance();});}};
 const root=document.getElementById('app');
 if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
 window.addEventListener('hashchange',schedule);schedule();
}

