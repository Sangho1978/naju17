
const dayId=n=>'2026-12-'+n;
const candidate=(key,rank,name,url,summary,facilities,price,caution='')=>({id:key+'-'+rank,name,url,mapQuery:name+' New Zealand',summary,facilities,rank,status:'candidate',liveAvailability:'unverified',rankReason:summary,booking:'성인 3명 · 7.7m Maui River · 전원 사이트 1박으로 공식 예약 페이지 조회. 공실·최소박수·최종요금 미확인.',caution:caution||'성수기 1박 가능 여부와 차량 길이 확인.',estimatedPrice:price,sources:[{label:'공식 시설·예약 안내',url,checkedAt:'2026-12-09'}]});
const group=(key,date,region,candidates)=>({key,date:dayId(date),region,nights:1,rankingNote:'현재 확정 동선·대형차 접근·전원/공용시설 우선 추천순. 리뷰 순위가 아님.',candidates,checkedAt:'2026-12-09',availabilityStatus:'not_checked_live',availabilityNote:'성탄·박싱데이 성수기. 실제 3인 공실 및 요금은 미확인.'});
const budget='3인 전원 1박 NZ$100–180 계획 예산 (확정 견적 아님).';
const groups=[
group('nelson',26,'넬슨',[
candidate('nelson',1,'Tāhuna Beach Holiday Park','https://tahuna.nz/stay/sites/','해변 옆 대규모 캠핑장. 다음 날 마라하우 방향에 유리하며 공동시설과 덤프스테이션.',['전원 사이트','샤워','공용주방','세탁','덤프스테이션'],budget),
candidate('nelson',2,'Nelson City TOP 10 Holiday Park','https://top10.co.nz/park/nelson-tasman/nelson-city-top-10-holiday-park/powered-site/','시내와 가까운 실용형. 전원 사이트, 공용주방과 샤워.',['전원 사이트','샤워','공용주방'],budget+' 비성수기 공개 예시 2인 NZ$57+추가 성인 NZ$20, 해당일 적용 아님.'),
candidate('nelson',3,'Cable Bay Holiday Park','https://cablebayholidaypark.nz/accommodation/','해안 풍경은 좋지만 북동쪽 우회가 생김.',['전원 사이트','해안 접근'],'2박 요금 부과 가능 · 별도 문의','12/23~1/9 최소 2박 요금 규정; 1박은 문의 필요. 큰 캠퍼밴 가능 여부 확인.')]),
group('blenheim',27,'블레넘',[
candidate('blenheim',1,'Blenheim Bridges Holiday Park','https://holidayparks.co.nz/park/blenheim-bridges-holiday-park/','시내·SH1 접근, 다음 날 카이코우라 이동과 보급이 편리.',['전원 사이트','덤프스테이션','수영장'],budget),
candidate('blenheim',2,'Spring Creek Holiday Park','https://www.springcreekhp.co.nz/accommodation-blenheim.html','와이너리 인근의 조용한 캠핑장, 30개 이상 전원 사이트.',['전원 사이트','온수샤워','주방','세탁'],budget),
candidate('blenheim',3,'Picton TOP 10 Holiday Park','https://top10.co.nz/park/marlborough/picton-top-10-holiday-park/powered-site/','블레넘 북쪽 대안. 픽턴 항구 관광을 추가할 경우 유리하지만 다음 날 운전 증가.',['전원 사이트','청수','덤프스테이션'],budget)]),
group('kaikoura',28,'카이코우라',[
candidate('kaikoura',1,'Kaikōura TOP 10 Holiday Park','https://stay.hampshireholidayparks.co.nz/kaikoura/accommodation/powered-sites','고래 관찰 출발지 가까운 도심형. 최대 8m 사이트 선택 필요.',['8m 전원 사이트','주방','샤워','덤프스테이션'],budget),
candidate('kaikoura',2,'Alpine-Pacific Holiday Park','https://alpine-pacific.co.nz/home/map-of-park/','Beach Road 69번지, 시내와 고래 관찰 접근성이 좋음.',['전원 사이트','공용시설'],budget),
candidate('kaikoura',3,'Peketa Beach Holiday Park','https://www.kaikourapeketabeach.co.nz/','시내 남쪽 해변 캠핑. 다음 날 남쪽 출발에 유리하지만 투어 접근은 추가 이동.',['전원/비전원 사이트','해변'],budget)])
];
const tips={
25:{theme:'빙하에서 와일드 웨스트코스트로',see:'호키티카 해변의 유목과 태즈먼해, 그레이마우스 경유, 팬케이크 록의 층층 석회암과 블로홀. 만조·남서풍 파도가 적절할 때 물기둥이 잘 보인다.',eat:'성탄절에는 전날 산 재료로 도시락·저녁 취사. 매장 영업 확인 시 화이트베이트 프리터나 피시앤칩스.',do:'Pancake Rocks 1.1km 약 30분, Truman Track 30분 왕복. 바위·해변 위험 파도 주의.',extra:'호키티카 협곡은 우회가 길어 이 날은 선택, Greymouth 대신 해안에서 사진. 숙소 미확보 시 Charleston 또는 Westport까지 이동.',shop:'12/24 Franz Josef에서 25일 세 끼와 26일 아침 확보. 25일 슈퍼마켓 휴무 가정.',link:'https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/paparoa-national-park/things-to-do/tracks/pancake-rocks-and-blowholes-walk/'},
26:{theme:'파도와 물개에서 햇살의 넬슨으로',see:'Cape Foulwind/Tauranga Bay 물개 전망, Buller Gorge의 강과 협곡, 넬슨 해안과 Tāhunanui Beach.',eat:'Westport 카페·화이트베이트(판매 시), 넬슨 현지 베이커리·해산물·수제맥주(운전자 제외).',do:'해안 산책 30–45분, 넬슨 Centre of New Zealand 또는 해변 일몰. Nelson Market은 토요일 08–13시 통상 운영이라 현재 도착 일정에서는 어려움.',extra:'Buller Gorge Swingbridge 또는 Murchison 휴식. Motueka 숙박으로 변경하면 27일 카약 출발 시간을 줄일 수 있음. Golden Bay는 별도 하루 필요.',shop:'New World Westport 또는 PAK’nSAVE Richmond 중 한 곳. 박싱데이 운영 확인.',link:'https://www.nelsonmarket.co.nz/visiting/'},
27:{theme:'아벨태즈먼 황금빛 해변과 말버러 와인',see:'Mārahau 출발, Split Apple Rock, 에메랄드빛 만과 해안 숲. 오후 Havelock 경유 또는 Blenheim 포도밭.',eat:'카약 후 도시락·카페. Havelock 그린립 홍합(영업 확인) 또는 Blenheim Sauvignon Blanc, 치즈.',do:'오전 Kahu Kayaks Family Cruiser NZ$120부터 또는 Abel Tasman Kayaks Split Apple Classic NZ$170. 3인 예약·날씨 확인. 오후 이동 우선, Cloudy Bay 시음은 늦지 않으면 선택.',extra:'와이너리를 우선하면 카약 대신 짧은 해안산책 후 Havelock/Picton 경유. Picton은 우회이며 일정 연장 시 추천. Marlborough 일요시장은 카약과 겹쳐 생략.',shop:'카약 전날 준비한 간식·물. PAK’nSAVE Blenheim에서 저녁·다음 날 아침 소량 구매.',link:'https://www.abeltasmankayaks.co.nz/guided-kayak-tours/'},
28:{theme:'향유고래와 바다의 진미',see:'Ohau Point 물개 전망, Kaikōura 해안산맥, 고래 관찰 선상 전망.',eat:'Nin’s Bin 크레이피시 또는 시내 해산물, 피시앤칩스. 가격은 크기·시세에 따라 변동, 사전 영업 확인.',do:'Whale Watch Ocean Cabin 성인 NZ$185, 약 3시간15분 전체. 오후 회차 예약·기상 확인. 취소 시 Peninsula Walkway 짧은 구간.',extra:'고래 관찰 전에는 Ohau Point 짧게, 반도 산책은 고래 투어와 시간 조정. 돌고래 체험은 별도 일정이 필요.',shop:'New World Kaikoura에서 28일 저녁·29일 아침 부족분만 보충. 29일 반납 예정이므로 대량 구입 금지.',link:'https://whalewatch.co.nz/your-experience/our-tours/whale-watch-tour/'},
29:{theme:'캠퍼밴 반납과 크라이스트처치 미식',see:'Riverside Market, Avon River, 도심 벽화와 건축.',eat:'리버사이드 마켓 현지 음식, 커피, 치즈·초콜릿.',do:'이른 출발, 연료·청수/폐수·반납 조건 확인, 예약시간 우선. 15시 호텔 체크인.',extra:'시간 여유 시 New Regent Street, Botanic Gardens. 30일 출국 전 못 본 곳 방문.',shop:'반납 전 남은 식품 소진. 반납 후 외식 중심.',link:'https://riverside.nz/'}
};
export function coastalGuide(n){return tips[n]||null}
export function applyCoastalGuide(d){
 const puna=d.campGroups.find(g=>g.key==='punakaiki');if(puna){puna.date=dayId(25);puna.nights=1;puna.rankingNote='북쪽 이동에 맞춰 입지와 전원 시설 우선';const first=puna.candidates[0];first.caution='12/25 성탄절 1박, 체크인 시간과 7.7m 사이트 확인.';first.estimatedPrice='이전 견적 NZ$96 / 3인, 현재 가격 미확인.';puna.candidates=[first,candidate('punakaiki',2,'Charleston Motor Camp & Holiday Park','https://westcoastregional.make.nz/visit/plan-your-trip/charleston-motor-camp-holiday-park/','북쪽 진행 방향으로 이동하는 조용한 캠프.',['전원사이트','공용주방','샤워'],'3인 요금 문의'),candidate('punakaiki',3,'Carters Beach TOP 10 Holiday Park','https://stay.hampshireholidayparks.co.nz/carters-beach/accommodation/powered-sites','Westport 인근, 다음 날 운전 단축. 해변과 대형 사이트.',['전원사이트','덤프스테이션','공용주방'],'성수기 요금 조회 필요')]}
 const franz=d.campGroups.find(g=>g.key==='franz-josef');if(franz){franz.date=dayId(24);franz.nights=1}
 d.campGroups.push(...groups);
 for(const [n,key] of [[26,'s26north'],[27,'s27north'],[28,'s28north']]){const day=d.days.find(x=>x.id===dayId(n));day.stay=key;day.status='candidate'}
 const day25=d.days.find(x=>x.id===dayId(25));day25.status='candidate';
 for(const [n,t] of Object.entries(tips)){const day=d.days.find(x=>x.id===dayId(n));if(!day)continue;day.sources ||= [];day.sources.push({label:'지역 공식 관광·운영 안내',url:t.link});day.tips=t.shop;day.rainPlan='기상·도로·운영에 따라 야외 체험 대신 시내 카페/실내 휴식, 안전한 캠핑장으로 이동.'}
 const addTour=(n,name,detail,price,url,duration,when)=>{const day=d.days.find(x=>x.id===dayId(n));d.attractions.push({id:'coastal-'+n+'-'+name,dates:[day.id],region:day.region,title:name,summary:detail,highlights:[{name,whatToDo:detail,duration}],optionalTours:[{name,duration,whatToEnjoy:detail,when,note:price+' · 710원/NZD 환산 · 방문일 공실 미확인',links:[{label:'공식 안내·예약',url}]}],sources:[{label:name,url}]})};
 d.attractions=d.attractions.filter(a=>!['local-27-1','local-28-2'].includes(a.id));
 addTour(25,'Pancake Rocks & Blowholes','30분 산책, 만조 전후 전망. 주차 비용 별도.','산책 무료 / DOC 주차 30분 NZ$2.50, 하루 NZ$20','https://www.doc.govt.nz/punakaiki-marine-reserve','30분','오후');
 addTour(27,'Kahu Kayaks Family Cruiser','Mārahau 오전 반일 가이드 카약, Split Apple Rock.','1인 NZ$120부터 · 3인 NZ$360 (255,600원)','https://www.kahukayaks.co.nz/our-guided-tours?filter=half','반일','오전');
 addTour(27,'Abel Tasman Kayaks Split Apple Classic','초보자도 가능한 해안 반일 카약. Kahu와 택1.','1인 NZ$170 · 3인 NZ$510 (362,100원)','https://www.abeltasmankayaks.co.nz/guided-kayak-tours/','반일','오전');
 addTour(27,'Cloudy Bay Cellar Door','말버러 Sauvignon Blanc 등 시음. 운전자는 시음하지 않음. 시간이 남을 때만.','1인 NZ$30/35/50, 3인 90/105/150 (63,900/74,550/106,500원)','https://www.cloudybay.com/sites/default/files/media/pdf/CB-VisitUs-CellardoorMarlborough.pdf','30~60분 계획','오후 선택');
 addTour(28,'Whale Watch Kaikōura Ocean Cabin','향유고래 관찰; 공식 안내 전체 3시간15분. 고래 미관측 시 80% 환불 조건.','1인 NZ$185, 3인 NZ$555 (394,050원)','https://whalewatch.co.nz/your-experience/our-tours/whale-watch-tour/','3시간15분','오후');
 const k=d.days.find(x=>x.id===dayId(28));const w=k.timeline.find(x=>x.title.includes('고래 관찰'));if(w)w.detail='Whale Watch Ocean Cabin NZ$185/인, 3인 NZ$555 (394,050원). 공식 전체 3시간15분, 오후 회차 예약·기상 확인.';
 const a=d.days.find(x=>x.id===dayId(27));a.mapPoints=[{name:'넬슨 출발',lat:-41.27,lon:173.28,type:'transfer',query:'Nelson New Zealand'},...a.mapPoints,{name:'블레넘 도착',lat:-41.51,lon:173.96,type:'stay',query:'Blenheim New Zealand'}];a.primary=a.mapPoints[1]||a.mapPoints[0];const q=a.timeline.find(x=>x.title.includes('카약'));if(q)q.detail='Kahu NZ$120부터 또는 Abel Tasman Kayaks NZ$170/인, 두 상품 중 하나. 3인 예약 확인. 오후 블레넘 이동.';
 return d;
}
