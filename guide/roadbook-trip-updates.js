// Public planning changes are kept apart from the unchanged reservation data file.
// Apply by stable trip date and item title/name; preserve documents and booking records.
const dailyChanges = [
  {
    "date": "2026-12-15",
    "mapPoints": [
      {
        "name": "캠퍼밴 인수 · 영업소 위치 확인",
        "description": "첫 2박 무전원 알림 · 생활배터리·냉장고 2–5°C·가스 확인"
      },
      {
        "name": "Lake McGregor Campervan Site",
        "description": "사용자 최우선 후보 · 미예약 · 무전원 · 첫 2박 모두 외부 전원 없음"
      }
    ],
    "timeline": [
      {
        "title": "Maui River 인수와 차량 점검",
        "detail": "예약된 인수시간이 우선입니다. 차량 외관을 촬영하고 첫 2박이 무전원이라고 알리고 생활배터리 완충·저전압 대처·냉장고 2–5°C를 확인합니다. 공식 권장은 첫날과 약 2박마다 14–16시간 전원 연결이므로 실제 배정 차량의 자립 가능 여부를 확인하세요. 가스·청수·오수·침대 전환도 직접 점검합니다."
      },
      {
        "title": "첫 장보기와 점심",
        "detail": "한인마트: 쌀·김치 500g(냉장 확인)·황태채·대파·무·고추장 등 부족분. 대형마트: 소고기 스테이크 800~900g·버섯·쌈채소·마늘·양파·계란·빵·물과 주방세제·빨래 세제 등. 햇반 총 8개는 첫 두 밤에 사용합니다. 냉장 상태 확인 시에만 당일 소고기와 김치·계란을 구매하고, 우유는 UHT 소포장을 우선합니다. 요거트·치즈·두부는 필요 시 17일 이후. 첫 2박 차량 전자레인지·전기밥솥을 쓸 계획은 잡지 않습니다."
      },
      {
        "title": "Lake McGregor 입장·자리 확인",
        "detail": "현재 최우선 후보이며 예약 완료는 아닙니다. 무전원 사이트로 준비하고 운영 방식·7.7m 차량 수용을 사전 확인해 밝을 때 접근합니다. 인접 Nohoanga 구역과 구분하세요. 냉장고는 꺼두지 않고 온도·생활배터리를 확인합니다."
      },
      {
        "title": "캠퍼밴 저녁과 휴식",
        "detail": "가스레인지로 소고기 스테이크·버섯·채소·건조블럭 김칫국을 조리하고 배추김치를 곁들이며 햇반 3개를 제품 안내대로 데웁니다. 냉장 유지가 안되면 밥·통조림·상온 소스로 바꿉니다. 밤하늘은 맑을 때 숙소에서 편하게 보며 첫날 유료 천문 투어는 피로와 도착시간에 따라 선택합니다."
      }
    ],
    "meals": {
      "dinner": "가스 취사 · 소고기 스테이크·버섯·쌈채소·배추김치·김칫국·햇반 3개(냉장 불가 시 상온식)"
    },
    "sources": [
      {
        "label": "Maui River NZ · 차량 사양·충전 권장",
        "url": "https://www.maui-rentals.com/motorhome-hire-new-zealand/6-berth-campervan-river"
      },
      {
        "label": "Maui FAQ · 12V 생활배터리와 외부 전원",
        "url": "https://www.maui-rentals.com/faqs/support/solutions/5000160332"
      }
    ]
  },
  {
    "date": "2026-12-16",
    "mapPoints": [
      {
        "name": "Glentanner Park",
        "description": "결제 확인 · 무전원 · 공용주방·냉장고 이용 가능(빈자리 확인) · 7.7m 차량 수용 확인 필요"
      }
    ],
    "timeline": [
      {
        "title": "아침과 출발 준비",
        "detail": "전날 못 본 교회는 여유가 있으면 짧게 봅니다. 아침은 건조블럭 된장국·계란후라이와 햇반 2개·식빵. 점심은 안전하게 취사할 수 있는 휴식 장소에서 라면 4봉을 준비합니다. 조리 시간이 없다면 간편식으로 바꿉니다. 오늘도 무전원이며 글렌태너에는 식료품점이 없으므로 필요한 식재료는 테카포에서 출발 전 확인합니다. 청수·폐수 처리는 허용 시설에서만 합니다."
      },
      {
        "title": "글렌태너 체크인",
        "detail": "숙박 결제 완료·무전원 Tent Site를 유지합니다. 7.7m 캠퍼밴 수용은 확인이 필요합니다. 공용주방에 전기버너·전자레인지·냉장고·냉동고, 가스 BBQ가 있습니다. 냉장고 빈자리와 이용시간을 확인하고 저녁을 조리합니다. 차량 배터리 충전과 공용주방 이용은 별개입니다."
      }
    ],
    "meals": {
      "breakfast": "건조블럭 된장국·계란후라이·햇반 2개·식빵",
      "lunch": "라면 4봉·채소 (안전한 취사 장소)",
      "dinner": "공용주방·가스 취사 · 연어 또는 햄·김칫국·햇반 3개(냉장 불가 시 상온식)"
    },
    "sources": [
      {
        "label": "Glentanner · 공용주방·냉장고·BBQ",
        "url": "https://www.glentanner.co.nz/holiday-park-facilities/"
      },
      {
        "label": "Glentanner · 비전원 사이트도 공용시설 이용",
        "url": "https://www.glentanner.co.nz/non-powered-sites/"
      }
    ]
  },
  {
    "date": "2026-12-17",
    "timeline": [
      {
        "title": "Creeksyde 체크인",
        "detail": "12/17–19 전원 사이트 2박 예약을 유지합니다. 차량을 전원에 연결해 생활배터리를 충전하고 냉장 온도를 확인합니다. Maui는 완충에 14–16시간을 안내합니다. 캠퍼밴을 두고 시내로 움직여 대형 차량 주차 부담을 줄입니다."
      }
    ],
    "sources": [
      {
        "label": "Maui River NZ · 차량 사양·충전 권장",
        "url": "https://www.maui-rentals.com/motorhome-hire-new-zealand/6-berth-campervan-river"
      },
      {
        "label": "Maui FAQ · 12V 생활배터리와 외부 전원",
        "url": "https://www.maui-rentals.com/faqs/support/solutions/5000160332"
      }
    ]
  }
];

export function applyRoadbookTripUpdates(data) {
  for (const change of dailyChanges) {
    const day = data.days?.find(d => d.id === change.date);
    if (!day) continue;
    for (const [field, key] of [['mapPoints', 'name'], ['timeline', 'title']]) {
      for (const update of change[field] || []) {
        const row = day[field]?.find(item => item[key] === update[key]);
        if (row) Object.assign(row, update);
      }
    }
    if (change.meals) day.meals = { ...day.meals, ...change.meals };
    if (change.sources) {
      day.sources ||= [];
      for (const source of change.sources) {
        if (!day.sources.some(item => item.url === source.url)) day.sources.push({ ...source });
      }
    }
  }
  const firstMountainStay = data.confirmedStays?.find(stay => stay.key === 's16');
  if (firstMountainStay) firstMountainStay.note = "결제 완료 · 무전원 Tent Site(사용자 확인) · 공용주방 이용 가능 · 7.7m 캠퍼밴 허용 확인 필요";
  const mountDay = data.days?.find(d => d.id === '2026-12-16');
  if (mountDay) {
    const t=mountDay.timeline;
    t[0].time='06:00–06:45'; t[0].detail+=' 전날 저녁에 짐을 준비하고 06:45 출발 목표.';
    t[1].time='07:15–07:25'; t[1].detail='푸카키 전망대에서 짧게 사진 촬영 후 SH80 이동. 지연 시 생략.';
    t[2].time='08:15–08:30'; t[2].title='White Horse Hill 주차·DOC 통제 확인'; t[2].query='White Horse Hill Car Park'; t[2].detail='출발 전 온라인 DOC·산악 날씨 확인. 주차 및 화장실 이용 후 출발.';
    t[3].time='08:30–12:30'; t[3].title='후커밸리 트레킹'; t[3].kind='계획'; t[3].detail='전체 개방 기준 왕복 10km. 10:30 호수 도착, 11:00 복귀 시작, 12:30 주차장 목표. 상세 가이드에서 구간별 설명과 준비물 확인.';
    t[4].time='14:00 이후 · 선택'; t[4].title='타스만 빙하 전망대 또는 Glacier Explorers 보트'; t[4].detail='무료 전망대 약 40분 또는 예약 가능한 빙하 보트 약 2시간 45분 중 하나. 보트는 체크인 시간과 기상 확인, 지연 시 생략.';
    t.splice(4,0,{time:'12:30–13:30',title:'점심과 휴식',detail:'안전한 취사 장소에서 라면 4봉 또는 빌리지 식당. 체력과 날씨에 따라 오후 관광 결정.',kind:'계획'});
    mountDay.am='이른 출발 후 오전 후커밸리 트레킹(08:30–12:30).';
    mountDay.pm='점심 후 타스만 전망대 또는 예약 가능한 빙하 보트.';
    mountDay.summary=mountDay.am+' '+mountDay.pm+' 17:00–18:00 글렌태너 체크인 목표.';
    mountDay.highlights=['오전 후커밸리 트레킹','푸카키 호수와 설산','오후 타스만 빙하 선택 관광','글렌태너 숙박'];
  }
  return data;
}


// 17 Dec NZ local forecast: 22°C partly cloudy; 18 Dec 15°C afternoon rain;
// 19 Dec 14°C showers. Applied AFTER other route enrichment so old recommendations
// do not silently restore the previous 18 Dec Skyline plan.
export function applyQueenstownWeatherPlan(data){
  const today=data.days?.find(d=>d.id==='2026-12-17'), tomorrow=data.days?.find(d=>d.id==='2026-12-18');
  if(!today||!tomorrow)return data;
  const row=(time,title,detail,kind='계획',query='',recordKey)=>({time,title,detail,kind,query,recordKey});
  const weatherSources=[
    {label:'퀸즈타운 3일 날씨 · 12/17 오전 확인',url:'https://www.timeanddate.com/weather/new-zealand/queenstown/ext'},
    {label:'Skyline 공식 운영시간',url:'https://queenstown.skyline.co.nz/opening-hours/'},
    {label:'Skyline 공식 루지 가격',url:'https://queenstown.skyline.co.nz/pricing-and-packages/pricing-queenstown-luge/'},
    {label:'Skyline 예약 · 첫 루지 시간 선택',url:'https://queenstown.skyline.co.nz/book-now/'}
  ];
  Object.assign(today,{
    km:250,drive:'약 250km · 일반차 3시간 10분 / 캠퍼밴 3.5–4.5시간 + 휴식',
    subtitle:'오후 Skyline 곤돌라·루지 6회 우선',pace:'이동 · 오후 야외체험',
    am:'08:00 글렌태너 출발 → SH80·SH8 린디스 패스 → 크롬웰 점심·체리 직판장.',
    pm:'14:25~15:05 프랭크턴 PAK’nSAVE 장보기(Kim’s Mart 선택), Creeksyde 체크인 후 16:20~19:10 곤돌라·루지 6회. 17일이 3일 중 날씨가 가장 좋음.',
    eve:'19:10 저녁, 20:20 와카티푸 호숫가 산책 후 캠핑장 복귀.',
    highlights:['린디스 패스 전망','크롬웰 체리','프랭크턴 PAK’nSAVE 장보기','곤돌라·루지 6회(미예약)','와카티푸 호숫가'],
    tips:'12/17 예보 2~22°C, 약간 흐림. 12/18 오후 비, 12/19 소나기. Skyline은 오늘 우선; 크라운레인지 로드·미허용 비포장도로 회피.',
    rainPlan:'곤돌라·루지 현장 운영과 구름 확인. 오늘 이용 불가 시 18일 오전 날씨·좌석 확인 후 대체하며 글레노키는 축소하거나 취소.',
    tomorrow:'18일 오전 글레노키(도로·날씨 양호 시), 오후 시내 장보기·실내 대안.',
    timeline:[
      row('07:00–08:00','아침·출발 준비','캠퍼밴 정리, 청수·배터리·가스·수납 확인. 08:00 출발 목표.','계획','','new-breakfast'),
      row('08:00–10:30','글렌태너 출발','SH80 → SH8, 트위즐·오마라마 경유. 피곤하면 정차. 크라운레인지 로드·비포장도로 금지.','계획','Glentanner Park Centre',0),
      row('10:30–10:50','린디스 패스 경관 정차','공식 안전 주차장에서 사진 촬영. 지연 시 짧게.','계획','Lindis Pass Viewpoint',1),
      row('10:50–12:00','크롬웰 이동','SH8 → SH8B를 이용해 구시가지로.','계획','Cromwell Heritage Precinct','new-cromwell-drive'),
      row('12:00–13:00','크롬웰 구시가지와 점심','구시가지 짧은 산책과 점심.','계획','Cromwell Heritage Precinct',2),
      row('13:00–13:25','크롬웰 체리 직판장','Jones Family Fruit Stall, 489 Kawarau Gorge Road SH6. 오늘 Skyline 우선이므로 지연 시 생략.','추천','489 Kawarau Gorge Road Cromwell',3),
      row('13:25–14:25','프랭크턴 이동','SH6 카와라우 협곡 경유. 크라운레인지로 우회하지 않음.','계획','PAK’nSAVE Queenstown 302 Hawthorne Drive','new-qt-drive'),
      row('14:25–14:55','PAK’nSAVE 퀸즈타운 장보기','302 Hawthorne Drive, Frankton. 매일 07:00–22:00. 식재료·물·생활용품 보충, 큰 캠퍼밴은 현장 주차 안내 확인. 시간 부족 시 한인마트 생략.','계획','PAK’nSAVE Queenstown 302 Hawthorne Drive','new-frankton-paknsave'),
      row('14:55–15:05','Kim’s Mart · 한인 식재료(선택)','B03, 19 Grant Road, Frankton, 매일 09:00–20:00. 필요한 고추장·김치·라면 등만 구매. 마트 간 약 1km 이동; 주차·탑승 포함 시간 여유 없으면 생략.','선택','Kim’s Mart 19 Grant Road Queenstown','new-frankton-kims'),
      row('15:05–15:25','Creeksyde 이동','SH6A 퀸즈타운 시내 방향. 냉장식품은 바로 냉장고에 보관.','계획','Queenstown Holiday Park Creeksyde','new-camp-drive'),
      row('15:25–16:00','Creeksyde 체크인','12/17–19 전원 사이트 예약 유지. 전원 연결·냉장고 확인. 큰 캠퍼밴은 숙소에 주차. 리셉션 운영/입장 가능 시간 확인.','확정 숙박','Queenstown Holiday Park Creeksyde',4),
      row('16:00–16:20','Skyline 도보 이동','약 750m, 오르막 여유 포함 15–20분. 티켓 확인 및 줄 대기.','계획','Skyline Queenstown','new-skyline-walk'),
      row('16:20–19:10','Skyline 곤돌라 + 루지 6회','미예약. 17:00 전후 첫 루지 회차 추천, 잔여석 확인. 성인 NZ$106 × 3 = NZ$318. 전망대 및 안전교육 포함; 대기 시 연장. 오늘 곤돌라 09:30–21:00, 루지 10:00–21:00 예정. 실제 운영 확인.','추천','Skyline Queenstown','new-skyline-luge'),
      row('19:10–20:20','현지 저녁 식사','Fergburger 또는 대기 짧은 시내 식당. 루지 지연 시 저녁을 늦춤.','계획','Queenstown town centre',6),
      row('20:20–21:15','퀸즈타운 워터프런트와 가든','와카티푸 호수·산맥 감상 후 Creeksyde 복귀.','계획','Queenstown Bay Beach',5)
    ]
  });
  today.summary=today.am+' '+today.pm+' '+today.eve;
  const stay=today.mapPoints.find(p=>p.type==='stay');
  const lake=today.mapPoints.find(p=>p.name==='퀸스타운 호숫가');
  today.mapPoints=[
    {name:'린디스 패스 전망대',lat:-44.5879911,lon:169.64544196,type:'sight',time:'10:30–10:50',query:'Lindis Pass Viewpoint',required:true},
    {name:'크롬웰 구시가지',lat:-45.04916342,lon:169.20694962,type:'sight',time:'12:00–13:00',query:'Cromwell Heritage Precinct',required:true},
    {name:'Jones 체리 직판장',lat:-45.049391777702,lon:169.148905181885,type:'break',time:'13:00–13:25',query:'489 Kawarau Gorge Road Cromwell',required:false},
    {name:'PAK’nSAVE Queenstown',lat:-45.01091,lon:168.74916,type:'break',time:'14:25–14:55',description:'장보기 · 매일 07:00–22:00 · 302 Hawthorne Drive',query:'PAK’nSAVE Queenstown 302 Hawthorne Drive',required:true,official:'https://www.paknsave.co.nz/south-island/otago-and-southland/queenstown'},
    {name:'Kim’s Mart',lat:-45.012389,lon:168.743024,type:'break',time:'14:55–15:05',description:'한인·아시아 식재료 · 선택 · 09:00–20:00',query:'Kim’s Mart 19 Grant Road Queenstown',required:false,official:'https://kims.co.nz/'},
    {...stay,time:'15:25–16:00'},
    {name:'Skyline Queenstown',lat:-45.0295,lon:168.6562,type:'sight',time:'16:20–19:10',description:'곤돌라+루지 6회 · NZ$318/3명 · 미예약 · 숙소에서 도보',query:'Skyline Queenstown',required:true,travelMode:'walking',official:'https://queenstown.skyline.co.nz/book-now/'},
    {...lake,time:'20:20–21:15',travelMode:'walking'}
  ];
  today.sources=[...(today.sources||[]),...weatherSources,{label:'Jones Family Fruit Stall 공식 주소',url:'https://suncrestorchard.co.nz/contact-us/'},{label:'PAK’nSAVE Queenstown 공식 영업시간·주소',url:'https://www.paknsave.co.nz/south-island/otago-and-southland/queenstown'},{label:'Kim’s Mart 공식 영업시간·주소',url:'https://kims.co.nz/'}];
  Object.assign(tomorrow,{
    subtitle:'오전 글레노키 · 오후 비 예보 대응',am:'08:30~12:30 기상·도로 양호 시 글레노키 왕복, 비가 빠르면 시내로 전환.',
    pm:'시내 점심, 장보기와 실내 관광. 오늘 취소된 Skyline은 오전에만 날씨·운영·예약 가능 시 대체.',
    eve:'테아나우 이동 준비 및 캠핑장 휴식.',
    highlights:['글레노키 호숫길(기상 조건부)','퀸즈타운 시내','장보기·휴식'],rainPlan:'18일 3~15°C 오후 비. 글레노키 도로 사정 확인; 소나기·강풍이 심하면 운행하지 않고 시내 실내 식사·쇼핑으로 전환.',
    timeline:[
      row('07:30–08:30','아침·도로 및 기상 확인','글레노키 도로·강수 확인. 17일 Skyline을 못 탔다면 오전 운영·좌석 확인 후 글레노키 대신 선택.','계획','','new-weather-check'),
      row('08:30–12:30','글레노키 왕복 드라이브','비 오기 전 포장도로 왕복. 부두·보트셰드 및 짧은 석호 산책. 미허용 비포장도로 금지.','계획','Glenorchy Wharf',6),
      row('12:30–13:30','퀸즈타운 시내 점심','시내 식사 후 캠핑장 또는 쇼핑.','계획','Queenstown town centre',5),
      row('13:30–16:30','실내 관광·장보기','비가 오면 카페·쇼핑·보충 장보기. 금요일 마켓 미운영 또는 비가 강하면 생략.','계획','Queenstown town centre',0),
      row('16:30 이후','호숫가 저녁과 장보기','다음 날 테아나우 이동 준비.','계획','Queenstown Holiday Park Creeksyde',7)
    ]
  });
  tomorrow.summary=tomorrow.am+' '+tomorrow.pm;
  tomorrow.mapPoints=tomorrow.mapPoints.filter(p=>p.name!=='Skyline Queenstown');
  tomorrow.sources=[...(tomorrow.sources||[]),...weatherSources];
  // Move the existing tour rather than duplicating it or counting it as a real payment.
  const glen=data.attractions?.find(a=>a.id==='glenorchy-choice');
  if(glen){
    const tour=glen.optionalTours?.find(t=>t.name==='Gondola + 6 Luge Rides');
    if(tour){
      glen.optionalTours=glen.optionalTours.filter(t=>t!==tour);
      data.attractions.push({id:'skyline-17-weather',dates:[today.id],region:'Queenstown',title:'Skyline 곤돌라·루지 6회',summary:today.pm,highlights:[],optionalTours:[{...tour,when:'12/17 16:20–19:10 · 첫 루지 17:00 전후 권장',duration:'약 2시간 50분',note:'성인 NZ$106 × 3 = NZ$318 · 미예약 · 실결제 후 경비 직접 추가'}],sources:weatherSources});
    }
    glen.title='오전 글레노키 · 오후 날씨 대응';glen.summary=tomorrow.summary;
  }
  for(const a of data.attractions||[]){
    if(a.id==='recommendation-kawarau-bungy'){a.summary='오늘 Skyline 우선. 별도 시간 확보 및 안전·기상 조건 충족 시에만 번지 선택.';for(const t of a.optionalTours||[])t.when='Skyline과 겹치지 않는 별도 시간 · 기상·예약 확인';}
    else if(a.dates?.includes(today.id)&&/곤돌라·루지는 12\/18 오전 추천/.test(a.summary||''))a.summary=today.pm;
  }
  return data;
}


// 21 December: user-selected Frankton shopping / Arrowtown / Kawarau / Wanaka itinerary.
// Keep reservation and ledger data unchanged: this is a planned route, not a booking.
export function applyWanakaTransitPlan(data) {
  const d=data.days?.find(x=>x.id==='2026-12-21');
  if(!d)return data;
  Object.assign(d,{
  "title": "테아나우 → 프랭크턴 → 애로우타운 → 카와라우 다리 → 와나카",
  "region": "테아나우 → 프랭크턴 → 애로우타운 → 와나카",
  "drive": "약 282km · 일반차 3시간 36분 / 캠퍼밴 4–4.5시간 + 관광",
  "km": 282,
  "subtitle": "공항 인근 한인마트·고기 장보기 후 금광 마을과 번지 다리",
  "summary": "테아나우 출발 → 프랭크턴 Kim’s Mart·PAK’nSAVE·Liquorland → 애로우타운 → 카와라우 다리 → 크롬웰(SH6) → Hampshire Holiday Parks Wānaka. 시간은 추천 계획이며 예약 완료를 뜻하지 않습니다.",
  "am": "08:30 테아나우 출발, SH94·SH97·SH6 경유 프랭크턴 장보기.",
  "pm": "애로우타운 점심·산책, 카와라우 다리 무료 번지 관람 후 SH6 크롬웰 경유.",
  "eve": "17:30–18:00 Hampshire Holiday Parks Wānaka 도착 목표, 체크인·전원 연결·저녁.",
  "pace": "이동·쇼핑·관광 · 약 282km",
  "highlights": [
    "Kim’s Mart 한인 식재료",
    "PAK’nSAVE·Liquorland 장보기",
    "애로우타운 역사 거리",
    "카와라우 43m 번지 다리 관람",
    "Hampshire Holiday Parks 숙박 예정"
  ],
  "tips": "크라운레인지 로드/Cardrona Valley Road는 Maui 제한도로이므로 SH6 크롬웰 경유. 출발 전 NZTA 도로상황 확인. 소주는 주류점 재고 확인. 큰 캠퍼밴 주차·냉장 유지.",
  "rainPlan": "쇼핑과 점심 우선, 비·강풍이면 애로우타운 산책 및 번지 관람 축소. SH6 도로 상태 확인 후 늦지 않게 캠핑장으로 이동.",
  "tomorrow": "와나카 자전거 코스 및 리폰 와이너리 관광은 기존 12/22 가이드 참고. 장보기는 남은 재료만 보충.",
  "status": "planning",
  "timelineLabel": "검증한 영업장·주소와 추천 시각. 소주 재고·숙박 예약·실제 교통은 미확인.",
  "primary": {
    "name": "애로우타운 구시가지",
    "lat": -44.939453,
    "lon": 168.83261
  },
  "mapPoints": [
    {
      "name": "테아나우 Lakeview Holiday Park",
      "lat": -45.42601623,
      "lon": 167.71879078,
      "type": "transfer",
      "time": "08:30",
      "description": "체크아웃 후 출발 · SH94→SH97→SH6, Kingston·Frankton 방향",
      "query": "Te Anau Lakeview Holiday Park 테아나우",
      "required": true
    },
    {
      "name": "Kim’s Mart",
      "lat": -45.012389,
      "lon": 168.743024,
      "type": "break",
      "time": "11:00–11:30",
      "description": "한인 식재료 · B03, 19 Grant Road · 09:00–20:00",
      "query": "Kim’s Mart 19 Grant Road Frankton Queenstown",
      "required": true,
      "official": "https://www.kims.co.nz/"
    },
    {
      "name": "PAK’nSAVE Queenstown",
      "lat": -45.01091,
      "lon": 168.74916,
      "type": "break",
      "time": "11:35–12:30",
      "description": "고기·야채·와인 등 · 302 Hawthorne Drive · 07:00–22:00",
      "query": "PAK'nSAVE Queenstown 302 Hawthorne Drive Frankton",
      "required": true,
      "official": "https://www.paknsave.co.nz/south-island/otago-and-southland/queenstown"
    },
    {
      "name": "Liquorland Frankton",
      "lat": -45.009817,
      "lon": 168.74583,
      "type": "break",
      "time": "12:35–12:55",
      "description": "소주 구매 후보 · 317 Hawthorne Drive · 09:00–22:00 · 지점 재고 미확인",
      "query": "Liquorland Frankton 317 Hawthorne Drive Queenstown",
      "required": true,
      "official": "https://www.liquorland.co.nz/store-locations/liquorland-kamo"
    },
    {
      "name": "애로우타운 구시가지",
      "lat": -44.939453,
      "lon": 168.83261,
      "type": "sight",
      "time": "13:15–14:30",
      "description": "Buckingham Street · 점심·역사 거리 산책. 대형차 주차장 표지 확인",
      "query": "Buckingham Street Arrowtown",
      "required": true,
      "official": "https://arrowtown.com/plan-your-visit/arriving-getting-around"
    },
    {
      "name": "카와라우 다리 · 번지센터",
      "lat": -45.00945251,
      "lon": 168.9001635,
      "type": "sight",
      "time": "14:50–15:40",
      "description": "43m 번지 관람 무료, 캠퍼밴 무료주차. 실제 점프는 별도 예약",
      "query": "Kawarau Bungy Centre Gibbston Valley",
      "required": true,
      "official": "https://www.bungy.co.nz/queenstown/kawarau-bungy-centre/"
    },
    {
      "name": "크롬웰 경유",
      "lat": -45.03704,
      "lon": 169.19724,
      "type": "transfer",
      "time": "16:30 전후",
      "description": "SH6 유지 · Crown Range/Cardrona Valley Road 진입 금지",
      "query": "Cromwell Otago",
      "required": true
    },
    {
      "name": "Hampshire Holiday Parks – Wānaka",
      "lat": -44.701386,
      "lon": 169.128355,
      "type": "stay",
      "time": "17:30–18:00",
      "description": "212 Brownston Street · 숙박 계획, 예약 여부·공실 별도 확인 · 리셉션 08:00–20:00",
      "query": "Hampshire Holiday Parks Wanaka 212 Brownston Street",
      "required": true,
      "official": "https://hampshireholidayparks.co.nz/wanaka/contact",
      "campKey": "s21"
    }
  ],
  "timeline": [
    {
      "time": "07:30–08:30",
      "title": "조식·캠퍼밴 정리",
      "detail": "전원·수도 분리, 가스 잠금, 짐 고정, 청수·오수 확인. 필요한 식재료 잔량과 냉장고 온도 확인.",
      "kind": "계획",
      "recordKey": "dec21-prep"
    },
    {
      "time": "08:30",
      "title": "테아나우 출발",
      "detail": "체크아웃 후 출발 · SH94→SH97→SH6, Kingston·Frankton 방향 · 일반차 지도 예상 166km/약 2시간, 캠퍼밴 휴식 포함 약 2.5시간 잡음.",
      "kind": "계획",
      "query": "Te Anau Lakeview Holiday Park 테아나우",
      "recordKey": "dec21-stop-0"
    },
    {
      "time": "11:00–11:30",
      "title": "Kim’s Mart 한인 식재료",
      "detail": "김치·라면·쌈장·고추장·마늘·파 등 부족분만 보충. 소주는 별도 주류점에서 확인.",
      "kind": "계획",
      "query": "Kim’s Mart 19 Grant Road Frankton Queenstown",
      "recordKey": "dec21-stop-1"
    },
    {
      "time": "11:35–12:30",
      "title": "PAK’nSAVE 고기·식재료 장보기",
      "detail": "소고기 스테이크·양갈비·돼지고기, 쌈채소·버섯·양파·계란·와인·물 등 남은 일정에 맞춰 구매. 냉장품은 즉시 차량 냉장고에 보관.",
      "kind": "계획",
      "query": "PAK'nSAVE Queenstown 302 Hawthorne Drive Frankton",
      "recordKey": "dec21-stop-2"
    },
    {
      "time": "12:35–12:55",
      "title": "Liquorland 소주 구매",
      "detail": "전화 +64 3 442 3300. 진로 소주 취급 체인이나 Frankton 지점의 현재 재고·가격은 미확인.",
      "kind": "계획",
      "query": "Liquorland Frankton 317 Hawthorne Drive Queenstown",
      "recordKey": "dec21-stop-3"
    },
    {
      "time": "13:15–14:30",
      "title": "애로우타운 점심·구시가지",
      "detail": "Lake Hayes 경유. Buckingham Street 역사 거리·구 금광 마을 분위기, 점심 포함. 큰 캠퍼밴은 지정 주차구역을 이용.",
      "kind": "계획",
      "query": "Buckingham Street Arrowtown",
      "recordKey": "dec21-stop-4"
    },
    {
      "time": "14:50–15:40",
      "title": "카와라우 다리 번지점프 관람",
      "detail": "세계 상업 번지의 상징적 장소. 관람 무료, 캠퍼밴 무료 주차. 체험 예약은 하지 않은 계획.",
      "kind": "계획",
      "query": "Kawarau Bungy Centre Gibbston Valley",
      "recordKey": "dec21-stop-5"
    },
    {
      "time": "16:30 전후",
      "title": "크롬웰 경유 · 와나카 이동",
      "detail": "SH6 카와라우 협곡→Cromwell→SH6 Wānaka. 크라운레인지 및 Cardrona Valley Road 진입 금지.",
      "kind": "계획",
      "query": "Cromwell Otago",
      "recordKey": "dec21-stop-6"
    },
    {
      "time": "17:30–18:00",
      "title": "Hampshire 캠핑장 체크인",
      "detail": "숙박 예정지(예약 완료·결제 미확인). 전원 사이트·차량 길이·성인 3명 수용 확인. 전원 연결과 냉장 상태 점검.",
      "kind": "숙박 예정",
      "query": "Hampshire Holiday Parks Wanaka 212 Brownston Street",
      "recordKey": "dec21-stop-7"
    },
    {
      "time": "18:30 이후",
      "title": "캠핑장 저녁·휴식",
      "detail": "장 본 식재료로 저녁 취사, 충전·샤워. 호숫가 산책은 도착 시간·날씨에 따라 선택.",
      "kind": "계획",
      "recordKey": "dec21-dinner"
    }
  ],
  "meals": {
    "breakfast": "캠퍼밴 조식",
    "lunch": "애로우타운",
    "dinner": "와나카 캠핑장 취사 · 구입한 고기 등"
  },
  "sources": [
    {
      "label": "Kim’s Mart 공식 주소·운영시간",
      "url": "https://www.kims.co.nz/"
    },
    {
      "label": "PAK’nSAVE Queenstown 공식 주소·운영시간",
      "url": "https://www.paknsave.co.nz/south-island/otago-and-southland/queenstown"
    },
    {
      "label": "Liquorland 매장 목록",
      "url": "https://www.liquorland.co.nz/store-locations/liquorland-kamo"
    },
    {
      "label": "Liquorland 진로 소주 상품 · 지점 재고 문의",
      "url": "https://www.liquorland.co.nz/jinro-24-plain-soju-700ml-795652200679"
    },
    {
      "label": "애로우타운 공식 교통 안내",
      "url": "https://arrowtown.com/plan-your-visit/arriving-getting-around"
    },
    {
      "label": "카와라우 번지센터 공식 안내 · 무료 관람·캠퍼밴 주차",
      "url": "https://www.bungy.co.nz/queenstown/kawarau-bungy-centre/"
    },
    {
      "label": "Hampshire Wānaka 공식 위치·리셉션",
      "url": "https://hampshireholidayparks.co.nz/wanaka/contact"
    },
    {
      "label": "Maui 차량 제한도로",
      "url": "https://www.maui-rentals.com/faqs/support/solutions/articles/5000627178-are-there-restrictions-on-where-we-can-drive-the-campervan-in-new-zealand-"
    },
    {
      "label": "NZTA 도로 상황",
      "url": "https://www.journeys.nzta.govt.nz/journey-planner"
    }
  ],
  "sleep": "Hampshire Holiday Parks – Wānaka"
});
  const stayGroup=data.campGroups?.find(g=>g.key==='wanaka');
  if(stayGroup){stayGroup.rankingNote='12/21 숙박 예정지는 Hampshire Holiday Parks – Wānaka (212 Brownston Street)입니다. 예약 완료 여부는 미확인입니다. 다른 후보는 비교용으로 유지합니다.';}
  const next=data.days?.find(x=>x.id==='2026-12-22');
  if(next){next.timeline?.forEach(row=>{if(row.title==='내일 이동 대비 장보기·정리')row.detail='12/21 프랭크턴에서 산 식재료 잔량을 확인하고 부족한 것만 보충합니다. 하스트패스 출발 전 연료·물·배터리·기피제를 확인합니다.';});}
  const arrival=data.attractions?.find(x=>x.id==='wanaka-arrival');
  if(arrival){arrival.title='애로우타운 역사 거리 · 카와라우 번지 다리 · 와나카';arrival.summary=d.summary;arrival.highlights=[{name:'애로우타운 Buckingham Street',whatToDo:'역사적인 금광 마을 거리 산책, 점심과 사진.',duration:'약 75분'},{name:'Kawarau Bungy Centre',whatToDo:'43m 번지점프를 전망대에서 무료 관람. 캠퍼밴 무료 주차. 실제 체험은 예약·비용 별도.',duration:'약 50분'}];arrival.optionalTours=(arrival.optionalTours||[]).map(t=>({...t,when:'도착 후 시간·날씨가 허용할 때만; 12/22 대안'}));}
  const bungy=data.attractions?.find(x=>x.id==='recommendation-kawarau-bungy');
  if(bungy){bungy.dates=[...new Set([...(bungy.dates||[]),d.id])];bungy.summary='12/21 카와라우 다리와 43m 번지 무료 관람 예정. 실제 번지 체험은 별도 예약 및 건강·기상 조건 확인.';for(const t of bungy.optionalTours||[])t.when='12/21 14:50–15:40 무료 관람 예정 · 실제 점프는 별도 예약 시만';}
  return data;
}
