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
export const verifiedNzReceipts=[...previousReceipts,...addedReceipts.filter(r=>!previousReceipts.some(p=>p.id===r.id))];
export const nzStatementAudit={...previousAudit,driveDec28UploadCount:previousAudit.driveDec28UploadCount+2,driveDec28Unique:previousAudit.driveDec28Unique+2,driveDec28NZD:Math.round((previousAudit.driveDec28NZD+addedReceipts.slice(0,2).reduce((s,r)=>s+r.localAmount,0))*100)/100,driveDec28KRW:previousAudit.driveDec28KRW+addedReceipts.slice(0,2).reduce((s,r)=>s+r.amount,0),driveDec29Unique:2,driveDec29KRW:66458,driveDec29NZD:54.81};
function matchingNew(e){
 const date=String(e.date||'').replace(/^12\//,'2026-12-'),label=[e.label,e.vendor,e.note].join(' ');
 return addedReceipts.find((r,i)=>r.id!==e.id&&r.payer===e.payer&&r.date===date&&
  [/seafood\s*barbe?que|seafood\s*barbecue|카이코우라.*해산물|크레이[가-힣]*피[가-힣]*|플래터/i,/new\s*world.*kaikoura|카이코우라.*장보기/i,/pacific\s*jewels|물개.*마그넷|물개.*마그네틱/i,/삼성화재|여행자보험|samsung.*insurance/i][i].test(label)&&
  ((e.currency==='KRW'&&Number(e.amount)===r.amount)||(r.localCurrency==='NZD'&&e.currency==='NZD'&&Number(e.amount)===r.localAmount)));
}
export function isPriorNzReceipt(e){return previousPrior(e)||Boolean(matchingNew(e));}
export function isSupersededNzReceipt(e){return previousSuperseded(e);}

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
 const group=el('div','recent-expense-group trip-v511-new-receipts'),head=el('h3','','12/28~29 신규 업로드 영수증');
 head.append(el('span','',addedReceipts.length+'건 · '+formatWon(addedReceipts.reduce((s,r)=>s+r.amount,0))));
 const grid=el('div','recent-expense-grid');
 for(const e of addedReceipts){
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
 if(tag&&/^\d+\/\d+건$/.test(tag.textContent))tag.textContent=tag.textContent.replace(/\d+/g,v=>String(Number(v)+addedReceipts.length));
}
function enhance(){
 if(!location.hash.startsWith('#budget'))return;
 document.querySelectorAll('.payer-spending-card').forEach(enhancePerson);
 document.querySelectorAll('.recent-expenses').forEach(enhanceRecent);
 for(const p of document.querySelectorAll('.budget-overview .budget-footnote')){
  if(p.textContent.startsWith('12/28 신규 영수증 18건'))p.textContent='12/28 업로드 21장 중 중복 1장 제외 · 고유 20건 NZD 1,624.96 (1,173,944원) 반영. 오후 신규 2건 164,933원과 12/29 업로드 2건 66,458원 추가. 주유 선승인 항목은 최종 결제 확인 시 정정합니다.';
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

