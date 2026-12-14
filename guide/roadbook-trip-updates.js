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
