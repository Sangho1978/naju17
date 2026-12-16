// Verified card receipt totals; the physical receipt images are not published.
export const verifiedNzReceipts=[
 {id:'receipt-nz-20261215-lakes-edge',date:'2026-12-15',label:'테카포 Lakes Edge Holiday Park 숙박',amount:70213,currency:'KRW',localAmount:97.92,localCurrency:'NZD',category:'숙박',vendor:'Lakes Edge Holiday Park',payer:'한상호',split:'all',note:'12/15 18:16 현지 결제 · 카드 표시 원화환산액 70,213원 · NZD 97.92'},
 {id:'receipt-nz-20261216-high-country-salmon',date:'2026-12-16',label:'High Country Salmon 연어 식사',amount:62300,currency:'KRW',localAmount:86.7,localCurrency:'NZD',category:'식비',vendor:'High Country Salmon',payer:'한상호',split:'all',note:'12/16 12:32 현지 결제 · 카드 표시 원화환산액 62,300원 · NZD 86.70'},
 {id:'receipt-nz-20261216-doc-parking',date:'2026-12-16',label:'DOC 주차료',amount:10827,currency:'KRW',localAmount:15,localCurrency:'NZD',category:'주유·교통',vendor:'DOC Parking',payer:'한상호',split:'all',note:'12/16 17:12 현지 결제 · 카드 표시 원화환산액 10,827원 · NZD 15.00 · 주차장 구체 위치 미확인'},
 {id:'receipt-nz-20261217-mobil-twizel',date:'2026-12-17',label:'Mobil Twizel 캠퍼밴 주유비',amount:109472,currency:'KRW',localAmount:151.80,localCurrency:'NZD',category:'주유·교통',vendor:'Mobil Twizel',payer:'한상호',split:'all',note:'12/17 09:01 현지 결제 · 디젤 56.949L × NZD 2.629/L · 주유 NZD 149.72 + 카드 수수료 NZD 2.08 = NZD 151.80 · 카드 표시 원화환산액 109,472원'}
];
// Recognize previously entered copies only when date, payer, exact receipt amount
// and merchant/description agree. Do not delete local or cloud records.
const merchantPatterns=[/lakes?\s*edge|레이크스?\s*엣지|레이크스?\s*에지/i,/high\s*country\s*salm|하이\s*컨트리\s*연어|하이\s*컨트리\s*살몬|연어/i,/doc\s*(parking|주차)|doc.*주차/i,/mobil\s*twizel|모빌\s*트위즐|트위즐.*주유|주유.*트위즐/i];
export function isPriorNzReceipt(e){
 const date=String(e.date||'').replace(/^12\//,'2026-12-');
 const text=[e.label,e.vendor,e.note].join(' ');
 return verifiedNzReceipts.some((r,i)=>e.id!==r.id&&e.payer===r.payer&&date===r.date&&merchantPatterns[i].test(text)&&((e.currency==='KRW'&&Number(e.amount)===r.amount)||(e.currency==='NZD'&&Number(e.amount)===r.localAmount)));
}
