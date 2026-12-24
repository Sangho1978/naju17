// 2026-12-25 NZDT: northern coastal return; optional pāua stops are never included in default driving directions.
const mpi='https://www.mpi.govt.nz/fishing-aquaculture/recreational-fishing/fishing-rules/';
const south=mpi+'south-east-fishing-rules', challenger=mpi+'challenger-fishing-rules', kai=mpi+'kaikoura-fishing-rules';
const toxins='https://www.mpi.govt.nz/fishing-aquaculture/recreational-fishing/where-unsafe-to-collect-shellfish/shellfish-biotoxin-alerts';
const goreTide='https://www.surfline.com/tide-charts/gore-bay/584204204e65fad6a770967c';
const kaitTide='https://www.metservice.com/marine/regions/nelson/tides/locations/kaiteriteri';
const portTide='https://www.metservice.com/marine/regions/nelson/tides/locations/port-underwood';
const goreSurf='https://mobile-apps.metservice.com/marine/regions/kaikoura/surf/locations/gore-bay';
const goreLocal='https://www.ribbonwoodcountryhouse.co.nz/around-cheviot';
const doc='https://www.doc.govt.nz/';
const docWhite=doc+'parks-and-recreation/places-to-go/marlborough/places/blenheim-area/things-to-do/campsites/whites-bay-campsite/';
const docAbel=doc+'parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/';
const campURL='https://experiencekaiteriteri.co.nz/campground/';
const pictonURL='https://top10.co.nz/park/marlborough/picton-top-10-holiday-park/powered-site/';
const kaURL='https://stay.hampshireholidayparks.co.nz/kaikoura/accommodation/powered-sites';
const common=[{label:'NZTA 도로 상태',url:'https://journeys.nzta.govt.nz/'},{label:'DOC 트랙 통제',url:doc}];
const p=(name,lat,lon,query,type='sight',description='',optional=false,travelMode)=>({name,lat,lon,query,type,description,optional,required:!optional,travelMode});
const t=(time,title,detail,query='',kind='계획')=>({time,title,detail,query,kind});
const places={
 grey:p('그레이마우스',-42.45,171.208,'Greymouth New Zealand','transfer'),
 pancake:p('팬케이크 록스',-42.115,171.328,'Pancake Rocks Punakaiki','sight','층층이 쌓인 석회암과 블로홀'),
 seal:p('타우랑가베이 물개 전망',-41.755,171.461,'Cape Foulwind Seal Colony Tauranga Bay','sight','지정 전망대에서 물개 관찰'),
 west:p('웨스트포트',-41.75,171.60,'Westport New Zealand','break'),
 murch:p('머치슨',-41.80,172.33,'Murchison New Zealand','break','불러 협곡 SH6 경유'),
 kait:p('Kaiteriteri Reserve Campground',-41.03647,173.01737,'Kaiteriteri Recreation Reserve Campground','stay','최우선 2박 전원 사이트 후보'),
 beach:p('카이테리테리 해변',-41.035,173.018,'Kaiteriteri Beach','sight','해수욕·카약·워터택시'),
 abel:p('앵커리지 해변',-40.955,173.055,'Anchorage Abel Tasman National Park','sight','배와 도보로 이동',false,'water'),
 little:p('리틀 카이테리테리 · 전복 탐색 후보',-41.042,173.019,'Little Kaiteriteri Beach','paua','12/26 18:24 또는 12/27 06:49 간조. 구체적 채취 허용·개체수 미확인.',true),
 nelson:p('넬슨 타후나누이',-41.277,173.246,'Tahunanui Beach Nelson','sight'),
 pelorus:p('펠로러스 브리지',-41.297,173.574,'Pelorus Bridge Scenic Reserve','sight'),
 havelock:p('해블록',-41.28,173.77,'Havelock Marlborough','break','초록입홍합'),
 picton:p('픽턴 항구',-41.289,174.007,'Picton Foreshore Marlborough','sight','말버러 사운즈 크루즈 출발'),
 picCamp:p('Picton TOP 10 Holiday Park',-41.276,174.035,'Picton TOP 10 Holiday Park 10 Beach Road Waikawa','stay','10 Beach Rd, Waikawa Marina · 전원 사이트 후보'),
 white:p('화이츠베이 · 전복 탐색 후보',-41.38290841,174.05708957,'Whites Bay Campsite Marlborough','paua','DOC 캠프 입구 기준. 12/28 Port Underwood 간조 04:14 / 16:58(지역 참고). 대형차 접근·채취 여부 미확인.',true),
 wine:p('블레넘 와인 산지',-41.51,173.96,'Blenheim Marlborough New Zealand','sight','소비뇽 블랑 와이너리'),
 ohau:p('오하우포인트 물개',-42.248534,173.829632,'Ohau Point Seal Colony','sight'),
 kaCamp:p('Kaikōura TOP 10 Holiday Park',-42.39619,173.68020,'Kaikoura TOP 10 Holiday Park 34 Beach Road','stay','전원 사이트 후보'),
 ka:p('카이코우라 반도',-42.417,173.718,'Point Kean Car Park Kaikoura','sight','해안 절벽과 물개. 전복은 12월 채취 금지.'),
 gore:p('고어베이 · 전복 최우선 검토',-42.86408,173.30770,'Gore Bay Beach Cheviot New Zealand','paua','마을 대표 위치, 정확한 채취점 아님. 12/29 16:05~16:12 간조. 파도·법규 확인 필수.',true),
 cliffs:p('캐시드럴 클리프',-42.86830,173.304371,'Cathedral Cliffs Gore Bay New Zealand','sight','고어베이 우회 시 전망 감상. 접근 제한·낙석 주의.',true),
 chc:p('크라이스트처치 리버사이드 마켓',-43.533,172.634,'Riverside Market Christchurch','sight'),
 depot:p('Maui 캠퍼밴 반납',-43.49,172.55,'Maui Christchurch campervan hire','transfer','계약 반납일·시간 확인'),
 gardens:p('보타닉 가든',-43.531,172.621,'Christchurch Botanic Gardens','sight'),
 airport:p('크라이스트처치 공항',-43.49,172.54,'Christchurch Airport','transfer')
};
const photo=(file,author,caption)=>({src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=800',credit:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_')),author,caption});
const local=(id,caption)=>({src:'./assets/places/'+id+'.webp',credit:'https://www.pexels.com/photo/'+id+'/',author:'Pexels 원본',caption});
const photos={
 pancake:local(27623978,'푸나카이키 팬케이크 록'),
 kait:photo('Kaiteriteri. New Zealand. (9381113337).jpg','Bernard Spragg. NZ · Wikimedia Commons','카이테리테리 해변'),
 abel:photo('Abel Tasman - New Zealand.jpg','Ryancoke2020 · CC BY-SA 4.0','아벨타스만 해안 카약'),
 picton:local(37561820,'말버러 지역 해안'),
 ka:local(26806618,'카이코우라 해안'),
 gore:photo('Gore Bay Cathedral Cliffs.JPG','Mattinbgn · Wikimedia Commons (원본에 라이선스)','고어베이 Cathedral Cliffs'),
 chc:local(18163773,'크라이스트처치 에이번강')
};
const days=[
 {n:25,region:'그레이마우스 → 푸나카이키 → 카이테리테리',subtitle:'서해안 절경에서 황금빛 해변으로',km:338,drive:'약 338km · 기본 4시간 56분 + 관광·물개 전망 우회',stay:'s26abel',stayGroup:'abel-tasman',stayNight:1,stayNights:2,sleep:'Kaiteriteri Reserve Campground',see:'팬케이크 록스·블로홀, 타우랑가베이 물개, 불러 협곡, 황금빛 해변',do:'팬케이크 록 30–45분, 물개 전망 30분, 해변 저녁 산책',eat:'성탄절 도시락·캠핑장 BBQ',drink:'카이테리테리에서 현지 맥주·무알코올 음료, 영업 시',shop:'휴업 대비 보유 식량·물·연료 먼저 확인',extra:'간조 17:34(0.3m)이나 도착 늦으면 채취 생략',image:'pancake',points:['grey','pancake','seal','west','murch','kait'],timeline:[t('07:30–08:00','그레이마우스 출발','SH6 해안도로, 연료·휴업 대비','Greymouth'),t('08:30–09:30','팬케이크 록스','안전선 내 블로홀과 석회암','Pancake Rocks Punakaiki'),t('10:30–11:15','타우랑가베이 물개 전망','우회·정차 시간 충분할 때만','Cape Foulwind Seal Colony Tauranga Bay'),t('12:00–13:00','웨스트포트 점심','성탄절 영업 확인·도시락','Westport'),t('14:00–15:00','불러 협곡·머치슨','SH6 이동, 유료 출렁다리 운영 시 선택','Murchison'),t('17:30–19:00','카이테리테리 캠핑장','예약·늦은 체크인 확인','Kaiteriteri Recreation Reserve Campground','후보')],link:campURL},
 {n:26,region:'카이테리테리 · 아벨타스만 국립공원',subtitle:'황금빛 해변과 바다 카약의 하루',km:0,drive:'차량 최소 · 배·카약·도보',stay:'s26abel',stayGroup:'abel-tasman',stayNight:2,stayNights:2,sleep:'Kaiteriteri Reserve Campground',see:'Split Apple Rock·앵커리지·해안 숲·물개',do:'가이드 바다 카약+워터택시+코스트 트랙 결합 상품 1순위; 불가 시 크루즈와 해변 휴식',eat:'해변 도시락·현지 피시앤칩스·BBQ',drink:'현지 커피·태즈먼 크래프트 비어',shop:'물·자외선 차단제·도시락',extra:'골프는 모투에카에서 선택 가능하나 국립공원 체험을 우선. 리틀 카이테리테리 간조 18:24(0.3m) 탐색만 조건부.',image:'abel',points:['beach','abel','little','kait'],timeline:[t('08:00','카약 집결·안전교육','가이드 실제 집결지 및 바람·파도 확인','Kaiteriteri Beach'),t('09:00–16:30','카약·워터택시·코스트 트랙','결합 상품이 가능한 경우 해안 트레킹과 피크닉, 마지막 배 확인','Anchorage Abel Tasman National Park','선택'),t('17:30–18:15','리틀 카이테리테리 해안 탐색','전복은 선택: 간조 18:24, 현지 규정·해상 및 암반 접근 확인 후 안전한 곳만; 보호구역 채취 금지','Little Kaiteriteri Beach','선택'),t('저녁','같은 캠핑장 2박째','해변 산책·식사','Kaiteriteri Recreation Reserve Campground','후보')],link:docAbel},
 {n:27,region:'카이테리테리 → 넬슨 → 해블록 → 픽턴',subtitle:'말버러 사운즈의 물빛과 해산물',km:196,drive:'약 196km · 기본 2시간 59분 + 정차',stay:'s27picton',sleep:'Picton TOP 10 Holiday Park',see:'타후나누이 해변, Pelorus Bridge, 해블록 항구, 픽턴 해안',do:'밥스베이 산책 또는 사운즈 크루즈 (예약 시간에 맞춰 선택)',eat:'해블록 초록입홍합·픽턴 해산물',drink:'말버러 소비뇽 블랑 (비운전자)',shop:'넬슨 장보기·필요 물품 보충',extra:'출발 전 리틀 카이테리테리 06:49 간조(0.4m) 탐색 후보. 골프 선택 시 Motueka Golf Club 예약 후 넬슨 일정 단축.',image:'picton',points:['little','beach','nelson','pelorus','havelock','picton','picCamp'],timeline:[t('06:00–06:40','리틀 카이테리테리 선택 탐색','간조 06:49; 합법·안전 확인 후만, 날이 밝고 파도 없을 때','Little Kaiteriteri Beach','선택'),t('09:00','카이테리테리 출발','캠핑장 체크아웃','Kaiteriteri Beach'),t('10:15','넬슨 타후나누이','해변 또는 시내 짧게 산책','Tahunanui Beach Nelson'),t('12:00','펠로러스 브리지','숲과 강 경관','Pelorus Bridge Scenic Reserve'),t('13:00','해블록 점심','초록입홍합, 영업 확인','Havelock Marlborough'),t('15:00–17:00','픽턴 항구·밥스베이','사운즈 전망 산책','Picton Foreshore'),t('저녁','픽턴 전원 캠핑장','1박 후보 · Waikawa 10 Beach Road','Picton TOP 10 Holiday Park 10 Beach Road Waikawa','후보')],link:pictonURL},
 {n:28,region:'픽턴 → 블레넘 → 카이코우라',subtitle:'사운즈 크루즈와 말버러 와인',km:158,drive:'약 158km · 기본 2시간 7분 + 관광',stay:'s28north',sleep:'Kaikōura TOP 10 Holiday Park',see:'퀸샬럿 사운즈·포도밭·오하우포인트 물개',do:'오전 크루즈(1순위)와 와이너리 한 곳, 해안 산책',eat:'블레넘 와이너리 점심·카이코우라 크레이피시',drink:'말버러 Sauvignon Blanc (비운전자)',shop:'와인 기념품·장보기 소량',extra:'화이츠베이 채취는 대체 옵션: Port Underwood 간조 04:14 / 16:58 참고. 16:58 이용 시 카이코우라 늦은 도착·대형차 접근 위험 고려, 기본 일정에는 미포함.',image:'ka',points:['picton','white','wine','ohau','kaCamp'],timeline:[t('08:30–11:30','말버러 사운즈 크루즈','오전 실제 출항 상품 확인','Picton Foreshore','선택'),t('12:00–14:00','블레넘 와이너리','점심·와인 구매; 운전자는 시음 금지','Blenheim Marlborough New Zealand'),t('대체 일정','화이츠베이 전복 탐색 후보','오후 16:58(Port Underwood 참고) 간조; 포트 언더우드 좁은 도로는 피하고 SH1–Tuamarina 방면 접근 가능 여부부터 확인. 규정·파도 미확인. 늦으면 생략.','Whites Bay Campsite Marlborough','선택'),t('15:30–16:30','오하우포인트 물개 전망','전복 채취 금지 구간, 관찰만','Ohau Point Seal Colony'),t('17:00–18:00','카이코우라 캠핑장','예약·체크인 확인','Kaikoura TOP 10 Holiday Park 34 Beach Road','후보')],link:'https://www.marlboroughnz.com/'},
 {n:29,region:'카이코우라 → 고어베이(선택) → 크라이스트처치',subtitle:'해안 절벽, 물때 맞으면 고어베이',km:180,drive:'기본 약 180km · 2시간 28분 + 고어베이 우회·정차 별도',stay:'hotel29',sleep:'기존 예약 에어비앤비',see:'Point Kean 반도, 고어베이 캐시드럴 클리프(선택), 리버사이드 마켓',do:'반도 워크 1~2시간, 고어베이 15:00 전후 도착 후 육상 관찰·조건부 탐색',eat:'카이코우라 크레이피시·크라이스트처치 저녁',drink:'커피·현지 맥주(운전 종료 후)',shop:'귀국 기념품·식재료 소진',extra:'고어베이 간조 16:05~16:12; 만조 09:45·22:12. 채취 시도는 15:00~16:00 이전 안전한 범위, 16시 전 철수 권장. 반납·체크인이 촉박하면 생략. 북쪽 카이코우라 금지 구간과 구분!',image:'gore',points:['ka','gore','cliffs','chc','depot'],timeline:[t('08:30–10:30','카이코우라 반도 산책','물개 관찰만; 전복 채취 금지','Point Kean Car Park Kaikoura'),t('11:00–12:00','점심 및 남하','SH1 Cheviot 방향, 29일 차량 반납 계약이면 고어베이 생략','Cheviot New Zealand'),t('14:30–16:00','고어베이 선택 방문','파도·출입로·법·독소 모두 확인. 간조 16:05~16:12, 15:00 전후 육상 확인, 16:00 전 철수 권장. 불안하면 클리프 전망만.','Gore Bay Beach Cheviot New Zealand','선택'),t('18:30~19:30 전후','크라이스트처치 도착(고어베이 선택 시)','운전·휴식·교통 따라 달라짐. 체크인 도착 시간 알리기','Riverside Market Christchurch'),t('저녁','기존 에어비앤비','예약 변경 없음; 차량 안전한 주차/반납 준비','','확정 숙박')],link:goreLocal},
 {n:30,region:'크라이스트처치 → 광저우',subtitle:'정원과 에이번강, 귀국 준비',km:0,drive:'시내 이동·공항',stay:'flight',sleep:'기내',see:'보타닉 가든, 에이번강, 뉴리젠트 스트리트',do:'펀팅 또는 트램 한 가지, 관광은 반납시간 우선',eat:'리버사이드 마켓·공항 식사',drink:'뉴질랜드 플랫화이트',shop:'휘태커스·마누카꿀 등 기념품',extra:'기존 22시 항공편 기준. 계약 반납시간과 실제 탑승시각 우선.',image:'chc',points:['gardens','chc','depot','airport'],timeline:[t('09:00','보타닉 가든·에이번강','차량 반납에 지장 없는 범위','Christchurch Botanic Gardens'),t('11:00','리버사이드 마켓','점심·기념품','Riverside Market Christchurch'),t('계약서 기준','캠퍼밴 반납','연료·오폐수·짐·도로세 정산. 29일 계약이면 전날 반납.','Maui Christchurch campervan hire','계약 확인'),t('19:00 목표','공항 도착','국제선 수속, 실제 항공권 우선','Christchurch Airport'),t('22:00','크라이스트처치 출발','광저우 경유 귀국','','항공')],link:'https://riverside.nz/'}
];
const tides=[
 ['12/25','카이테리테리','11:34 (4.1m) · 23:49 (3.9m)','05:11 (0.4m) · 17:34 (0.3m)','도착 후 시간이 맞을 때만 해안 관찰',kaitTide],
 ['12/26','카이테리테리','12:19 (4.2m)','06:01 (0.4m) · 18:24 (0.3m)','17:30~18:15, 카약 종료 후 선택',kaitTide],
 ['12/27','카이테리테리','00:41 (3.9m) · 13:05 (4.1m)','06:49 (0.4m) · 19:14 (0.4m)','06:00~06:40 출발 전 선택',kaitTide],
 ['12/28','Port Underwood (화이츠베이 참고)','10:22 (1.5m) · 22:54 (1.3m)','04:14 (0.0m) · 16:58 (0.0m)','오후만 가능; 기본 동선과 충돌해 비추천',portTide],
 ['12/29','고어베이','09:45 (약 1.92m) · 22:12 (약 1.77m)','03:28 (약 0.18m) · 16:05 (약 0.21m)','15:00~16:00 이전 철수, 안전·시간 조건부',goreTide]
];
export const holidayInfo=n=>days.find(x=>x.n===n);
export const holidayPhoto=n=>photos[holidayInfo(n)?.image];
export function applyHolidayPlan(d){
 const abel=d.campGroups.find(g=>g.key==='abel-tasman');
 if(abel){abel.date='2026-12-25';abel.nights=2;abel.checkedAt='2026-12-25';abel.rankingNote='카이테리테리 해변 2박 최우선 · 실제 공실 미확인';for(const c of abel.candidates){c.booking='12/25 체크인 ~ 12/27 체크아웃 · 성인 3명, Maui River 전원 사이트 실제 공실/최소박수 확인';if(c.name==='Bethany Park') c.caution='12/25~27 공실·대형 차량 수용 확인';} }
 d.campGroups=d.campGroups.filter(g=>!['westport','picton'].includes(g.key));
 d.campGroups.push({key:'picton',date:'2026-12-27',nights:1,region:'픽턴 · 말버러 사운즈',checkedAt:'2026-12-25',availabilityStatus:'not_checked_live',availabilityNote:'실시간 공실 미확인',rankingNote:'전원 사이트·말버러 사운즈 접근',candidates:[{id:'picton-1',name:'Picton TOP 10 Holiday Park',url:pictonURL,mapQuery:places.picCamp.query,lat:places.picCamp.lat,lon:places.picCamp.lon,summary:'Waikawa Marina 10 Beach Road · 전원·공용주방·덤프스테이션',facilities:['전원 사이트','덤프스테이션','공용주방','샤워'],rank:1,status:'candidate',liveAvailability:'unverified',rankReason:'해안 휴양 및 전원 시설',booking:'12/27~28 1박 · 성인 3명 · 차량 8.5m 초과 시 전화 확인',caution:'공실·최소박수·차량 길이 확인',estimatedPrice:'공식 사이트에서 확인',sources:[{label:'공식 전원사이트',url:pictonURL}]},{id:'picton-2',name:'Tasman Holiday Parks – Picton',url:'https://www.newzealand.com/ca/plan/business/picton-top-10-holiday-park/',mapQuery:'Tasman Holiday Parks Picton 78 Waikawa Road',summary:'시내에 더 가까운 대안',facilities:['전원 사이트','공용주방'],rank:2,status:'candidate',liveAvailability:'unverified',booking:'12/27~28 성인 3명 · 전원 사이트',caution:'공실 확인',estimatedPrice:'공식 사이트에서 확인'}]});
 const dates=new Set(days.map(x=>'2026-12-'+x.n));
 d.attractions=d.attractions.filter(a=>!a.dates.some(x=>dates.has(x)));
 for(const h of days){
  const day=d.days.find(x=>x.id==='2026-12-'+h.n);if(!day)continue;
  const pts=h.points.map(k=>({...places[k],optional:Boolean(places[k].optional)||(k==='depot'&&h.n===29),required:!places[k].optional&&!(k==='depot'&&h.n===29)}));
  const tideSource=h.n===29?goreTide:h.n===28?portTide:kaitTide;
  const sources=[...common,{label:'현지 공식 안내',url:h.link},{label:'현지 물때',url:tideSource},{label:'MPI 지역 채취 규정',url:h.n===29?south:challenger},{label:'카이코우라 금지구역',url:kai},{label:'패류독소 경보',url:toxins}];
  if(h.n===29)sources.push({label:'고어베이 파랑 예보',url:goreSurf},{label:'고어베이 지역 안내',url:goreLocal});
  if(h.n===28)sources.push({label:'DOC 화이츠베이 접근',url:docWhite});
  const {n,points,image,see,eat,drink,shop,extra,do:activity,link,...fields}=h;
  delete day.stayGroup;delete day.stayNight;delete day.stayNights;
  Object.assign(day,fields,{title:h.region,summary:h.see+' · '+h.do+' · '+h.extra,am:h.timeline.slice(0,2).map(x=>x.title).join(' · '),pm:h.timeline.slice(2,-1).map(x=>x.title).join(' · '),eve:h.timeline.at(-1).title,tips:h.extra+' · 도로·기상·예약 확인.',highlights:[h.see,h.do],mapPoints:pts,primary:pts.find(x=>x.type==='sight'),meals:{breakfast:'캠퍼밴/숙소',lunch:h.eat,dinner:h.eat},rainPlan:'기상 악화·파도·통제 시 카약·암반 탐색은 생략하고 육상 전망·카페·숙박 이동만 진행.',timelineLabel:'2026.12.25 추천 일정 · NZDT · 공실·실시간 안전 미확인',pace:h.n===26?'휴양·체험':'이동·관광',status:h.n===29?'confirmed':h.n===30?day.status:'candidate',sources,tomorrow:days.find(x=>x.n===h.n+1)?.subtitle||'귀국 항공권 확인'});
  d.attractions.push({id:'dec25-holiday-'+h.n,dates:[day.id],region:day.region,title:h.subtitle,summary:day.summary,highlights:h.timeline.map(x=>({name:x.title,whatToDo:x.detail,duration:x.time})),optionalTours:[],sources});
 }
 d.checks=d.checks.filter(c=>c.id!=='dec23-abel-book');
 d.checks.push({id:'dec25-abel-book',day:25,dayId:'2026-12-25',due:'2026-12-25',title:'카이테리테리 25~27 전원 사이트 2박 및 26일 카약·워터택시 3인 예약 확인'},{id:'dec25-picton-book',day:27,dayId:'2026-12-27',due:'2026-12-25',title:'픽턴 27일 1박 및 카이코우라 28일 1박 공실·체크인 확인'},{id:'dec29-paua-check',day:29,dayId:'2026-12-29',due:'2026-12-29',title:'선택: 고어베이 MPI 위치별 채취 규정·패류독소·파도·간조·렌탈 반납시간 확인'});
 return d;
}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const link=(label,url)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
const cardImg=h=>'<figure><img loading="lazy" src="'+esc(h.src)+'" alt="'+esc(h.caption)+'"><figcaption>'+link(h.caption+' · '+h.author,h.credit)+'</figcaption></figure>';
export function remainingHTML(){
 return '<section class="holiday-overview"><header id="main-content"><p class="small-label">12/25–30 · NZDT</p><h1>남은 여행 한눈에</h1><p>카이테리테리 2박 → 픽턴 1박 → 카이코우라 1박 → 기존 크라이스트처치 숙소</p><button class="btn primary" data-holiday-tides>전복 물때표 바로 보기 ↓</button><p>기본 주행 약 872km · 캠핑카 관광·우회 별도 · 숙박/체험 미예약</p></header><div class="holiday-map-wrap"><h2>전체 동선 및 전복 후보 지도</h2><p>● 기본 관광/숙박 · 🟠 전복 검토 후보(채취 허가 표시가 아님) · 🔴 카이코우라 채취 금지</p><div id="holiday-map" style="height:320px;background:#e5f1f3;border-radius:14px"></div><div class="holiday-pinlinks">'+['little','white','gore','ka'].map(k=>link(places[k].name,maps(places[k].query))).join(' · ')+'</div><p class="meta">선은 방문 순서의 개략도입니다. 길찾기는 날짜별 지도 이용. 전복 후보는 기본 운전 경로에 포함되지 않습니다.</p></div><div class="holiday-grid">'+days.map(h=>'<article class="holiday-card">'+cardImg(photos[h.image])+'<div class="holiday-card-inner"><small>12/'+h.n+' · '+esc(h.drive)+'</small><h2>'+esc(h.subtitle)+'</h2><p class="holiday-stay">숙박: '+esc(h.sleep)+'</p><dl>'+[['볼 것',h.see],['즐길 것',h.do],['먹을 것',h.eat],['마실 것',h.drink],['장보기',h.shop],['선택·주의',h.extra]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl><div class="actions"><a class="btn primary" href="#day/'+(h.n-12)+'">시간별 일정</a><a class="btn" href="#map/'+(h.n-12)+'">방문지 지도</a>'+link('공식 안내',h.link)+'</div></div></article>').join('')+'</div><section class="holiday-map-wrap" id="holiday-tides"><h2>전복 채취 선택 · 물때표</h2><p>고어베이 12/29 15:00 전후 도착 → 간조 전에 안전한 육상에서 확인 → 16시 전에 철수 권장. 간조가 안전을 보장하지 않습니다. 고어베이는 서핑 해변이며 12/29 오후 예보에도 파도가 약 1m 이상인 조건이 나타납니다. 바위를 덮치는 파도·너울 또는 고립 위험이 있으면 채취를 하지 말고 전망만 감상하세요.</p>'+cardImg(photos.gore)+'<div style="overflow:auto"><table><thead><tr><th>일자 / 장소</th><th>만조</th><th>간조</th><th>추천(조건부)</th></tr></thead><tbody>'+tides.map(r=>'<tr><td>'+esc(r[0]+' '+r[1])+'</td><td>'+esc(r[2])+'</td><td>'+esc(r[3])+'</td><td>'+esc(r[4])+' '+link('예보',r[5])+'</td></tr>').join('')+'</tbody></table></div><p>고어베이 29일 다른 예측(Tides4Fishing)은 간조 03:33 / 16:12로 약 5–7분 차이가 있습니다. 화이츠베이는 Port Underwood의 참고 시각이며 현장 동일 보장 없음. 물때 높이는 실제 수심 아님.</p><p>MPI 캔터베리 일반 규정: 일반 검은발 전복 125mm·1인 하루 5, 노란발 80mm·1인 하루 5. 현지 임시 금지·보호구역·종별 규정 우선. 12월 카이코우라 Marfells Beach~Conway River 채취 금지. Tonga Island Marine Reserve 모든 채취 금지. 고어베이도 지점별 규정·파도·독소·안전한 출입을 모두 확인해야 합니다. 개체수와 무잠수 성공률은 미확인.</p><p>'+link('MPI 캔터베리',south)+' · '+link('MPI 북부',challenger)+' · '+link('카이코우라 규정',kai)+' · '+link('패류독소',toxins)+' · '+link('고어베이 파도',goreSurf)+' · '+link('지역 전복 안내',goreLocal)+' · '+link('고어베이 대조 물때','https://tides4fishing.com/nz/canterbury/gore-bay/forecast/tides')+'</p></section></section>';
}
export function mountRemaining(){
 document.querySelector('[data-holiday-tides]')?.addEventListener('click',()=>document.getElementById('holiday-tides')?.scrollIntoView({behavior:'smooth'}));
 const el=document.getElementById('holiday-map');if(!el)return;
 if(!window.L){el.textContent='지도를 불러오지 못했습니다. 아래 구글지도 링크를 이용하세요.';return;}
 const m=L.map(el,{scrollWheelZoom:false});
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19}).addTo(m);
 const route=['grey','pancake','seal','west','murch','kait','nelson','pelorus','havelock','picton','picCamp','wine','ohau','kaCamp','ka','chc','airport'];
 L.polyline(route.map(k=>[places[k].lat,places[k].lon]),{color:'#276b92',weight:3,dashArray:'6 5'}).addTo(m);
 for(const key of [...new Set([...route,'little','white','gore','cliffs','abel'])]){
  const x=places[key],color=x.type==='paua'?'#de851b':key==='ka'?'#b42318':x.type==='stay'?'#287a50':'#276b92';
  L.circleMarker([x.lat,x.lon],{radius:x.type==='paua'?9:6,color:'#fff',weight:2,fillColor:color,fillOpacity:1}).addTo(m).bindPopup('<b>'+esc(x.name)+'</b><br>'+esc(x.description)+'<br>'+link('장소 지도',maps(x.query)));
 }
 m.fitBounds(route.map(k=>[places[k].lat,places[k].lon]),{padding:[20,20]});
 return ()=>m.remove();
}
