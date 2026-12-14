// Updated 2026-12-06. Planning quantities and estimated prices are not confirmed purchases or import permits.
export const prepData = {
  "meta": {
    "people": 3,
    "nights": 14,
    "cookBreakfasts": 14,
    "cookLunches": 9,
    "cookDinners": 14,
    "riceKg": 5,
    "groupMeals": 37,
    "fx": {
      "rate": 710,
      "date": "2026-12-06 사용자 지정",
      "sourceId": ""
    },
    "checkedAt": "2026-12-06",
    "budget": {
      "min": 650,
      "max": 850,
      "householdMin": 25,
      "householdMax": 45,
      "carryKrwMin": 30000,
      "carryKrwMax": 50000
    },
    "budgetNote": "3인 14박, 추천 취사 37끼(외식·투어 식사 별도). 이전 식재료 예산 범위는 참고치이며 새 식단에 대한 확정 견적은 아님. 밀포드 점심은 동행2명의 포함 여부 확인 필요. 외식·주류·카페·LPG·세탁·수수료 제외. 한국 준비품은 검역 후 실제 보유량만 차감. 주방세제·세탁세제 등 소모품 별도; 추가 품목 반영 후 실구매 합계는 달라질 수 있습니다.",
    "mealAssumption": "성인 3인 추천 배치. 12/15 첫날 점심, 12/18 퍼그버거, 12/20 밀포드 점심(바우처 성인 1명 확인, 동행2명 별도 확인), 이동일 현지식은 유지. 잔치국수는 최종 요청인 점심 2회 적용. 된장국+계란후라이 3끼는 각각 건조블럭 5개를 사용하는 안으로 배치. 12/15 저녁은 소고기 구이로 변경. 김치는 보유분을 전제로 하지 않고 현지 구매. 황태채는 현지 구매하되 제품 보관 조건을 지키고 불가하면 다른 국으로 대체하세요.",
    "priceNote": "2026/12/5 조회한 온라인 표본 20개입니다. 원문 수집 시점은 당일~3개월 전으로 서로 달라 행마다 표시했습니다. 방문일 확정가·도시 평균가가 아닙니다. 된장·김치·고춧가루는 양국 동일 조건 비교가 부족하여 20개 비교행에 넣지 않았습니다.",
    "mealPlanUpdated": "2026-12-14",
    "shoppingUpdated": "2026-12-14"
  },
  "packingGroups": [
    {
      "id": "documents",
      "title": "여권·입국·예약 서류",
      "scope": "개인 서류는 각자, 예약 자료는 공용으로도 보관",
      "items": [
        {
          "id": "passport",
          "name": "여권 원본·사본",
          "quantity": "각 1개 · 총 3개",
          "note": "여권의 영문 이름·여권번호와 항공권·NZeTA가 일치하는지 확인. 뉴질랜드 출국 예정일 이후 3개월 이상 유효한 여권 기준 확인.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": [
            "nzeta"
          ]
        },
        {
          "id": "nzeta",
          "name": "NZeTA 승인 확인",
          "quantity": "각자 1건 · 총 3건",
          "note": "신청 완료와 승인 완료를 구분. 승인 화면을 오프라인 저장하고 여권을 재발급했다면 연결 정보를 다시 확인.",
          "where": "출국 전",
          "priority": "필수",
          "sourceIds": [
            "nzeta"
          ]
        },
        {
          "id": "nztd",
          "name": "뉴질랜드 입국 신고 NZTD",
          "quantity": "각자 1건 · 총 3건",
          "note": "NZeTA와 별개이며 무료. 경유지에서 짐을 찾아 공항 밖으로 나가면 NZ행 마지막 구간 출발 24시간 전부터 제출하는 기준을 적용.",
          "where": "출발 전 작성",
          "priority": "필수",
          "sourceIds": [
            "nztd"
          ]
        },
        {
          "id": "flights",
          "name": "왕복 항공권·경유 호텔",
          "quantity": "공용 PDF 1세트",
          "note": "중국 경유 시 수하물 최종 도착지가 CHC인지, 광저우에서 짐을 찾는지 항공사에 확인. 복귀 항공권·NZ 첫 숙소 주소도 오프라인 보관.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": [
            "nzeta",
            "nztd"
          ]
        },
        {
          "id": "licences",
          "name": "운전면허 원본·영문 번역/국제면허",
          "quantity": "실제 운전자마다 1세트",
          "note": "한국 면허만 들고 가지 말고 렌터카가 인정하는 영문 면허 증빙과 운전자 등록 조건을 예약 약관에서 확인. 국제면허는 원 면허와 함께 준비.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "maui",
          "name": "캠퍼밴 예약·보장 내역",
          "quantity": "공용 1세트",
          "note": "차량 인수·반납 시간, 추가 운전자, 보증금 카드, 긴급 연락처, 고장 접수 방법을 함께 저장.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": [
            "current_trip"
          ]
        },
        {
          "id": "vouchers",
          "name": "숙소·투어 바우처",
          "quantity": "공용 오프라인 폴더",
          "note": "12/20 투어 출발 장소·시각과 점심 포함 여부를 바우처로 재확인. 새 앱 서류함에서 원본 열기.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": [
            "current_trip"
          ]
        },
        {
          "id": "insurance",
          "name": "여행보험 증서·연락처",
          "quantity": "각자 1세트",
          "note": "보험사 해외 긴급 연락처와 계약 범위를 PDF로 저장.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "money",
          "name": "해외 결제 카드·비상 현금",
          "quantity": "카드 각 1–2개 + 공용 소액",
          "note": "한 지갑에 모든 카드와 현금을 몰아넣지 않기. 캠핑장·세탁기 결제 수단은 현장에서 확인.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "foodlist",
          "name": "실제 식품 목록·성분 사진",
          "quantity": "공용 목록 1개",
          "note": "영문 이름·중량·개수·제조국을 실제 짐대로 적기. 해물라면도 육류 성분을 누락하지 않기.",
          "where": "포장 직전",
          "priority": "필수",
          "sourceIds": [
            "mpi_declare"
          ]
        }
      ]
    },
    {
      "id": "clothing",
      "title": "옷·신발·세탁",
      "scope": "1인 기준으로 표시 · 중간 세탁을 전제로 준비",
      "items": [
        {
          "id": "tops",
          "name": "반팔·얇은 긴팔",
          "quantity": "각 4–5벌",
          "note": "한여름 일정이라도 호수·산·비 오는 날을 고려해 겹쳐 입을 옷을 섞기.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "fleece",
          "name": "플리스·보온 중간옷",
          "quantity": "각 1벌",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "puffer",
          "name": "가벼운 보온 재킷",
          "quantity": "각 1벌",
          "note": "밤 캠핑과 이른 아침 이동, 고지대 산책에 사용.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "raincoat",
          "name": "방수 재킷·바람막이",
          "quantity": "각 1벌",
          "note": "밀포드 갑판과 서해안 비에 대비. 우산만으로 대체하지 않기.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "pants",
          "name": "편한 긴바지",
          "quantity": "각 2벌",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "shorts",
          "name": "반바지",
          "quantity": "각 1벌",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "underwear",
          "name": "속옷·양말",
          "quantity": "각 6–7세트",
          "note": "5–6일 간격 세탁 계획. 걷는 날에는 여분 양말을 작은 가방에 넣기.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "sleepwear",
          "name": "잠옷·실내복",
          "quantity": "각 1세트",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "swimwear",
          "name": "수영복",
          "quantity": "각 1벌",
          "note": "온천·수영장을 이용할 경우에만 준비.",
          "where": "한국 준비",
          "priority": "선택",
          "sourceIds": []
        },
        {
          "id": "shoes",
          "name": "걷기 편한 신발·하이킹화",
          "quantity": "각 1켤레",
          "note": "사용한 신발의 밑창·틈새에 낀 흙과 씨앗을 씻고 완전히 건조. 사용한 야외장비로 신고.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": [
            "mpi_declare"
          ]
        },
        {
          "id": "sandals",
          "name": "샤워용 샌들·슬리퍼",
          "quantity": "각 1켤레",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "hat",
          "name": "햇빛 가리는 모자·선글라스",
          "quantity": "각 1개씩",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "buff",
          "name": "목 가리개·얇은 장갑",
          "quantity": "각 1개",
          "note": "바람이 강한 날과 새벽 별 관찰을 할 경우.",
          "where": "한국 준비",
          "priority": "선택",
          "sourceIds": []
        },
        {
          "id": "laundrybag",
          "name": "세탁망·빨랫감 가방",
          "quantity": "공용 2–3개",
          "note": "작은 세탁세제는 현지 구매. 캠핑장 세탁·건조기 비용은 식비와 별도.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        }
      ]
    },
    {
      "id": "outdoors",
      "title": "하루 관광·트레킹·밀포드",
      "scope": "개인 데이팩 3개에 필요한 것만",
      "items": [
        {
          "id": "daypack",
          "name": "작은 배낭·방수 커버",
          "quantity": "각 1개",
          "note": "방수 커버 또는 내부 방수 주머니로 카메라·옷 보호.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "bottle",
          "name": "재사용 물병",
          "quantity": "각 750mL–1L 1개",
          "note": "실제 걷는 거리와 날씨에 따라 추가 물 준비. 물은 음용 가능하다고 확인된 곳에서 보충.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "sunscreen",
          "name": "선크림·립밤",
          "quantity": "공용 2개 + 개인용",
          "note": "야외 활동용으로 준비하고 사용법에 맞춰 사용.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "repellent",
          "name": "벌레 기피제",
          "quantity": "공용 1–2개",
          "note": "서해안·밀포드에서 사용할 수 있도록 현지에서 제품 표시 확인 후 구매 가능.",
          "where": "한국 또는 현지",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "lamp",
          "name": "헤드램프·손전등",
          "quantity": "각 1개",
          "note": "Lake McGregor 첫날과 야간 화장실 이동용. 여분 충전 확인.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "drybag",
          "name": "방수 파우치·드라이백",
          "quantity": "공용 2개",
          "note": "밀포드 물보라·비 속에서 휴대폰과 여벌 옷 보호.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "lunchbox",
          "name": "휴대용 음식통",
          "quantity": "공용 2–3개",
          "note": "샌드위치·간식용. 냉장 식품을 오래 상온에 두지 않기.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": [
            "mpi_food_safety"
          ]
        },
        {
          "id": "snackbag",
          "name": "하루 간식·휴지·쓰레기봉투",
          "quantity": "매일 3인분",
          "note": "식품은 뉴질랜드 현지 구매분 또는 신고를 마친 반입품에서 준비.",
          "where": "현지 매일 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "offline",
          "name": "오프라인 지도·일정·예약 저장",
          "quantity": "각 휴대폰",
          "note": "이동 전날 다음 구간을 저장. 통신이 되는 동안 영업시간·도로·날씨를 확인.",
          "where": "출발 전·매일",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "milford-day",
          "name": "12/20 밀포드 당일 가방",
          "quantity": "3인 공용 점검",
          "note": "방수 겉옷·보온 옷·물·기기 방수. 확인된 바우처는 성인1명의 피크닉 점심 포함. 동행2명의 같은 조건 예약을 확인한 뒤 점심 재료를 차감. 샌드위치 선택은 전날 현지15시까지 운영사 안내에 따르기.",
          "where": "12/19 저녁",
          "priority": "필수",
          "sourceIds": [
            "current_trip"
          ]
        }
      ]
    },
    {
      "id": "electronics",
      "title": "통신·충전·사진",
      "scope": "휴대폰 3대 + 사진 기기 보유분 기준",
      "items": [
        {
          "id": "esim",
          "name": "뉴질랜드 데이터·로밍",
          "quantity": "각자 필요분",
          "note": "개통일·데이터 용량·테더링 가능 여부 확인. 중국 경유 중 사용할 통신도 따로 확인.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "adapter",
          "name": "뉴질랜드용 I형 어댑터",
          "quantity": "공용 2–3개",
          "note": "연결할 충전기의 입력 전압과 접지 유무 확인. 큰 전열기 사용 계획은 차량 설명서 기준.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "usb-car",
          "name": "차량용 USB 충전기",
          "quantity": "공용 1개",
          "note": "실제 차량 포트와 전압을 인수 때 확인. 이동 중 충전 가능한 소형 기기 중심.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "cables",
          "name": "충전 케이블",
          "quantity": "각자 1–2개",
          "note": "USB-C·라이트닝·카메라 등 실제 규격대로.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "powerbank",
          "name": "보조배터리",
          "quantity": "각 1개",
          "note": "기내·위탁 및 중국 환승 조건은 이용 항공사 최신 규정과 실제 배터리 표시로 확인. 표기가 지워진 제품은 제외.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "camera",
          "name": "카메라·배터리·메모리",
          "quantity": "보유 기기별",
          "note": "메모리 여유 공간·충전기를 확인. 사진은 매일 복사하고 원본을 지우기 전 열리는지 확인.",
          "where": "한국 준비",
          "priority": "선택",
          "sourceIds": []
        },
        {
          "id": "tripod",
          "name": "작은 삼각대·거치대",
          "quantity": "공용 1개",
          "note": "별 사진·단체 사진용. 무거운 장비는 사용 계획이 있을 때만.",
          "where": "한국 준비",
          "priority": "선택",
          "sourceIds": []
        },
        {
          "id": "photo-backup",
          "name": "사진 백업 공간",
          "quantity": "공용 1곳 이상",
          "note": "하루 여행일지에 올릴 사진과 보관할 원본을 구분. 공개 게시 전 얼굴·문서 노출을 확인.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        }
      ]
    },
    {
      "id": "wash",
      "title": "세면·개인 물품",
      "scope": "개인별 필요한 양 + 공용 소모품",
      "items": [
        {
          "id": "toothbrush",
          "name": "칫솔·치약",
          "quantity": "칫솔 3개 + 치약 1–2개",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "shampoo",
          "name": "샴푸·보디워시",
          "quantity": "공용 소용량 각 1개",
          "note": "항공 보안 액체 규정에 맞게 위탁/기내를 구분.",
          "where": "한국 또는 현지",
          "priority": "권장",
          "sourceIds": [
            "csair_liquids"
          ]
        },
        {
          "id": "skincare",
          "name": "개인 화장품·보습제",
          "quantity": "각자 소량",
          "note": "",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "towel",
          "name": "속건 수건",
          "quantity": "각 1개",
          "note": "Maui 기본 수건 제공 목록을 확인하고 개인용은 필요할 때만 추가.",
          "where": "한국 준비",
          "priority": "선택",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "personal-meds",
          "name": "평소 복용약·처방 증빙",
          "quantity": "체류 기간 + 여유분",
          "note": "원포장·처방/의사 증빙을 준비하고 약물별 입국 조건을 확인. 서로의 약을 공유하지 않기.",
          "where": "한국 준비",
          "priority": "필수",
          "sourceIds": []
        },
        {
          "id": "firstaid",
          "name": "개인 구급 소모품",
          "quantity": "공용 1세트",
          "note": "밴드·물집 패드·거즈 등 평소 쓰는 품목. 차량 구급함은 사용 시 과금될 수 있어 인수 때 확인.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "glasses",
          "name": "안경·렌즈·세척액",
          "quantity": "개인 필요분",
          "note": "예비 안경이 있으면 장거리 운전자부터 준비.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "earplugs",
          "name": "귀마개·수면 안대",
          "quantity": "각 1개",
          "note": "장거리 항공편·공동 캠핑장용.",
          "where": "한국 준비",
          "priority": "선택",
          "sourceIds": []
        },
        {
          "id": "tissues",
          "name": "휴지·물티슈",
          "quantity": "첫 구매 각 1팩",
          "note": "변기에 넣어도 된다고 표시된 종이 외에는 차량 변기에 버리지 않기. 차량 매뉴얼 우선.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        }
      ]
    },
    {
      "id": "kitchen",
      "title": "한국 준비 · 주방용품",
      "scope": "차량 기본 제공품부터 확인하고 빠진 것만",
      "items": [
        {
          "id": "chopsticks",
          "name": "젓가락",
          "quantity": "3쌍",
          "note": "원하는 경우 개인 수저도 추가. 사용한 물품은 깨끗이 세척.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "scissors",
          "name": "주방 가위",
          "quantity": "공용 1개",
          "note": "차량에 없을 때만. 항공 위탁수하물 기준 확인.",
          "where": "한국 또는 현지",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "ziplocs",
          "name": "지퍼백·집게",
          "quantity": "지퍼백 10–15장 + 집게 4개",
          "note": "현지에서 구입·개봉한 식품 보관용. 한국 반입품은 성분표 없는 지퍼백으로 옮겨 담지 않기.",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "coolbag",
          "name": "보냉백·아이스팩",
          "quantity": "공용 1세트",
          "note": "마트 냉장품은 마지막에 담아 차량까지 냉장 상태 유지. 첫 2박은 냉장 온도가 확인될 때만 첫 저녁 고기와 최소 우유·계란 구매. 보냉백·얼음만으로 48시간 보관을 보장하지 않고 온도로 확인.",
          "where": "한국 또는 현지",
          "priority": "권장",
          "sourceIds": [
            "mpi_food_safety"
          ]
        },
        {
          "id": "meat-tongs",
          "name": "고기 집게",
          "quantity": "1개",
          "note": "차량 제공품과 중복 구매하지 않기",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "gloves",
          "name": "위생장갑·고무장갑",
          "quantity": "30매·1세트",
          "note": "차량 제공품과 중복 구매하지 않기",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "cloth",
          "name": "행주",
          "quantity": "2–3개",
          "note": "차량 제공품과 중복 구매하지 않기",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "containers",
          "name": "밀폐용기",
          "quantity": "2–3개",
          "note": "차량 제공품과 중복 구매하지 않기",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "spice-box",
          "name": "소형 양념통",
          "quantity": "필요시",
          "note": "차량 제공품과 중복 구매하지 않기",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "sponge",
          "name": "수세미",
          "quantity": "2개",
          "note": "차량 제공품과 중복 구매하지 않기",
          "where": "한국 준비",
          "priority": "권장",
          "sourceIds": []
        }
      ]
    },
    {
      "id": "carry-food",
      "title": "한국 구매 · 식품 (검역 확인 후)",
      "scope": "성인 3명, 전체 여행 19일 기준 후보량. 기존 14박 취사 계획과 별도이며 중복 구매 금지.",
      "items": [
        {
          "id": "gochujang",
          "name": "일반 고추장",
          "quantity": "300–500g",
          "note": "육류볶음·꿀 혼합 제품을 일반 고추장과 구분. 공장 원포장 소형 제품 우선.",
          "where": "현지 구매 권장",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "soy",
          "name": "일반 간장",
          "quantity": "250–500mL",
          "note": "육수 섞인 쯔유와 구분. 누수 방지 포장, 100mL 초과 용기는 위탁 준비.",
          "where": "현지 구매 권장",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026",
            "csair_liquids"
          ]
        },
        {
          "id": "chilli",
          "name": "고춧가루",
          "quantity": "200g",
          "note": "상업 건조·분쇄 제품. 여행 양은 대포장보다 작은 원포장.",
          "where": "한국 준비 후보",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "sesame-oil",
          "name": "참기름",
          "quantity": "100–160mL",
          "note": "한국이 반드시 크게 저렴한 품목은 아니다. 익숙한 맛·작은 포장의 편의를 보고 선택.",
          "where": "현지 구매 권장",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "gim",
          "name": "김·건미역",
          "quantity": "김 32봉",
          "note": "육류·꿀 등 추가 성분 없는 건조 완제품 우선.",
          "where": "한국 준비 후보",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "garlic-powder",
          "name": "마늘분말·후추",
          "quantity": "마늘 50g + 후추 30–50g",
          "note": "생마늘은 현지 구매. 분쇄된 원포장 소형 제품 우선.",
          "where": "한국 또는 현지",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "coffee",
          "name": "커피·차",
          "quantity": "커피 30–45회분 또는 현지 1병",
          "note": "블랙커피와 우유·꿀 혼합 제품을 구분. 필요 없는 중복 구매는 제외.",
          "where": "한국 또는 현지",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "plain-rice",
          "name": "흰 즉석밥 비상분",
          "quantity": "선택 3개",
          "note": "무게를 줄이려면 현지 구매로 대체. 밥솥·전자레인지 사용 가능 여부 확인.",
          "where": "한국 또는 현지",
          "priority": "선택",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "ramen-labels",
          "name": "라면 제품·함량 확인",
          "quantity": "최대 30봉 후보",
          "note": "너구리 얼큰한맛은 쇠고기, 오징어짬뽕은 돼지·쇠고기 함유. 현재 제조사 라벨만으로 육류 함량 조건 충족을 확인할 수 없어 현지 구매 예산에 포함. 반입 조건 미확인 시 한국 구매하지 말고 현지 구매.",
          "where": "제품 확인 후 결정",
          "priority": "필수",
          "sourceIds": [
            "neoguri_label",
            "ojingeo_label",
            "mpi_food_2026"
          ]
        },
        {
          "id": "no-fresh-food",
          "name": "생과일·생마늘·고기 등 제외 확인",
          "quantity": "출국·환승 때 1회",
          "note": "기내식에서 남긴 과일도 NZ 반입 전 처리. 스팸·햄·육포 등 돼지고기 제품은 한국에서 준비하지 않기.",
          "where": "짐 마감",
          "priority": "필수",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "doenjang",
          "name": "된장",
          "quantity": "500g",
          "note": "4,800원 예상; 모든 식품 신고",
          "where": "한국 구매 후보",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "ssamjang",
          "name": "쌈장",
          "quantity": "500g",
          "note": "4,500원 예상; 모든 식품 신고",
          "where": "한국 구매 후보",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "dry-soup",
          "name": "건조국",
          "quantity": "30인분",
          "note": "30,000원 예상. 육류·계란 등 성분 확인 전 반입 금지; 모든 식품 신고",
          "where": "한국 구매 후보",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "stock-coins",
          "name": "코인육수",
          "quantity": "30개",
          "note": "8,000원 예상. 육류 성분 및 반입 조건 확인; 모든 식품 신고",
          "where": "한국 구매 후보",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        },
        {
          "id": "curry",
          "name": "카레·짜장 분말",
          "quantity": "소포장",
          "note": "5,000원 예상. 육류 성분 확인; 모든 식품 신고",
          "where": "한국 구매 후보",
          "priority": "조건 확인",
          "sourceIds": [
            "mpi_food_2026"
          ]
        }
      ]
    },
    {
      "id": "nz-buy",
      "title": "뉴질랜드 현지 구매 · 첫날 및 추가 장보기",
      "scope": "환율 710원. 아래 가격은 예산용 추정치, 기존 가격 비교 탭의 출처 있는 표본과 구분.",
      "items": [
        {
          "id": "dish-liquid",
          "name": "주방세제",
          "quantity": "250–500mL 1병",
          "note": "인수 시 기본 제공량 확인 후 여분 구입.",
          "where": "인수 후 현지",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "paper-bags",
          "name": "키친타월",
          "quantity": "1–2롤",
          "note": "차량 쓰레기통 크기 확인 후 소량.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "foil",
          "name": "알루미늄 포일",
          "quantity": "1롤",
          "note": "두 가지 다 필요하지 않으면 지퍼백·통으로 대체.",
          "where": "현지 구매",
          "priority": "선택",
          "sourceIds": []
        },
        {
          "id": "nz-rice",
          "name": "쌀",
          "quantity": "5kg",
          "note": "$15.49; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-paste",
          "name": "고추장",
          "quantity": "200–300g",
          "note": "$9; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-soy",
          "name": "간장",
          "quantity": "500mL",
          "note": "$5; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-sesame",
          "name": "참기름",
          "quantity": "160mL",
          "note": "$9; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-oil",
          "name": "식용유",
          "quantity": "500mL 1병",
          "note": "$5; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-kimchi",
          "name": "배추김치",
          "quantity": "총 1.5kg 내외 · 첫 500g",
          "note": "보유 김치 없음으로 계획. 냉장 확인 시 15일 구매, 아니면 17일.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-tuna",
          "name": "참치캔",
          "quantity": "2–4캔",
          "note": "$18; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-season",
          "name": "소금",
          "quantity": "보유 확인 후 부족분",
          "note": "$7; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-water",
          "name": "생수",
          "quantity": "6–9L",
          "note": "$5; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-eggs",
          "name": "계란",
          "quantity": "첫 12개 (냉장 확인 후)",
          "note": "$9; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-bread",
          "name": "식빵",
          "quantity": "1봉",
          "note": "$3; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-meat",
          "name": "소고기 스테이크 (첫날)",
          "quantity": "800–900g",
          "note": "12/15 저녁 당일분. 냉장 확인 후 구매.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-veg",
          "name": "양파",
          "quantity": "첫 500g",
          "note": "$10; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-milk",
          "name": "우유",
          "quantity": "UHT 소포장 1L 또는 냉장 확인 후 소량",
          "note": "$4.50; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-snack",
          "name": "간식",
          "quantity": "첫 3일분",
          "note": "$15; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-refill",
          "name": "여행 중 신선식품·체리·살구",
          "quantity": "필요시",
          "note": "와나카·크롬웰·테아나우 등에서 보충; 첫 2박 냉장품 최소화",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-laundry",
          "name": "빨래 세제",
          "quantity": "2~4회분",
          "note": "세탁 시설 안내에 맞게.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-dish-sponge",
          "name": "수세미",
          "quantity": "1–2개",
          "note": "제공품 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-trash-bags",
          "name": "쓰레기봉투",
          "quantity": "1롤",
          "note": "제공량 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-cling-wrap",
          "name": "랩",
          "quantity": "1롤",
          "note": "선택",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-pollack",
          "name": "황태채",
          "quantity": "150–200g",
          "note": "보관 조건 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-garlic",
          "name": "마늘",
          "quantity": "1통",
          "note": "첫날 소고기 구이.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-potato",
          "name": "감자",
          "quantity": "500g부터",
          "note": "감자전.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-carrot",
          "name": "당근",
          "quantity": "2–3개",
          "note": "볶음밥·국.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-spring-onion",
          "name": "대파",
          "quantity": "1단",
          "note": "국·볶음밥.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-radish",
          "name": "무",
          "quantity": "1개",
          "note": "무국.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-mushrooms",
          "name": "버섯",
          "quantity": "첫 200–300g",
          "note": "소고기 구이.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-lettuce",
          "name": "쌈채소",
          "quantity": "1팩",
          "note": "고기 구이.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-sugar-extra",
          "name": "설탕",
          "quantity": "부족분만",
          "note": "한국 준비량 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-pepper-extra",
          "name": "후추",
          "quantity": "부족분만",
          "note": "한국 준비량 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-cereal",
          "name": "시리얼",
          "quantity": "600g",
          "note": "아침 3회.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-butter",
          "name": "버터",
          "quantity": "250g",
          "note": "프렌치토스트.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-jam",
          "name": "잼",
          "quantity": "선택 1병",
          "note": "프렌치토스트.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-thermometer",
          "name": "냉장고 온도계",
          "quantity": "1개",
          "note": "차량 제공품 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-toilet-paper",
          "name": "캠핑카용 화장지",
          "quantity": "4–6롤",
          "note": "차량 지정품 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-hand-soap",
          "name": "손 씻는 비누",
          "quantity": "1개",
          "note": "위생용.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        },
        {
          "id": "nz-toilet-treatment",
          "name": "카세트 화장실 약품",
          "quantity": "필요 시",
          "note": "지정 제품 확인.",
          "where": "현지 구매",
          "priority": "권장",
          "sourceIds": []
        }
      ]
    },
    {
      "id": "vehicle-included",
      "title": "캠핑카 기본 제공품 · 인수 시 확인",
      "scope": "Maui River 일반 제공 기준. 실제 차량 수량 및 옵션은 인수 시 확인.",
      "items": [
        {
          "id": "kitchen-inventory",
          "name": "냄비·팬·그릇·칼·도마 확인",
          "quantity": "인수 때 1회",
          "note": "Maui 제공 목록에 냄비·팬·식기·도마·주전자 등이 있다. 무겁게 한국에서 중복 준비하지 말고 파손·누락을 확인.",
          "where": "차량 인수",
          "priority": "필수",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "rice-pot",
          "name": "밥 지을 냄비·계량 기준",
          "quantity": "뚜껑 냄비 1개 확인",
          "note": "첫 2박 모두 무전원이다. 차량은 가스 냄비밥 기준으로 준비하고 16일 Glentanner 공용주방을 이용할 수 있다. 차량 전자레인지·240V 콘센트는 외부 전원 필요. 전기밥솥은 Maui 기본 제공 목록에 명시되지 않는다.",
          "where": "차량 인수",
          "priority": "필수",
          "sourceIds": [
            "maui_included",
            "maui_river_power",
            "glentanner_facilities"
          ]
        },
        {
          "id": "fridge",
          "name": "냉장고 온도·생활배터리 확인",
          "quantity": "인수 때 확인 · 첫 2박 수시 점검",
          "note": "작은 냉장고 온도계로 2–5°C 확인 후 냉장품을 싣는다. 냉장고는 충전된 12V 생활배터리로 작동하지만 2박 자립은 보장되지 않는다. 첫 2박 무전원이라고 인수 담당자에게 알리고 배터리 완충·저전압 대처를 확인. 주행·태양광만으로 완충을 단정하지 않는다.",
          "where": "차량 인수",
          "priority": "필수",
          "sourceIds": [
            "maui_battery_faq",
            "maui_river_power",
            "mpi_food_safety"
          ]
        },
        {
          "id": "water",
          "name": "청수·폐수·가스·전원선",
          "quantity": "인수 때 1회",
          "note": "청수·덤프·LPG·변기·후진 안내 역할을 3명이 확인. 첫 2박 무전원, 17일 Creeksyde 전원 연결 시 배터리 충전. Maui는 첫날 및 약 2박마다 14–16시간 외부 전원 충전을 권장하므로 인수 때 자립 조건 확인.",
          "where": "차량 인수",
          "priority": "필수",
          "sourceIds": [
            "maui_river_power"
          ]
        },
        {
          "id": "vehicle-0",
          "name": "도마",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-1",
          "name": "식칼",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-2",
          "name": "냄비",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-3",
          "name": "프라이팬",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-4",
          "name": "접시·그릇·볼",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-5",
          "name": "컵·머그잔",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-6",
          "name": "숟가락·포크·나이프",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-7",
          "name": "국자·뒤집개",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-8",
          "name": "병따개·캔따개",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-9",
          "name": "주전자",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-10",
          "name": "가스레인지",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-11",
          "name": "냉장고·냉동실",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-12",
          "name": "전자레인지",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-13",
          "name": "싱크대·온수",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-14",
          "name": "침구·베개·수건",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-15",
          "name": "화장실·샤워실",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-16",
          "name": "실내 식탁",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-17",
          "name": "전원 케이블·급수 호스",
          "quantity": "인수 시 확인",
          "note": "실제 수량·상태 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        },
        {
          "id": "vehicle-18",
          "name": "가위·채반·와인잔·야외 테이블·의자",
          "quantity": "인수 시 확인",
          "note": "기본 제공 확정 아님; 옵션 확인",
          "where": "차량 인수",
          "priority": "권장",
          "sourceIds": [
            "maui_included"
          ]
        }
      ]
    }
  ],
  "shopping": [
    {
      "id": "rice",
      "name": "중립종/단립종 쌀",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "5kg",
      "first": "5kg 1봉",
      "when": "잔량 확인",
      "note": "밥·볶음밥·국과 곁들임용. 첫 두 밤 햇반 사용분 별도. 5kg 확보 후 잔량에 따라 조정.",
      "market": "korean"
    },
    {
      "id": "ramen",
      "name": "라면",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "14봉 · 4끼",
      "first": "가져온 14봉 검역 통과분 확인",
      "when": "16·21·23·24일",
      "note": "3인 4끼 4+3+4+3봉. 통과하지 못했거나 없는 양만 현지 구매.",
      "market": "korean"
    },
    {
      "id": "instant-rice",
      "name": "햇반",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "8개",
      "first": "보유 7개 기준 1개 추가",
      "when": "15·16일",
      "note": "15일 저녁 3개, 16일 아침 2개, 저녁 3개. 실제 검역 통과 수량 확인 후 총 8개만 확보.",
      "market": "korean"
    },
    {
      "id": "noodles",
      "name": "중면/잔치국수 면",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "700g",
      "first": "보유분 확인",
      "when": "17·22일",
      "note": "잔치국수 점심 2회. 한국에서 준비한 중면의 실제 수량 확인 후 부족분만.",
      "market": "korean"
    },
    {
      "id": "kimchi-block",
      "name": "건조블럭 김칫국",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "3끼 · 9개 사용",
      "first": "구입 10개 확인",
      "when": "15·16·24일",
      "note": "각 3개. 실제 포장당 인분과 반입 조건 확인.",
      "market": "korean"
    },
    {
      "id": "doenjang-block",
      "name": "건조블럭 된장국",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "3끼 · 15개 사용",
      "first": "구입 20개 확인",
      "when": "16·21·25일",
      "note": "각 5개 사용으로 계획. 계란후라이와 함께.",
      "market": "korean"
    },
    {
      "id": "dried-seaweed",
      "name": "자른 미역",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "3끼",
      "first": "구입 50g 확인",
      "when": "17·19·23일",
      "note": "현지에서 국을 끓일 재료.",
      "market": "korean"
    },
    {
      "id": "dried-pollack",
      "name": "황태채",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "150–200g · 북엇국 3끼",
      "first": "150–200g · 보관 표시 확인",
      "when": "15일 한인마트, 필요 시 17일",
      "note": "한국에서 가져오지 않은 황태채 대체 구입. 0~10℃ 표시 제품은 그 조건 유지 필요. 냉장 불가 시 17일 구매 또는 대체 국.",
      "market": "korean"
    },
    {
      "id": "pancake-mix",
      "name": "부침가루",
      "category": "한인마트 · 쌀·면·건조식품",
      "total": "500g",
      "first": "구입분 확인",
      "when": "21·22·25일",
      "note": "김치전·감자전·호박전 각 1회.",
      "market": "korean"
    },
    {
      "id": "tofu",
      "name": "두부",
      "category": "한인마트 · 냉장·두부",
      "total": "선택",
      "first": "필요 시만",
      "when": "메뉴 대체용",
      "note": "기본 추천 식단에는 필수 아님.",
      "market": "korean"
    },
    {
      "id": "radish",
      "name": "무",
      "category": "한인마트 · 채소",
      "total": "1~2개",
      "first": "1개 (한인마트)",
      "when": "잔량 확인",
      "note": "소고기 무국 18·22일. Korean radish/Daikon. 크기·냉장 상태 확인 후 소량.",
      "market": "korean"
    },
    {
      "id": "spring-onion",
      "name": "대파 (파)",
      "category": "한인마트 · 채소",
      "total": "1~2단",
      "first": "1단·소포장",
      "when": "잔량 확인",
      "note": "생파는 NZ 현지 구매",
      "market": "korean"
    },
    {
      "id": "kimchi",
      "name": "배추김치",
      "category": "한인마트 · 양념·반찬",
      "total": "1.5kg 내외 · 필요 시 2kg",
      "first": "500g · 냉장 확인 시",
      "when": "15일 시작, 17·21·24일 잔량 확인",
      "note": "현재 보유 김치가 없다는 전제. 김치볶음밥 2회·김치전 1회·반찬용. 첫날부터 구매 목록에 포함하되 냉장 불가 시 17일 구매.",
      "market": "korean"
    },
    {
      "id": "curry",
      "name": "카레 소스/루",
      "category": "한인마트 · 양념·반찬",
      "total": "선택",
      "first": "필요 시만",
      "when": "고기 메뉴 대체 시",
      "note": "추천 식단 고정 사용 없음.",
      "market": "korean"
    },
    {
      "id": "paste",
      "name": "된장",
      "category": "한인마트 · 양념·반찬",
      "total": "선택 · 소형 1통",
      "first": "보유분 없고 필요한 경우만",
      "when": "한인마트",
      "note": "건조블럭 된장국 사용 예정. 국 용도로 중복 구매 불필요.",
      "market": "korean"
    },
    {
      "id": "ssamjang-shop",
      "name": "쌈장",
      "category": "한인마트 · 양념·반찬",
      "total": "소형 1~2통",
      "first": "보유분 확인 후 1통",
      "when": "15일 소고기 구이",
      "note": "고기·상추용. 한국 구매품 170g×2 실제 소지 여부 확인.",
      "market": "korean"
    },
    {
      "id": "gochujang-shop",
      "name": "고추장",
      "category": "한인마트 · 양념·반찬",
      "total": "200–300g",
      "first": "소형 1통",
      "when": "19일 제육",
      "note": "가져온 것이 없다는 전제의 선택 기본.",
      "market": "korean"
    },
    {
      "id": "soy-sauce-shop",
      "name": "간장",
      "category": "한인마트 · 양념·반찬",
      "total": "250–500mL",
      "first": "보유 확인 후 소형",
      "when": "15일 이후",
      "note": "국·제육·국수 양념. 한국 간장 250mL 준비 목록 확인.",
      "market": "korean"
    },
    {
      "id": "sesame-oil-shop",
      "name": "참기름",
      "category": "한인마트 · 양념·반찬",
      "total": "100–160mL",
      "first": "보유량 부족 시",
      "when": "19일 이후",
      "note": "볶음밥·미역국·양념. 한국 소포장 먼저 사용.",
      "market": "korean"
    },
    {
      "id": "chili-powder-shop",
      "name": "고춧가루",
      "category": "한인마트 · 양념·반찬",
      "total": "100g 내외",
      "first": "검역 후 부족분",
      "when": "제육·국수",
      "note": "한국 준비 100g 기준 중복 구매 금지.",
      "market": "korean"
    },
    {
      "id": "sesame-seed-shop",
      "name": "볶은 참깨",
      "category": "한인마트 · 양념·반찬",
      "total": "50g",
      "first": "선택 소포장",
      "when": "구이·볶음밥",
      "note": "선택.",
      "market": "korean"
    },
    {
      "id": "gim-shop",
      "name": "조미김",
      "category": "한인마트 · 양념·반찬",
      "total": "6–10봉",
      "first": "1팩",
      "when": "국·밥·국수",
      "note": "김밥김 준비분과 별개. 보유 조미김 확인.",
      "market": "korean"
    },
    {
      "id": "stock-shop",
      "name": "코인육수/참치액",
      "category": "한인마트 · 양념·반찬",
      "total": "보유분 기준",
      "first": "검역 통과 부족량만",
      "when": "국·국수",
      "note": "한국에서 준비한 육수링 40개·참치액 240g 먼저 확인.",
      "market": "korean"
    },
    {
      "id": "green-chili",
      "name": "청양고추 또는 매운 고추",
      "category": "한인마트 · 채소",
      "total": "소량",
      "first": "3–5개",
      "when": "라면·제육·양념",
      "note": "선택. 실제 매운 정도 확인.",
      "market": "korean"
    },
    {
      "id": "bread",
      "name": "식빵",
      "category": "대형마트 · 빵·시리얼·주식",
      "total": "2~3봉",
      "first": "1봉",
      "when": "18·22·26일 프렌치토스트 / 27일 도시락",
      "note": "프렌치토스트 3회·16일 아침·27일 도시락. 식빵은 가스 팬 이용, 신선도에 따라 보충.",
      "market": "large"
    },
    {
      "id": "oats",
      "name": "시리얼",
      "category": "대형마트 · 빵·시리얼·주식",
      "total": "약 540–600g",
      "first": "1봉",
      "when": "17·20·27일",
      "note": "아침 3회 × 3명 × 약 60g. 오트는 선택 대체.",
      "market": "large"
    },
    {
      "id": "pasta",
      "name": "파스타",
      "category": "대형마트 · 빵·시리얼·주식",
      "total": "선택 대체용",
      "first": "필요 시만",
      "when": "식단 변경 시",
      "note": "추천 식단에 정해진 파스타는 없음.",
      "market": "large"
    },
    {
      "id": "wrap",
      "name": "또띠아",
      "category": "대형마트 · 빵·시리얼·주식",
      "total": "선택 · 1팩",
      "first": "필요 시만",
      "when": "도시락 대체",
      "note": "기본안 외 간편한 대안.",
      "market": "large"
    },
    {
      "id": "eggs",
      "name": "계란",
      "category": "대형마트 · 유제품·아침",
      "total": "약 36–48개",
      "first": "12개 · 보관 조건 확인",
      "when": "17·22·24·26일 보충",
      "note": "프렌치토스트·계란후라이·볶음밥·계란국에 사용. 신선식품은 NZ 구매.",
      "market": "large"
    },
    {
      "id": "milk",
      "name": "우유",
      "category": "대형마트 · 유제품·아침",
      "total": "약 3–4L + 추가 음용분",
      "first": "미개봉 상온 UHT 소포장 또는 17일 이후 일반 우유",
      "when": "17·20·22·26·27일 필요량",
      "note": "시리얼 3회와 프렌치토스트 3회 분량. 포장 표시대로 보관하고 개봉 후 바로 사용 또는 냉장.",
      "market": "large"
    },
    {
      "id": "yoghurt",
      "name": "플레인 요거트",
      "category": "대형마트 · 유제품·아침",
      "total": "선택 · 500g씩",
      "first": "17일 이후 필요 시",
      "when": "보유량 확인",
      "note": "시리얼은 우유 기본. 요거트는 선택이며 불필요한 대용량 구매 금지.",
      "market": "large"
    },
    {
      "id": "cheese",
      "name": "슬라이스/블록 치즈",
      "category": "대형마트 · 유제품·아침",
      "total": "선택 · 250g",
      "first": "17일 이후 필요 시",
      "when": "도시락·간식",
      "note": "필수 식단 아님.",
      "market": "large"
    },
    {
      "id": "pork",
      "name": "돼지고기",
      "category": "대형마트 · 육류·생선",
      "total": "약 2.1–2.7kg · 3끼",
      "first": "15일 구매 불필요",
      "when": "19일 제육·21일/26일 구이",
      "note": "첫날 소고기 변경 반영. 3인 1회 700~900g씩 그날 가까이 구입.",
      "market": "large"
    },
    {
      "id": "chicken",
      "name": "닭고기",
      "category": "대형마트 · 육류·생선",
      "total": "선택 대체용",
      "first": "필요 시만",
      "when": "고기 메뉴 대체",
      "note": "닭고기 고정 식사는 없음.",
      "market": "large"
    },
    {
      "id": "beef",
      "name": "소고기 스테이크·구이용",
      "category": "대형마트 · 육류·생선",
      "total": "약 3.2–3.6kg · 4끼",
      "first": "800–900g · 15일 저녁",
      "when": "15·18·22·24일",
      "note": "첫날 필수. Sirloin(등심), Scotch fillet(꽃등심) 등 구이용. 당일 먹을 분량, 냉장 유지 확인 후 구매.",
      "market": "large"
    },
    {
      "id": "salmon",
      "name": "연어",
      "category": "대형마트 · 육류·생선",
      "total": "600–750g 또는 햄 대체",
      "first": "15일 구매 보류",
      "when": "16일 당일",
      "note": "냉장 유지 확인 시 16일 저녁용. 판매 여부 확인; 햄 또는 상온식 대체 가능.",
      "market": "large"
    },
    {
      "id": "tuna",
      "name": "참치캔",
      "category": "대형마트 · 육류·생선",
      "total": "2–4캔",
      "first": "2캔",
      "when": "비상 상온식",
      "note": "미개봉 상온 보관 제품만. 냉장 불확실 시 고기 대체.",
      "market": "large"
    },
    {
      "id": "ham",
      "name": "구이용 햄",
      "category": "대형마트 · 육류·생선",
      "total": "약 1.5–2kg · 3~4끼",
      "first": "15일 구매 보류",
      "when": "16·20·24·25·28일",
      "note": "16일 연어 대체 및 이후 햄구이·볶음밥. 필요한 날에 소량.",
      "market": "large"
    },
    {
      "id": "lamb",
      "name": "양고기",
      "category": "대형마트 · 육류·생선",
      "total": "약 2.1–2.7kg · 3끼",
      "first": "15일 구매 불필요",
      "when": "17·23·27일",
      "note": "Lamb chops/leg steaks. 17일 이후 한 끼씩 구매.",
      "market": "large"
    },
    {
      "id": "vegetables",
      "name": "채소 합계",
      "category": "대형마트 · 채소·과일",
      "total": "소량씩 반복 구매",
      "first": "1.5–2kg 안팎",
      "when": "2–3일마다",
      "note": "아래 개별 채소와 중복 구매하지 않는 참고 합계.",
      "market": "large"
    },
    {
      "id": "roots",
      "name": "감자",
      "category": "대형마트 · 채소·과일",
      "total": "약 1–2kg",
      "first": "500g",
      "when": "22일 감자전 전 보충",
      "note": "구이·감자전용.",
      "market": "large"
    },
    {
      "id": "greens",
      "name": "양배추",
      "category": "대형마트 · 채소·과일",
      "total": "1통 내외",
      "first": "작은 것 1개 또는 17일 이후",
      "when": "소진 시",
      "note": "구이 곁들임·볶음밥.",
      "market": "large"
    },
    {
      "id": "other-veg",
      "name": "버섯",
      "category": "대형마트 · 채소·과일",
      "total": "약 1–1.5kg",
      "first": "200–300g · 냉장 확인",
      "when": "15·17·20·24·25·26일",
      "note": "소고기·양고기·햄구이와 볶음밥.",
      "market": "large"
    },
    {
      "id": "capsicum",
      "name": "파프리카",
      "category": "대형마트 · 채소·과일",
      "total": "필요량",
      "first": "1개",
      "when": "잔량 확인",
      "note": "구이",
      "market": "large"
    },
    {
      "id": "cucumber",
      "name": "오이",
      "category": "대형마트 · 채소·과일",
      "total": "필요량",
      "first": "1개",
      "when": "잔량 확인",
      "note": "곁들임",
      "market": "large"
    },
    {
      "id": "tomato",
      "name": "토마토",
      "category": "대형마트 · 채소·과일",
      "total": "필요량",
      "first": "2~3개",
      "when": "잔량 확인",
      "note": "곁들임",
      "market": "large"
    },
    {
      "id": "leafy",
      "name": "쌈/잎채소",
      "category": "대형마트 · 채소·과일",
      "total": "상추 2~3회분",
      "first": "소포장 1개",
      "when": "15·18·19일",
      "note": "소고기 구이·제육 쌈용. 냉장 조건 확인.",
      "market": "large"
    },
    {
      "id": "zucchini",
      "name": "애호박/주키니 (Zucchini)",
      "category": "대형마트 · 채소·과일",
      "total": "1~2개",
      "first": "25일 필요량만",
      "when": "24일까지",
      "note": "호박전 1회. 첫날 필수 아님.",
      "market": "large"
    },
    {
      "id": "carrot",
      "name": "당근",
      "category": "대형마트 · 채소·과일",
      "total": "약 500g–1kg",
      "first": "2~3개",
      "when": "잔량 확인",
      "note": "국·볶음밥",
      "market": "large"
    },
    {
      "id": "garlic",
      "name": "마늘",
      "category": "대형마트 · 채소·과일",
      "total": "150–200g",
      "first": "1통 또는 작은 깐마늘",
      "when": "잔량 확인",
      "note": "첫날 소고기 구이 및 국·볶음밥. 생마늘 NZ 현지 구입.",
      "market": "large"
    },
    {
      "id": "onion",
      "name": "양파",
      "category": "대형마트 · 채소·과일",
      "total": "약 1kg",
      "first": "500g",
      "when": "잔량 확인",
      "note": "15일 소고기 구이 및 국·볶음밥.",
      "market": "large"
    },
    {
      "id": "fruit",
      "name": "과일",
      "category": "대형마트 · 채소·과일",
      "total": "약 7–8kg (수시 보충)",
      "first": "1~1.5kg",
      "when": "2–3일마다",
      "note": "사과·바나나·체리·복숭아 등 선호에 맞춰 나누어 사기.",
      "market": "large"
    },
    {
      "id": "pasta-sauce",
      "name": "토마토 파스타 소스",
      "category": "대형마트 · 기본 조미료",
      "total": "선택",
      "first": "필요 시만",
      "when": "파스타 대체 시",
      "note": "추천 식단 고정 사용 없음.",
      "market": "large"
    },
    {
      "id": "oil",
      "name": "식용유",
      "category": "대형마트 · 기본 조미료",
      "total": "500mL",
      "first": "500mL 1병",
      "when": "대개 추가 없음",
      "note": "볶음밥·계란후라이·전·구이. 참기름과 별도.",
      "market": "large"
    },
    {
      "id": "salt-sugar",
      "name": "소금",
      "category": "대형마트 · 기본 조미료",
      "total": "소량",
      "first": "가져온 양 확인",
      "when": "부족 시",
      "note": "한국 구입분 확인 후 부족분만.",
      "market": "large"
    },
    {
      "id": "sugar-shop",
      "name": "설탕",
      "category": "대형마트 · 기본 조미료",
      "total": "소량",
      "first": "보유분 먼저",
      "when": "부족 시",
      "note": "프렌치토스트 등.",
      "market": "large"
    },
    {
      "id": "pepper-shop",
      "name": "후추",
      "category": "대형마트 · 기본 조미료",
      "total": "소량",
      "first": "보유분 먼저",
      "when": "부족 시",
      "note": "구이·국.",
      "market": "large"
    },
    {
      "id": "water",
      "name": "생수·음용수",
      "category": "대형마트 · 음료·간식",
      "total": "음용수 필요량에 따라",
      "first": "6–9L (초기)",
      "when": "음용 가능 시설에서 보충",
      "note": "음용수 확보·병 보충. 탱크 물은 음용 가능 여부 인수 시 확인.",
      "market": "large"
    },
    {
      "id": "coffee",
      "name": "커피",
      "category": "대형마트 · 음료·간식",
      "total": "필요량",
      "first": "보유분 확인",
      "when": "소진 시",
      "note": "카페 외식비는 식재료 예산 제외.",
      "market": "large"
    },
    {
      "id": "tea-shop",
      "name": "차",
      "category": "대형마트 · 음료·간식",
      "total": "필요량",
      "first": "보유분 확인",
      "when": "소진 시",
      "note": "선택.",
      "market": "large"
    },
    {
      "id": "snacks",
      "name": "간식·비상 간식",
      "category": "대형마트 · 음료·간식",
      "total": "약10–14회×3명",
      "first": "3일분",
      "when": "보충 장보기 때",
      "note": "원하는 과자·견과류·에너지바 등. 일률적으로 큰 박스를 구매하지 않기.",
      "market": "large"
    },
    {
      "id": "beef-soup",
      "name": "소고기 국거리 (Diced beef)",
      "category": "대형마트 · 육류·생선",
      "total": "600–800g · 2끼",
      "first": "15일 구매 불필요",
      "when": "18·22일",
      "note": "무국 2회, 1회 300~400g.",
      "market": "large"
    },
    {
      "id": "butter",
      "name": "버터 (Butter)",
      "category": "대형마트 · 유제품·아침",
      "total": "250g",
      "first": "냉장 확인 후 1개 또는 17일",
      "when": "18·22·26일",
      "note": "프렌치토스트 및 구이용.",
      "market": "large"
    },
    {
      "id": "jam",
      "name": "잼 또는 메이플시럽",
      "category": "대형마트 · 유제품·아침",
      "total": "1병",
      "first": "작은 1병",
      "when": "프렌치토스트 3회",
      "note": "설탕 사용 시 선택.",
      "market": "large"
    },
    {
      "id": "vinegar",
      "name": "식초",
      "category": "대형마트 · 기본 조미료",
      "total": "소용량 1병",
      "first": "선택",
      "when": "국수·무침",
      "note": "소량 구입 또는 생략.",
      "market": "large"
    },
    {
      "id": "steak-seasoning",
      "name": "스테이크 시즈닝 / 허브솔트",
      "category": "대형마트 · 기본 조미료",
      "total": "소형 1개",
      "first": "보유분 확인",
      "when": "15일 소고기",
      "note": "허브맛솔트·후추 준비분 있으면 구매 불필요.",
      "market": "large"
    },
    {
      "id": "lemon",
      "name": "레몬",
      "category": "대형마트 · 채소·과일",
      "total": "1–2개",
      "first": "필요 시 1개",
      "when": "연어·구이",
      "note": "선택.",
      "market": "large"
    },
    {
      "id": "dishwashing-liquid",
      "name": "주방세제 (Dishwashing liquid)",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "250–500mL 1병",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "차량 제공 소포장 확인 후 여행용 여분. 일반 식기 세척용.",
      "market": "large"
    },
    {
      "id": "laundry-detergent",
      "name": "빨래 세제 (Laundry detergent)",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "2~4회분 또는 작은 1팩",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "캠핑장 세탁기용; 세제 자동 투입 여부 확인.",
      "market": "large"
    },
    {
      "id": "dish-sponge",
      "name": "수세미",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1–2개",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "제공품 또는 지참품 확인 후 부족분.",
      "market": "large"
    },
    {
      "id": "paper-towel",
      "name": "키친타월",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1–2롤",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "조리·식기 정리용.",
      "market": "large"
    },
    {
      "id": "trash-bags",
      "name": "쓰레기봉투",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1롤",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "기본 제공량 확인 후 여분.",
      "market": "large"
    },
    {
      "id": "food-bags",
      "name": "지퍼백 / 식품 보관봉투",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1팩",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "고기 분리·재료 보관, 지참 여부 확인.",
      "market": "large"
    },
    {
      "id": "foil-shop",
      "name": "알루미늄 포일",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1롤",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "구이·식품 포장용.",
      "market": "large"
    },
    {
      "id": "cling-wrap-shop",
      "name": "랩 (Cling wrap)",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1롤",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "식품 덮개, 밀폐용기가 충분하면 선택.",
      "market": "large"
    },
    {
      "id": "tissues-shop",
      "name": "각티슈 / 휴대용 휴지",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1팩씩",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "야외·실내용.",
      "market": "large"
    },
    {
      "id": "wet-wipes-shop",
      "name": "물티슈",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1팩",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "변기에 버리지 않기.",
      "market": "large"
    },
    {
      "id": "hand-soap",
      "name": "손 세정용 비누",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1개",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "식사·조리 전 손씻기용.",
      "market": "large"
    },
    {
      "id": "toilet-paper",
      "name": "캠핑카용 화장지",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "4–6롤",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "차량 안내에 맞는 빠르게 풀리는 제품, 제공분 확인.",
      "market": "large"
    },
    {
      "id": "icepacks",
      "name": "아이스팩 / 보냉용 얼음",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "필요량",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "보냉백 보유 확인; 냉장 식재료 이동 중 보냉.",
      "market": "large"
    },
    {
      "id": "cleaning-wipes",
      "name": "청소용 물티슈",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1팩",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "선택; 차량 안내를 준수하고 변기에 버리지 않기.",
      "market": "large"
    },
    {
      "id": "laundry-bag-shop",
      "name": "빨래망/빨랫감 봉투",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1–2개",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "가져온 것이 부족할 경우만.",
      "market": "large"
    },
    {
      "id": "repellent-shop",
      "name": "샌드플라이 기피제",
      "category": "대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1개",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "현지 필요시. 지참분 중복 구매 금지.",
      "market": "large"
    },
    {
      "id": "beer-shop",
      "name": "맥주",
      "category": "대형마트 · 음료·간식",
      "total": "선호량",
      "first": "선택 소량",
      "when": "필요 시",
      "note": "주류는 선택. 운전 전 음주 금지.",
      "market": "large"
    },
    {
      "id": "wine-shop",
      "name": "와인",
      "category": "대형마트 · 음료·간식",
      "total": "선택 1~2병",
      "first": "선택",
      "when": "필요 시",
      "note": "선호에 따라.",
      "market": "large"
    },
    {
      "id": "toilet-treatment",
      "name": "카세트 화장실 전용 약품",
      "category": "생활용품점 / 대형마트 · 생활·세탁·캠핑 소모품",
      "total": "필요 시 1팩",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "차량 인수 때 제공량·지정 제품 확인 후 부족한 경우만. 일반 세제로 대체하지 않기.",
      "market": "camp"
    },
    {
      "id": "refrigerator-thermometer",
      "name": "냉장고 온도계",
      "category": "생활용품점 / 대형마트 · 생활·세탁·캠핑 소모품",
      "total": "1개",
      "first": "15일 · 비품 확인 후",
      "when": "부족 시 보충",
      "note": "차량에 없으면 구매, 냉장 온도 확인.",
      "market": "camp"
    }
  ],
  "packedFoodUpdated": "2026-12-12",
  "packedFoods": [
    {
      "id": "gim-roll",
      "ko": "해의락 두 번 구운 김밥김",
      "en": "Haeuirak double-roasted seaweed sheets (gimbap nori)",
      "qty": "23g (전장 10매)/봉 · 총 봉수 확인",
      "enQty": "23 g (10 sheets) per pack; confirm count",
      "ingredients": "김(국산) 100% 표시",
      "enIngredients": "100% Korean seaweed (label)",
      "note": "원포장과 제품명 표시 유지",
      "status": "packed",
      "purpose": "김밥 만들기",
      "enPurpose": "For making gimbap (rice rolls)"
    },
    {
      "id": "sesame-sachet",
      "ko": "참기름 소포장",
      "en": "Sesame oil sachets",
      "qty": "3mL/포 · 총 개수 확인",
      "enQty": "3 mL per sachet; confirm count",
      "ingredients": "참기름 표시 · 상세 원료 미확인",
      "enIngredients": "Sesame oil; full ingredient list not verified",
      "note": "외포장 또는 성분표가 있으면 함께 지참",
      "status": "packed",
      "purpose": "비빔밥·김밥·나물 조리",
      "enPurpose": "Seasoning for rice, gimbap and vegetables"
    },
    {
      "id": "wasabi-soy",
      "ko": "움트리 와사비 믹스 간장",
      "en": "Um Tree wasabi soy sauce sachets",
      "qty": "10g/포 · 총 개수 확인",
      "enQty": "10 g per sachet; confirm count",
      "ingredients": "와사비 혼합 간장 소스 · 상세 원료 미확인",
      "enIngredients": "Wasabi soy sauce; full ingredient list not verified",
      "note": "성분표 확인 및 신고",
      "status": "packed",
      "purpose": "회·연어를 찍어 먹는 소스",
      "enPurpose": "Dipping sauce for sashimi or salmon"
    },
    {
      "id": "soy-f3",
      "ko": "샘표 진간장 금F3",
      "en": "Sempio Jin soy sauce Gold F3",
      "qty": "250mL/병 · 총 병수 확인",
      "enQty": "250 mL per bottle; confirm count",
      "ingredients": "간장 · 전체 원료 미확인",
      "enIngredients": "Soy sauce; full ingredient list not verified",
      "note": "기내 액체 제한과 별도로 검역 신고; 원포장 유지",
      "status": "packed",
      "purpose": "국·볶음·무침 조미",
      "enPurpose": "Seasoning soups, stir-fries and side dishes"
    },
    {
      "id": "chili-powder",
      "ko": "고춧가루 (소분 용기)",
      "en": "Dried ground red chilli pepper (gochugaru), repacked",
      "qty": "100g (소분 1통)",
      "enQty": "100 g, one repacked container",
      "ingredients": "고춧가루로 표시 · 소분 상태, 원산지/혼합 여부 미확인",
      "enIngredients": "Labeled ground red chilli; source package and other ingredients not verified",
      "note": "소분품 우선 확인: 원제품 라벨·성분표가 있으면 지참",
      "status": "packed",
      "purpose": "김치전·국·매운 양념",
      "enPurpose": "Seasoning pancakes, soups and spicy dishes"
    },
    {
      "id": "kimchi-soup",
      "ko": "예찬원 동결건조 김칫국",
      "en": "Yechannwon freeze-dried kimchi soup",
      "qty": "50g × 2상자 = 100g (10개입)",
      "enQty": "2 boxes × 50 g = 100 g (10 sachets)",
      "ingredients": "김치 24.15%, 새우젓, 멸치액젓·멸치추출물, 대두·밀·새우·조개류(바지락) 함유 표시",
      "enIngredients": "24.15% kimchi, salted shrimp, anchovy fish sauce/extract; label declares soy, wheat, shrimp and clam",
      "note": "수산물 혼합 동결건조 국; 외상자가 열린 사진이 있어 개별 밀봉·원재료 표시 유지. 전체 성분과 현품 상태 확인",
      "status": "packed",
      "purpose": "즉석 김칫국 (식사용)",
      "enPurpose": "Instant kimchi soup for meals"
    },
    {
      "id": "tuna-240",
      "ko": "동원 참치액 진 240g",
      "en": "Dongwon Tuna Fish Sauce Original (Jin), 240 g",
      "qty": "240g/병 · 총 병수 확인",
      "enQty": "240 g per bottle; confirm count",
      "ingredients": "훈연참치추출물 80% 표시 · 전체 성분은 작은 병 라벨 확인",
      "enIngredients": "80% smoked tuna extract (front label); check exact full 240 g label",
      "note": "수산물 함유 소스 · 240g 제품만 반입 예정(500g 제외)",
      "status": "packed",
      "purpose": "국·찌개·육수 감칠맛 조미",
      "enPurpose": "Liquid seasoning for soups and stews"
    },
    {
      "id": "canned-kimchi",
      "ko": "종가 볶음김치 통조림",
      "en": "Jongga canned stir-fried kimchi",
      "qty": "160g × 4캔 = 640g (고형량 합계 520g)",
      "enQty": "4 cans × 160 g = 640 g (520 g drained weight)",
      "ingredients": "볶음김치 · 뒷면 전체 성분 판독 불충분",
      "enIngredients": "Stir-fried kimchi; full ingredients not verified",
      "note": "젓갈·육류 등 혼합 성분과 보존 상태 확인. 캔 원포장 유지",
      "status": "packed",
      "purpose": "밥 반찬·볶음밥·김치전",
      "enPurpose": "Side dish, fried rice and kimchi pancakes"
    },
    {
      "id": "crab-soup",
      "ko": "신송 맛있게 칼칼한 홍게된장국",
      "en": "Sing Song freeze-dried soybean paste soup with crab",
      "qty": "50g/상자 (10g × 5포) · 총 상자수 확인",
      "enQty": "50 g per box (5 × 10 g); confirm number of boxes",
      "ingredients": "된장 35.2%, 홍게 3.0% 표시 · 육류·달걀 등은 같은 제조시설 문구, 전체 원재료 면 미확인",
      "enIngredients": "35.2% soybean paste, 3% crab (front label); full ingredients not verified; shared-facility warning is not an ingredient list",
      "note": "게 함유 동결건조 국 · 외상자 열림, 개별 밀봉 및 전체 성분 확인",
      "status": "packed",
      "purpose": "즉석 된장국 (식사용)",
      "enPurpose": "Instant soybean paste soup for meals"
    },
    {
      "id": "sugar",
      "ko": "백설 하얀설탕",
      "en": "Beksul white sugar",
      "qty": "400g/봉 · 총 봉수 확인",
      "enQty": "400 g per pack; confirm count",
      "ingredients": "하얀설탕 표시",
      "enIngredients": "White sugar (label)",
      "note": "원포장 및 식품 신고",
      "status": "packed",
      "purpose": "조리·양념용",
      "enPurpose": "Sweetener for cooking and seasoning"
    },
    {
      "id": "stock-rings",
      "ko": "백설 육수에는 1분링 멸치디포리",
      "en": "Beksul anchovy and dried herring stock rings (broth seasoning)",
      "qty": "80g × 2봉 = 160g (40개입)",
      "enQty": "2 packs × 80 g = 160 g (40 rings)",
      "ingredients": "멸치 15.2%, 디포리 1.3% 표시 · 전체 원료 미확인",
      "enIngredients": "Anchovy 15.2%, dried herring (dipori) 1.3% as labeled; full ingredients not verified",
      "note": "수산물 함유 고형 육수 조미료 · 원재료 표기 유지",
      "status": "packed",
      "purpose": "국·찌개·국수 육수 만들기",
      "enPurpose": "Making broth for soups, stews and noodles"
    },
    {
      "id": "ramen-neoguri",
      "ko": "농심 얼큰한 너구리",
      "en": "Nongshim Spicy Neoguri instant noodles",
      "qty": "5봉 (120g/봉 기준, 포장 확인)",
      "enQty": "5 packs (120 g each, check label)",
      "ingredients": "기존 검토 라벨 쇠고기·계란 표시. 현재 포장 원료·함량 확인 필요",
      "enIngredients": "Previously reviewed label lists beef and egg; exact package and percentages unverified",
      "note": "육류·계란 조건 확인; 반입 승인 아님",
      "status": "packed",
      "purpose": "간편한 점심·저녁 식사",
      "enPurpose": "Quick lunch or dinner"
    },
    {
      "id": "ramen-ojingeo",
      "ko": "농심 오징어짬뽕",
      "en": "Nongshim Squid Jjamppong instant noodles",
      "qty": "5봉 (124g/봉 기준, 포장 확인)",
      "enQty": "5 packs (124 g each, check label)",
      "ingredients": "기존 검토 라벨 돼지고기·쇠고기·계란 표시. 실제 포장 확인",
      "enIngredients": "Previously reviewed label lists pork, beef and egg; verify exact packet and percentages",
      "note": "육류·계란 성분 때문에 우선 검역 확인",
      "status": "packed",
      "purpose": "간편한 점심·저녁 식사",
      "enPurpose": "Quick lunch or dinner"
    },
    {
      "id": "ramen-jin",
      "ko": "오뚜기 진라면",
      "en": "Ottogi Jin Ramen instant noodles",
      "qty": "4봉 · 맛 종류 및 중량 확인",
      "enQty": "4 packs; verify flavour and weight",
      "ingredients": "맛 종류(순한맛/매운맛) 및 전체 성분 미확인",
      "enIngredients": "Exact flavour and ingredients not verified",
      "note": "스프의 육류·계란·꿀 등 혼합 원료 확인; 반입 승인 아님",
      "status": "packed",
      "purpose": "간편한 점심·저녁 식사",
      "enPurpose": "Quick lunch or dinner"
    },
    {
      "id": "rice-cooked",
      "ko": "햇반(즉석밥)",
      "en": "Cooked instant rice",
      "qty": "7개 · 개별 중량 확인",
      "enQty": "7 packs; verify package weight",
      "ingredients": "흰밥 기준 계획 · 실제 제품 확인",
      "enIngredients": "Plain cooked rice planned; verify actual product label",
      "note": "실제 수량 확인",
      "status": "packed",
      "purpose": "캠퍼밴 간편 식사·밥",
      "enPurpose": "Ready-to-heat rice for campervan meals"
    },
    {
      "id": "wakame",
      "ko": "오뚜기 옛날 자른 미역",
      "en": "Ottogi dried cut seaweed (wakame)",
      "qty": "50g 구매 · 휴대 여부 확인",
      "enQty": "50 g purchased; confirm whether carried",
      "ingredients": "건조 미역",
      "enIngredients": "Dried seaweed; check label",
      "note": "원포장 유지",
      "status": "purchased",
      "purpose": "미역국 끓이기",
      "enPurpose": "For making seaweed soup"
    },
    {
      "id": "ssamjang",
      "ko": "순창 쌈장 골드",
      "en": "Sunchang Gold seasoned soybean paste (ssamjang)",
      "qty": "170g × 2 = 340g 구매 · 휴대 여부 확인",
      "enQty": "2 × 170 g = 340 g purchased; confirm whether carried",
      "ingredients": "쌈장; 상세 원료 확인",
      "enIngredients": "Seasoned soybean paste; verify complete ingredients",
      "note": "혼합 원료 확인",
      "status": "purchased",
      "purpose": "고기·채소 쌈용 양념",
      "enPurpose": "Dipping paste for grilled food and vegetables"
    },
    {
      "id": "pancake-mix",
      "ko": "오뚜기 부침가루",
      "en": "Ottogi Korean pancake mix",
      "qty": "500g 구매 · 휴대 여부 확인",
      "enQty": "500 g purchased; confirm whether carried",
      "ingredients": "부침용 가루; 상세 원료 확인",
      "enIngredients": "Flour mix; verify ingredient label",
      "note": "계란·동물 유래 혼합 성분 확인",
      "status": "purchased",
      "purpose": "김치전·감자전·호박전",
      "enPurpose": "For making Korean savoury pancakes"
    },
    {
      "id": "wheat-noodles",
      "ko": "오뚜기 옛날국수 중면",
      "en": "Ottogi dried wheat noodles",
      "qty": "700g 구매 · 휴대 여부 확인",
      "enQty": "700 g purchased; confirm whether carried",
      "ingredients": "건조 국수; 상세 원료 확인",
      "enIngredients": "Dried noodles; verify label",
      "note": "원포장 유지",
      "status": "purchased",
      "purpose": "잔치국수 등 면 요리",
      "enPurpose": "For making noodle dishes"
    },
    {
      "id": "black-pepper",
      "ko": "오뚜기 순후추",
      "en": "Ottogi ground black pepper",
      "qty": "20g 구매 · 휴대 여부 확인",
      "enQty": "20 g purchased; confirm whether carried",
      "ingredients": "분쇄 후추; 라벨 확인",
      "enIngredients": "Ground pepper; verify label",
      "note": "향신료도 신고",
      "status": "purchased",
      "purpose": "국·고기 요리 조미",
      "enPurpose": "Seasoning soups and grilled meat"
    },
    {
      "id": "herb-salt",
      "ko": "백설 허브맛솔트",
      "en": "Beksul herb seasoning salt",
      "qty": "50g 구매 · 휴대 여부 확인",
      "enQty": "50 g purchased; confirm whether carried",
      "ingredients": "혼합 조미 소금; 상세 원료 확인",
      "enIngredients": "Seasoned salt with herbs; verify full ingredient list",
      "note": "혼합 육류·씨앗 성분 확인",
      "status": "purchased",
      "purpose": "고기·채소 구이 조미",
      "enPurpose": "Seasoning grilled meat and vegetables"
    },
    {
      "id": "himalayan-salt",
      "ko": "히말라야 눈꽃소금",
      "en": "Himalayan salt",
      "qty": "160g 구매 · 휴대 여부 확인",
      "enQty": "160 g purchased; confirm whether carried",
      "ingredients": "소금; 라벨 확인",
      "enIngredients": "Salt; verify label",
      "note": "식품 신고",
      "status": "purchased",
      "purpose": "일반 조리용 소금",
      "enPurpose": "Cooking salt"
    }
  ],
  "carryFoods": [
    {
      "id": "neoguri",
      "name": "농심 얼큰한너구리 · 국내 봉지 120g",
      "decision": "check",
      "quantity": "5봉 · 실제 반입 예정",
      "official": "제조사 라벨에 쇠고기·계란 함유가 표시됨. 돼지고기·닭고기는 별도의 같은 시설 문구이므로 실제 함유로 판독하지 않음. 육류 함량은 확인되지 않음.",
      "review": "컵라면 일반 통과 경험은 있지만 이 국내 봉지 제품의 현재 라벨·함량까지 맞춘 통과 사례는 확보하지 못함.",
      "verdict": "5봉 휴대 예정. 해물 맛만으로 반입 허용 확정 불가. 실제 포장·육류 함량·식품 분류 확인 및 신고.",
      "sourceIds": [
        "neoguri",
        "neoguri_label",
        "mpi_food_2026"
      ],
      "reviewIds": [
        "review-akl-2024-rice-ramen"
      ]
    },
    {
      "id": "ojingeo",
      "name": "농심 오징어짬뽕 · 국내 봉지 124g",
      "decision": "check",
      "quantity": "5봉 · 실제 반입 예정",
      "official": "제조사 라벨에 돼지고기·쇠고기·계란 함유가 표시됨. 스프류 중 오징어 8.7%는 육류 5% 미만을 입증하는 수치가 아님. 각 육류 함량은 확인되지 않음.",
      "review": "정확히 같은 국내 제품·현행 조건을 확인한 입국 통과 후기는 확보하지 못함.",
      "verdict": "5봉 휴대 예정. 실제 포장·육류 및 계란 함량·식품 분류 확인 및 신고.",
      "sourceIds": [
        "ojingeo",
        "ojingeo_label",
        "mpi_food_2026",
        "mpi_pork_response"
      ],
      "reviewIds": []
    },
    {
      "id": "seafood-unknown",
      "name": "오뚜기 진라면 · 맛 종류 미확인",
      "decision": "check",
      "quantity": "4봉 · 실제 반입 예정",
      "official": "순한맛/매운맛과 정확한 포장 성분이 미확인입니다. 육류·계란·꿀 등 전체 원재료를 확인해야 합니다.",
      "review": "정확한 상품과 포장 원료에 대한 통과 사례는 미확인.",
      "verdict": "4봉 휴대 예정. 정확한 제품의 원재료를 확인하고 신고하세요.",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "gochujang",
      "name": "고추장",
      "decision": "bring",
      "quantity": "300–500g",
      "official": "식물성 상업 제조·포장 paste 분류를 우선 검토. 소고기볶음고추장·꿀 등 추가 성분이 있으면 별도 판정. plant paste로 분류되는 경우 품목당 2kg. 실제 제품 분류 우선.",
      "review": "2017년 시판 고추장 통과 경험만 확인. 너무 오래된 사례여서 현재 제품 허용 근거로 쓰지 않음.",
      "verdict": "한국 소포장 후보 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": [
        "review-akl-2017-gochujang"
      ]
    },
    {
      "id": "doenjang",
      "name": "된장",
      "decision": "local",
      "quantity": "250–300g",
      "official": "시판 완제품인지 확인한다. MPI는 miso paste를 starters/enzymes/yeast 예시에도 넣고 상업 제조·포장과 EPA 확인을 안내한다. 생발효종·누룩·활성 배양체와 일반 장류를 동일하게 처리하지 않는다. 된장 전체에 plant paste 2kg 규정만을 일률 적용하지 말 것.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "현지 구매 기본안 · 한국 제품은 조건 확인 후 재검토",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "ssamjang",
      "name": "쌈장",
      "decision": "local",
      "quantity": "170–200g",
      "official": "식물성 시판 소스·paste라도 꿀, 육류추출물, 씨앗 등의 성분과 가공 상태에 따라 판정한다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "현지 구매 기본안 · 한국 제품은 조건 확인 후 재검토",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "soy",
      "name": "간장",
      "decision": "bring",
      "quantity": "250–500mL",
      "official": "소스 항목에 soya sauce가 명시된다. 육류·액상꿀·낱개의 신선 과채·생씨앗·규정에 맞지 않는 감귤 껍질 등이 없어야 한다. MPI sauce 항목은 계란이 없으면 별도 중량 제한을 두지 않는다. 항공 수하물 제한은 별개.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "한국 또는 현지 가격 비교 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "gochugaru",
      "name": "고춧가루",
      "decision": "bring",
      "quantity": "100g",
      "official": "잘 건조·분쇄되어 식별 가능하고 벌레·흙·번식 가능한 식물재료가 없는 향신료로 검토한다. 통고추·살아있는 씨앗과 구분. 식물 가공품 기준 품목당 2kg 범위. 여행 소량 권장.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "한국 소포장 추천 후보 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "garlic_powder",
      "name": "마늘분말",
      "decision": "bring",
      "quantity": "50g",
      "official": "상업 건조·분쇄 제품, 오염 및 추가 동물성 성분 확인. 생마늘이나 생다진마늘과 다르다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "한국 소포장 추천 후보 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "fresh_garlic",
      "name": "통마늘·깐마늘·생다진마늘",
      "decision": "local",
      "quantity": "현지 소포장",
      "official": "신선 과채류는 반입 불가. 껍질 제거·다지기만으로 가공 허용품이 되는 것은 아니다. 열처리·절임 완제품은 해당 보존식품 기준을 별도 확인. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "뉴질랜드 구매",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "pepper",
      "name": "검은 후추 분말",
      "decision": "bring",
      "quantity": "30–50g",
      "official": "분쇄 향신료로 검토. 통후추 등 미분쇄 향신료에는 상업 제조·원포장 미개봉 조건이 추가된다. pink pepper는 금지 예시에 있으므로 혼합 페퍼밀 성분 확인. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "한국 소량 또는 현지 구매 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "salt",
      "name": "소금",
      "decision": "local",
      "quantity": "100g 사용",
      "official": "흙·벌레·씨앗·기타 식물/동물성 오염물이 없는 소금은 허용. 식품 신고 대상. 육류 혼합 시즈닝 소금은 별도 성분 확인. MPI 소금 항목은 중량 제한 없음. 비유기 분말의 국제선 기내 제한은 별도.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "현지 소용량 구매",
      "sourceIds": [
        "mpi_food_2026",
        "chc_security"
      ],
      "reviewIds": []
    },
    {
      "id": "sugar",
      "name": "설탕",
      "decision": "local",
      "quantity": "200g 사용",
      "official": "식별 가능한 고도 가공 식물성 식품으로 검토. 꿀 및 꿀 혼합청과 구분. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "현지 소용량 구매",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "sesame_oil",
      "name": "참기름",
      "decision": "bring",
      "quantity": "100–160mL",
      "official": "상업 제조·포장된 식물성 기름 항목에 해당하는지 확인. 누수 방지 이중 포장. 식물성 oil 기준 품목당 2kg. 100mL 초과 용기는 위탁 준비.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "한국 소포장 추천 후보 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "chc_security"
      ],
      "reviewIds": []
    },
    {
      "id": "sesame_seed",
      "name": "볶은 깨 / 생깨",
      "decision": "check",
      "quantity": "볶은 깨 50g",
      "official": "식용으로 충분히 처리되어 발아할 수 없는 제품을 우선한다. 생씨앗·미처리 통씨앗은 별도 곡물/종자 규정으로 심사하므로 볶은 깨와 동일 허용으로 표시하지 않는다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "볶은 깨 소량 또는 현지 구매 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "gim",
      "name": "김·미역·다시마",
      "decision": "bring",
      "quantity": "김 15–20팩·미역 40–50g",
      "official": "건조·가공 해조류로 식별 가능하고 오염·번식 위험이 없는지 확인. 조미김은 추가 성분 확인. 냉동 미가공 해조류와 다르며 염장 해조류에는 상업 제조·포장 조건이 명시된다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "한국 건조 소포장 후보 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "rice_raw",
      "name": "한국산 생쌀",
      "decision": "local",
      "quantity": "현지 5kg",
      "official": "2025 stored-plant IHS는 한국산 등 지정국 소매포장 쌀(최대 25kg)과 모든 국가의 진공 소매포장 쌀 조건을 다룬다. 여전히 여행 식품 신고 필요. 25kg는 해당 식물 검역 상품형태 규정이며 항공 수하물 허용량·무조건 개인 반입 허용량이 아님. 쌀은 무게가 커 현지 5kg 등으로 구매하는 편이 실용적.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "크라이스트처치에서 구매 권장",
      "sourceIds": [
        "mpi_rice_ihs",
        "mpi_declare"
      ],
      "reviewIds": []
    },
    {
      "id": "rice_cooked",
      "name": "즉석밥",
      "decision": "bring",
      "quantity": "7개 · 실제 반입 예정",
      "official": "일반 흰밥과 고기·계란·김치·버섯 등을 넣은 혼합밥을 구분. 가열된 식물성 완제품 기준으로 검토하며 식품 신고. ",
      "review": "2024/7 오클랜드 입국자가 햇반·컵라면을 신고하고 통과했다고 기록. 해당 봉지의 성분표·품목별 수량은 미확인.",
      "verdict": "한국 비상식 소량 / 나머지 현지 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": [
        "review-akl-2024-rice-ramen"
      ]
    },
    {
      "id": "kimchi",
      "name": "김치·장아찌",
      "decision": "local",
      "quantity": "현지 1–1.5kg",
      "official": "숙성·절임 식물성 보존식품과 신선 겉절이·덜 절인 채소는 다르다. 생채소처럼 판단되는 제품은 허용으로 단정 불가. 고기·계란·꿀 또는 젓갈 등 혼합 원료, 냉장표시를 확인. ",
      "review": "김치 통과·덜 절인 마늘 폐기라는 2023년 게시 경험은 있으나 날짜·숙성·제품 불명. 부정확한 신고를 권하는 원문 조언은 제외.",
      "verdict": "광저우 1박과 장거리 비행의 냉장 유지·누수·냄새 문제를 줄이기 위해 현지 구매 추천. 김치가 일괄 금지라는 뜻은 아님.",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": [
        "review-nz-2023-kimchi-garlic"
      ]
    },
    {
      "id": "tuna",
      "name": "참치 통조림",
      "decision": "local",
      "quantity": "현지 4–6캔",
      "official": "살아 있지 않고 종이 식별 가능한 수산물 기준으로 검토. 일반 참치와 육류 혼합/특수종 제품을 구분. 생물 종 및 CITES 예외 확인. 비연어과 수산물은 합계 20kg 규정이 있으나 여행 비상식 몇 캔 수준의 실용 구매 계획과 별개.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "뉴질랜드 구매 우선",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_animal_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "anchovy",
      "name": "멸치·건어물 (일반 조건)",
      "decision": "check",
      "quantity": "황태채는 이번 반입 제외",
      "official": "말렸다는 이유만으로 일괄 금지되지 않는다. 죽은 상태, 어종 식별, 깨끗한 원포장을 우선하며 다른 재료를 넣은 볶음은 전체 성분 확인. 연어류·조개 등에는 추가 조건이 다르다. ",
      "review": "2023/11 크라이스트처치 입국자가 멸치볶음을 식품 목록으로 신고하고 추가 확인·X-ray 후 통과. 레시피와 함량은 미확인.",
      "verdict": "황태채는 사용자 요청으로 목록 제외. 다른 건어물을 실제 휴대할 경우 조건 확인 및 신고.",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_animal_ihs"
      ],
      "reviewIds": [
        "review-chc-2023-anchovy"
      ]
    },
    {
      "id": "stock",
      "name": "다시다·육수 분말·stock cube",
      "decision": "check",
      "quantity": "50–100g 필요분",
      "official": "stock flavouring은 상업 제조, 원포장 미개봉, 상온보관, 섭취 전 추가 조리 불필요(재수화·재가열은 가능) 조건으로 최대 1kg 항목이 있다. 쇠고기/닭고기 성분만 보고 무조건 불가라고 쓰면 부정확하다. stocks 최대 1kg. 완성 동결건조 국과 혼동하지 말 것. 브랜드 이름만으로 승인 불가.",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "원재료/조리표시 확인 전에는 현지 구매 권장 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_animal_ihs",
        "mpi_pork_rmp"
      ],
      "reviewIds": []
    },
    {
      "id": "dry_soup",
      "name": "동결건조 미역국·육개장·사골국",
      "decision": "check",
      "quantity": "건조블럭 김칫국·된장국 3끼씩 · 제품 확인",
      "official": "완성 국은 소량 조미용 stock과 동일하지 않다. 고기·달걀 조각 및 추출물의 함량, 공장 미개봉 상온보관 여부 확인. 육류 5% 미만 등 적용 조건을 확인하지 못하거나 함량을 확인할 수 없으면 허용으로 단정하지 않는다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "뉴질랜드 구매 또는 식물성 제품 확인 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_animal_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "pork_products",
      "name": "스팸·햄·소시지·돼지고기 육포",
      "decision": "avoid",
      "quantity": "반입 제외 · 필요하면 NZ 구매",
      "official": "현재 MPI 돼지고기제품 금지 안내 적용. 오래된 2010 한국 대사관의 스팸 통조림 허용 문구를 사용하면 안 된다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "뉴질랜드에서만 구매",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_pork_rmp"
      ],
      "reviewIds": []
    },
    {
      "id": "pork_ingredient_exception",
      "name": "돼지고기 소량 성분이 든 가공식품",
      "decision": "check",
      "quantity": "제품 확인 전 반입 미정",
      "official": "'돼지고기 성분이 조금이라도 있으면 전부 금지'로 단정하면 부정확하다. MPI는 상업 포장·제조, 상온보관, 돼지고기 5% 미만, 1kg 미만 식품 예외를 공식 해설했다. stock/flavouring 역시 별도 분류. 다만 현재 휴대품 안내의 광범위 돼지고기제품 금지와 현품 분류가 함께 적용되므로 예외를 임의로 확대하면 안 된다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "현품 판정 전에는 현지 구매 권장 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_pork_response",
        "mpi_pork_rmp",
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "coffee",
      "name": "커피·차",
      "decision": "bring",
      "quantity": "30–45회분",
      "official": "볶은/분쇄 커피·가공 차와 재배용 생원두·씨앗·뿌리를 구분. 미분쇄 차·허브·뿌리에는 상업 제조·원포장 미개봉 조건. 우유 분말 혼합은 유제품 기준도 확인. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "한국 취향 제품 소량 후보 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs",
        "mpi_animal_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "nuts",
      "name": "견과류",
      "decision": "bring",
      "quantity": "상업 포장 300–500g",
      "official": "말린 견과류는 껍데기가 없어야 한다. 상업 포장 볶음 제품이 실용적. 생밤·껍질 있는 견과류·번식용 종자와 구분. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "현지 구매 또는 껍질 없는 가공 소량 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "dried_veg",
      "name": "건조 채소·건나물",
      "decision": "bring",
      "quantity": "원포장 50–100g",
      "official": "완전히 건조되고 식별 가능하며 오염·번식 가능성이 없는지 확인. 모든 버섯·뿌리·열매가 허용되는 것은 아니며 pink pepper/특정 fungi 등 금지 예외가 있다. 정체 불명 집에서 말린 혼합물은 현지 구매로 대체. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "명확한 공장 원포장만 소량 검토 · 조건 확인 및 식품 신고 필요",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_plant_ihs"
      ],
      "reviewIds": []
    },
    {
      "id": "honey",
      "name": "한국 꿀·꿀절임",
      "decision": "avoid",
      "quantity": "반입 제외",
      "official": "한국산 꿀 자체나 꿀절임을 일반 양념처럼 취급하지 않는다. 혼합 가공식품의 2% 미만 꿀 예외는 해당 식품 조건·표시가 있을 때만 따로 검토. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "가져오지 말고 NZ 현지 구매",
      "sourceIds": [
        "mpi_food_2026"
      ],
      "reviewIds": []
    },
    {
      "id": "fresh",
      "name": "생과일·채소·생고기·계란",
      "decision": "local",
      "quantity": "전량 NZ 현지 구매",
      "official": "신선 과채류는 반입 불가. 한국산 생고기·일반 생계란은 휴대 가능품으로 계획하지 않는다. 기내식 남은 과일도 반입하거나 숨겨 두지 않는다. ",
      "review": "현재 제품·같은 성분을 특정한 최근 통과 후기는 확인하지 못함.",
      "verdict": "뉴질랜드 구매",
      "sourceIds": [
        "mpi_food_2026",
        "mpi_declare"
      ],
      "reviewIds": []
    }
  ],
  "entryChecklist": [
    {
      "id": "passport-match",
      "name": "여권·NZeTA 승인 정보 일치",
      "quantity": "3명 각각",
      "note": "NZeTA 승인과 유효기간, 영문 이름·여권번호 확인. 여권은 NZ 출국 후 3개월 이상 유효 기준을 확인하고 귀국/다음 목적지 항공권을 준비.",
      "sourceIds": [
        "nzeta"
      ]
    },
    {
      "id": "nztd-each",
      "name": "NZTD 무료 입국 신고",
      "quantity": "각자 1건",
      "note": "뉴질랜드 입국심사 전에 완료. NZeTA와 다른 절차. 첫 숙소 주소·항공편·실제 반입 식품·사용한 야외장비를 작성.",
      "sourceIds": [
        "nztd",
        "mpi_declare"
      ]
    },
    {
      "id": "can-baggage",
      "name": "광저우 1박 경유·수하물 확인",
      "quantity": "인천 체크인 때",
      "note": "위탁짐이 CHC까지 연결되는지 확인. 휴대가방 또는 찾은 위탁수하물에 식품을 넣어 중국 세관 밖으로 나가면 중국의 육류·유제품·계란·생과채 반입 규정도 따로 적용된다. NZ 기준만으로 중국 입국을 판단하지 않기.",
      "sourceIds": [
        "china_customs_2026",
        "china_layover"
      ]
    },
    {
      "id": "nztd-window",
      "name": "신고 제출 가능 시점 확인",
      "quantity": "경유 방식별",
      "note": "공항을 나가며 짐도 찾는 경유라면 NZ행 마지막 구간 출발 24시간 전부터 제출. 사람과 짐이 공항 내에서 연결되는 여정은 첫 항공편 기준이므로 실제 경유 형태를 확인.",
      "sourceIds": [
        "nztd"
      ]
    },
    {
      "id": "declare-all",
      "name": "모든 식품·양념 신고",
      "quantity": "봉지라면·소금·김 포함",
      "note": "공장 포장·소량·먹던 간식도 식품 신고 대상. 신고는 자동 허가가 아니며 검역관이 현품 조건을 확인한다. 미신고는 실수여도 NZ$400 벌금 대상이 될 수 있다.",
      "sourceIds": [
        "mpi_declare",
        "mpi_penalty"
      ]
    },
    {
      "id": "original-packs",
      "name": "공장 원포장·원재료·중량 보존",
      "quantity": "제품별",
      "note": "라벨 없는 소분병·스프만 따로 담은 봉지보다 식별 가능한 소형 완제품 우선. 일부 분류에는 미개봉·상온보관이 실제 조건. 실제 개수·중량대로 식품 목록 작성.",
      "sourceIds": [
        "mpi_food_2026"
      ]
    },
    {
      "id": "clean-gear",
      "name": "신발·야외장비 세척 후 신고",
      "quantity": "각자",
      "note": "밑창, 스틱 끝, 텐트·캠핑 장비 등에 붙은 흙·씨앗을 제거. 새것인지 사용했는지 실제 상태로 답하기.",
      "sourceIds": [
        "mpi_declare",
        "nz_customs_risk"
      ]
    },
    {
      "id": "liquids",
      "name": "간장·오일·장류 수하물 분리",
      "quantity": "100mL 초과 용기 확인",
      "note": "중국남방항공 기내 액체는 용기당 100mL 이하, 1L 투명 재밀봉 봉투 기준. 내용물을 조금만 남겨도 큰 용기 자체가 기준을 초과할 수 있음. 식품 검역은 별도로 신고.",
      "sourceIds": [
        "csair_liquids"
      ]
    },
    {
      "id": "arrival-inspection",
      "name": "식품 가방은 꺼내기 쉽게",
      "quantity": "도착 후",
      "note": "식품 목록과 원포장 라벨을 함께 보여주고 추가 성분을 묻는다면 실제대로 답하기. 모르는 성분은 임의로 seafood only라고 번역하지 않기.",
      "sourceIds": [
        "mpi_declare"
      ]
    }
  ],
  "mealPlan": [
    {
      "date": "2026-12-13",
      "dayIndex": 1,
      "breakfast": "출국 전 집 또는 공항",
      "lunch": "기내식 제공 여부에 맞춰 간단히",
      "dinner": "호텔 인근 광둥식 식당",
      "types": [
        "outside",
        "outside",
        "outside"
      ],
      "note": "광저우 경유·귀국 일정: 기존 이동/외식 안내 유지."
    },
    {
      "date": "2026-12-14",
      "dayIndex": 2,
      "breakfast": "호텔 또는 딤섬",
      "lunch": "숙소 주변 간단한 식사 / 공항",
      "dinner": "기내식",
      "types": [
        "outside",
        "outside",
        "outside"
      ],
      "note": "광저우 경유·귀국 일정: 기존 이동/외식 안내 유지."
    },
    {
      "date": "2026-12-15",
      "dayIndex": 3,
      "breakfast": "기내식 / 공항 간단식",
      "lunch": "크라이스트처치 첫날 점심 · 외식",
      "dinner": "소고기 스테이크·구이 버섯·쌈채소 + 배추김치 + 건조블럭 김칫국(3개) + 햇반 3개",
      "types": [
        "outside",
        "outside",
        "cook"
      ],
      "note": "첫날 장보기 후 Lake McGregor 무전원. 스테이크용 소고기 800~900g은 냉장 유지 확인 후 당일 구입·조리. 김치는 500g부터 냉장 가능할 때 구매. 냉장 불가 시 상온식으로 대체. 햇반은 제품 안내에 맞춰 가스 냄비로 데우기."
    },
    {
      "date": "2026-12-16",
      "dayIndex": 4,
      "breakfast": "건조블럭 된장국(5개)·계란후라이 + 햇반 2개·식빵",
      "lunch": "라면 4봉·채소 (가스 취사 가능한 휴식 장소)",
      "dinner": "연어구이 또는 햄구이·채소 + 건조블럭 김칫국(3개) + 햇반 3개",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "마운트쿡 트레킹·글렌태너 무전원. 오전에 물·간식 준비, 라면은 안전한 취사 장소에서. 연어/햄은 냉장 상태 확인 후 당일 구매·조리; 불가하면 상온식. 햇반 8개 모두 사용."
    },
    {
      "date": "2026-12-17",
      "dayIndex": 5,
      "breakfast": "시리얼·멸균우유·과일",
      "lunch": "잔치국수·김·과일",
      "dinner": "양고기 구이·버섯 + 미역국·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "크롬웰 경유·퀸즈타운 전원 캠핑장. 점심 취사 시간이 부족하면 22일 국수와 교환하거나 간편식. 신선식품을 보충하고 냉장 온도 확인."
    },
    {
      "date": "2026-12-18",
      "dayIndex": 6,
      "breakfast": "프렌치토스트·제철과일",
      "lunch": "Fergburger(퍼그버거) · 퀸즈타운 외식",
      "dinner": "소고기 구이·쌈채소 + 소고기 무국·밥",
      "types": [
        "cook",
        "outside",
        "cook"
      ],
      "note": "루지·글레노키 일정. 퍼그버거는 현지 점심 그대로. 저녁 고기·무국은 소고기 구매분 활용."
    },
    {
      "date": "2026-12-19",
      "dayIndex": 7,
      "breakfast": "북엇국·밥·김",
      "lunch": "김치볶음밥·계란",
      "dinner": "제육볶음·상추 + 미역국·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "테아나우 이동 후 장보기. 김치와 제육용 돼지고기는 필요량만. 다음 날 밀포드 출발 준비."
    },
    {
      "date": "2026-12-20",
      "dayIndex": 8,
      "breakfast": "시리얼·멸균우유·바나나",
      "lunch": "밀포드 투어 피크닉 점심 · 동행2명 포함 여부 확인",
      "dinner": "햄구이·버섯구이 + 계란국·밥",
      "types": [
        "cook",
        "included",
        "cook"
      ],
      "note": "이른 출발이라 간편한 조식. 확인 바우처는 성인1명이며 동행2명 점심 포함 여부 확인. 저녁은 투어 후 간단히."
    },
    {
      "date": "2026-12-21",
      "dayIndex": 9,
      "breakfast": "건조블럭 된장국(5개)·계란후라이·밥",
      "lunch": "라면 3봉·채소",
      "dinner": "돼지고기 구이·김치전·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "테아나우→크롬웰→와나카 긴 이동. 도착 전후 식사 시간에 따라 라면 위치 조절. 김치전은 도착 뒤."
    },
    {
      "date": "2026-12-22",
      "dayIndex": 10,
      "breakfast": "프렌치토스트·과일",
      "lunch": "잔치국수·김·과일",
      "dinner": "소고기 구이·감자전 + 소고기 무국·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "와나카 여유일. 감자전과 국수 조리하기 좋은 날. 크리스마스까지 필요한 상온 식품 보충."
    },
    {
      "date": "2026-12-23",
      "dayIndex": 11,
      "breakfast": "북엇국·밥·김",
      "lunch": "라면 4봉·채소",
      "dinner": "양고기 구이·구운 채소 + 미역국·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "하스트 이동. 출발 전 구입한 재료 중 냉장 상태가 유지된 것만 사용."
    },
    {
      "date": "2026-12-24",
      "dayIndex": 12,
      "breakfast": "볶음밥(채소·햄·계란)·과일",
      "lunch": "라면 3봉·채소",
      "dinner": "크리스마스 이브 소고기 스테이크·버섯구이 + 건조블럭 김칫국(3개)·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "프란츠조셉 이동. 25일 휴일분을 오늘까지 구입. 저녁 고기와 버섯은 특별식으로."
    },
    {
      "date": "2026-12-25",
      "dayIndex": 13,
      "breakfast": "건조블럭 된장국(5개)·계란후라이·밥",
      "lunch": "김치볶음밥·계란",
      "dinner": "햄구이·버섯구이·호박전·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "프란츠조셉→푸나카이키. 성탄절 3끼 자체 준비; 전날 사 둔 재료만 사용. 점심은 안전한 취사 장소 또는 출발 전 만들어 보냉."
    },
    {
      "date": "2026-12-26",
      "dayIndex": 14,
      "breakfast": "프렌치토스트·과일",
      "lunch": "웨스트포트 또는 이동 중 현지식",
      "dinner": "돼지고기 구이·버섯·밥",
      "types": [
        "cook",
        "outside",
        "cook"
      ],
      "note": "푸나카이키→넬슨, 박싱데이. Westport/Richmond 중 한 곳에서 보충; 실제 영업 확인."
    },
    {
      "date": "2026-12-27",
      "dayIndex": 15,
      "breakfast": "시리얼·멸균우유·과일",
      "lunch": "카약 후 간편 도시락(빵·과일·간식)",
      "dinner": "블레넘 양고기 구이·채소·밥",
      "types": [
        "cook",
        "cook",
        "cook"
      ],
      "note": "아벨태즈먼 카약 아침 일찍 출발, 조리 없는 도시락. 오후 블레넘 도착 후 필요한 만큼만 구매."
    },
    {
      "date": "2026-12-28",
      "dayIndex": 16,
      "breakfast": "북엇국·밥·김",
      "lunch": "카이코우라 크레이피시 또는 현지식",
      "dinner": "햄구이·버섯·남은 채소와 밥 (냉장고 정리)",
      "types": [
        "cook",
        "outside",
        "cook"
      ],
      "note": "고래 관찰 전후 현지 점심. 저녁은 안전하게 보관된 남은 식재료만 소진. 다음 날 차량 반납 준비."
    },
    {
      "date": "2026-12-29",
      "dayIndex": 17,
      "breakfast": "볶음밥(남은 채소·계란)·과일",
      "lunch": "차량 반납 후 Riverside Market·현지식",
      "dinner": "호텔/시내 외식",
      "types": [
        "cook",
        "outside",
        "outside"
      ],
      "note": "반납 전 조식은 신속히. 안전한 보관이 확인된 재료만 사용하고 냉장고·쓰레기·조리기구 정리."
    },
    {
      "date": "2026-12-30",
      "dayIndex": 18,
      "breakfast": "숙소 또는 카페",
      "lunch": "크라이스트처치 시내",
      "dinner": "일찍 시내에서 식사 / 공항·기내식",
      "types": [
        "outside",
        "outside",
        "outside"
      ],
      "note": "광저우 경유·귀국 일정: 기존 이동/외식 안내 유지."
    },
    {
      "date": "2026-12-31",
      "dayIndex": 19,
      "breakfast": "기내식 또는 환승 공항",
      "lunch": "기내식 / 도착 후",
      "dinner": "귀가 후",
      "types": [
        "outside",
        "outside",
        "outside"
      ],
      "note": "광저우 경유·귀국 일정: 기존 이동/외식 안내 유지."
    }
  ],
  "priceRows": [
    {
      "id": "rice",
      "name": "백미",
      "unit": "1kg",
      "nzd": 4.38,
      "krw": 3798,
      "nzLabel": "FreshChoice Barrington · Sun Rice Australian Medium Grain White Rice · 5kg NZ$21.90",
      "krLabel": "이마트몰/SSG · [26년 햅쌀] 단일품종미 신동진쌀 · 10kg 37,980원",
      "note": "호주산 중립종과 한국산 신동진은 품종·산지·포장 크기가 다름. 기존 NZ 1kg 프리미엄 쌀 비교 대신 5kg 생활 포장 사용. 검색 색인 19.90 행사가는 폐기하고 개별 상품 페이지 21.90 채택. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_rice_nz",
        "price_rice_kr"
      ]
    },
    {
      "id": "milk",
      "name": "일반 우유",
      "unit": "1L",
      "nzd": 2.495,
      "krw": 2730.434783,
      "nzLabel": "FreshChoice Barrington · Dairy Dale Milk Blue · 2L NZ$4.99",
      "krLabel": "이마트몰/SSG · 피코크 에이클래스 우유 · 2.3L 6,280원",
      "note": "브랜드·지방/살균 규격 차이 가능. 1L로 환산. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_milk_nz",
        "price_milk_kr"
      ]
    },
    {
      "id": "eggs",
      "name": "계란",
      "unit": "10개",
      "nzd": 8.083333,
      "krw": 4980,
      "nzLabel": "FreshChoice Merivale · Hens Choice Eggs Cage Free Barn · 12개 NZ$9.70",
      "krLabel": "이마트몰/SSG · 우리집 신선계란 XL 10구 600g · 10개 4,980원",
      "note": "NZ barn cage-free와 한국 XL의 사육 방식·중량이 동일하지 않음. 같은 개수로 환산한 참고 비교. 수집 시점: NZ 3주 전 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_eggs_nz",
        "price_eggs_kr"
      ]
    },
    {
      "id": "bread",
      "name": "식빵",
      "unit": "100g",
      "nzd": 0.641429,
      "krw": 679.545455,
      "nzLabel": "FreshChoice Barrington · Natures Fresh White Toast Bread · 0.7kg NZ$4.49",
      "krLabel": "이마트몰/SSG · 신라명과 굿모닝식빵(중) · 0.44kg 2,990원",
      "note": "브랜드·배합·빵 크기가 다르므로 같은 중량으로 환산. 700g NZ 한 봉을 한국 작은 봉과 같은 한 봉으로 비교하지 않음. 수집 시점: NZ 2개월 전 수집 / 한국 1일 전 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_bread_nz",
        "price_bread_kr"
      ]
    },
    {
      "id": "oats",
      "name": "오트밀",
      "unit": "1kg",
      "nzd": 4.266667,
      "krw": 8100,
      "nzLabel": "FreshChoice Barrington · Select Rolled Oats · 0.75kg NZ$3.20",
      "krLabel": "이마트몰/SSG · [캐나다산] 오트밀 · 0.8kg 6,480원",
      "note": "일반 압착 귀리 기준. 한국 검색 결과에는 입고예정 표기가 있어 재고를 보장하지 않음. 시리얼과 오트밀은 선택식이므로 이중 구매하지 않음. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_oats_nz",
        "price_oats_kr"
      ]
    },
    {
      "id": "pasta",
      "name": "스파게티 면",
      "unit": "500g",
      "nzd": 3.45,
      "krw": 2670,
      "nzLabel": "FreshChoice Barrington · Diamond Pasta Spaghetti · 0.5kg NZ$3.45",
      "krLabel": "이마트몰/SSG · 오뚜기 프레스코 스파게티 · 0.5kg 2,670원",
      "note": "브랜드가 다른 일반 건면. 한국 노브랜드 1kg 2,780원과 NZ WW 500g 2.00 등 더 저렴한 대안도 있어 국가 전체의 우열로 읽지 않음. 수집 시점: NZ 1개월 전 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_pasta_nz",
        "price_pasta_kr"
      ]
    },
    {
      "id": "potatoes",
      "name": "감자",
      "unit": "1kg",
      "nzd": 2.663333,
      "krw": 3480,
      "nzLabel": "FreshChoice Barrington · Potato Desiree · 3kg NZ$7.99",
      "krLabel": "이마트몰/SSG · 감자 1kg 봉 · 1kg 3,480원",
      "note": "NZ Desiree와 한국 감자는 품종·등급이 다름. NZ 3kg 봉지 가격을 kg로 환산. 수집 시점: NZ 2주 전 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_potatoes_nz",
        "price_potatoes_kr"
      ]
    },
    {
      "id": "onions",
      "name": "양파",
      "unit": "1kg",
      "nzd": 5.99,
      "krw": 3653.333333,
      "nzLabel": "FreshChoice Merivale · Brown Onions loose · 1kg NZ$5.99",
      "krLabel": "이마트몰/SSG · 미식생활 친환경 양파 1.5kg/망 · 1.5kg 5,480원",
      "note": "한국은 친환경, NZ는 일반 갈색 양파로 인증·품종이 다름. 한국 일반 양파 4–5입 2,480원은 중량 불명으로 kg 비교에서 제외. 수집 시점: NZ 1일 전 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_onions_nz",
        "price_onions_kr"
      ]
    },
    {
      "id": "carrots",
      "name": "당근",
      "unit": "1kg",
      "nzd": 3.993333,
      "krw": 4980,
      "nzLabel": "FreshChoice Merivale · WW Carrots Prepack · 1.5kg NZ$5.99",
      "krLabel": "이마트몰/SSG · 흙당근 1kg 봉 · 1kg 4,980원",
      "note": "세척·산지·등급 차이가 있을 수 있음. 수집 시점: NZ 1일 전 수집 / 한국 1일 전 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_carrots_nz",
        "price_carrots_kr"
      ]
    },
    {
      "id": "bananas",
      "name": "바나나",
      "unit": "1kg",
      "nzd": 4.29,
      "krw": 2900,
      "nzLabel": "FreshChoice Merivale · Bananas Loose · 1kg NZ$4.29",
      "krLabel": "이마트몰/SSG · Dole 필리핀 바나나 · 1.2kg 3,480원",
      "note": "한국 행사가 적용. 정상가로 비교하면 방향이 달라질 수 있음. 과일은 무게와 숙도·등급을 확인. 한국 표시 할인 가격; 방문일 지속 여부 미확인 수집 시점: NZ 1일 전 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_bananas_nz",
        "price_bananas_kr"
      ]
    },
    {
      "id": "chicken",
      "name": "냉장 닭가슴살",
      "unit": "1kg",
      "nzd": 19.99,
      "krw": 11024,
      "nzLabel": "FreshChoice Merivale · Chicken Breasts Fillets Skinless · 1kg NZ$19.99",
      "krLabel": "이마트몰/SSG · 하림 냉장 닭가슴살 · 0.5kg 5,512원",
      "note": "양쪽 생 냉장 가슴살. 한국 정상가 kg16,960원, 표시 행사가 kg11,024원. 행사 적용 여부에 따라 NZ와 비교 결과가 바뀜. 냉동 저가육과 신선육 혼합 비교를 피함. 한국 35% 즉시할인 표시, 2026-12-09까지; 일부 회원 적용 가능 수집 시점: NZ 1주 전 수집 / 한국 1일 전 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_chicken_nz",
        "price_chicken_kr"
      ]
    },
    {
      "id": "beef_mince",
      "name": "소고기 다짐육",
      "unit": "1kg",
      "nzd": 24.99,
      "krw": 29666.666667,
      "nzLabel": "FreshChoice Merivale · Fresh NZ Prime Beef Mince · 1kg NZ$24.99",
      "krLabel": "이마트몰/SSG · (N)[냉장/호주산] 다짐육 · 0.3kg 8,900원",
      "note": "한국 오늘 검색 목록 8,900원, 일주일 전 개별 페이지 8,600원으로 불일치. 8,900원은 참고 표본이며 현재 주문가격 확정 아님. NZ산과 호주산, 지방 함량·부위도 다름. 한국 입고예정 표시 수집 시점: NZ 1주 전 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_beef_mince_nz",
        "price_beef_mince_kr"
      ]
    },
    {
      "id": "oil",
      "name": "카놀라 식용유",
      "unit": "1L",
      "nzd": 6.666667,
      "krw": 4440,
      "nzLabel": "FreshChoice Barrington · WW Oil Canola · 0.75L NZ$5.00",
      "krLabel": "이마트몰/SSG · 노브랜드 카놀라유 식용유 · 2L 8,880원",
      "note": "두 상품 모두 카놀라유지만 포장 크기가 다름. 2L를 챙겨 가는 대신 필요한 750mL 구매 비용을 함께 고려. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_oil_nz",
        "price_oil_kr"
      ]
    },
    {
      "id": "soy",
      "name": "간장",
      "unit": "500mL",
      "nzd": 4.136364,
      "krw": 4430,
      "nzLabel": "FreshChoice Barrington · Highmark Premium Golden Soy Sauce · 0.55L NZ$4.55",
      "krLabel": "이마트몰/SSG · 샘표 진간장 금F3 · 0.5L 4,430원",
      "note": "서로 다른 스타일·브랜드로 맛과 염도가 동일하지 않음. 한국 저가 대안 노브랜드 다시마 더한 진간장900mL2,780원이 있어 브랜드 선택에 따라 결론이 바뀜. 수집 시점: NZ 3개월 전 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_soy_nz",
        "price_soy_kr"
      ]
    },
    {
      "id": "gochujang",
      "name": "고추장",
      "unit": "500g",
      "nzd": 9.99,
      "krw": 3780,
      "nzLabel": "Ken's Mart Christchurch · CJ Gochujang Red Pepper Paste · 0.5kg NZ$9.99",
      "krLabel": "이마트몰/SSG · 노브랜드 진짜 매운 고추장 · 0.5kg 3,780원",
      "note": "CJ와 노브랜드는 동일 상품이 아님. 선택한 한국 경제형 제품이 낮다는 비교. 모든 고추장이 한국에서 더 싸다는 뜻은 아님. NZ 페이지 내 sold out/재고 있음 문구 혼재; 실제 지점 재고 미검증 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_gochujang_nz",
        "price_gochujang_kr"
      ]
    },
    {
      "id": "sesame_oil",
      "name": "참기름",
      "unit": "100mL",
      "nzd": 3.719807,
      "krw": 2650,
      "nzLabel": "FreshChoice Barrington · Lee Kum Kee Sesame Oil · 0.207L NZ$7.70",
      "krLabel": "이마트몰/SSG · 신송 참기름 · 0.32L 8,480원",
      "note": "브랜드·볶음 정도·포장 크기가 다름. 당일 원문 재확인에서 정상8.20/행사7.70 확인. 100mL당 현지 약2,638원, 한국2,650원으로 이 표본은 거의 비슷함. NZ 표시 행사가 NZ$7.70, 정상가 NZ$8.20. 행사 종료일 미표시로 방문일 재확인. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_sesame_oil_nz",
        "price_sesame_oil_kr"
      ]
    },
    {
      "id": "salt",
      "name": "소금",
      "unit": "500g",
      "nzd": 2.7,
      "krw": 990,
      "nzLabel": "FreshChoice Barrington · WW Salt Table Drum Iodised · 0.5kg NZ$2.70",
      "krLabel": "이마트몰/SSG · 노브랜드 꽃소금 · 1kg 1,980원",
      "note": "NZ 요오드 첨가 식탁 소금과 한국 꽃소금은 가공 규격이 다름. 여행에서 쓰는 소량의 절약액은 작음. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_salt_nz",
        "price_salt_kr"
      ]
    },
    {
      "id": "pepper",
      "name": "분말 후추",
      "unit": "50g",
      "nzd": 3.4,
      "krw": 3480,
      "nzLabel": "FreshChoice Barrington · Select Black Pepper Ground · 0.05kg NZ$3.40",
      "krLabel": "이마트몰/SSG · 피코크 순후추 · 0.05kg 3,480원",
      "note": "50g 포장 크기는 같고 브랜드는 다름. 분말과 통후추를 같은 제품으로 취급하지 않음. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_pepper_nz",
        "price_pepper_kr"
      ]
    },
    {
      "id": "garlic",
      "name": "다진 마늘",
      "unit": "250g",
      "nzd": 2.8,
      "krw": 5580,
      "nzLabel": "FreshChoice Barrington · WW Minced Garlic · 0.25kg NZ$2.80",
      "krLabel": "이마트몰/SSG · 엔젤식품 깔끔하게 짜서쓰는 다진마늘 · 0.25kg 5,580원",
      "note": "마늘 함량·보존료·원산지·냉장 조건이 다를 수 있음. 한국 생마늘/다진마늘을 운반하는 근거로 사용하지 않음. 수집 시점: NZ 당일 수집 / 한국 1일 전 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_garlic_nz",
        "price_garlic_kr"
      ]
    },
    {
      "id": "ramen",
      "name": "신라면 5개",
      "unit": "5봉",
      "nzd": 13.99,
      "krw": 4150,
      "nzLabel": "Ken's Mart Christchurch · Nongshim Shin Ramen 120g × 5 · 5봉 NZ$13.99",
      "krLabel": "이마트몰/SSG · 농심 신라면 120g × 5 · 5봉 4,150원",
      "note": "상표·명목중량은 같지만 한국 내수판과 수출판은 제조국·스프 성분이 다를 수 있음. 가격 차이가 반입 허용을 뜻하지 않음. 수집 시점: NZ 당일 수집 / 한국 당일 수집. 조회일 가격·재고를 결제 단계에서 보증하지 않음.",
      "sourceIds": [
        "price_ramen_nz",
        "price_ramen_kr"
      ]
    }
  ],
  "shops": [
    {
      "id": "kens",
      "name": "Ken’s Mart Sydenham",
      "area": "크라이스트처치",
      "address": "290a Colombo Street, Sydenham, Christchurch 8023",
      "note": "한식 재료·라면 가격 비교에 사용한 현지 판매점. 방문 전 해당 지점·재고 확인. 식품 수입 심사를 받은 현지 판매품과 한국 국내용 봉지는 성분이 다를 수 있음.",
      "url": "https://kensmart.co.nz/pages/store",
      "map": "https://www.google.com/maps/search/?api=1&query=Kens+Mart+Christchurch"
    },
    {
      "id": "barrington",
      "name": "FreshChoice Barrington",
      "area": "크라이스트처치",
      "address": "256 Barrington Street, Christchurch 8024",
      "note": "이번 가격 표본의 실제 CHC 지점. 동선이 맞는 대형 마트와 비교해 선택. 최저가 매장이라는 뜻은 아님.",
      "url": "https://barrington.store.freshchoice.co.nz/",
      "map": "https://www.google.com/maps/search/?api=1&query=FreshChoice+Barrington+Christchurch"
    },
    {
      "id": "merivale",
      "name": "FreshChoice Merivale",
      "area": "크라이스트처치",
      "address": "",
      "note": "과일·채소 등 지점별 표본 출처. 회원·행사·지역 설정에 따라 가격이 달라질 수 있음.",
      "url": "https://merivale.store.freshchoice.co.nz/",
      "map": "https://www.google.com/maps/search/?api=1&query=FreshChoice+Merivale+Christchurch"
    },
    {
      "id": "pakmoorhouse",
      "name": "PAK’nSAVE Moorhouse",
      "area": "크라이스트처치",
      "address": "297 Moorhouse Avenue, Sydenham, Christchurch 8011",
      "note": "대형 장보기 후보. 이번 비교표의 상품 가격은 이 지점 가격이 아니므로 방문 전 매장 설정을 확인.",
      "url": "https://www.paknsave.co.nz/south-island/canterbury/moorhouse",
      "map": "https://www.google.com/maps/search/?api=1&query=PAKnSAVE+Moorhouse+Christchurch"
    }
  ],
  "stages": [
    {
      "id": "first",
      "date": "2026-12-15",
      "place": "크라이스트처치 · 첫 장보기",
      "items": "한인마트: 쌀·김치·황태채·고추장·대파·무·부족한 한국 식품 / 대형마트: 소고기·채소·계란·빵·물·세제류",
      "note": "첫 2박 무전원. 소고기 800–900g은 15일 저녁 당일분. 배추김치 500g과 계란은 냉장 유지 확인 시 구매. 채소·과일과 UHT 우유, 주방세제·빨래 세제·소모품은 차량 비품 확인 후 구매."
    },
    {
      "id": "qt",
      "date": "2026-12-17",
      "place": "퀸스타운 · 냉장품 보충",
      "items": "17–19일 식사·구이·국·볶음밥 재료",
      "note": "17–19일 고기·우유·계란·과일·샌드위치 재료와 처음 구매를 미룬 요거트·치즈·김치를 필요한 만큼 보충. Creeksyde 전원 연결 후 생활배터리 충전(공식 완충14–16시간 안내). 글레노키에서 대형 장보기를 할 계획으로 미루지 않는다."
    },
    {
      "id": "ta",
      "date": "2026-12-19",
      "place": "테아나우 · 밀포드 전날",
      "items": "20일 아침·간식·귀환 후 저녁",
      "note": "확인된1명 외 동행2명 점심 포함 조건도 확인. 15시까지 샌드위치 선택 확인, 저녁은 간단한 취사로 준비."
    },
    {
      "id": "wanaka",
      "date": "2026-12-22",
      "place": "와나카 · 연휴 대비 중심 장보기",
      "items": "25–26일까지 상온 식품·소모품 확보",
      "note": "신선식품을 무조건 5일치 사지 말고 24일 보충 가능 여부와 냉동칸을 확인. 25일 세 끼 재료는 사전에 확보."
    },
    {
      "id": "franz",
      "date": "2026-12-24",
      "place": "프란츠조셉 · 필요한 냉장품만",
      "items": "우유·빵·25일 고기/채소 소량",
      "note": "크리스마스이브 실제 영업을 확인. 25일 대부분의 상점은 법정 휴업 대상이므로 당일 구매를 전제로 하지 않기."
    },
    {
      "id": "coast",
      "date": "2026-12-26",
      "place": "호키티카·그레이마우스 구간",
      "items": "26–28일 필요분만",
      "note": "방문 지점의 연휴 영업을 확인. 아서스패스 진입 전에 음용수·식품 확인."
    },
    {
      "id": "finish",
      "date": "2026-12-28",
      "place": "크라이스트처치 · 냉장고 정리",
      "items": "29일 아침 부족분만",
      "note": "대포장을 새로 열지 않기. 남은 음식의 냉장 기간을 확인하고 반납 전 처리."
    }
  ],
  "audit": [
    {
      "title": "인원·기간을 실제 여행에 맞춤",
      "before": "3–4인 기준 계산과 4인분 레시피가 섞여 있었음.",
      "after": "성인3명·12/15–29 캠퍼밴14박. 추천 식단은 아침14·점심9·저녁14, 총37번의 공동 식사."
    },
    {
      "title": "밀포드 포함 점심 중복 제거",
      "before": "외식·투어 식사와 취사 횟수가 장보기 수량에 연결되지 않았음.",
      "after": "12/20 확인된 바우처는 성인1명 점심 포함. 3명 모두 같은 상품에 참여한다는 가정으로 계산하며 동행2명 예약 범위를 확인한 뒤 점심 구매분 확정. 29일 차량 반납 뒤 식사는 외식으로 구분."
    },
    {
      "title": "쌀·계란·냉장품을 계산으로 연결",
      "before": "쌀과 재료의 전체 수량 근거가 명확하지 않았음.",
      "after": "밥식16회×3명×90g=4.32kg이므로 쌀5kg. 계란 60개·우유 12–14L는 전체 소비 가정이며 첫 구매는 계란 12개·UHT 소포장 중심. 16일 닭고기 랩을 참치 랩으로 바꾸어 닭 600g 차감·참치 2캔 추가."
    },
    {
      "title": "가격 날짜와 지역 표시",
      "before": "2026/11/7 표본에 11/27 환율이 붙어 있었고 일부 AU 비교·추정 메모가 남아 있었음.",
      "after": "2026/12/5 확인한 크라이스트처치 실제 매장 온라인 표본과 한국 판매가를 같은 단위로 환산. 일반 시세·도착일 확정가로 표현하지 않음."
    },
    {
      "title": "라면 이름 대신 실제 라벨 판독",
      "before": "해물 라면이면 육류 성분이 없다고 오해하기 쉬웠음.",
      "after": "제조사 라벨에서 너구리 쇠고기, 오징어짬뽕 돼지고기·쇠고기 함유를 확인. 같은 시설 문구와 실제 함유를 구분하고 함량 미확인 상태를 표시."
    },
    {
      "title": "신고와 허용 판정을 분리",
      "before": "소량·밀봉·통과 후기만으로 가능하다고 판단할 위험.",
      "after": "식품별 공식 조건 + 실제 후기의 제품·날짜·불확실성을 함께 표시. 개인 체크 완료는 검역 승인과 다름."
    },
    {
      "title": "양념·스팸·건조국 안내 보완",
      "before": "4인분 스팸 주먹밥·즉석국 등 예전 레시피와 일반 검역 안내가 섞임.",
      "after": "스팸 등 돼지고기 제품은 한국 반입 계획에서 제외하고 현지 구매. stock·소량 육류 가공품은 별도 조건이 있어 무조건 금지로 단순화하지 않음."
    },
    {
      "title": "크리스마스 장보기 앞당김",
      "before": "12/24 하루에 연휴 장보기를 몰아 하는 안내.",
      "after": "12/22 와나카에서 주요 상온 재료 확보, 24일 냉장품 보충은 실제 영업 확인 후. 25일 자체 취사3끼 확보."
    },
    {
      "title": "차량 제공품·전기 취사 확인",
      "before": "필요 도구와 전기 사용 환경이 식단에 연결되지 않았음.",
      "after": "첫 2박 무전원 반영. 차량 12V 냉장고는 충전 상태에 따라 작동하며2박 유지 보장은 없음. 가스 냄비밥과16일 Glentanner 공용주방 사용, 냉장품 첫 구매 축소,17일 전원 충전. 전기밥솥은 제공 확정하지 않음."
    },
    {
      "title": "기존 자료·기록 보존",
      "before": "기존 HTML과 새 앱의 식단·장보기 진입점이 달랐음.",
      "after": "새 준비 화면에서 물품·장보기·입국·가격·하루 식단을 탭으로 구분. 예전 HTML과 기존 예약 체크는 계속 열 수 있음."
    }
  ],
  "sources": {
    "mpi_food_2026": {
      "label": "MPI: What food you can bring to NZ",
      "url": "https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/check-if-you-can-bring-or-send-an-item-to-nz/bringing-food-to-nz",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "현행 공식 식품분류별 본문을 검색 결과에서 확인. 직접 open은 도구 오류."
    },
    "mpi_declare": {
      "label": "MPI: How to declare items when arriving in NZ",
      "url": "https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/how-to-declare-items-when-arriving-in-nz",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "nz_customs_risk": {
      "label": "NZ Customs: What you can and cannot bring",
      "url": "https://www.customs.govt.nz/travel-to-and-from-new-zealand/prohibited-and-restricted-items",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "mpi_plant_ihs": {
      "label": "Personal Consignments of Products for Human Consumption and Personal Effects 2021 — IHS",
      "url": "https://www.mpi.govt.nz/dmsdocument/49096/direct",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "원 규정 문서 식별. PDF 전체는 직접 다운로드 불가; 상세 식품 판정은 현행 MPI tool 및 아래 MPI 해설로 대조."
    },
    "mpi_animal_ihs": {
      "label": "Personal Consignments of Animal Products 2025 — IHS",
      "url": "https://www.mpi.govt.nz/dmsdocument/39272/direct",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "현행 원 규정 식별 및 dairy/egg 본문 일부 확인. stocks/seafood는 같은 원 규정에 연결된 공식 food tool로 확인."
    },
    "mpi_pork_response": {
      "label": "MPI response to submissions — personal plant-products standard / pork-meat clarification",
      "url": "https://www.mpi.govt.nz/dmsdocument/48775/direct#page=14",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "MPI 답변 본문 확인: 상업 제조·포장, 상온보관, 돼지고기 성분 5% 미만, 1kg 미만 식품 예외 명시. 원문이 less than 1 kg이므로 이 해설을 사용할 때는 1kg 미만으로 표기."
    },
    "mpi_pork_rmp": {
      "label": "Personal Consignments of Animal Products — Risk Management Proposal, 2019 urgent amendment explanation",
      "url": "https://www.mpi.govt.nz/dmsdocument/39275/direct#page=11",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "돼지고기 금지 범위 변경 설명: canned/retorted, floss 등은 금지. animal-product-based flavours/stock 및 5% 미만 meat-ingredient food는 당시 개정의 영향 대상 아님. 현행 tool의 별도 분류와 함께 해석."
    },
    "mpi_rice_ihs": {
      "label": "Stored Plant Products for Human Consumption 2025 — IHS, rice table",
      "url": "https://www.mpi.govt.nz/dmsdocument/1663/direct#page=17",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "한국 포함 지정국 소매판매 포장 쌀 최대 25kg, 또는 모든 국가 진공 소매포장 쌀의 검역서류·검사 요건 표 확인. 이 숫자를 개인 항공 수하물 허용량으로 해석하면 안 됨."
    },
    "china_customs_2026": {
      "label": "Shanghai Customs: prohibited animals/plants/products carried or mailed into China",
      "url": "https://english.shanghai.gov.cn/en-ImmigrationCustoms/20260427/a98a636d9b064c70bb16d72816ca7953.html",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "china_layover": {
      "label": "Shanghai Government / Customs: fruit during a layover",
      "url": "https://english.shanghai.gov.cn/en-ImmigrationCustoms/20241120/c3a5f1e4d3444229a8bbf9659bd50e31.html",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "china_catalogue": {
      "label": "Agriculture / China Customs Announcement 470 prohibited quarantine items",
      "url": "https://npc.chinaport.gov.cn/npcdeclhome/home/pages/notice/%E7%AE%A1%E9%99%90%E7%9B%AE%E5%BD%95.html",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "mpi_food_safety": {
      "label": "MPI: Safe food preparation, cooking and storage at home",
      "url": "https://www.mpi.govt.nz/food-safety-home/preparing-and-storing-food-safely-at-home/safe-food-preparation-cooking-and-storage-at-home",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "mpi_rice_safety": {
      "label": "MPI: Bacillus cereus bacteria in rice and other starchy food",
      "url": "https://www.mpi.govt.nz/food-safety-home/food-poisoning-symptoms-causes/bacillus-cereus-bacteria-rice-starchy-food",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "chc_security": {
      "label": "Christchurch Airport: Check-in, screening and restricted items",
      "url": "https://www.christchurchairport.co.nz/travellers/flights/before-you-fly/",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "mpi_korean_info": {
      "label": "MPI: Resources in other languages for travellers, Korean material",
      "url": "https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/declare-or-dispose-information-in-other-languages",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "nzeta": {
      "label": "Immigration NZ · NZeTA",
      "url": "https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "nztd": {
      "label": "NZTD · 작성 시점·경유 조건",
      "url": "https://www.travellerdeclaration.govt.nz/completing-your-declaration/",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "mpi_penalty": {
      "label": "MPI · 신고를 빠뜨린 경우",
      "url": "https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/what-happens-if-you-fail-to-declare",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "maui_included": {
      "label": "Maui · 기본 제공 물품",
      "url": "https://www.maui-rentals.com/travel-info/whats-included",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "christmas": {
      "label": "Employment NZ · 크리스마스 영업 제한",
      "url": "https://www.employment.govt.nz/leave-and-holidays/public-holidays/restricted-trading-days-for-shops",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "csair_liquids": {
      "label": "중국남방항공 · 기내 액체 규정",
      "url": "https://www.csair.com/newh5/en/tourguide/luggage_service/carryon_luggage/liquid/",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "fx": {
      "label": "ExchangeRate-API · NZD 환율",
      "url": "https://open.er-api.com/v6/latest/NZD",
      "kind": "가격·환율",
      "checkedAt": "2026-12-05",
      "note": "가격표 환산은 2026-12-05 09:02 KST 기준 1 NZD=709.140715원. 카드 청구액·환전 수수료 제외. 홈의 실시간 갱신 환율과 별도인 비교용 스냅샷."
    },
    "neoguri": {
      "label": "농심몰 · 얼큰한너구리 120g",
      "url": "https://nongshimmall.com/product/detail.html?product_no=2639",
      "kind": "제조사 제품",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "neoguri_label": {
      "label": "농심 · 너구리 원재료 라벨",
      "url": "https://nongshimmall.com/product_info/101003489.jpg",
      "kind": "제조사 제품",
      "checkedAt": "2026-12-05",
      "note": "쇠고기는 함유, 돼지고기·닭고기는 같은 시설 문구. 육류 함량은 표시되지 않음."
    },
    "ojingeo": {
      "label": "농심몰 · 오징어짬뽕 124g",
      "url": "https://nongshimmall.com/product/detail.html?product_no=2668",
      "kind": "제조사 제품",
      "checkedAt": "2026-12-05",
      "note": ""
    },
    "ojingeo_label": {
      "label": "농심 · 오징어짬뽕 원재료 라벨",
      "url": "https://nongshimmall.com/product_info/101003504.jpg",
      "kind": "제조사 제품",
      "checkedAt": "2026-12-05",
      "note": "돼지고기·쇠고기 함유. 스프류 중 오징어 8.7%는 육류 함량의 증명이 아님."
    },
    "legacy": {
      "label": "기존 HTML · 식단·장보기 원본",
      "url": "https://sangho1978.github.io/naju17/legacy.html#nz-grocery-section",
      "kind": "기존 여행 자료",
      "checkedAt": "2026-12-05",
      "note": "4인분 레시피·과거 환율·다른 지역 가격 메모는 참고 자료로 보존."
    },
    "current_trip": {
      "label": "현재 여행 일정·서류",
      "url": "https://sangho1978.github.io/naju17/guide/#days",
      "kind": "기존 여행 자료",
      "checkedAt": "2026-12-05",
      "note": "12/15–29 캠퍼밴 14박, 12/20 밀포드 투어 피크닉 점심 포함을 기준으로 재계산."
    },
    "price_rice_nz": {
      "label": "NZ · 백미 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/lines/sunrice-cal-white-medium-5kg",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_rice_kr": {
      "label": "한국 · 백미 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EC%8C%8010kg%27",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_milk_nz": {
      "label": "NZ · 일반 우유 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/milk",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_milk_kr": {
      "label": "한국 · 일반 우유 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EC%9A%B0%EC%9C%A02l",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_eggs_nz": {
      "label": "NZ · 계란 판매처",
      "url": "https://merivale.store.freshchoice.co.nz/category/eggs",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 3주 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_eggs_kr": {
      "label": "한국 · 계란 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EA%B3%84%EB%9E%8010",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_bread_nz": {
      "label": "NZ · 식빵 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/bread",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 2개월 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_bread_kr": {
      "label": "한국 · 식빵 판매처",
      "url": "https://emart.ssg.com/disp/category.ssg?dispCtgId=6000213413",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1일 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_oats_nz": {
      "label": "NZ · 오트밀 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/lines/hb-rolled-oats-750g",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_oats_kr": {
      "label": "한국 · 오트밀 판매처",
      "url": "https://emart.ssg.com/item/itemView.ssg?itemId=1000013351493&siteNo=6001&salestrNo=2037",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_pasta_nz": {
      "label": "NZ · 스파게티 면 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/pasta",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1개월 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_pasta_kr": {
      "label": "한국 · 스파게티 면 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%23%EC%8A%A4%ED%8C%8C%EA%B2%8C%ED%8B%B0%EB%A9%B4",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_potatoes_nz": {
      "label": "NZ · 감자 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/potatoes",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 2주 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_potatoes_kr": {
      "label": "한국 · 감자 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EA%B0%90%EC%9E%901kg",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_onions_nz": {
      "label": "NZ · 양파 판매처",
      "url": "https://merivale.store.freshchoice.co.nz/category/fruit-vegetables",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1일 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_onions_kr": {
      "label": "한국 · 양파 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EC%96%91%ED%8C%8C%EB%A7%9D",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_carrots_nz": {
      "label": "NZ · 당근 판매처",
      "url": "https://merivale.store.freshchoice.co.nz/category/fruit-vegetables",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1일 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_carrots_kr": {
      "label": "한국 · 당근 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EB%8B%B9%EA%B7%BC",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1일 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_bananas_nz": {
      "label": "NZ · 바나나 판매처",
      "url": "https://merivale.store.freshchoice.co.nz/category/fruit-vegetables",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1일 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_bananas_kr": {
      "label": "한국 · 바나나 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EB%B0%94%EB%82%98%EB%82%98%EB%82%98",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_chicken_nz": {
      "label": "NZ · 냉장 닭가슴살 판매처",
      "url": "https://merivale.store.freshchoice.co.nz/category/meat",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1주 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_chicken_kr": {
      "label": "한국 · 냉장 닭가슴살 판매처",
      "url": "https://emart.ssg.com/item/itemView.ssg?itemId=0000009058495&siteNo=7009&salestrNo=2551",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1일 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_beef_mince_nz": {
      "label": "NZ · 소고기 다짐육 판매처",
      "url": "https://merivale.store.freshchoice.co.nz/category/meat",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1주 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_beef_mince_kr": {
      "label": "한국 · 소고기 다짐육 판매처",
      "url": "https://emart.ssg.com/disp/category.ssg?dispCtgId=6000224077",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_oil_nz": {
      "label": "NZ · 카놀라 식용유 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/cooking-oils",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_oil_kr": {
      "label": "한국 · 카놀라 식용유 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EC%8B%9D%EC%9A%A9",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_soy_nz": {
      "label": "NZ · 간장 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/sauces-marinades-mustard",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 3개월 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_soy_kr": {
      "label": "한국 · 간장 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EC%A7%84%EA%B0%84%EC%9E%A5",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_gochujang_nz": {
      "label": "NZ · 고추장 판매처",
      "url": "https://kensmart.co.nz/products/sajo-gochujang-red-pepper-paste-500g",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_gochujang_kr": {
      "label": "한국 · 고추장 판매처",
      "url": "https://emart.ssg.com/item/itemView.ssg?itemId=1000547171356&siteNo=6001&salestrNo=2037",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_sesame_oil_nz": {
      "label": "NZ · 참기름 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/cooking-oils",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_sesame_oil_kr": {
      "label": "한국 · 참기름 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EC%B0%B8%EA%B8%B0%EB%A6%84",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_salt_nz": {
      "label": "NZ · 소금 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/spices-cooking-needs",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_salt_kr": {
      "label": "한국 · 소금 판매처",
      "url": "https://emart.ssg.com/item/itemView.ssg?itemId=1000674055428&siteNo=6001&salestrNo=2037",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_pepper_nz": {
      "label": "NZ · 분말 후추 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/spices-cooking-needs",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_pepper_kr": {
      "label": "한국 · 분말 후추 판매처",
      "url": "https://emart.ssg.com/item/itemView.ssg?itemId=0000007335722&siteNo=6001&salestrNo=2037",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_garlic_nz": {
      "label": "NZ · 다진 마늘 판매처",
      "url": "https://barrington.store.freshchoice.co.nz/category/spices-cooking-needs",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_garlic_kr": {
      "label": "한국 · 다진 마늘 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EB%8B%A4%EC%A7%84%EB%A7%88%EB%8A%98",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 1일 전 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_ramen_nz": {
      "label": "NZ · 신라면 5개 판매처",
      "url": "https://kensmart.co.nz/collections/all?page=12",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "price_ramen_kr": {
      "label": "한국 · 신라면 5개 판매처",
      "url": "https://emart.ssg.com/search.ssg?query=%EC%8B%A0%EB%9D%BC%EB%A9%B45%EC%9E%85",
      "kind": "판매처 표본",
      "checkedAt": "2026-12-05",
      "note": "2026-12-05 조회 · 당일 수집 · 실제 결제·방문일 가격 및 재고는 미검증."
    },
    "maui_river_power": {
      "label": "Maui River NZ · 차량 사양·충전 권장",
      "url": "https://www.maui-rentals.com/motorhome-hire-new-zealand/6-berth-campervan-river",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "130L 냉장고·가스레인지·240V 전자레인지. 첫날 및 약 2박마다 14–16시간 전원 연결 권장. 실제 배정 차량 사양·상태는 인수 확인."
    },
    "maui_battery_faq": {
      "label": "Maui FAQ · 12V 생활배터리와 외부 전원",
      "url": "https://www.maui-rentals.com/faqs/support/solutions/5000160332",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "냉장고는 충전된 생활배터리로 작동. 주행 충전만으로 완충 보장하지 않으며 냉장고는 계속 켜 두도록 안내."
    },
    "glentanner_facilities": {
      "label": "Glentanner · 공용주방·냉장고·BBQ",
      "url": "https://www.glentanner.co.nz/holiday-park-facilities/",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "공용주방 전기기기·냉장고·냉동고·가스 BBQ 제공. 현장 식료품점 없음. 공용 냉장고 빈자리 미확인; 카페 영업정보는 홈페이지와 상충."
    },
    "glentanner_nonpowered": {
      "label": "Glentanner · 비전원 사이트도 공용시설 이용",
      "url": "https://www.glentanner.co.nz/non-powered-sites/",
      "kind": "공식 기준",
      "checkedAt": "2026-12-05",
      "note": "비전원 투숙객 공용주방·샤워·BBQ 이용 가능. 7.7m 차량 수용은 별도 확인 유지."
    }
  },
  "reviews": [
    {
      "id": "review-chc-2023-anchovy",
      "title": "2. 11/6(월) ~ 7(화) 출국, 뉴질랜드 남섬(크라이스트처치) 이동",
      "date": "2024-06-08",
      "tripDate": "2023-11-06~07",
      "summary": "멸치볶음이 포함된 식품 목록을 신고하고 추가 질문·X-ray 후 통과한 기록.",
      "limitation": "특정 요리의 재료·함량은 공개되지 않음. 2023년 입국 사례.",
      "url": "https://parkdonggyun.tistory.com/407",
      "confidence": "품목 경험 확인"
    },
    {
      "id": "review-akl-2024-rice-ramen",
      "title": "뉴질랜드 가족여행기 24.07.24~08.04",
      "date": "2025-02-14",
      "tripDate": "2024-07-24~08-04; 오클랜드 입국 2024-07-25",
      "summary": "햇반·컵라면을 신고하고 2024/7/25 오클랜드 입국한 기록.",
      "limitation": "컵라면 브랜드·현재 성분표가 없어 너구리·오징어짬뽕 승인으로 일반화할 수 없음.",
      "url": "https://carpong.tistory.com/93",
      "confidence": "품목 경험 확인"
    },
    {
      "id": "review-akl-2025-process",
      "title": "[뉴질랜드 1-2일차] 대한항공 오클랜드 직항 → 입국심사 후기 → 퀸즈타운 제트스타 → 퍼그버거",
      "date": "2025-01-03",
      "tripDate": "정확한 여행일 미확인",
      "summary": "한글·영문 식품 목록과 수량을 준비하는 입국 과정을 참고.",
      "limitation": "정확한 입국일·제품별 허용 결과를 모두 확인하지 못해 절차 참고만.",
      "url": "https://taeky.tistory.com/97",
      "confidence": "절차·과거 경험 참고"
    },
    {
      "id": "review-nz-2023-kimchi-garlic",
      "title": "집에서 한 음식을 해외로 들고갈때 세관, 입국 신고서를 무사통과한 후기 (뉴질랜드)",
      "date": "2023-03-15",
      "tripDate": "게시 당시 최근 한국에서 뉴질랜드 귀국; 정확한 날짜 미상",
      "summary": "김치는 통과하고 충분히 절여지지 않은 마늘은 폐기됐다고 서술.",
      "limitation": "제품·입국일 미상. 원문의 신고 축소·부정확한 번역 조언은 채택하지 않음.",
      "url": "https://cloudnarchive.tistory.com/entry/집에서-한-음식을-해외로-들고갈때-세관-입국-신고서를-무사통과한-후기-뉴질랜드",
      "confidence": "절차·과거 경험 참고"
    },
    {
      "id": "review-campervan-2024-shopping",
      "title": "[뉴질랜드/푸카키] 후커벨리, 글렌테너 홀리데이파크 후기",
      "date": "2025-01-07",
      "tripDate": "2024-11; 연결된 같은 여행 준비글에서 확인",
      "summary": "글렌테너 주변 장보기 제약과 푸카키 연어를 먹을 때 양념 준비 경험.",
      "limitation": "2024/11 여행의 동선 참고. 식품 반입 허용을 증명하는 글이 아님.",
      "url": "https://traveldot.tistory.com/88?category=1258478",
      "confidence": "절차·과거 경험 참고"
    },
    {
      "id": "review-akl-2017-gochujang",
      "title": "뉴질랜드 여행 준비 2화! 해외 숙소 예약 팁! 입국 심사 준비물 체크!",
      "date": "2017-12-15",
      "tripDate": "정확한 여행일 미상; 2017년 게시",
      "summary": "고추장 등 시판 한식 재료를 가져간 오래된 여행 준비 경험.",
      "limitation": "2017년 글이라 현재 통관 판정 근거에서 제외하고 과거 경험으로만 표시.",
      "url": "https://dingplayer.tistory.com/entry/뉴질랜드-여행-준비-2화-해외-숙소-예약-팁-입국-심사-준비물-체크-현지-액티비티-예약-사항-확인-환전은-얼마나",
      "confidence": "절차·과거 경험 참고"
    }
  ],
  "englishFoodList": "FOOD DECLARATION WORKSHEET — New Zealand (12 Dec 2026)\nFor personal consumption during a campervan trip. Not for sale. All food actually carried must be declared. This is an inspection aid, not a clearance permit. Verify package counts and ingredients before presenting.\n\nA. INTENDED FOOD — CONFIRM UNKNOWN PACKAGE COUNTS (15 types)\n1. Haeuirak double-roasted seaweed sheets (gimbap nori)\nQuantity: 23 g (10 sheets) per pack; confirm count\nPurpose: For making gimbap (rice rolls)\nIngredients: 100% Korean seaweed (label)\n\n2. Sesame oil sachets\nQuantity: 3 mL per sachet; confirm count\nPurpose: Seasoning for rice, gimbap and vegetables\nIngredients: Sesame oil; full ingredient list not verified\n\n3. Um Tree wasabi soy sauce sachets\nQuantity: 10 g per sachet; confirm count\nPurpose: Dipping sauce for sashimi or salmon\nIngredients: Wasabi soy sauce; full ingredient list not verified\n\n4. Sempio Jin soy sauce Gold F3\nQuantity: 250 mL per bottle; confirm count\nPurpose: Seasoning soups, stir-fries and side dishes\nIngredients: Soy sauce; full ingredient list not verified\n\n5. Dried ground red chilli pepper (gochugaru), repacked\nQuantity: 100 g, one repacked container\nPurpose: Seasoning pancakes, soups and spicy dishes\nIngredients: Labeled ground red chilli; source package and other ingredients not verified\n\n6. Yechannwon freeze-dried kimchi soup\nQuantity: 2 boxes × 50 g = 100 g (10 sachets)\nPurpose: Instant kimchi soup for meals\nIngredients: 24.15% kimchi, salted shrimp, anchovy fish sauce/extract; label declares soy, wheat, shrimp and clam\n\n7. Dongwon Tuna Fish Sauce Original (Jin), 240 g\nQuantity: 240 g per bottle; confirm count\nPurpose: Liquid seasoning for soups and stews\nIngredients: 80% smoked tuna extract (front label); check exact full 240 g label\n\n8. Jongga canned stir-fried kimchi\nQuantity: 4 cans × 160 g = 640 g (520 g drained weight)\nPurpose: Side dish, fried rice and kimchi pancakes\nIngredients: Stir-fried kimchi; full ingredients not verified\n\n9. Sing Song freeze-dried soybean paste soup with crab\nQuantity: 50 g per box (5 × 10 g); confirm number of boxes\nPurpose: Instant soybean paste soup for meals\nIngredients: 35.2% soybean paste, 3% crab (front label); full ingredients not verified; shared-facility warning is not an ingredient list\n\n10. Beksul white sugar\nQuantity: 400 g per pack; confirm count\nPurpose: Sweetener for cooking and seasoning\nIngredients: White sugar (label)\n\n11. Beksul anchovy and dried herring stock rings (broth seasoning)\nQuantity: 2 packs × 80 g = 160 g (40 rings)\nPurpose: Making broth for soups, stews and noodles\nIngredients: Anchovy 15.2%, dried herring (dipori) 1.3% as labeled; full ingredients not verified\n\n12. Nongshim Spicy Neoguri instant noodles\nQuantity: 5 packs (120 g each, check label)\nPurpose: Quick lunch or dinner\nIngredients: Previously reviewed label lists beef and egg; exact package and percentages unverified\n\n13. Nongshim Squid Jjamppong instant noodles\nQuantity: 5 packs (124 g each, check label)\nPurpose: Quick lunch or dinner\nIngredients: Previously reviewed label lists pork, beef and egg; verify exact packet and percentages\n\n14. Ottogi Jin Ramen instant noodles\nQuantity: 4 packs; verify flavour and weight\nPurpose: Quick lunch or dinner\nIngredients: Exact flavour and ingredients not verified\n\n15. Cooked instant rice\nQuantity: 7 packs; verify package weight\nPurpose: Ready-to-heat rice for campervan meals\nIngredients: Plain cooked rice planned; verify actual product label\n\nB. PURCHASED — INCLUDE ONLY IF ACTUALLY CARRIED (7 types)\n1. Ottogi dried cut seaweed (wakame)\nQuantity: 50 g purchased; confirm whether carried\nPurpose: For making seaweed soup\nIngredients: Dried seaweed; check label\n\n2. Sunchang Gold seasoned soybean paste (ssamjang)\nQuantity: 2 × 170 g = 340 g purchased; confirm whether carried\nPurpose: Dipping paste for grilled food and vegetables\nIngredients: Seasoned soybean paste; verify complete ingredients\n\n3. Ottogi Korean pancake mix\nQuantity: 500 g purchased; confirm whether carried\nPurpose: For making Korean savoury pancakes\nIngredients: Flour mix; verify ingredient label\n\n4. Ottogi dried wheat noodles\nQuantity: 700 g purchased; confirm whether carried\nPurpose: For making noodle dishes\nIngredients: Dried noodles; verify label\n\n5. Ottogi ground black pepper\nQuantity: 20 g purchased; confirm whether carried\nPurpose: Seasoning soups and grilled meat\nIngredients: Ground pepper; verify label\n\n6. Beksul herb seasoning salt\nQuantity: 50 g purchased; confirm whether carried\nPurpose: Seasoning grilled meat and vegetables\nIngredients: Seasoned salt with herbs; verify full ingredient list\n\n7. Himalayan salt\nQuantity: 160 g purchased; confirm whether carried\nPurpose: Cooking salt\nIngredients: Salt; verify label\n\nInstant noodles: 14 packs (5 Neoguri, 5 Squid Jjamppong, 4 Jin Ramen). Cooked rice: 7 packs. Remove any food not carried and add any other food packed. Do not claim an item is free of meat, egg or honey without checking the exact label.",
  "riceScenarios": [
    {
      "label": "현재 혼합 식단",
      "quantity": "5kg",
      "note": "밥식16회×3명×생쌀90g=4.32kg. 나머지는 빵·면·외식. 약0.68kg 여유."
    },
    {
      "label": "아침·저녁을 거의 모두 밥",
      "quantity": "8–9kg",
      "note": "28회×3명×90g=7.56kg. 점심 볶음밥·여유분을 더할 때 현지 추가 구매."
    },
    {
      "label": "외식·빵·면을 더 자주",
      "quantity": "약3kg",
      "note": "밥식10회×3명×90g=2.7kg. 실제 일정 변경에 맞춰 남은 양을 먼저 확인."
    }
  ]
};
