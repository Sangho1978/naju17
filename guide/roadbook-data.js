// Coastal itinerary shopping and golf planning snapshots.
export const roadbookData = {
  "meta": {
    "checkedAt": "2026-12-09",
    "people": 3,
    "fx": {
      "rate": 709.140715,
      "date": "2026-12-05 09:02 KST",
      "url": "https://open.er-api.com/v6/latest/NZD"
    }
  },
  "power": {
    "title": "냉장고 확인이 첫 장보기의 기준입니다",
    "summary": "외부 전원이 없어도 충전된 12V 생활배터리로 냉장고가 작동합니다. 다만 Maui는 첫날 전원 연결을 권장하므로 첫 2박 자립을 보장할 수 없습니다. 실제 차량의 배터리 상태와 냉장 온도 2–5°C를 확인한 뒤 아래 두 안 중에서 선택하세요.",
    "states": [
      {
        "id": "cold",
        "label": "냉장 유지 확인",
        "title": "상온 기본품 + 첫 이틀 최소 냉장품",
        "description": "15일 저녁 소고기 스테이크를 당일 조리합니다. 16일 점심은 라면 4봉(안전한 취사 장소) 또는 간편식입니다.",
        "items": [
          "첫날 구이용 소고기 800–900g·계란 12개. UHT 우유 소포장을 우선합니다.",
          "배추김치 500g을 첫날 구매하되 냉장 유지가 어려우면 17일까지 보류. 치즈·요거트·두부는 필요 시 17일 이후.",
          "냉장품은 마지막에 담고 냉장고에 넣습니다. 16일 연어 또는 햄은 운송 중 냉장 유지 확인 후 당일 구매."
        ]
      },
      {
        "id": "ambient",
        "label": "배터리·냉장 미확인",
        "title": "상온 식단으로 바꾸고 충전 대안 확인",
        "description": "차량 전원 문제는 인수 담당자와 먼저 해결합니다. 고기·우유를 실어 놓고 냉각을 기다리는 계획을 피합니다.",
        "items": [
          "밥과 상온 카레/소스·참치캔으로 15·16일 저녁을 교체합니다. 기존 식사를 바꾸는 것이므로 추가 구매량으로 계산하지 않습니다.",
          "미개봉 상태로 상온 보관 가능한 UHT 우유·빵·또띠아·통과일·통조림을 중심으로 준비하고, 개봉 후 한 끼에 소비합니다.",
          "Glentanner 공용주방·냉장고는 보조 수단입니다. 빈자리와 이용시간을 확인하세요. 공용시설 이용과 차량 배터리 충전은 별개입니다."
        ]
      }
    ],
    "checks": [
      "첫 2박은 외부 전원 없는 사이트라고 인수 담당자에게 알려 실제 배정 차량의 배터리 충전 상태와 자립 가능 여부를 확인한다.",
      "냉장고가 주행·정차 중 계속 작동하는지 직접 확인하고 온도계로 2–5°C 도달 여부를 확인한 뒤 냉장 식품을 적재한다.",
      "배터리 잔량 표시 읽는 법·저전압 경고·충전 필요 시 조치·연락처를 안내받는다. 장거리 주행이나 태양광만으로 2박 유지된다고 단정하지 않는다.",
      "가스레인지 점화, LPG 잔량, 냄비·팬·뚜껑, 청수, 12V USB, 손전등과 휴대용 배터리를 확인한다.",
      "배터리 상태가 불충분하다면 출발 전 업체가 제시하는 충전·차량 조치 또는 전원 사이트 대안을 정합니다. 둘째 밤 공용주방 이용과 차량 생활배터리 충전은 별개입니다.",
      "차량 전자레인지·240V 콘센트·전기토스터는 외부 전원이 필요합니다. 첫날은 가스레인지를 쓰고, 둘째 날은 Glentanner 공용주방도 이용할 수 있습니다.",
      "17일 Creeksyde 전원 사이트에서 충전합니다. Maui는 약 2박마다 14–16시간 전원 연결을 권장하며, 주행·태양광만으로 완충을 보장하지 않습니다."
    ],
    "firstMeals": [
      {
        "date": "2026-12-15",
        "menu": "소고기 스테이크·구이 버섯·쌈채소·배추김치·건조블럭 김칫국·햇반 3개. 소고기 800–900g은 15일 저녁 당일분.",
        "backup": "냉장 유지가 안 되면 밥과 상온 소스·참치로 교체합니다. 전기밥솥·전자레인지 사용을 전제하지 않습니다."
      },
      {
        "date": "2026-12-16",
        "menu": "건조블럭 된장국·계란후라이·햇반 2개·식빵, 점심 라면 4봉, 저녁 연어 또는 햄구이·김칫국·햇반 3개.",
        "backup": "공용주방을 이용할 수 있습니다. 연어 운송 중 냉장을 유지할 수 없으면 상온 카레·밥으로 교체합니다."
      },
      {
        "date": "2026-12-17",
        "menu": "시리얼·UHT 우유·과일, 점심 잔치국수, 저녁 양고기 구이·버섯·미역국·밥.",
        "backup": "Creeksyde에서 외부 전원을 연결합니다. Glentanner 카페는 공식 영업 안내가 서로 달라 식사를 해결할 곳으로 확정하지 않습니다."
      }
    ],
    "sources": [
      {
        "label": "Maui River NZ 공식 사양·충전 안내",
        "url": "https://www.maui-rentals.com/motorhome-hire-new-zealand/6-berth-campervan-river"
      },
      {
        "label": "Maui 공식 FAQ · 생활배터리·외부 전원",
        "url": "https://www.maui-rentals.com/faqs/support/solutions/5000160332"
      },
      {
        "label": "Glentanner 공용주방·냉장고·BBQ·식수",
        "url": "https://www.glentanner.co.nz/holiday-park-facilities/"
      },
      {
        "label": "Glentanner 비전원 사이트·공용시설 이용",
        "url": "https://www.glentanner.co.nz/non-powered-sites/"
      },
      {
        "label": "MPI · 안전한 음식 조리·냉장·남은 밥",
        "url": "https://www.mpi.govt.nz/food-safety-home/preparing-and-storing-food-safely-at-home/safe-food-preparation-cooking-and-storage-at-home"
      }
    ]
  },
  "shops": [
    {
      "id": "hornby",
      "name": "PAK’nSAVE Hornby",
      "region": "Christchurch",
      "address": "The Hub, 418 Main South Road, Hornby, Christchurch 8042",
      "query": "PAK’nSAVE Hornby The Hub, 418 Main South Road, Hornby, Christchurch 8042",
      "opening": "매일 07:00–22:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "쌀·파스타·통조림·물·생활용품, 첫날 저녁의 최소 냉장 재료"
      ],
      "note": "공항/차량 인수 후 남쪽으로 출발할 때의 기본 후보입니다. 실제 차량 인수 지점에서 내비게이션으로 동선을 확인하세요. 특정 품목의 최저가를 확인한 지점은 아닙니다.",
      "website": "https://www.paknsave.co.nz/south-island/canterbury/hornby",
      "sources": [
        {
          "label": "PAK’nSAVE Hornby 공식 지점",
          "url": "https://www.paknsave.co.nz/south-island/canterbury/hornby"
        }
      ]
    },
    {
      "id": "moorhouse",
      "name": "PAK’nSAVE Moorhouse",
      "region": "Christchurch",
      "address": "297 Moorhouse Avenue, Sydenham, Christchurch 8011",
      "query": "PAK’nSAVE Moorhouse 297 Moorhouse Avenue, Sydenham, Christchurch 8011",
      "opening": "매일 07:00–22:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "Ken’s Mart Sydenham에서 한국 식품을 산 뒤 일반 식재료 구매"
      ],
      "note": "이 동선을 택하면 Moorhouse 1곳에서 일반 장보기를 마칩니다. Hornby까지 함께 들를 필요는 없습니다.",
      "website": "https://www.paknsave.co.nz/south-island/canterbury/moorhouse",
      "sources": [
        {
          "label": "PAK’nSAVE Moorhouse 공식 지점",
          "url": "https://www.paknsave.co.nz/south-island/canterbury/moorhouse"
        }
      ]
    },
    {
      "id": "kens_sydenham",
      "name": "Ken’s Mart Sydenham",
      "region": "Christchurch",
      "address": "290a Colombo Street, Sydenham, Christchurch 8023",
      "query": "Ken’s Mart Sydenham 290a Colombo Street, Sydenham, Christchurch 8023",
      "opening": "공식 매장 안내에서 방문일 영업시간 별도 확인 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "라면·김·고추장·된장 등 필요한 한국 식품의 상온 소포장"
      ],
      "note": "한국 식품이 필요할 때 한 지점만 선택합니다. 신라면 온라인 표본은 있지만 너구리·오징어짬뽕의 해당 지점 재고·가격은 미확인입니다. 김치 등 냉장품은 첫 2박 냉장 유지가 불확실하면 17일 이후로 미룹니다.",
      "website": "https://kensmart.co.nz/pages/store",
      "sources": [
        {
          "label": "Ken’s Mart Sydenham 공식 지점",
          "url": "https://kensmart.co.nz/pages/store"
        }
      ]
    },
    {
      "id": "kens_wairakei",
      "name": "Ken’s Mart Wairakei",
      "region": "Christchurch",
      "address": "291 Wairakei Road, Bryndwr, Christchurch 8053",
      "query": "Ken’s Mart Wairakei 291 Wairakei Road, Bryndwr, Christchurch 8053",
      "opening": "공식 매장 안내에서 방문일 영업시간 별도 확인 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "라면·김·고추장·된장 등 필요한 한국 식품의 상온 소포장"
      ],
      "note": "한국 식품이 필요할 때 한 지점만 선택합니다. 신라면 온라인 표본은 있지만 너구리·오징어짬뽕의 해당 지점 재고·가격은 미확인입니다. 김치 등 냉장품은 첫 2박 냉장 유지가 불확실하면 17일 이후로 미룹니다.",
      "website": "https://kensmart.co.nz/pages/store",
      "sources": [
        {
          "label": "Ken’s Mart Wairakei 공식 지점",
          "url": "https://kensmart.co.nz/pages/store"
        }
      ]
    },
    {
      "id": "barrington",
      "name": "FreshChoice Barrington",
      "region": "Christchurch",
      "address": "256 Barrington Street, Christchurch 8024",
      "query": "FreshChoice Barrington 256 Barrington Street, Christchurch 8024",
      "opening": "매일 07:00–22:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "CHC 가격 비교 기준 지점 · Sydenham 인근의 대안"
      ],
      "note": "가격 비교 표본을 조회한 지점입니다. 이 가격을 Hornby·Moorhouse의 가격으로 해석하지 마세요.",
      "website": "https://barrington.store.freshchoice.co.nz/",
      "sources": [
        {
          "label": "FreshChoice Barrington 공식 지점",
          "url": "https://barrington.store.freshchoice.co.nz/"
        }
      ]
    },
    {
      "id": "tekapo",
      "name": "Four Square Tekapo",
      "region": "Tekapo",
      "address": "22 Rapuwai Lane, State Highway 8, Lake Tekapo 7999",
      "query": "Four Square Tekapo 22 Rapuwai Lane, State Highway 8, Lake Tekapo 7999",
      "opening": "매일 08:00–21:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "빵·우유·얼음·당일 식재료 부족분"
      ],
      "note": "12/15 대량 장보기를 대신하기보다 12/16 오전 출발 전 부족분을 보충하기 좋습니다. 제품 가격은 미확인입니다.",
      "website": "https://www.foursquare.co.nz/south-island/canterbury/tekapo",
      "sources": [
        {
          "label": "Four Square Tekapo 공식 지점",
          "url": "https://www.foursquare.co.nz/south-island/canterbury/tekapo"
        }
      ]
    },
    {
      "id": "twizel_mackenzie",
      "name": "Four Square Mackenzie",
      "region": "Twizel",
      "address": "27 Market Place, Twizel 7901",
      "query": "Four Square Mackenzie 27 Market Place, Twizel 7901",
      "opening": "매일 07:15–21:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "Glentanner 전후 부족분·얼음·당일 식재료"
      ],
      "note": "Lake Pukaki에서 Mt Cook으로 갈 때 Twizel은 남쪽으로 추가 이동이 필요합니다. 빠진 물품이 없으면 생략하고, 12/17 Queenstown으로 이동하면서 보충할 수도 있습니다.",
      "website": "https://www.foursquare.co.nz/south-island/canterbury/mackenzie",
      "sources": [
        {
          "label": "Four Square Mackenzie 공식 지점",
          "url": "https://www.foursquare.co.nz/south-island/canterbury/mackenzie"
        }
      ]
    },
    {
      "id": "queenstown",
      "name": "PAK’nSAVE Queenstown",
      "region": "Queenstown / Frankton",
      "address": "302 Hawthorne Drive, Frankton, Queenstown 9300",
      "query": "PAK’nSAVE Queenstown 302 Hawthorne Drive, Frankton, Queenstown 9300",
      "opening": "매일 07:00–22:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "12/17–19 고기·달걀·우유·채소·과일, 건식 부족분",
        "12/21 구이용 소고기·양고기·돼지고기, 채소·달걀·와인 등 부족분"
      ],
      "note": "Queenstown 시내 숙소에 들어가기 전 Frankton에서 장을 봅니다. 18일 골프를 선택하더라도 라운드 후 다시 같은 장을 보는 일정은 잡지 않습니다. 12/21 테아나우→와나카 이동 중 주력 장보기.",
      "website": "https://www.paknsave.co.nz/south-island/otago-and-southland/queenstown",
      "sources": [
        {
          "label": "PAK’nSAVE Queenstown 공식 지점",
          "url": "https://www.paknsave.co.nz/south-island/otago-and-southland/queenstown"
        }
      ]
    },
    {
      "id": "frankton-kims",
      "name": "Kim’s Mart",
      "region": "Queenstown / Frankton",
      "address": "B03, 19 Grant Road, Frankton, Queenstown 9300",
      "query": "Kim’s Mart 19 Grant Road Frankton Queenstown",
      "opening": "매일 09:00–20:00",
      "holiday": "",
      "bestBuys": [
        "김치·라면·쌈장·고추장·한국 식재료 부족분"
      ],
      "note": "퀸즈타운 센트럴 쇼핑센터. 소주 재고·주류 판매 확인 안 됨; 별도 주류점 방문.",
      "website": "https://www.kims.co.nz/",
      "sources": [
        {
          "label": "Kim’s Mart 공식 주소·운영시간",
          "url": "https://www.kims.co.nz/"
        }
      ]
    },
    {
      "id": "frankton-liquorland",
      "name": "Liquorland Frankton",
      "region": "Queenstown / Frankton",
      "address": "317 Hawthorne Drive, Frankton, Queenstown 9371",
      "query": "Liquorland Frankton 317 Hawthorne Drive Queenstown",
      "opening": "일반 안내 09:00–22:00 · 당일 확인",
      "holiday": "",
      "bestBuys": [
        "소주 (현지 재고 미확인)"
      ],
      "note": "전화 +64 3 442 3300. Liquorland 체인은 진로 소주 상품을 취급하나 Frankton 매장 재고·가격은 미확인.",
      "website": "https://www.liquorland.co.nz/store-locations/liquorland-kamo",
      "sources": [
        {
          "label": "Liquorland 매장 목록",
          "url": "https://www.liquorland.co.nz/store-locations/liquorland-kamo"
        },
        {
          "label": "Liquorland 진로 소주 상품 · 지점 재고 문의",
          "url": "https://www.liquorland.co.nz/jinro-24-plain-soju-700ml-795652200679"
        }
      ]
    },
    {
      "id": "teanau",
      "name": "FreshChoice Te Anau",
      "region": "Te Anau",
      "address": "5 Milford Crescent, Te Anau 9600",
      "query": "FreshChoice Te Anau 5 Milford Crescent, Te Anau 9600",
      "opening": "일반 안내 매일 07:00–20:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "Milford 전날 아침거리·간식·저녁 간편식·생수"
      ],
      "note": "12/19 오후에 장보기를 마칩니다. 12/20 투어 출발 전에는 장보기 시간을 잡지 않습니다. 2026 크리스마스 안내 페이지는 본문의 요일과 연도가 맞지 않아 연장영업 시간을 확정하지 않았습니다.",
      "website": "https://teanau.store.freshchoice.co.nz/",
      "sources": [
        {
          "label": "FreshChoice Te Anau 공식 지점",
          "url": "https://teanau.store.freshchoice.co.nz/"
        }
      ]
    },
    {
      "id": "three_parks",
      "name": "New World Three Parks",
      "region": "Wanaka",
      "address": "83 Sir Tim Wallis Drive, Wanaka 9382",
      "query": "New World Three Parks 83 Sir Tim Wallis Drive, Wanaka 9382",
      "opening": "매일 07:00–22:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "서해안·크리스마스 대비 건식과 2일 냉장분"
      ],
      "note": "12/22 주력 장보기 장소입니다. 외부 목록의 10 Ferguson Drive 대신 현재 공식 주소를 사용했습니다. 작은 냉장고에 4일분 생고기를 한꺼번에 넣지 않습니다.",
      "website": "https://www.newworld.co.nz/south-island/otago-and-southland/three-parks",
      "sources": [
        {
          "label": "New World Three Parks 공식 지점",
          "url": "https://www.newworld.co.nz/south-island/otago-and-southland/three-parks"
        }
      ]
    },
    {
      "id": "wanaka",
      "name": "New World Wānaka",
      "region": "Wanaka",
      "address": "20 Dunmore Street, Wanaka 9305",
      "query": "New World Wānaka 20 Dunmore Street, Wanaka 9305",
      "opening": "매일 07:00–22:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "시내 체류 중 소량 보충"
      ],
      "note": "Three Parks와 둘 다 방문할 필요는 없습니다. 숙소·관광 동선에 더 가까운 지점을 선택하세요.",
      "website": "https://www.newworld.co.nz/south-island/otago-and-southland/wanaka",
      "sources": [
        {
          "label": "New World Wānaka 공식 지점",
          "url": "https://www.newworld.co.nz/south-island/otago-and-southland/wanaka"
        }
      ]
    },
    {
      "id": "haast",
      "name": "On the Spot Haast Foodcentre",
      "region": "Haast",
      "address": "5 Pauareka Road, Haast 7886",
      "query": "On the Spot Haast Foodcentre 5 Pauareka Road, Haast 7886",
      "opening": "월–금 08:30–18:00 · 토·일 09:00–17:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "공식 안내: Christmas Day 휴무",
      "bestBuys": [
        "우유·빵·식수·급한 부족분"
      ],
      "note": "공식 운영사 안내 시간을 사용했습니다. 외부 검색 목록의 08:00와 달라 공식 안내를 우선했습니다. 12/25 휴무가 명시되어 있습니다.",
      "website": "https://onthespot.co.nz/store-locations/on-the-spot-haast-foodcentre/",
      "sources": [
        {
          "label": "On the Spot Haast Foodcentre 공식 지점",
          "url": "https://onthespot.co.nz/store-locations/on-the-spot-haast-foodcentre/"
        }
      ]
    },
    {
      "id": "franz",
      "name": "Four Square Franz Josef",
      "region": "Franz Josef",
      "address": "24 Main State Highway 6, Franz Josef 7856",
      "query": "Four Square Franz Josef 24 Main State Highway 6, Franz Josef 7856",
      "opening": "매일 07:45–20:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "공식 2026/12/24 07:45–20:00 · 12/25 휴무 · 12/26 07:45–20:00",
      "bestBuys": [
        "12/24 저녁·12/25 성탄절용 신선식품 소량"
      ],
      "note": "지점 공식 연말 안내에서 2026/12/24 07:45–20:00, 12/25 휴무, 12/26 07:45–20:00를 확인했습니다. 마감 직전보다 16–18시 도착을 목표로 잡습니다. 재고와 임시 변경은 당일 확인하세요.",
      "website": "https://www.foursquare.co.nz/south-island/west-coast/franz-josef",
      "sources": [
        {
          "label": "Four Square Franz Josef 공식 지점",
          "url": "https://www.foursquare.co.nz/south-island/west-coast/franz-josef"
        },
        {
          "label": "Franz Josef 지점 2026 연말 영업",
          "url": "https://www.foursquare.co.nz/holiday-hours?StoreId=%7BC64E9412-E6EE-4114-A726-40CC6FF18FE7%7D"
        },
        {
          "label": "Franz Josef 지점 2026 연말 영업",
          "url": "https://www.foursquare.co.nz/holiday-hours?StoreId=%7BC64E9412-E6EE-4114-A726-40CC6FF18FE7%7D"
        }
      ]
    },
    {
      "id": "hokitika",
      "name": "New World Hokitika",
      "region": "Hokitika",
      "address": "116 Revell Street, Hokitika 7810",
      "query": "New World Hokitika 116 Revell Street, Hokitika 7810",
      "opening": "일반 매일 08:00–21:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "다른 날 경유 시 부족분"
      ],
      "note": "12/25 성탄절 휴무 전제로 전날 보충. 비상 시 영업 여부 직접 확인.",
      "website": "https://www.newworld.co.nz/south-island/west-coast/hokitika",
      "sources": [
        {
          "label": "New World Hokitika 공식 지점",
          "url": "https://www.newworld.co.nz/south-island/west-coast/hokitika"
        }
      ]
    },
    {
      "id": "greymouth",
      "name": "New World Greymouth",
      "region": "Greymouth",
      "address": "Corner High & Marlborough Streets, Greymouth 7805",
      "query": "New World Greymouth Corner High & Marlborough Streets, Greymouth 7805",
      "opening": "일반 매일 07:00–21:00 · 뉴질랜드 현지 시각 · 방문일 변경 가능",
      "holiday": "",
      "bestBuys": [
        "다른 날 경유 시 부족분"
      ],
      "note": "12/25 성탄절 휴무 전제로 전날 보충. 비상 시 영업 여부 직접 확인.",
      "website": "https://www.newworld.co.nz/south-island/west-coast/greymouth",
      "sources": [
        {
          "label": "New World Greymouth 공식 지점",
          "url": "https://www.newworld.co.nz/south-island/west-coast/greymouth"
        }
      ]
    },
    {
      "id": "westport",
      "name": "New World Westport",
      "region": "Westport",
      "address": "244 Palmerston Street, Westport 7825",
      "query": "New World Westport 244 Palmerston Street, Westport 7825",
      "opening": "통상 08:00–20:30",
      "holiday": "12/26 영업시간 다시 확인",
      "bestBuys": [
        "신선식품·물·간식 부족분"
      ],
      "note": "북부 해안 이동 중 장보기",
      "website": "https://www.newworld.co.nz/south-island/west-coast/westport",
      "sources": [
        {
          "label": "공식 매장 안내",
          "url": "https://www.newworld.co.nz/south-island/west-coast/westport"
        }
      ]
    },
    {
      "id": "richmond",
      "name": "PAK’nSAVE Richmond",
      "region": "Nelson",
      "address": "Richmond Mall, Queen/Croucher/Talbot Streets, Richmond 7020",
      "query": "PAK’nSAVE Richmond Richmond Mall, Queen/Croucher/Talbot Streets, Richmond 7020",
      "opening": "통상 07:30–21:00",
      "holiday": "12/26 영업시간 다시 확인",
      "bestBuys": [
        "신선식품·물·간식 부족분"
      ],
      "note": "넬슨 진입 전 보충",
      "website": "https://www.paknsave.co.nz/south-island/nelson/richmond",
      "sources": [
        {
          "label": "공식 매장 안내",
          "url": "https://www.paknsave.co.nz/south-island/nelson/richmond"
        }
      ]
    },
    {
      "id": "motueka",
      "name": "New World Motueka",
      "region": "Motueka",
      "address": "271 High Street, Motueka 7120",
      "query": "New World Motueka 271 High Street, Motueka 7120",
      "opening": "통상 07:30–21:00",
      "holiday": "휴일 변경 확인",
      "bestBuys": [
        "신선식품·물·간식 부족분"
      ],
      "note": "마라하우 진입 전 부족분",
      "website": "https://www.newworld.co.nz/south-island/nelson-city-and-marlborough/motueka",
      "sources": [
        {
          "label": "공식 매장 안내",
          "url": "https://www.newworld.co.nz/south-island/nelson-city-and-marlborough/motueka"
        }
      ]
    },
    {
      "id": "blenheim",
      "name": "PAK’nSAVE Blenheim",
      "region": "Blenheim",
      "address": "1 Westwood Avenue, Springlands, Blenheim 7271",
      "query": "PAK’nSAVE Blenheim 1 Westwood Avenue, Springlands, Blenheim 7271",
      "opening": "통상 07:00–21:00",
      "holiday": "12/27 공식 안내 07:00–21:00",
      "bestBuys": [
        "신선식품·물·간식 부족분"
      ],
      "note": "저녁·다음 날 아침 소량",
      "website": "https://www.paknsave.co.nz/south-island/marlborough/blenheim",
      "sources": [
        {
          "label": "공식 매장 안내",
          "url": "https://www.paknsave.co.nz/south-island/marlborough/blenheim"
        }
      ]
    },
    {
      "id": "kaikoura",
      "name": "New World Kaikoura",
      "region": "Kaikoura",
      "address": "124–128 Beach Road, Kaikōura 7300",
      "query": "New World Kaikoura 124–128 Beach Road, Kaikōura 7300",
      "opening": "통상 08:00–20:00",
      "holiday": "12/28 대체 공휴일 변경 확인",
      "bestBuys": [
        "신선식품·물·간식 부족분"
      ],
      "note": "캠퍼밴 반납 전 최소 구매",
      "website": "https://www.newworld.co.nz/south-island/nelson-city-and-marlborough/kaikoura",
      "sources": [
        {
          "label": "공식 매장 안내",
          "url": "https://www.newworld.co.nz/south-island/nelson-city-and-marlborough/kaikoura"
        }
      ]
    }
  ],
  "stages": [
    {
      "id": "chc15",
      "date": "2026-12-15",
      "dayIndex": 3,
      "title": "첫 장보기 · 상온 기본품과 첫 이틀",
      "when": "인수·냉장 점검 후 출발 전",
      "storeId": "hornby",
      "alternativeIds": [
        "kens_sydenham",
        "moorhouse",
        "kens_wairakei"
      ],
      "purpose": "3인 식단의 분할 구매 예시입니다. 살 때마다 남은 재료와 외식 계획을 먼저 뺍니다.",
      "items": [
        {
          "name": "한인마트 · 쌀·햇반·라면·건식",
          "quantity": "쌀 5kg, 햇반 1개 추가(총 8개), 라면 14봉 중 부족분",
          "note": "면·건조국·육수·미역·부침가루는 검역 통과 및 보유분 확인."
        },
        {
          "name": "한인마트 · 배추김치·황태채",
          "quantity": "김치 500g부터(총 약 1.5kg), 황태채 150–200g",
          "note": "김치는 보유분 없다고 보고 현지 구입. 냉장 불확실하면 17일. 황태채 보관 표시 확인."
        },
        {
          "name": "한인마트 · 양념·채소",
          "quantity": "고추장 200–300g·대파 1단·무 1개·조미김·쌈장",
          "note": "간장·참기름·고춧가루·육수는 준비품 부족분만."
        },
        {
          "name": "대형마트 · 소고기 스테이크",
          "quantity": "800–900g · 15일 저녁 3인분",
          "note": "Sirloin/Scotch fillet. 냉장 유지 확인 후 당일 조리. 첫날 돼지고기는 사지 않음."
        },
        {
          "name": "대형마트 · 생수·채소·과일",
          "quantity": "6–9L·채소 1.5–2kg·과일 1–1.5kg",
          "note": "마늘·양파·버섯·쌈채소 포함. 필요량만 구입."
        },
        {
          "name": "대형마트 · 계란·시리얼·빵·UHT 우유",
          "quantity": "12개(냉장 확인)·600g·1봉·1L 안팎",
          "note": "첫날부터 17일 아침용. 일반 우유·버터는 냉장 확인 후."
        },
        {
          "name": "대형마트 · 참치캔·식용유",
          "quantity": "2–4캔·500mL",
          "note": "비상 상온식 및 조리용."
        },
        {
          "name": "대형마트 · 세제와 생활용품",
          "quantity": "주방세제 250–500mL·빨래 세제 2–4회분",
          "note": "수세미·키친타월·쓰레기봉투·지퍼백·포일·랩·물티슈·화장지·손비누·온도계는 차량 비품 확인 후. 상세 장보기 목록 참조."
        }
      ],
      "next": "16일 Tekapo에서 빠진 것만, 17일 Queenstown에서 신선식품 보충.",
      "note": "Hornby 기본 동선 또는 Ken’s Sydenham + Moorhouse 동선 중 선택. 한인마트를 먼저, 냉장품을 사는 일반 마트를 마지막에 방문합니다. 첫 장보기·정리에 60–90분 여유를 두는 제안입니다.",
      "alternativeNote": "Hornby 기본 동선과 Ken’s Sydenham + Moorhouse 한국 식품 동선 중 하나를 선택합니다. Christchurch의 모든 마트를 순회할 필요는 없습니다."
    },
    {
      "id": "tekapo16",
      "date": "2026-12-16",
      "dayIndex": 4,
      "title": "부족하면 들르기 · 기본은 통과",
      "when": "Tekapo 출발 전 · 필요한 경우",
      "storeId": "tekapo",
      "alternativeIds": [
        "twizel_mackenzie"
      ],
      "purpose": "3인 식단의 분할 구매 예시입니다. 살 때마다 남은 재료와 외식 계획을 먼저 뺍니다.",
      "items": [
        {
          "name": "빵·물·당일 과일",
          "quantity": "전날 잔량에서 모자란 만큼",
          "note": "빠진 물품이 없으면 장보기 생략."
        },
        {
          "name": "점심 라면",
          "quantity": "4봉",
          "note": "첫날 확보한 라면을 사용. 안전하게 가스 취사할 장소에서만 조리."
        },
        {
          "name": "저녁 연어",
          "quantity": "600–750g, 별도 현지 판매처에서 조건부",
          "note": "푸카키 판매처의 영업·재고와 운송 중 냉장 온도 2–5°C를 확인할 때만 구매합니다. 냉장 유지가 어려우면 상온 카레·밥으로 교체합니다."
        }
      ],
      "next": "17일 Frankton PAK’nSAVE. Glentanner 안에는 식료품점이 없습니다.",
      "note": "Twizel은 Mt Cook 방향에서 우회가 생기므로 대안일 뿐입니다. Glentanner 공용 냉장고는 도착 전 운송 중 냉장 유지까지 해결하지 않습니다.",
      "alternativeNote": "Twizel은 Mt Cook 방향 분기점에서 추가 이동이 필요할 수 있어 기본 정차 지점은 아닙니다. 연어는 당일 구매해 바로 먹는 방식을 우선합니다."
    },
    {
      "id": "qt17",
      "date": "2026-12-17",
      "dayIndex": 5,
      "title": "첫 신선식품 보충 · 전원 야영 시작",
      "when": "Frankton 진입 후 시내 숙소 전",
      "storeId": "queenstown",
      "alternativeIds": [],
      "purpose": "3인 식단의 분할 구매 예시입니다. 살 때마다 남은 재료와 외식 계획을 먼저 뺍니다.",
      "items": [
        {
          "name": "양고기 구이용",
          "quantity": "700–900g",
          "note": "17일 저녁·미역국."
        },
        {
          "name": "소고기 스테이크·국거리",
          "quantity": "700–900g + 300–400g",
          "note": "18일 저녁 구이와 소고기 무국."
        },
        {
          "name": "계란·버터·우유·빵·과일",
          "quantity": "잔량 확인",
          "note": "18일 프렌치토스트 및 19일 아침/점심용."
        },
        {
          "name": "김치·쌈채소·버섯·대파",
          "quantity": "김치 500g부터·채소 소량",
          "note": "15일 김치 구매 못 했다면 꼭 확보. 김치볶음밥 19일 및 제육."
        },
        {
          "name": "황태채",
          "quantity": "필요 시 150–200g",
          "note": "15일 못 샀으면 확보, 보관 조건 확인."
        }
      ],
      "next": "19일 Te Anau에서 19–21일 아침 필요분 보충.",
      "note": "Creeksyde 전원 사이트에 연결하고 배터리를 충전합니다. 공식 안내의 완충 연결시간은 14–16시간입니다. 할인가를 보더라도 20일 이후에 먹을 고기까지 한꺼번에 담지 않습니다.",
      "alternativeNote": "17일 사이트 전원·배터리 상태 확인 후 18일 소고기 저녁과 19일 식사에 필요한 만큼만 냉장 구입."
    },
    {
      "id": "ta19",
      "date": "2026-12-19",
      "dayIndex": 7,
      "title": "밀포드 전날 구매 완료",
      "when": "Te Anau 도착 후 오후",
      "storeId": "teanau",
      "alternativeIds": [],
      "purpose": "3인 식단의 분할 구매 예시입니다. 살 때마다 남은 재료와 외식 계획을 먼저 뺍니다.",
      "items": [
        {
          "name": "돼지고기 제육용·햄",
          "quantity": "700–900g · 햄 3인 1끼분",
          "note": "19일 제육, 20일 햄구이·계란국용. 21일 돼지 구이 필요분은 냉장 상태·기한 확인 후."
        },
        {
          "name": "우유·계란·채소",
          "quantity": "1–2L · 6–12개 · 1–1.5kg",
          "note": "20·21일 아침까지 먹을 양에서 기존 재고를 차감."
        },
        {
          "name": "투어 간식·식수",
          "quantity": "과일/바 합계 6–9개 · 부족분",
          "note": "20일 07:50 집합 전에는 마트 방문을 계획하지 않습니다."
        },
        {
          "name": "점심 미포함 인원의 식재료",
          "quantity": "동행 2명 포함 조건 확인 후",
          "note": "확인된 투어 바우처는 1명입니다. 두 명도 점심 포함이면 도시락 재료를 추가로 살 필요는 없습니다."
        }
      ],
      "next": "22일 Wanaka 주력 장보기. 21일 잔량이 부족하면 시내에서 소량 보충.",
      "note": "19일 15:00 NZ 현지 시각까지 투어 점심 선택을 먼저 마칩니다. 골프를 넣더라도 장보기와 투어 준비를 우선합니다.",
      "alternativeNote": "Milford 점심 포함 바우처는 1명 확인, 동행 2명은 미확인. 점심 미포함 인원이 있으면 샌드위치 재료 추가. 점심 선택 마감인 19일 15:00 NZ 현지 시각은 별도 확인."
    },
    {
      "id": "qt21",
      "date": "2026-12-21",
      "dayIndex": 9,
      "title": "프랭크턴 장보기 · 와나카·서해안 이동 대비",
      "when": "11:00 Kim’s Mart → 11:35 PAK’nSAVE → 12:35 Liquorland",
      "storeId": "queenstown",
      "alternativeIds": [
        "frankton-kims",
        "frankton-liquorland"
      ],
      "purpose": "한인마트·대형마트·주류점에 모두 방문하는 계획입니다. 잔량 먼저 확인, 구매량은 예시이며 이미 보유한 식품은 중복 구매하지 않습니다.",
      "items": [
        {
          "name": "소고기·양고기·돼지고기",
          "quantity": "구이용 2–3끼 부족분",
          "note": "스테이크·양갈비·돼지 목살 등; 냉장 유지 확인."
        },
        {
          "name": "김치·라면·쌈장·고추장·채소",
          "quantity": "부족분",
          "note": "Kim’s Mart에서 한식 재료, PAK’nSAVE에서 일반 채소."
        },
        {
          "name": "소주·와인",
          "quantity": "필요분",
          "note": "소주는 Liquorland 재고 확인, 와인은 PAK’nSAVE."
        },
        {
          "name": "계란·빵·우유·비상식",
          "quantity": "잔량 기준",
          "note": "서해안 이동과 휴무 대비 상온 비상식 확보."
        }
      ],
      "next": "12/22 와나카는 부족분만 보충. 12/24 성탄절 식재료 재점검.",
      "note": "마트 구간 이동 후 냉장품은 즉시 냉장고에 넣기. 12/21 애로우타운·카와라우 관람과 SH6 크롬웰 경유.",
      "alternativeNote": "아래 두 매장은 대체점이 아니라 오늘 함께 들르는 매장입니다."
    },
    {
      "id": "wanaka22",
      "date": "2026-12-22",
      "dayIndex": 10,
      "title": "서해안·성탄절 대비 부족분 보충",
      "when": "22일 오후 · 자전거 등 관광 후 필요 시",
      "storeId": "three_parks",
      "alternativeIds": [
        "wanaka"
      ],
      "purpose": "21일 프랭크턴 장보기 후 재고를 먼저 확인하고 부족분만 보충합니다.",
      "items": [
        {
          "name": "돼지고기·양고기·소고기",
          "quantity": "21일 돼지고기 부족분 / 22일 소고기 700–900g+국거리 300–400g / 23일 양고기 700–900g",
          "note": "22일 감자전·소고기 무국, 23일 미역국. 보관 상태·소비기한 확인."
        },
        {
          "name": "달걀·우유·식빵·버섯·감자·과일",
          "quantity": "잔량 및 22–23일분",
          "note": "22일 프렌치토스트와 감자전, 23일 구이용."
        },
        {
          "name": "김치·라면·쌀·부침가루",
          "quantity": "김치·라면 7봉 등 남은 양 확인",
          "note": "24~25일 포함 성탄절 대비. 이미 사둔 재료를 다시 구매하지 않음."
        },
        {
          "name": "상온 비상식",
          "quantity": "3인 1끼 이상",
          "note": "24일 보충이 어려울 때 상온식으로 대체."
        }
      ],
      "next": "23일 Haast에서는 부족분만 사고, 24일 Franz에서 25일용 신선식품을 보충합니다.",
      "note": "21일 구매량과 보관 상태 확인. 22일 별도 주력 장보기는 불필요하며 필요한 식품만 구매합니다.",
      "alternativeNote": "24일 Franz 보충 계획이 있어도 도로·재고 변경에 대비한 상온 비상식은 22일 확보. 장보기 후 골프·관광을 한다면 냉장 상태를 유지."
    },
    {
      "id": "haast23",
      "date": "2026-12-23",
      "dayIndex": 11,
      "title": "Haast는 보충용 · 필요 없으면 통과",
      "when": "마을 통과 시 · 공식 평일 18시 마감",
      "storeId": "haast",
      "alternativeIds": [],
      "purpose": "3인 식단의 분할 구매 예시입니다. 살 때마다 남은 재료와 외식 계획을 먼저 뺍니다.",
      "items": [
        {
          "name": "우유·빵·물",
          "quantity": "빠진 것만 소량",
          "note": "전날 Wanaka에서 산 재료를 우선 사용."
        }
      ],
      "next": "24일 Franz Josef에서 성탄절 신선식품 마지막 보충.",
      "note": "공식 안내에 25일 휴무가 명시되어 있습니다. 상세 제품 가격과 재고는 미확인이므로 성탄절 전체 장보기를 이곳까지 미루지 않습니다.",
      "alternativeNote": "상세 가격표는 확인하지 못했습니다. 필요한 물품이 없으면 정차를 생략합니다. 공식 안내에 12/25 휴무가 명시되어 있습니다."
    },
    {
      "id": "franz24",
      "date": "2026-12-24",
      "dayIndex": 12,
      "title": "24·25일 저녁과 성탄절 식사 확보",
      "when": "17:20 캠핑장 복귀 후 필요 시 · 영업 종료 전",
      "storeId": "franz",
      "alternativeIds": [],
      "purpose": "3인 식단의 분할 구매 예시입니다. 살 때마다 남은 재료와 외식 계획을 먼저 뺍니다.",
      "items": [
        {
          "name": "소고기 스테이크·햄",
          "quantity": "소고기 800–900g · 햄 25일 3인분",
          "note": "24일 스테이크·25일 햄구이. 냉장 온도·소비기한·재고 확인."
        },
        {
          "name": "계란·우유·식빵",
          "quantity": "25일 계란후라이·김치볶음밥, 26일 프렌치토스트 분량",
          "note": "실제 잔량 차감."
        },
        {
          "name": "애호박·버섯·김치·과일",
          "quantity": "애호박 1~2개, 김치·버섯 소량",
          "note": "25일 호박전·햄/버섯 구이·김치볶음밥. 연휴 전 확보."
        }
      ],
      "next": "26일 Westport 또는 Richmond 중 한 곳에서 보충.",
      "note": "공식 2026 연말 안내: 12/24 07:45–20:00, 12/25 휴무, 12/26 07:45–20:00. 24일에 영업하더라도 원하는 상품의 재고까지 보장되지는 않습니다.",
      "alternativeNote": "2026 공식 연말 안내: 24일 07:45–20:00, 25일 휴무, 26일 07:45–20:00. 22일에 확보한 식품과 중복 구매하지 않음."
    },
    {
      "id": "north26",
      "date": "2026-12-26",
      "dayIndex": 14,
      "title": "박싱데이 북부 보충",
      "when": "Westport 출발 전 또는 Motueka 도착 후",
      "storeId": "westport",
      "alternativeIds": [
        "motueka"
      ],
      "purpose": "성인 3명 · 남은 식재료와 대조한 후 구입",
      "items": [
        {
          "name": "돼지고기·계란",
          "quantity": "700–900g / 필요한 만큼",
          "note": "26일 저녁 돼지고기 구이, 29일 볶음밥까지 잔량 확인."
        },
        {
          "name": "빵·우유·과일",
          "quantity": "1봉·1L·3~6개",
          "note": "카약 아침과 간식"
        },
        {
          "name": "물·채소",
          "quantity": "부족분",
          "note": "대포장 금지"
        }
      ],
      "next": "27일 모투에카에서 필요한 것만 보충.",
      "note": "박싱데이 실제 영업 확인; 한 곳만 방문.",
      "alternativeNote": "대체 매장은 우회 최소화; 중복 구매하지 않음."
    },
    {
      "id": "north27",
      "date": "2026-12-27",
      "dayIndex": 15,
      "title": "아벨태즈먼 체류일 소량 보충",
      "when": "카약 전후",
      "storeId": "motueka",
      "alternativeIds": [],
      "purpose": "성인 3명 · 남은 식재료와 대조한 후 구입",
      "items": [
        {
          "name": "양고기·구이 채소",
          "quantity": "700–900g · 저녁 3인분",
          "note": "27일 저녁 양고기 구이."
        },
        {
          "name": "빵·과일·물",
          "quantity": "다음 날 분량",
          "note": "카약·트레킹 식수와 도시락"
        },
        {
          "name": "치즈·간식",
          "quantity": "소량",
          "note": "와이너리 대신 현지 특산품"
        }
      ],
      "next": "28일 카이코우라 소량 구매.",
      "note": "현지 운영시간과 실제 필요량 확인.",
      "alternativeNote": "대체 매장은 우회 최소화; 중복 구매하지 않음."
    },
    {
      "id": "north28",
      "date": "2026-12-28",
      "dayIndex": 16,
      "title": "마지막 캠퍼밴 식사",
      "when": "카이코우라 도착 후",
      "storeId": "kaikoura",
      "alternativeIds": [],
      "purpose": "성인 3명 · 남은 식재료와 대조한 후 구입",
      "items": [
        {
          "name": "빵·우유·과일",
          "quantity": "1끼 분량",
          "note": "잔량 활용"
        },
        {
          "name": "햄·버섯·계란",
          "quantity": "28일 저녁과 29일 아침 부족량만",
          "note": "새 대포장 금지. 냉장고 정리."
        }
      ],
      "next": "29일 차량 반납 준비·도시 식사.",
      "note": "28일 대체 공휴일 운영 확인.",
      "alternativeNote": "대체 매장은 우회 최소화; 중복 구매하지 않음."
    }
  ],
  "stageIntro": "15·17·19·21·24·26·28일이 주력 구매일입니다. 16일 Tekapo, 22일 Wanaka와 23일 Haast는 빠진 물건이 있을 때만 들릅니다. 아래 수량은 기존 14박 전체 계획을 나누어 사는 예시이며, 새로운 추가 총량이 아닙니다.",
  "priceStoreA": "CHC · Barrington",
  "priceStoreB": "Te Anau",
  "priceNote": "같은 제품·같은 포장의 공식 지점 온라인 가격 표본입니다. 조회일은 12/5이지만 수집 시점은 행마다 다르며, 여행일 결제가격을 보장하지 않습니다. 이 표는 PAK’nSAVE Hornby·Queenstown 또는 New World의 가격이 아닙니다. 해당 지점의 가격은 확인하지 못해 추정값을 넣지 않았습니다.",
  "prices": [
    {
      "id": "pasta",
      "name": "Diamond Pasta Spaghetti",
      "pack": "500g",
      "a": {
        "price": 3.45,
        "url": "https://barrington.store.freshchoice.co.nz/category/pasta",
        "condition": "당일 페이지 확인"
      },
      "b": {
        "price": 3.3,
        "url": "https://teanau.store.freshchoice.co.nz/category/pasta",
        "condition": "당일 페이지 확인"
      },
      "note": "1kg이면 3인 3끼(1인 100g) 정도입니다. $0.15 차이를 위해 우회하지 말고 15일 기본 재료로 구매합니다."
    },
    {
      "id": "bread",
      "name": "Natures Fresh White Toast",
      "pack": "700g",
      "a": {
        "price": 4.49,
        "url": "https://barrington.store.freshchoice.co.nz/category/bread",
        "condition": "당일 수집"
      },
      "b": {
        "price": 4.45,
        "url": "https://teanau.store.freshchoice.co.nz/category/bread",
        "condition": "약 3주 전 수집"
      },
      "note": "첫날은 1봉만 삽니다. 부족할 때 현지에서 보충해 보관 공간과 부패 위험을 줄입니다."
    },
    {
      "id": "oats",
      "name": "Select Rolled Oats",
      "pack": "750g",
      "a": {
        "price": 3.2,
        "url": "https://barrington.store.freshchoice.co.nz/category/muesli-oats",
        "condition": "약 2개월 전 수집"
      },
      "b": {
        "price": 3.2,
        "url": "https://teanau.store.freshchoice.co.nz/category/muesli-oats",
        "condition": "지난달 수집"
      },
      "note": "15일 구매하면 상온 보관할 수 있습니다. 우유는 냉장 보관 또는 소포장 UHT 조건을 별도로 확인합니다."
    },
    {
      "id": "canola",
      "name": "WW Canola Oil",
      "pack": "750mL",
      "a": {
        "price": 5,
        "url": "https://barrington.store.freshchoice.co.nz/category/cooking-oils",
        "condition": "당일 페이지 확인"
      },
      "b": {
        "price": 4.6,
        "url": "https://teanau.store.freshchoice.co.nz/category/cooking-oils",
        "condition": "당일 페이지 확인"
      },
      "note": "사용량을 500mL 안팎으로 계획하면 750mL 1병으로 여유가 있습니다. 싸다고 2L~5L를 구매할 필요는 없습니다."
    },
    {
      "id": "sesame",
      "name": "Lee Kum Kee Sesame Oil",
      "pack": "207mL",
      "a": {
        "price": 7.7,
        "url": "https://barrington.store.freshchoice.co.nz/category/cooking-oils",
        "condition": "할인·정상 $8.20 / 당일 페이지 확인"
      },
      "b": {
        "price": 7.7,
        "url": "https://teanau.store.freshchoice.co.nz/category/cooking-oils",
        "condition": "할인·정상 $8.20 / 당일 페이지 확인"
      },
      "note": "양쪽 모두 표본 할인 NZ$7.70 / 정상 NZ$8.20. 할인 종료일은 미확인. 한국 준비분이 있으면 중복 구매하지 않음."
    },
    {
      "id": "garlic",
      "name": "WW Minced Garlic",
      "pack": "250g",
      "a": {
        "price": 2.8,
        "url": "https://barrington.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "당일 수집"
      },
      "b": {
        "price": 2.8,
        "url": "https://teanau.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "약 2개월 전 수집"
      },
      "note": "현지 구매 후보. 개봉 후 냉장 등 제품 보관 표기 준수. 첫 2박의 냉장이 불확실하면 17일 구매."
    },
    {
      "id": "salt",
      "name": "WW Iodised Table Salt Drum",
      "pack": "500g",
      "a": {
        "price": 2.7,
        "url": "https://barrington.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "당일 수집"
      },
      "b": {
        "price": 2.7,
        "url": "https://teanau.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "약 2개월 전 수집"
      },
      "note": "사용량은 약 100g. 한국 소포장을 가져왔으면 생략."
    },
    {
      "id": "pepper",
      "name": "Select Ground Black Pepper",
      "pack": "50g",
      "a": {
        "price": 3.4,
        "url": "https://barrington.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "당일 수집"
      },
      "b": {
        "price": 3.4,
        "url": "https://teanau.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "약 2개월 전 수집"
      },
      "note": "1병이면 충분. 통후추 그라인더 가격과 혼동하지 않기."
    },
    {
      "id": "stock",
      "name": "Oxo Chicken Stock Cubes",
      "pack": "12 pack",
      "a": {
        "price": 4.2,
        "url": "https://barrington.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "당일 수집"
      },
      "b": {
        "price": 4.2,
        "url": "https://teanau.store.freshchoice.co.nz/category/spices-cooking-needs",
        "condition": "약 2개월 전 수집"
      },
      "note": "검역 판정이 복잡한 한국 육수의 현지 대체 후보. 준비한 양념과 중복 구매하지 않음."
    },
    {
      "id": "ricebran",
      "name": "WW Rice Bran Oil",
      "pack": "400mL",
      "a": {
        "price": 3.15,
        "url": "https://barrington.store.freshchoice.co.nz/category/cooking-oils",
        "condition": "당일 페이지 확인"
      },
      "b": {
        "price": 3.15,
        "url": "https://teanau.store.freshchoice.co.nz/category/cooking-oils",
        "condition": "당일 페이지 확인"
      },
      "note": "카놀라 750mL의 대안이며 둘 다 사는 목록이 아님. 100mL당 NZ$0.79로 단가는 높아도 총지출·남는 양을 줄일 수 있음."
    }
  ],
  "buyRules": [
    {
      "title": "우회보다 보충 시점",
      "text": "이번 표본은 가격이 같은 품목이 많고, 파스타 차이는 15센트, 카놀라유는 40센트입니다. 이 차이만으로 멀리 우회할 근거는 부족합니다."
    },
    {
      "title": "작은 포장의 총지출도 비교",
      "text": "식용유는 카놀라유 750mL $5.00와 쌀겨유 400mL $3.15 중에서 고를 수 있습니다. 단가는 카놀라유가 낮지만 많이 남길 것 같다면 작은 병의 총지출이 적습니다. 둘 다 살 필요는 없습니다."
    },
    {
      "title": "신선식품은 소비기한·보관량",
      "text": "고기는 kg당 가격과 포장 총중량을 함께 확인하고 한 끼씩 나눕니다. 다 쓰지 못할 대포장 할인 상품보다 2–3일에 먹을 양을 사는 편이 이번 여행에 맞습니다."
    }
  ],
  "dayNotes": {
    "2026-12-15": "첫 2박 무전원. 냉장고 2–5°C와 생활배터리 확인. 첫날 저녁 소고기 스테이크 800–900g, 김치 500g은 냉장 가능 시 구매. 주방세제·빨래 세제와 비품 확인.",
    "2026-12-16": "둘째 밤 Glentanner도 무전원입니다. 공용주방·냉장고는 있지만 빈자리는 보장되지 않습니다. 식료품점이 없으므로 부족분은 출발 전에 보충합니다.",
    "2026-12-17": "Creeksyde 전원 사이트에서 배터리를 충전합니다. 냉장고는 계속 켜 두고, 사용하지 않는 기기는 끄세요.",
    "2026-12-18": "점심 퍼그버거, 저녁 소고기 구이·무국. 17일에 필요한 재료를 소량 구매.",
    "2026-12-20": "장보기는 19일에 마칩니다. 투어 후 저녁은 보유 재료로 간단히 준비합니다. 동행 2명의 점심 포함 여부는 별도로 확인합니다.",
    "2026-12-21": "프랭크턴 Kim’s Mart → PAK’nSAVE → Liquorland에서 한식 재료·고기·소주 등 부족분 구매. 소주 재고 미확인. 냉장품 즉시 보관.",
    "2026-12-25": "Four Square Franz Josef의 공식 휴무일입니다. 24일까지 확보한 재료로 세 끼를 준비합니다.",
    "2026-12-27": "아벨태즈먼 체류일. 카약 전 물·간식 및 귀환편 준비. 모투에카에서 부족분만 보충.",
    "2026-12-29": "캠퍼밴 반납 전에 냉장고를 정리합니다. 호텔에서 취사할 수 있다고 가정해 새 식재료를 사지 않습니다.",
    "2026-12-26": "박싱데이 Westport 또는 Motueka에서 필요한 것만 보충.",
    "2026-12-28": "말버러 경유·카이코우라 도착 후 재료 소진 우선. 반납 계약일 확인.",
    "2026-12-22": "전날 퀸즈타운에서 구매한 식재료 잔량 확인 후 와나카에서는 부족분만 보충."
  },
  "golf": {
    "title": "한 번이면 와나카, 풍경을 더하면 퀸즈타운",
    "summary": "비용과 동선의 균형은 12/22 Wānaka, 호수 풍경은 12/18 Queenstown GC를 우선 추천합니다. 9홀은 기존 반일 체험 하나와 교체하고, 18홀은 이동·장비 수령까지 포함해 반나절 이상을 확보하는 편이 좋습니다. 추천한 모든 티타임은 미예약 상태입니다.",
    "topPicks": [
      {
        "id": "wanaka_gc",
        "label": "일정·비용 균형"
      },
      {
        "id": "queenstown_gc",
        "label": "호수 풍경 우선"
      },
      {
        "id": "frankton",
        "label": "저렴한 도보 체험"
      }
    ],
    "calculationNote": "기본 계산은 성인 3명·18홀·클럽 3세트·2인승 카트 2대 기준입니다. 신발은 개인 준비를 기준으로 하며, 대여를 선택하면 공개된 대여료를 추가합니다. 요금이 공개되지 않은 항목은 무료로 계산하지 않습니다.",
    "courses": [
      {
        "id": "queenstown_gc",
        "name": "Queenstown Golf Club · Kelvin Heights",
        "region": "퀸즈타운",
        "tag": "호수·산 풍경 우선 추천",
        "dayIndex": 6,
        "recommended": true,
        "slot": "12/18 추천 후보 · 9홀 우선",
        "description": "와카티푸 호수와 리마커블스 산을 보며 치는 Kelvin Peninsula 코스. 풍경을 우선하면 가장 먼저 고를 후보입니다.",
        "schedule": "글레노키 오전 드라이브를 마치고 14시 이후 9홀을 오후 선택 일정 하나로 넣기 좋습니다. 18홀은 글레노키·곤돌라/유람선 중 일부를 줄이는 반나절 계획이 필요합니다. 실제 티타임은 미확인입니다.",
        "rateBasis": "일반 Visitor. 한국 골프장 회원이어도 GolfNZ Affiliated 할인 적용 안 함. · 2026-10-01–2027-04-30",
        "rentalNote": "한 사람마다 클럽 세트가 필요하며 공유할 수 없습니다. 카트 운전자는 21세 초과여야 합니다. 여름 9홀 방문객은 매일 08:00–09:00 또는 14:00 이후에 플레이하도록 안내합니다. 화·목·토·일 오전은 클럽 대회가 많습니다. 12월 그린 경정비가 있을 수 있어 라운드 날짜의 그린 상태를 확인하세요. 12월 25·26일은 휴장합니다. 신발의 공식 대여 가격·가능 여부는 미확인입니다. 신발까지 빌리려면 견적이 필요합니다.",
        "caution": "",
        "fees": {
          "9": {
            "green": 100,
            "club": 35,
            "cart": 40,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 10,
            "clubLabel": "Executive Full Set"
          },
          "18": {
            "green": 200,
            "club": 60,
            "cart": 70,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 10,
            "clubLabel": "Executive Full Set"
          }
        },
        "shoesUnavailable": false,
        "requiresDateQuote": false,
        "referenceNote": "",
        "address": "759 Peninsula Road, Kelvin Heights, Queenstown",
        "query": "Queenstown Golf Club 759 Peninsula Road Kelvin Heights",
        "website": "https://www.queenstowngolf.co.nz/book-golf",
        "sources": [
          {
            "label": "Queenstown GC 공식 요금",
            "url": "https://www.queenstowngolf.co.nz/green-fees"
          },
          {
            "label": "Queenstown GC 장비 예약 안내",
            "url": "https://www.queenstowngolf.co.nz/book-golf?ComeFromCat=2933"
          }
        ]
      },
      {
        "id": "wanaka_gc",
        "name": "Wānaka Golf Club",
        "region": "와나카",
        "tag": "일정·비용 균형 1순위",
        "dayIndex": 10,
        "recommended": true,
        "slot": "12/22 추천 후보 · 9홀 우선",
        "description": "와나카 체류일에 넣기 편한 정규 코스. 퀸즈타운보다 공개 요금이 낮고 골프 후 장보기를 이어가기 좋습니다.",
        "schedule": "와나카 체류일의 Mount Iron/퍼즐링월드/크루즈 중 하나를 골프로 대체합니다. 18홀은 오전에 시작하는 계획으로 잡고 16:30 이전에 마쳐 하스트·크리스마스 장보기를 확보합니다. 시각은 제안이며 예약 가능 여부 미확인입니다.",
        "rateBasis": "Unaffiliated. NZ 골프클럽 정회원 할인 제외. · 2026-09-01 시행 공식 PDF; 종료일 미표기",
        "rentalNote": "18홀 카트는 구 웹페이지의 $55 대신 2026년 9월 1일 시행 PDF의 $60를 사용했습니다. Executive 클럽으로 바꾸면 3인 기본 소계는 18홀 $675, 9홀 $425입니다. 공식 안내에 모든 크기의 차량을 위한 주차장이 있어 캠퍼밴으로 방문하기 좋습니다. 카트는 2인승 2대로 계산한 계획용 예산입니다. 실제 좌석 수와 필요한 대수를 예약할 때 확인하세요. 신발 대여료·사이즈는 공개되어 있지 않습니다. 골프화를 가져오거나 대여 가능 여부와 요금을 문의하세요.",
        "caution": "카트 2대 계산은 2인승을 기준으로 한 계획이며 실제 좌석·대수·장비 재고는 예약 시 확인합니다.",
        "fees": {
          "9": {
            "green": 75,
            "club": 20,
            "cart": 40,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 10,
            "clubLabel": "Standard"
          },
          "18": {
            "green": 125,
            "club": 30,
            "cart": 60,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 10,
            "clubLabel": "Standard"
          }
        },
        "shoesUnavailable": false,
        "requiresDateQuote": false,
        "referenceNote": "",
        "address": "12 Ballantyne Road, Wānaka 9305",
        "query": "Wanaka Golf Club 12 Ballantyne Road",
        "website": "https://wanakagolf.co.nz/contact-us/",
        "sources": [
          {
            "label": "Wanaka 2026.9.1 시행 공식 요금표",
            "url": "https://wanakagolf.co.nz/wp-content/uploads/2026/09/Green-Fees-Form-2026_27_Final.pdf"
          },
          {
            "label": "Wanaka 장비 웹페이지(카트 요금 상충)",
            "url": "https://wanakagolf.co.nz/facilities/hire-equipment/"
          },
          {
            "label": "Wanaka 위치·예약",
            "url": "https://wanakagolf.co.nz/contact-us/"
          },
          {
            "label": "Wanaka 방문객 안내",
            "url": "https://wanakagolf.co.nz/visitors/"
          }
        ]
      },
      {
        "id": "frankton",
        "name": "Frankton Golf Centre",
        "region": "퀸즈타운·프랭크턴",
        "tag": "저렴한 도보 체험",
        "dayIndex": 6,
        "recommended": false,
        "slot": "12/18 추천 후보 · 9홀 우선",
        "description": "9홀 Par30의 짧은 퍼블릭 코스입니다. 적은 비용으로 도보 골프를 경험하려는 경우에 맞습니다. 18홀은 같은 9홀을 반복합니다.",
        "schedule": "프랭크턴 장보기와 같은 권역에서 짧은 골프를 즐기기 좋습니다. 9홀 Par30의 짧은 퍼블릭 코스로, 정규 18홀 경기장과는 성격이 다릅니다.",
        "rateBasis": "일반 성인 요금 · 현재 공식 웹 공시; 종료일 미표기",
        "rentalNote": "승용카트 제공 여부·요금이 확인되지 않아 전원 승차 금액은 계산하지 않았습니다. 도보 기준 1인 그린피 $22 + 클럽 $23 + 수동 트롤리 $5.50 = $50.50, 3인 $151.50입니다. 1인 1세트로 계산했습니다. 공식 규정은 최소 2인당 1세트입니다. 여름 일반 영업시간은 09:00–19:00이며 연습장 공은 18:00까지 받을 수 있습니다. 신용카드·paywave 결제에는 1.5% 수수료가 별도입니다. 18홀은 같은 9홀 코스를 반복합니다. 신발 대여료는 공개되어 있지 않습니다.",
        "caution": "",
        "fees": {
          "9": {
            "green": 22,
            "club": 23,
            "cart": null,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 5.5,
            "clubLabel": "Full set"
          },
          "18": {
            "green": 22,
            "club": 23,
            "cart": null,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 5.5,
            "clubLabel": "Full set"
          }
        },
        "shoesUnavailable": false,
        "requiresDateQuote": false,
        "referenceNote": "",
        "address": "Corner of Kawarau Road and State Highway 6, Frankton",
        "query": "Frankton Golf Centre Queenstown",
        "website": "https://www.qldc.govt.nz/recreation/golf",
        "sources": [
          {
            "label": "QLDC Frankton 공식 운영·요금",
            "url": "https://www.qldc.govt.nz/recreation/golf"
          }
        ]
      },
      {
        "id": "te_anau_gc",
        "name": "Te Anau Golf Club",
        "region": "테아나우",
        "tag": "호숫가 가성비 대안",
        "dayIndex": 7,
        "recommended": true,
        "slot": "12/19 추천 후보 · 9홀 우선",
        "description": "호수와 산 풍경을 즐기는 비용 부담이 비교적 작은 대안. 밀포드 전날의 준비를 마친 경우에만 검토합니다.",
        "schedule": "퀸즈타운에서 이동해 캠핑장 정리와 장보기를 마친 뒤 여유가 남으면 9홀만 고려합니다. 밀포드 투어 점심 선택을 15:00 전에 끝내고 다음 날 07:50 집합 준비를 우선합니다.",
        "rateBasis": "Non affiliated players · 현재 공식 웹 공시; 시즌·연도 미표기",
        "rentalNote": "클럽과 카트는 전화로 미리 예약하도록 권장합니다. 공식 카트 대여료 18홀 $50, 9홀 $30를 확인했습니다. 대당 요금인지, 2인승인지 별도 확인이 필요해 합계는 계획용입니다. 무인 봉투 결제 안내가 있어도 대여 장비가 자동으로 제공되는 것은 아닙니다. 12월 20일 밀포드 투어 전후에는 라운드를 넣지 않는 편이 좋습니다. 신발 대여료·가능 여부는 미확인입니다.",
        "caution": "카트 2대 계산은 2인승을 기준으로 한 계획이며 실제 좌석·대수·장비 재고는 예약 시 확인합니다. 공식 카트 요금의 대당/인당 단위가 명시되지 않아 표시 합계는 조건부 예산입니다.",
        "fees": {
          "9": {
            "green": 55,
            "club": 30,
            "cart": 30,
            "shoes": null,
            "cartCapacity": 2,
            "cartUnitUnconfirmed": true,
            "clubLabel": "Hire clubs"
          },
          "18": {
            "green": 75,
            "club": 50,
            "cart": 50,
            "shoes": null,
            "cartCapacity": 2,
            "cartUnitUnconfirmed": true,
            "clubLabel": "Hire clubs"
          }
        },
        "shoesUnavailable": false,
        "requiresDateQuote": false,
        "referenceNote": "",
        "address": "169 Golf Course Road, Te Anau 9679",
        "query": "Te Anau Golf Club 169 Golf Course Road",
        "website": "https://www.teanaugolf.co.nz/",
        "sources": [
          {
            "label": "Te Anau 공식 방문객·대여 요금",
            "url": "https://www.teanaugolf.co.nz/"
          }
        ]
      },
      {
        "id": "arrowtown_gc",
        "name": "Arrowtown Golf Club",
        "region": "애로타운",
        "tag": "산악·역사 마을 풍경 대안",
        "dayIndex": 6,
        "recommended": false,
        "slot": "12/18 추천 후보 · 9홀 우선",
        "description": "바위·나무·산 풍경을 즐기는 코스. 글레노키 대신 애로타운 골프와 마을 산책을 선택할 때 어울립니다.",
        "schedule": "골프를 주활동으로 정해 글레노키 대신 애로타운 골프와 마을 산책을 선택할 때 적합합니다. 호수보다는 산과 바위·나무 풍경이 중심인 코스입니다.",
        "rateBasis": "Non-Affiliated Guest. NZ 정회원 할인 제외. · 성수기 11월 1일–4월 30일; 공식 요금표에 연도 미표기",
        "rentalNote": "검색 요약의 18홀 $190는 이전 요금입니다. 현재 공식 이미지의 성수기 $220를 적용했습니다. Standard 클럽 3세트 + 카트 2대 기준 18홀 $955, 9홀 $560입니다. Executive 클럽 3세트 + 카트 2대 기준 18홀 $985, 9홀 $575입니다. 공식 예약 폼이 권장 경로입니다. 문의나 예약은 보내지 않았습니다. 공식 요금표에 신발 대여 불가가 명시되어 있으므로 깨끗하고 적합한 신발을 가져와야 합니다.",
        "caution": "카트 2대 계산은 2인승을 기준으로 한 계획이며 실제 좌석·대수·장비 재고는 예약 시 확인합니다.",
        "fees": {
          "9": {
            "green": 120,
            "club": 40,
            "cart": 40,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 10,
            "clubLabel": "Standard"
          },
          "18": {
            "green": 220,
            "club": 55,
            "cart": 65,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 10,
            "clubLabel": "Standard"
          }
        },
        "shoesUnavailable": true,
        "requiresDateQuote": false,
        "referenceNote": "",
        "address": "166 Centennial Avenue, Arrowtown 9371",
        "query": "Arrowtown Golf Club 166 Centennial Avenue",
        "website": "https://www.arrowtowngolf.co.nz/bookings",
        "sources": [
          {
            "label": "Arrowtown 공식 예약·요금 이미지",
            "url": "https://www.arrowtowngolf.co.nz/bookings"
          },
          {
            "label": "Arrowtown 공식 그린피 원본",
            "url": "https://cdn.sanity.io/images/n1btvkgd/production/c428ee91b8b000807b82b559f256b78c46a0d3a2-1949x1592.png"
          },
          {
            "label": "Arrowtown 공식 대여료 원본",
            "url": "https://cdn.sanity.io/images/n1btvkgd/production/3683594cb9170cb21ced3053732a8248d396d09a-1949x1559.png"
          }
        ]
      },
      {
        "id": "cairns_tekapo",
        "name": "The Cairns Golf Course",
        "region": "테카포",
        "tag": "저렴하고 풍경 좋은 9홀·일정 변경 필요",
        "dayIndex": 3,
        "recommended": false,
        "slot": "12/15 추천 후보 · 9홀 우선",
        "description": "테카포의 산과 호수 경관을 즐기는 9홀 코스입니다. 티박스를 바꿔 18홀을 플레이할 수도 있지만 첫날 동선에는 여유가 적습니다.",
        "schedule": "첫날 캠퍼밴 인수·대형마트·이동이 일찍 끝난 경우만 검토합니다. 장비 수령 사무실이 09:00–17:00 운영이라 늦게 도착하면 이용이 어려울 수 있습니다. 다음 날 선택하면 Mt Cook 관광시간을 줄여야 하므로 기본 일정에 바로 추가하지 않습니다.",
        "rateBasis": "비숙박 방문객 요금입니다. Lake McGregor(미예약 후보)에 숙박하더라도 The Cairns의 무료 골프 혜택은 적용되지 않습니다. · 현재 공식 FAQ 공시; 종료일 미표기",
        "rentalNote": "9홀에 서로 다른 티박스를 사용해 18홀을 플레이할 수 있습니다. 남성 오른손·왼손, 여성 오른손용 성인 클럽 세트가 있습니다. 클럽 1세트에 공 4개와 티가 포함돼 3세트 기준 기본 공은 12개입니다. 2인승 카트 2대를 미리 예약·확인해야 합니다. 수동 트롤리는 무료이며 선착순입니다. 관광청의 오래된 그린피 $20–30·카트 $30 대신 현재 운영사 FAQ의 그린피 $30–35·카트 $50를 적용했습니다. 신발 대여료·가능 여부는 미확인입니다.",
        "caution": "",
        "fees": {
          "9": {
            "green": 30,
            "club": 25,
            "cart": 50,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 0,
            "clubLabel": "Adult set · 공 4개·티 포함"
          },
          "18": {
            "green": 35,
            "club": 25,
            "cart": 50,
            "shoes": null,
            "cartCapacity": 2,
            "trundler": 0,
            "clubLabel": "Adult set · 공 4개·티 포함"
          }
        },
        "shoesUnavailable": false,
        "requiresDateQuote": false,
        "referenceNote": "",
        "address": "Office: 48 D'Archiac Drive, Lake Tekapo",
        "query": "The Cairns Golf Course Lake Tekapo",
        "website": "https://thecairnsgolfclub.co.nz/",
        "sources": [
          {
            "label": "The Cairns 현재 공식 FAQ",
            "url": "https://www.thecairns.co.nz/experience/the-cairns-golf-course"
          }
        ]
      },
      {
        "id": "clearwater",
        "name": "Clearwater Golf Club",
        "region": "크라이스트처치",
        "tag": "귀환 도시의 프리미엄 대안 · 신발 대여 가능",
        "dayIndex": 17,
        "recommended": false,
        "slot": "12/29 추천 후보 · 18홀 우선",
        "description": "크라이스트처치의 프리미엄 대안. 신발 대여 공개가가 있어 장비를 최대한 현지에서 빌리고 싶은 경우에 비교할 만합니다.",
        "schedule": "캠퍼밴을 정시에 반납하고 짐 보관과 왕복 이동을 확보했을 때 도심 관광 대신 고르는 일정입니다. 택시비·짐 보관비는 골프 요금과 별도입니다. 출국일인 30일은 공항 수속 여유 때문에 기본 추천하지 않습니다.",
        "rateBasis": "Walking (International). NZ/Australia의 18홀 $195 할인 요금은 적용하지 않음. · 현재 공식 요금 공시; 시즌 종료일 미표기",
        "rentalNote": "현재 국제 방문객 18홀 그린피는 $295입니다. 검색 요약의 $195는 뉴질랜드·호주 요금입니다. 국제 방문객 9홀은 공식 표에 --로 표시돼 별도 견적이 필요합니다. 클럽 대여는 $50 / $100 두 가격이 있으나 두 가격의 적용 조건이 설명되지 않았습니다. 3인 클럽 + 카트 2대 + 신발 3켤레의 공개요금 소계는 $1,215–1,365입니다. 그린피는 도보 기준이며 카트 대여료가 추가됩니다. 신발 대여료는 인당 $20로 공개되어 있으며, 필요한 사이즈의 재고는 확인이 필요합니다.",
        "caution": "카트 2대 계산은 2인승을 기준으로 한 계획이며 실제 좌석·대수·장비 재고는 예약 시 확인합니다. 클럽 대여료의 두 가격은 적용 조건이 미확인되어, 세트당 $50–100으로 잠정 계산합니다.",
        "fees": {
          "18": {
            "green": 295,
            "club": 50,
            "cart": 60,
            "shoes": 20,
            "cartCapacity": 2,
            "clubMax": 100,
            "trundler": 10,
            "clubLabel": "$50/$100 적용 조건 미확인",
            "clubRateUnconfirmed": true
          }
        },
        "shoesUnavailable": false,
        "requiresDateQuote": false,
        "referenceNote": "",
        "address": "40A Clearwater Avenue, Christchurch",
        "query": "Clearwater Golf Club 40A Clearwater Avenue Christchurch",
        "website": "https://www.clearwatergolf.co.nz/play/green-fees",
        "sources": [
          {
            "label": "Clearwater 공식 요금 원문",
            "url": "https://www.clearwatergolf.co.nz/play/green-fees"
          },
          {
            "label": "Clearwater 공식 코스·위치",
            "url": "https://www.clearwatergolf.co.nz/"
          }
        ]
      },
      {
        "id": "millbrook",
        "name": "Millbrook Resort · Remarkables / Coronet",
        "region": "애로타운·밀브룩",
        "tag": "프리미엄·여행일 정비 때문에 견적 우선",
        "dayIndex": 6,
        "recommended": false,
        "slot": "12/18 추천 후보 · 9홀 우선",
        "description": "리조트 골프를 원할 때의 프리미엄 후보. 여행일에 코어링 예정이 겹쳐 현재는 날짜별 견적을 먼저 받아야 합니다.",
        "schedule": "12월 18일은 짝수날로 기본 Coronet 운영일인데 12월 14–20일 Coronet의 경미한 코어링이 예정돼 있습니다. 실제 코스·그린 상태·정비기간 요금을 확인하기 전에는 추천 우선순위를 낮춥니다. 방문일 견적이 성수기표와 다를 수 있습니다.",
        "rateBasis": "Visitor. 숙박객 할인 제외. · 성수기 요금표: 2026-10-19–2027-05-02. 정비기간에는 low / shoulder 요금이 별도로 적용됩니다.",
        "rentalNote": "성수기 참고 소계는 신발 포함 3인 Remarkables 18홀 $1,200·9홀 $690, Coronet 18홀 $1,470·9홀 $1,020입니다. 12월 18일 확정 가격으로 사용할 수 없습니다. Remarkables 카트 $40 / $25는 대당이 아니라 1인 요금입니다. Coronet은 카트가 필수이며 그린피에 포함됩니다. 9홀 예약은 15:40 이후만 가능합니다. 기본 운영은 짝수날 Coronet·홀수날 Remarkables이며 대회 등으로 바뀔 수 있습니다. 카트 운전자는 restricted 또는 full 면허가 필요합니다. 72시간 이내 취소는 허용하지 않는 조건입니다. 성수기에는 다른 일행과 같은 조가 될 수 있습니다. 신발 대여료는 인당 $15로 공개되어 있습니다. 실제 정비기간 요금과 신발 사이즈를 확인하세요.",
        "caution": "12/18 Coronet 정비·코스 교대에 따른 실제 견적 필요. 방문일에 성수기표를 그대로 확정 적용하지 않습니다.",
        "fees": {
          "9": {
            "green": null,
            "club": null,
            "cart": null,
            "shoes": 15,
            "cartCapacity": 2
          },
          "18": {
            "green": null,
            "club": null,
            "cart": null,
            "shoes": 15,
            "cartCapacity": 2
          }
        },
        "shoesUnavailable": false,
        "requiresDateQuote": true,
        "referenceNote": "성수기 일반 참고(12/18 확정가 아님): 3인 클럽·카트·신발 포함 Remarkables 9홀 $690/18홀 $1,200, Coronet 9홀 $1,020/18홀 $1,470. Remarkables 카트는 인당 요금이며, Coronet 카트는 그린피에 포함됩니다.",
        "address": "1124 Malaghans Road, Arrowtown",
        "query": "Millbrook Resort Golf 1124 Malaghans Road Arrowtown",
        "website": "https://www.millbrook.co.nz/golf/",
        "sources": [
          {
            "label": "Millbrook 2026/27 성수기 공식 표",
            "url": "https://cdn2.millbrook.co.nz/public/PDFs/Golf/PEAK-SEASON-Green-Fees-2026-27.pdf"
          }
        ]
      }
    ],
    "dayNotes": {
      "2026-12-18": "오전 글레노키와 골프 9홀 조합 또는 골프 18홀 중 택1로 조정합니다. 곤돌라·루지·유람선을 모두 겹쳐 넣지 않습니다.",
      "2026-12-19": "밀포드 점심 선택 15시 마감·장보기·다음 날 07:50 집합 준비를 먼저 마친 뒤, 여유가 있을 때 9홀만 고려합니다.",
      "2026-12-22": "기존 와나카 일정(자전거 등)과 골프 중 선택. 프랭크턴에서 구매한 식재료가 부족할 때만 Three Parks에서 보충."
    },
    "bookingChecks": [
      "한국에서 온 일반 방문객 요금으로 계산했습니다. NZ/Australia 거주자·GolfNZ 제휴회원·리조트 숙박 할인 자격은 가정하지 않습니다.",
      "티타임과 클럽 3세트(오른손/왼손·남/여·샤프트)·카트 2대의 재고를 함께 확인합니다. 티타임 예약만으로 클럽 대여까지 확정되지 않을 수 있습니다.",
      "신발 대여가 없거나 사이즈가 맞지 않을 수 있으므로 깨끗하고 적합한 신발을 준비하고 코스 복장 규정을 확인합니다. Arrowtown은 신발을 대여하지 않습니다.",
      "3인 플레이는 성수기에 다른 방문객과 같은 조로 편성될 수 있습니다. 일행만 플레이하는 3인조를 보장하지 않습니다.",
      "Queenstown은 12/25·26 휴장 안내가 있고, Millbrook은 12/18이 정비기간과 겹칩니다. 현재 공개된 가격·코스 상태와 방문일 최종 견적을 구분합니다.",
      "공·티·장갑·의류·음식·왕복 교통·결제 수수료는 포함이 명시된 것 외에는 별도입니다. The Cairns는 클럽 세트당 공 4개와 티가 포함됩니다."
    ],
    "unbookedNote": "아직 골프 문의·예약·결제를 진행하지 않았습니다. 공개 요금으로 계산했으며 실제 티타임·대여 재고·당일 기상에 따라 달라질 수 있습니다."
  }
};
