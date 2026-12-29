// Final-trip forecast; derived from the live displayed ledger without changing it.
// User-confirmed at the time of this forecast: approximately 2,000 km travelled, half tank remaining.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const krw=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const num=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:2});
const signed=n=>(n>0?'+':n<0?'−':'')+krw(Math.abs(n));
const nz=n=>'NZ$'+num(n);
const BASE={fx:720,kmNow:2000,kmLeft:180,tank:70,gauge:50,eff:18,diesel:2.65,ruc:8.18,lpg:32.50,adblue:62,bags:4,bagRate:7.50,rides:2,rideRate:70,foodEach:60,misc:0,refund:0,rucCovered:false,refuelCovered:false,lpgCovered:false,adblueCovered:false};
const PRESETS={
 economy:{eff:16,diesel:2.55,lpg:32.50,adblue:40,bagRate:5,rideRate:55,foodEach:45,misc:0},
 standard:{eff:18,diesel:2.65,lpg:32.50,adblue:62,bagRate:7.50,rideRate:70,foodEach:60,misc:0},
 buffer:{eff:20,diesel:2.90,lpg:39,adblue:85,bagRate:10,rideRate:90,foodEach:90,misc:40}
};
// 12/05 v25 calculator using its initial state (3 people, 6 berths, 2,095 km).
// Round only the displayed values; this preserves the original calculated total.
export const INITIAL=[
 ['air','항공료',4650000],['van','캠퍼밴 대여·보험',4966544],['stay','숙박',1363897.5],
 ['food','식료품·외식 및 광저우 교통',2098677],['activity','관광·체험',579501],['permit','여행허가·서류',250032],
 ['fuel','주유비',588549.0204],['road','도로사용세·주차',239500.192],
 ['transport','반납 후 시내·공항 교통',92224.6],['storage','짐 보관료',0],
 ['misc','소모품·LPG·애드블루·기타',269579.6],['reserve','예비비',156304.152992]
];
const date=e=>String(e.date||'').replace(/^12\//,'2026-12-');
const isLast=e=>/^2026-12-(29|30|31)$/.test(date(e));
const matches=(e,rx)=>rx.test([e.label,e.vendor].join(' '));
function groupKey(e){
 const c=e.category||'';
 if(c==='항공료')return 'air';
 if(c==='캠퍼밴 대여비')return 'van';
 if(c==='숙박')return 'stay';
 if(c==='기타 교통비'&&date(e)<='2026-12-14')return 'food';
 if(c==='식료품비'||c==='식사·카페')return 'food';
 if(c==='관광·입장')return 'activity';
 if(c==='여행 준비·서류')return 'permit';
 if(c==='주유비')return 'fuel';
 if(c==='주차비'||c==='도로사용세 (RUC)')return 'road';
 if(matches(e,/짐.*보관|luggage\s*storage|bounce|stasher/i))return 'storage';
 if(c==='기타 교통비'||matches(e,/우버|택시|uber|taxi/i)&&isLast(e))return 'transport';
 return 'misc';
}
const share=(v,i,n)=>Math.floor(v/n)+(i<v-Math.floor(v/n)*n?1:0);
let draft={...BASE};
function actualNZD(rows,m,fx){return rows.reduce((v,e)=>v+(e.localCurrency==='NZD'&&e.localAmount!=null?Number(e.localAmount):e.currency==='NZD'?Number(e.amount):m.money(e)/fx),0);}
export function forecast(m,names,values=BASE){
 const d={...BASE,...values},fx=Math.max(1,Number(d.fx)||720),n=names.length||3;
 const all=m.all||[],last=all.filter(isLast),lastShared=last.filter(e=>e.split==='all');
 const dieselRows=lastShared.filter(e=>e.category==='주유비').map(e=>e.lpgAmountNZD!=null?{...e,localAmount:Number(e.localAmount)-Number(e.lpgAmountNZD)}:e);
 const lpgRows=lastShared.filter(e=>matches(e,/\bLPG\b|가스통.*충전|가스\s*충전|gas bottle/i)).map(e=>e.lpgAmountNZD!=null?{...e,localAmount:Number(e.lpgAmountNZD)}:e);
 const amountFor=(rows,estimate)=>Math.max(0,Math.round((estimate-actualNZD(rows,m,fx))*100)/100);
 const litres=Math.max(0,d.tank*(1-d.gauge/100)+d.kmLeft*d.eff/100);
 const totalKm=Math.max(0,d.kmNow+d.kmLeft);
 const row=(id,label,group,estimate,note,rows=[])=>({id,label,group,estimate,already:actualNZD(rows,m,fx),remaining:amountFor(rows,estimate),note});
 const items=[
  row('fuel','마지막 디젤 주유','fuel',d.refuelCovered?0:litres*d.diesel,'반납까지 총 '+num(litres)+'L 예상 (70L 탱크 잔량 '+num(d.gauge)+'% · 남은 '+num(d.kmLeft)+'km × '+num(d.eff)+'L/100km). 중간 주유 포함.',dieselRows),
  row('ruc','디젤 도로사용세 (RUC)','road',d.rucCovered?0:totalKm*d.ruc/100,'최종 누적 '+num(totalKm)+'km × NZ$'+num(d.ruc)+'/100km. 선결제가 확인되면 제외.',all.filter(e=>e.category==='도로사용세 (RUC)')),
  row('lpg','LPG 가스 충전','misc',d.lpgCovered||lpgRows.length?0:d.lpg,'1회 충전 가정. 12/29 LPG 결제 반영 시 추가 충전 추정 제외.',lpgRows),
  row('adblue','AdBlue 요소수 충전','misc',d.adblueCovered?0:d.adblue,'필요량 미확인. 10L 제품 기준 NZ$62; 실제 부족량만 보충.',last.filter(e=>matches(e,/ad\s*blue|요소수/i))),
  row('drop','Drop & Go / Value Pack','misc',0,'현재 예약에 선결제 확인. 통상 청소·오수 처리비를 별도로 더하지 않음. 추가 청구는 반납 전표 확인.'),
  row('storage','시내 짐 보관','storage',d.bags*d.bagRate,num(d.bags)+'개 × NZ$'+num(d.bagRate)+'/개·일 (28인치 3개 + 20인치 1개).',lastShared.filter(e=>groupKey(e)==='storage')),
  row('rides','대형 우버·택시','transport',d.rides*d.rideRate,num(d.rides)+'회 × NZ$'+num(d.rideRate)+' (반납처→숙소, 시내→공항). 실제 XL/밴 견적·트렁크 확인.',lastShared.filter(e=>groupKey(e)==='transport')),
  row('food','남은 식사·간식','food',d.foodEach*n,'1박 2일 남은 식사 전체, 1인 NZ$'+num(d.foodEach)+' × '+n+'명. 항공료·숙박은 이미 장부 반영.',lastShared.filter(e=>e.category==='식사·카페'||e.category==='식료품비')),
  row('misc','추가 구매·예비비','reserve',d.misc,'선택적 공통 비용. 개인 쇼핑 및 예상치 못한 벌금은 별도.')
 ];
 const gross=items.reduce((s,e)=>s+Math.round(e.remaining*fx),0);
 const holds=(m.pending||[]).filter(e=>['receipt-nz-20261224-mobil-greymouth','receipt-nz-20261227-riwaka-fuel'].includes(e.id));
 const holdValue=m.sum(holds),holdNZD=actualNZD(holds,m,fx);
 const refund=holdNZD>0?Math.round(holdValue*Math.max(0,Math.min(d.refund,holdNZD))/holdNZD):0;
 const remaining=gross-refund;
 const current=m.expected,old=INITIAL.reduce((s,x)=>s+x[2],0),final=current+remaining;
 const currentBy=Object.fromEntries(INITIAL.map(([id])=>[id,0]));
 for(const e of all)currentBy[groupKey(e)]+=m.money(e);
 currentBy.air+=m.airfare;
 const remainBy=Object.fromEntries(INITIAL.map(([id])=>[id,0]));
 for(const item of items)remainBy[item.group]+=Math.round(item.remaining*fx);
 remainBy.fuel-=refund;
 const compare=INITIAL.map(([id,label,before])=>{const now=currentBy[id],left=remainBy[id];return {id,label,before,now,left,end:now+left,delta:now+left-before};});
 const people=m.people.map((p,i)=>({name:p.name,current:p.expected,more:share(remaining,i,n),final:p.expected+share(remaining,i,n),delta:p.expected+share(remaining,i,n)-old/n}));
 return {fx,items,gross,remaining,refund,holdValue,holdNZD,current,old,final,delta:final-old,compare,people,totalKm,litres,n,hasExtraCurrency:m.extras(all).length>0};
}
function stat(label,value,sub,cls=''){return `<div class="ff-stat ${cls}"><span>${label}</span><strong>${value}</strong><small>${sub}</small></div>`;}
function results(f){const avg=v=>krw(v/f.n);return `<div class="ff-hero"><span>최종 예상 여행비 · 3인 전체</span><strong>${krw(f.final)}</strong><div><span>1인 평균 <b>${avg(f.final)}</b></span><span>출발 전 대비 <b>${signed(f.delta/f.n)}</b></span></div><small>현재 장부(항공료 포함) + 남은 비용 추정 − 예상 환불 조정</small></div><div class="ff-stats">${stat('출발 전 예산',avg(f.old),'3인 '+krw(f.old))}${stat('현재 경비',avg(f.current),'3인 '+krw(f.current))}${stat('남은 추가 비용',avg(f.gross),'3인 '+krw(f.gross)+' · '+nz(f.gross/f.fx),'amber')}${stat('최종 예상',avg(f.final),'3인 '+krw(f.final),'green')}</div>${f.refund?`<div class="ff-alert">선승인 환불 예상 조정 −${krw(f.refund)} 반영. 아직 확정된 환불이 아닙니다.</div>`:''}${f.hasExtraCurrency?'<div class="ff-alert">원화 환율이 없는 외화 원금은 별도 장부에 남아 있으며, 이 원화 추정 합계에는 포함하지 않았습니다.</div>':''}`;}
function costRows(f){return `<div class="ff-table-wrap"><table class="ff-items"><thead><tr><th>항목</th><th>예상 잔여(NZD)</th><th>예상 잔여(원)</th></tr></thead><tbody>${f.items.map(e=>`<tr><td><b>${esc(e.label)}</b><small>${esc(e.note)}${e.already>0?' · 이미 장부 반영 '+nz(e.already):''}</small></td><td>${nz(e.remaining)}</td><td>${krw(e.remaining*f.fx)}</td></tr>`).join('')}<tr class="ff-total"><td>추가 지출 합계</td><td>${nz(f.gross/f.fx)}</td><td>${krw(f.gross)}</td></tr></tbody></table></div><div class="ff-alert"><b>기존 주유 승인 보류</b><span>현재 장부에 ${nz(f.holdNZD)} (${krw(f.holdValue)}) 포함. 기본 계산은 환불 0원으로 보수적입니다. 실제 최종 전표 확인 후 중복 승인분만 아래 환불 예상액으로 조정하세요.</span></div>`;}
function comparison(f){const per=v=>num(Math.round(v/f.n/1000)/10);const tr=r=>`<tr><th>${esc(r.label)}</th><td>${per(r.before)}</td><td>${per(r.now)}</td><td>${per(r.left)}</td><td><b>${per(r.end)}</b></td><td class="${r.delta>0?'ff-over':r.delta<0?'ff-under':''}">${r.delta>0?'+':''}${per(r.delta)}</td></tr>`;return `<div class="ff-table-wrap"><table class="ff-compare"><thead><tr><th>1인당 (만원)</th><th>출발 전</th><th>현재</th><th>잔여</th><th>최종</th><th>예산 차이</th></tr></thead><tbody>${f.compare.map(tr).join('')}<tr class="ff-total"><th>전체 합계</th><td>${per(f.old)}</td><td>${per(f.current)}</td><td>${per(f.remaining)}</td><td><b>${per(f.final)}</b></td><td class="${f.delta>0?'ff-over':'ff-under'}">${f.delta>0?'+':''}${per(f.delta)}</td></tr></tbody></table></div><p class="ff-note">출발 전 12/5 v25 계산기 실제 초기값 2,095km 기준. 주행거리 입력란의 2,335km로 계산하면 1인 약 511.4만원입니다. 미확정 지출은 현재 합계에 이미 포함됩니다. 잔여 항목은 현재 장부에 기록된 마지막 이틀의 같은 종류의 비용을 차감해 중복을 줄입니다.</p>`;}
function personRows(f){return `<div class="ff-people">${f.people.map(p=>`<article class="member-card" data-person="${esc(p.name)}"><h3 class="member-heading"><span class="member-badge" data-person="${esc(p.name)}">${esc(p.name)}</span></h3><span>최종 예상 여행비</span><strong>${krw(p.final)}</strong><dl><div><dt>현재 부담액 (항공 포함)</dt><dd>${krw(p.current)}</dd></div><div><dt>남은 공통 부담</dt><dd>${signed(p.more)}</dd></div><div><dt>출발 전 대비</dt><dd>${signed(p.delta)}</dd></div></dl></article>`).join('')}</div>`;}
function field(label,key,value,unit,min,max,step=1){return `<label class="ff-field"><span>${label}</span><div><input type="number" inputmode="decimal" name="${key}" value="${esc(value)}" min="${min}" max="${max}" step="${step}" aria-label="${label}"><small>${unit}</small></div></label>`;}
function check(label,key,value){return `<label class="ff-check"><input type="checkbox" name="${key}" ${value?'checked':''}> ${label}</label>`;}
function controls(d,f){return `<div class="ff-presets"><button class="btn small" data-preset="economy" type="button">절약형</button><button class="btn small" data-preset="standard" type="button">기준형</button><button class="btn small" data-preset="buffer" type="button">여유형</button><button class="btn small" data-preset="reset" type="button">초기값</button></div><h3>차량 반납</h3><div class="ff-fields">${field('현재 누적 주행','kmNow',d.kmNow,'km',0,10000)}${field('반납까지 추가 주행','kmLeft',d.kmLeft,'km',0,1500)}${field('연료탱크','tank',d.tank,'L',1,200)}${field('현재 연료 잔량','gauge',d.gauge,'%',0,100)}${field('예상 연료 소비율','eff',d.eff,'L/100km',1,40,.1)}${field('디젤 단가','diesel',d.diesel,'NZ$/L',0,10,.01)}${field('RUC 요율','ruc',d.ruc,'NZ$/100km',0,30,.01)}${field('LPG 충전','lpg',d.lpg,'NZ$',0,200,.01)}${field('AdBlue 충전','adblue',d.adblue,'NZ$',0,250,.01)}${field('주유 승인 환불 예상','refund',d.refund,'NZ$',0,Math.max(0,f.holdNZD),.01)}</div><div class="ff-checks">${check('RUC 선결제 확인','rucCovered',d.rucCovered)}${check('추가 주유비 전부 면제/결제 확인','refuelCovered',d.refuelCovered)}${check('LPG 충전 포함 확인','lpgCovered',d.lpgCovered)}${check('AdBlue 충전 포함 확인','adblueCovered',d.adblueCovered)}</div><p class="ff-note">연료가 절반인 상태에서 180km를 주행하면 예상 잔량이 매우 적을 수 있으므로, 경고등이나 부족 시 반납처 도착까지 기다리지 말고 주유하세요. 요소수는 디젤 탱크가 아닌 지정 탱크에 넣습니다.</p><h3>시내 및 귀국일</h3><div class="ff-fields">${field('보관 짐 개수','bags',d.bags,'개',0,12)}${field('개당 시내 보관료','bagRate',d.bagRate,'NZ$',0,40,.01)}${field('대형 차량 호출 횟수','rides',d.rides,'회',0,8)}${field('대형 차량 1회 예산','rideRate',d.rideRate,'NZ$',0,200,.01)}${field('남은 식사비 1인','foodEach',d.foodEach,'NZ$',0,300,.01)}${field('추가 공통 예비비','misc',d.misc,'NZ$',0,500,.01)}${field('잔여 환산 환율','fx',d.fx,'원/NZD',100,2000,.01)}</div><p class="ff-note">입력값은 예상치 조정에만 사용하고 기존 지출 장부를 수정하지 않습니다.</p>`;}
const CSS=`
.ff{display:grid;gap:13px}.ff h2,.ff h3,.ff p{margin:0}.ff-panel{background:white;border:1px solid #d9e4df;border-radius:15px;padding:clamp(12px,3vw,20px);display:grid;gap:12px;min-width:0}.ff-panel h2{color:#194c43;font-size:1.12rem}.ff-panel h3{font-size:.91rem;color:#355b4d}.ff-hero{background:linear-gradient(135deg,#143f35,#28695a);padding:clamp(17px,4vw,29px);color:#fff;border-radius:16px;display:grid;gap:10px}.ff-hero>span,.ff-hero small{color:#dbece5;font-size:.82rem}.ff-hero>strong{font-size:clamp(1.9rem,7vw,3rem);line-height:1.16;letter-spacing:-.04em}.ff-hero>div{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:.88rem}.ff-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:9px}.ff-stat{padding:12px;border:1px solid #d9e4df;border-radius:12px;background:#fff;display:grid;align-content:start;gap:5px;min-width:0}.ff-stat span,.ff-stat small{font-size:.73rem;color:#5b7069}.ff-stat strong{font-size:clamp(.96rem,3vw,1.35rem);line-height:1.24;letter-spacing:-.02em}.ff-stat.amber{background:#fff6e6;color:#885f1d;border-color:#e6cfaa}.ff-stat.green{background:#eff8f1;color:#194c43}.ff-table-wrap{overflow-x:auto;width:100%;border:1px solid #dde8e2;border-radius:10px}.ff table{width:100%;border-collapse:collapse;background:#fff;font-variant-numeric:tabular-nums;line-height:1.45}.ff th,.ff td{padding:10px 9px;border-bottom:1px solid #e3ebe7;text-align:right;white-space:nowrap;font-size:.78rem}.ff th{font-weight:700;background:#eef4f0}.ff th:first-child,.ff td:first-child{text-align:left;white-space:normal}.ff-items td:first-child{min-width:150px}.ff-items small{display:block;color:#65776f;font-size:.72rem;line-height:1.4;margin-top:3px}.ff-items td:last-child{font-weight:700;color:#194c43}.ff-compare{min-width:630px}.ff-compare tbody th{background:#fff;font-size:.79rem;position:sticky;left:0;z-index:1;box-shadow:1px 0 #dce6e0}.ff-compare thead th:first-child{position:sticky;left:0;z-index:2}.ff-total th,.ff-total td{background:#e6f2e9!important;font-weight:800}.ff-over{color:#a23c31;font-weight:750}.ff-under{color:#267052;font-weight:750}.ff-alert{background:#fff6e7;border:1px solid #ead2ab;border-radius:10px;padding:11px;color:#805411;display:grid;gap:5px;font-size:.77rem;margin-top:8px}.ff-note{font-size:.76rem;line-height:1.55;color:#5b7069}.ff-people{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.ff-people article{border:1px solid #dce8df;background:#f8fcf9;border-radius:11px;padding:12px;display:grid;gap:5px}.ff-people article>span{font-size:.75rem;color:#5b7069}.ff-people article>strong{font-size:1.35rem;letter-spacing:-.04em;color:#194c43}.ff-people dl{margin:0}.ff-people dl>div{padding:7px 0;border-bottom:1px solid #e5ebe7}.ff-people dt{font-size:.74rem}.ff-people dd{font-size:.8rem}.ff-fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.ff-field{display:grid;gap:5px;min-width:0}.ff-field>span{font-size:.78rem;font-weight:700;color:#355b4d}.ff-field>div{display:flex;gap:5px;align-items:center}.ff-field input{width:100%;min-width:0;text-align:right;padding:9px 7px;font-size:.85rem}.ff-field small{font-size:.69rem;color:#687a72;white-space:nowrap}.ff-checks{display:flex;flex-wrap:wrap;gap:9px}.ff-check{display:flex;align-items:center;gap:5px;padding:7px 9px;border:1px solid #dae6df;border-radius:9px;font-size:.75rem}.ff-check input{width:18px;height:18px}.ff-presets{display:flex;flex-wrap:wrap;gap:6px}.ff-sources{font-size:.77rem;line-height:1.6}.ff-sources a{color:#246252;text-decoration:underline}.ff-controls>summary{cursor:pointer;font-weight:700;font-size:1rem;list-style:none;color:#194c43}.ff-controls>summary:after{content:' ▾'}.ff-controls[open]>summary:after{content:' ▴'}.ff-controls-body{display:grid;gap:12px;margin-top:12px}.ff-section-caption{color:#5b7069;font-size:.78rem}@media(max-width:800px){.ff-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.ff-people{grid-template-columns:1fr}.ff-fields{grid-template-columns:repeat(2,minmax(0,1fr))}.ff th,.ff td{padding:8px 7px}.ff-items th{font-size:.7rem}.ff-items td{font-size:.75rem}.ff-hero>div{display:grid;gap:4px}.ff-people dl>div{display:flex;justify-content:space-between}}@media(max-width:380px){.ff-items td:first-child{min-width:125px}.ff-items td{font-size:.71rem}.ff-items small{font-size:.68rem}.ff-stat strong{font-size:1rem}.ff-field small{font-size:.63rem}}
`;
const SOURCES=`<details class="ff-panel ff-sources"><summary>산정 근거 · 2026.12.29 확인</summary><ul><li><a href="https://www.maui-rentals.com/faqs/support/solutions/5000160332" target="_blank" rel="noopener noreferrer">Maui 공식 RUC 안내</a>: 6인승 화장실·샤워 차량 NZ$8.18/100km.</li><li><a href="https://www.maui-rentals.com/motorhome-hire-new-zealand/6-berth-campervan-river" target="_blank" rel="noopener noreferrer">Maui River 공식 제원</a>: 디젤 70L 탱크, AdBlue 사용.</li><li><a href="https://faq.spaceshipsrentals.co.nz/content/what-is-the-cost-of-fuel-in-new-zealand" target="_blank" rel="noopener noreferrer">12월 디젤 가격 참고</a>: 크라이스트처치 약 NZ$2.55–2.75/L.</li><li><a href="https://kiwigas.co.nz/lpg-gas-refill-islington-christchurch/" target="_blank" rel="noopener noreferrer">KiwiGas LPG</a>: 9kg 충전 NZ$32.50.</li><li><a href="https://www.repco.co.nz/oils-fluids/additives/fuel-additives/repco-adblue-10l-repcoadblue-10/p/A6244980" target="_blank" rel="noopener noreferrer">Repco AdBlue 10L</a>: NZ$62 표시가 참고.</li><li><a href="https://bounce.com/luggage-storage/christchurch/city-centre-christchurch" target="_blank" rel="noopener noreferrer">Bounce 시내 짐 보관</a>: 개당 NZ$6.50/일~; <a href="https://stasher.com/luggage-storage/new-zealand/christchurch/city-centre-christchurch" target="_blank" rel="noopener noreferrer">Stasher</a> NZ$4.97~.</li><li><a href="https://yourride.nz/christchurch-taxis/" target="_blank" rel="noopener noreferrer">YourRide</a> CBD→공항 일반 고정가 NZ$49, <a href="https://www.highway1transfers.co.nz/costs/christchurch-airport-to-city-taxi-cost" target="_blank" rel="noopener noreferrer">대형 차량 참고 요금</a> 7인승 NZ$80, 대형 밴 NZ$80~97; 실제 Uber XL 견적은 호출 시 확인.</li></ul><p>가격은 예약·결제 확정액이 아닙니다. 12월 5일 출발 전 예산과 현재 여행 장부에서 계산하였습니다.</p></details>`;
export function renderForecast(m,names){const f=forecast(m,names,draft);return `<style>${CSS}</style><section class="ff" data-forecast><div class="ff-results">${results(f)}</div><section class="ff-panel"><h2>남은 1박 2일 예상 지출</h2><p class="ff-section-caption">12/29 캠퍼밴 반납 · 12/30 크라이스트처치 공항 출국 · 공통 비용 기준</p><div class="ff-costs">${costRows(f)}</div></section><details class="ff-panel ff-controls"><summary>예상값 조정 (주행거리·연료·요금)</summary><div class="ff-controls-body">${controls(draft,f)}</div></details><section class="ff-panel"><h2>출발 전 vs 현재 vs 최종 예상</h2><p class="ff-section-caption">1인당 평균 · 원화 · 표를 좌우로 밀어 보기</p><div class="ff-comparison">${comparison(f)}</div></section><section class="ff-panel"><h2>3인별 최종 예상 여행비</h2><p class="ff-section-caption">각자 현재 부담액 + 남은 공통경비 균등 분담</p><div class="ff-persons">${personRows(f)}</div></section>${SOURCES}</section>`;}
export function bindForecast(container,m,names){
 const root=container.querySelector('[data-forecast]');if(!root)return;
 const refresh=()=>{const f=forecast(m,names,draft);root.querySelector('.ff-results').innerHTML=results(f);root.querySelector('.ff-costs').innerHTML=costRows(f);root.querySelector('.ff-comparison').innerHTML=comparison(f);root.querySelector('.ff-persons').innerHTML=personRows(f);};
 root.addEventListener('input',e=>{const el=e.target;if(!el.name||!(el.name in draft))return;if(el.type==='checkbox'){draft[el.name]=el.checked;}else{const val=Number(el.value);if(el.value===''||!Number.isFinite(val))return;draft[el.name]=Math.max(Number(el.min)||0,Math.min(Number(el.max)||1e9,val));}refresh();});
 root.addEventListener('click',e=>{const btn=e.target.closest('[data-preset]');if(!btn)return;const preset=btn.dataset.preset;if(preset==='reset')draft={...BASE};else if(PRESETS[preset])draft={...draft,...PRESETS[preset]};else return;root.querySelector('.ff-controls-body').innerHTML=controls(draft,forecast(m,names,draft));refresh();});
}
