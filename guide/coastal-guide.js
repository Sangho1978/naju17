// User-selected north-coast schedule, 2026-12-23 NZ local time.
// Only planning data is changed. Confirmed stays, booking documents and ledgers are preserved.
const plans=[
  {
    "n": 23,
    "region": "와나카 → 하스트패스 → 프란츠요셉",
    "subtitle": "두 호수에서 우림과 폭포를 지나 태즈먼해로",
    "km": 289,
    "drive": "약 289km · 일반차 4시간 19분 / 캠퍼밴 휴식·관광 포함 9~10시간",
    "stay": "s24",
    "stayGroup": "franz",
    "stayNight": 1,
    "stayNights": 2,
    "sleep": "Franz Josef TOP 10 Holiday Park",
    "summary": "08:30 와나카 출발 → 하웨아 호수 전망대 → 블루풀스 → 선더크리크·로어링빌리 폭포 → 하스트 점심 → 나이츠포인트 → 파링가 호수 → 프란츠요셉. 18시 전후 도착 목표. 폭스빙하와 매서슨 호수는 내일.",
    "tips": "와나카에서 디젤·청수·기피제·식품 보충. SH6 유지, 휴대폰 오프라인 지도 저장, 출발 전 NZTA와 DOC 통제 확인. 대형 캠퍼밴은 지정 주차구역과 렌탈 계약상 허용도로만 이용.",
    "rainPlan": "비·산사태·도로 통제 시 NZTA 안내 우선. 블루풀스·파링가 호수·로어링빌리 중 선택 정차를 줄여 안전한 시간 내 숙소 도착.",
    "tomorrow": "매서슨 호수와 두 빙하의 지상 전망 트레킹. 성탄절 식량·연료 확보.",
    "timeline": [
      {
        "time": "08:00–08:30",
        "title": "와나카 출발 준비",
        "detail": "조식·주유·청수·오수·차량 점검 후 08:30 SH6 출발.",
        "query": "Wanaka New Zealand",
        "kind": "계획"
      },
      {
        "time": "09:10–09:30",
        "title": "하웨아 호수 전망대",
        "detail": "호수와 산 조망, 사진 촬영. 안전한 지정 정차구역 이용.",
        "query": "Lake Hawea Lookout SH6",
        "kind": "계획"
      },
      {
        "time": "10:00–11:30",
        "title": "블루풀스 트랙",
        "detail": "DOC 왕복 3.2km·90분. 출렁다리 2곳과 너도밤나무 숲; 개방·수위 확인, 다리에서 뛰어내리지 않기.",
        "query": "Blue Pools Car Park Makarora",
        "kind": "계획"
      },
      {
        "time": "11:50–12:10",
        "title": "선더크리크 폭포",
        "detail": "DOC 왕복 200m·5분. 폭포 조망 및 사진 포함 20분.",
        "query": "Thunder Creek Waterfall Car Park",
        "kind": "계획"
      },
      {
        "time": "12:30–13:10",
        "title": "로어링빌리 폭포",
        "detail": "DOC 왕복 1km·25분. 하스트강 너머 폭포 감상, 강에 들어가지 않기.",
        "query": "Roaring Billy Falls Car Park",
        "kind": "계획"
      },
      {
        "time": "13:40–14:40",
        "title": "하스트 점심·휴식",
        "detail": "화이트베이트 프리터 또는 피시앤칩스 판매 시 선택; 준비한 도시락 대안. 주유 필요 여부 확인.",
        "query": "Haast township New Zealand",
        "kind": "계획"
      },
      {
        "time": "15:10–15:30",
        "title": "나이츠포인트 전망대",
        "detail": "태즈먼해와 절벽 전망. 개방 주차장에서만 정차.",
        "query": "Knights Point Lookout",
        "kind": "계획"
      },
      {
        "time": "15:55–16:15",
        "title": "파링가 호수",
        "detail": "가능하면 SH6 인근 안전한 정차 구역에서 호수 조망. 캠핑장 비포장 접근로는 차량 계약상 허용 여부 미확인 시 진입 금지.",
        "query": "Lake Paringa New Zealand",
        "kind": "선택"
      },
      {
        "time": "18:00 전후",
        "title": "프란츠요셉 캠핑장 체크인",
        "detail": "2박 후보. 성인 3명·7.7m급 Maui River 전원 사이트 공실·최종요금·리셉션 시간 확인.",
        "query": "Franz Josef TOP 10 Holiday Park",
        "kind": "후보"
      },
      {
        "time": "18:30 이후",
        "title": "BBQ·저녁·휴식",
        "detail": "전원 연결 후 저녁 취사, 내일 날씨 확인.",
        "query": "",
        "kind": "계획"
      }
    ],
    "mapPoints": [
      {
        "name": "하웨아 호수 전망대",
        "lat": -44.43762,
        "lon": 169.19495,
        "query": "Lake Hawea Lookout SH6",
        "type": "sight",
        "time": "09:10",
        "description": "호수와 The Neck 조망",
        "required": true
      },
      {
        "name": "블루풀스 주차장",
        "lat": -44.16043,
        "lon": 169.287,
        "query": "Blue Pools Car Park Makarora",
        "type": "sight",
        "time": "10:00",
        "description": "왕복 3.2km·90분",
        "required": true
      },
      {
        "name": "선더크리크 폭포 주차장",
        "lat": -44.03737,
        "lon": 169.36712,
        "query": "Thunder Creek Waterfall Car Park",
        "type": "sight",
        "time": "11:50",
        "description": "왕복 200m",
        "required": true
      },
      {
        "name": "로어링빌리 폭포 주차장",
        "lat": -43.9393,
        "lon": 169.28528,
        "query": "Roaring Billy Falls Car Park",
        "type": "sight",
        "time": "12:30",
        "description": "왕복 1km·25분",
        "required": true
      },
      {
        "name": "하스트 마을",
        "lat": -43.88,
        "lon": 169.04,
        "query": "Haast township New Zealand",
        "type": "break",
        "time": "13:40",
        "description": "점심·보급",
        "required": true
      },
      {
        "name": "나이츠포인트 전망대",
        "lat": -43.71461,
        "lon": 169.22572,
        "query": "Knights Point Lookout",
        "type": "sight",
        "time": "15:10",
        "description": "해안 전망",
        "required": true
      },
      {
        "name": "파링가 호수 인근",
        "lat": -43.74876,
        "lon": 169.41056,
        "query": "Lake Paringa New Zealand",
        "type": "sight",
        "time": "15:55",
        "description": "선택 정차 · 차량 도로 제한 확인",
        "required": true
      },
      {
        "name": "Franz Josef TOP 10 Holiday Park",
        "lat": -43.37802,
        "lon": 170.179,
        "query": "Franz Josef TOP 10 Holiday Park",
        "type": "stay",
        "time": "18:00 전후",
        "description": "전원 사이트 후보 · 예약 미확인",
        "required": false
      }
    ],
    "sources": [
      {
        "label": "NZTA 실시간 도로 상황",
        "url": "https://journeys.nzta.govt.nz/"
      },
      {
        "label": "DOC 트레킹·폐쇄 안내",
        "url": "https://www.doc.govt.nz/"
      },
      {
        "label": "Blue Pools DOC",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/mount-aspiring-national-park/things-to-do/tracks/blue-pools-track"
      },
      {
        "label": "Thunder Creek Falls DOC",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/mount-aspiring-national-park/things-to-do/tracks/thunder-creek-falls/"
      },
      {
        "label": "Roaring Billy Falls DOC",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/mount-aspiring-national-park/things-to-do/tracks/roaring-billy-falls-walk/"
      },
      {
        "label": "하웨아 전망대 지도",
        "url": "https://mapcarta.com/N2256008531"
      },
      {
        "label": "블루풀스 주차장 지도",
        "url": "https://mapcarta.com/W779442622"
      },
      {
        "label": "선더크리크 주차장 지도",
        "url": "https://mapcarta.com/N1576168770"
      },
      {
        "label": "로어링빌리 주차장 지도",
        "url": "https://mapcarta.com/N1661798800"
      },
      {
        "label": "나이츠포인트 지도",
        "url": "https://mapcarta.com/N355930192"
      }
    ],
    "meals": {
      "breakfast": "캠퍼밴",
      "lunch": "하스트 현지식 또는 도시락",
      "dinner": "프란츠요셉 캠핑장 BBQ"
    }
  },
  {
    "n": 24,
    "region": "프란츠요셉 → 폭스빙하 → 매서슨 호수 → 프란츠요셉",
    "subtitle": "남쪽 폭스빙하부터 북상하는 두 빙하·호수 트레킹",
    "km": 71.4,
    "drive": "약 71.4km · 순수 운전 90분 · 트레킹 합계 17.3km",
    "stay": "s24",
    "stayGroup": "franz",
    "stayNight": 2,
    "stayNights": 2,
    "sleep": "Franz Josef TOP 10 Holiday Park",
    "summary": "09:00 홀리데이파크 출발 → 09:35 폭스빙하 → 11:45 매서슨 호수 → 14:40 프란츠요셉 빙하·센티널 록·더글러스 워크 → 17:20 캠핑장 복귀. 헬기투어 제외, 관광지 3곳만 방문. 주차비 예상 NZ$12.50/차량.",
    "tips": "소나기와 강수에 따른 트랙 개방 여부를 DOC 현장 안내로 확인. 빙하 접근 통제선 준수, 미끄럼 주의, 방수복·식수·기피제 준비. 크리스마스 식재료와 연료는 잔량 확인 후 필요 시 영업 종료 전 보충.",
    "rainPlan": "비가 강해지거나 시야가 나쁘면 폭스빙하 첫 전망대 또는 프란츠요셉 짧은 전망 트랙으로 단축하고, 통제·급류·낙석 위험 시 해당 트랙을 생략합니다.",
    "tomorrow": "호키티카·팬케이크 록·웨스트포트. 25일 휴업 대비 도시락.",
    "timeline": [
      {
        "time": "09:00–09:35",
        "title": "홀리데이파크 출발 → 폭스빙하",
        "detail": "09:00 출발 확정 계획. 가장 남쪽 주차장부터 방문하고 북상합니다. 약 27km·35분.",
        "kind": "계획"
      },
      {
        "time": "09:35–11:35",
        "title": "폭스빙하 사우스사이드 워크",
        "detail": "왕복 6.4km·2시간. Fox River Bridge 남쪽 주차장에서 출발. 강우·개방 상태에 따라 첫 전망대까지만 단축. 무료.",
        "query": "Fox Glacier South Side walk (start point), New Zealand",
        "kind": "계획"
      },
      {
        "time": "11:35–11:45",
        "title": "매서슨 호수 주차장 이동",
        "detail": "차량 약 7km·10분. 관광지 입구 주차장 이용.",
        "kind": "계획"
      },
      {
        "time": "11:45–13:15",
        "title": "매서슨 호수(Lake Matheson) 일주",
        "detail": "전체 순환 4.4km·90분. 짧은 Jetty Lookout은 왕복 2.4km·45분. 무료 트레킹·주차.",
        "query": "Lake Matheson parking, New Zealand",
        "kind": "계획"
      },
      {
        "time": "13:15–14:00",
        "title": "점심 및 휴식",
        "detail": "매서슨 호수 또는 폭스 지역에서 점심·휴식.",
        "kind": "계획"
      },
      {
        "time": "14:00–14:40",
        "title": "프란츠요셉 빙하 주차장 이동",
        "detail": "차량 약 31km·40분. Glacier Access Road 종점 주차장으로 이동.",
        "kind": "계획"
      },
      {
        "time": "14:40–17:10",
        "title": "프란츠요셉 빙하·센티널 록·더글러스 워크",
        "detail": "빙하 전망 1.7km, 센티널 록 0.9km, 피터스 풀을 포함한 더글러스 워크 3.9km. 합계 6.5km. 같은 주차장 이용, 주차 2.5시간 기준 차량당 NZ$12.50 예상(30분당 NZ$2.50). 개방 구간만 걷기.",
        "query": "Franz Josef Glacier Car Park, New Zealand",
        "kind": "계획"
      },
      {
        "time": "17:10–17:20",
        "title": "홀리데이파크 복귀",
        "detail": "약 6km·10분. 필요 시 크리스마스 식재료를 영업 종료 전에 보충(선택).",
        "query": "Franz Josef TOP 10 Holiday Park",
        "kind": "계획"
      },
      {
        "time": "18:00 이후",
        "title": "캠핑장 저녁 식사 및 휴식",
        "detail": "캠핑장 취사와 휴식. 야간 관광은 포함하지 않음.",
        "kind": "계획"
      }
    ],
    "mapPoints": [
      {
        "name": "① 폭스빙하 주차장 · 트레킹 출발점",
        "lat": -43.479528,
        "lon": 170.008214,
        "query": "Fox Glacier South Side walk (start point), New Zealand",
        "type": "sight",
        "time": "09:35–11:35",
        "description": "왕복 6.4km · 2시간 · 무료",
        "required": true
      },
      {
        "name": "② 매서슨 호수 주차장",
        "lat": -43.44895,
        "lon": 169.96981,
        "query": "Lake Matheson parking, New Zealand",
        "type": "sight",
        "time": "11:45–13:15",
        "description": "일주 4.4km · 90분 · 무료 주차",
        "required": true
      },
      {
        "name": "③ 프란츠요셉 빙하 주차장",
        "lat": -43.422598,
        "lon": 170.169039,
        "query": "Franz Josef Glacier Car Park, New Zealand",
        "type": "sight",
        "time": "14:40–17:10",
        "description": "빙하 전망·센티널 록·더글러스 워크 합계 6.5km · 차량 주차비 NZ$12.50 예상",
        "required": true
      },
      {
        "name": "Franz Josef TOP 10 Holiday Park",
        "lat": -43.373076,
        "lon": 170.181357,
        "query": "Franz Josef TOP 10 Holiday Park",
        "type": "stay",
        "time": "17:20",
        "description": "09:00 출발 · 17:20 복귀 예정",
        "required": false
      }
    ],
    "sources": [
      {
        "label": "NZTA 실시간 도로 상황",
        "url": "https://journeys.nzta.govt.nz/"
      },
      {
        "label": "DOC 폭스빙하 사우스사이드 워크",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/tracks/fox-glacier-south-side-walk"
      },
      {
        "label": "DOC 매서슨 호수 트레킹",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/tracks/lake-matheson-te-ara-kairaumati-walk"
      },
      {
        "label": "DOC 프란츠요셉 빙하 전망 및 주차",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/tracks/franz-josef-glacierka--roimata-o-hine-hukatere-walk"
      },
      {
        "label": "DOC 센티널 록",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/tracks/sentinel-rock-walk"
      },
      {
        "label": "DOC 더글러스 워크",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/westland-tai-poutini-national-park/things-to-do/tracks/douglas-walk/"
      },
      {
        "label": "전체 일정 Google 지도",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Franz%20Josef%20TOP%2010%20Holiday%20Park&destination=Franz%20Josef%20TOP%2010%20Holiday%20Park&waypoints=Fox%20Glacier%20South%20Side%20walk%20(start%20point)%2C%20New%20Zealand%7CLake%20Matheson%20parking%2C%20New%20Zealand%7CFranz%20Josef%20Glacier%20Car%20Park%2C%20New%20Zealand&travelmode=driving"
      }
    ],
    "meals": {
      "breakfast": "캠퍼밴 · 09:00 출발 전",
      "lunch": "매서슨 호수 또는 폭스 지역 13:15–14:00",
      "dinner": "캠핑장 취사 · 18시 이후"
    }
  },
  {
    "n": 25,
    "region": "프란츠요셉 → 호키티카 → 푸나카이키 → 웨스트포트",
    "subtitle": "크리스마스 서해안 절경과 팬케이크 록",
    "km": 274,
    "drive": "약 274km · 일반차 3시간 53분 + 관광 / 호키티카 협곡 우회 별도",
    "stay": "s25west",
    "sleep": "Carters Beach TOP 10 Holiday Park",
    "summary": "프란츠요셉 출발, 호키티카 해변·협곡 선택, 팬케이크 록·블로홀, 웨스트포트 인근 해변 숙박. 장거리 우회보다는 팬케이크 록을 우선.",
    "tips": "성탄절 휴업 대비 도시락과 물. 협곡 왕복 우회 약 60~70km 별도. 조석·도로 상황 확인, 안전선 안에서 전망.",
    "rainPlan": "협곡 우회·해변 산책 축소, 개방된 팬케이크 록 짧은 산책과 캠핑장 이동 우선.",
    "tomorrow": "아침 케이프 파울윈드 물개 전망 후 불러 협곡을 지나 모투에카·카이테리테리로.",
    "timeline": [
      {
        "time": "08:00",
        "title": "프란츠요셉 출발",
        "detail": "전날 준비한 식재료와 연료 확인, SH6 북상.",
        "query": "Franz Josef TOP 10 Holiday Park",
        "kind": "계획"
      },
      {
        "time": "10:00–11:00",
        "title": "호키티카 해변·시내",
        "detail": "유목과 해안 사진. 휴일 영업 확인.",
        "query": "Hokitika Beach",
        "kind": "계획"
      },
      {
        "time": "선택 10:30–13:00",
        "title": "호키티카 협곡",
        "detail": "날씨와 체크인 여유가 충분하면 우회. 전체보다 첫 전망대 짧게.",
        "query": "Hokitika Gorge",
        "kind": "선택"
      },
      {
        "time": "12:00 전후",
        "title": "도시락·그레이마우스 경유",
        "detail": "협곡 방문 시 점심은 늦춰 조정.",
        "query": "Greymouth New Zealand",
        "kind": "계획"
      },
      {
        "time": "14:00–15:30",
        "title": "팬케이크 록·블로홀",
        "detail": "약 1.1km 순환 산책; 만조 시각은 별도 확인.",
        "query": "Punakaiki Pancake Rocks",
        "kind": "계획"
      },
      {
        "time": "17:00–18:00",
        "title": "Carters Beach 체크인",
        "detail": "웨스트포트 1박 전원 후보. 예약과 휴일 체크인 확인.",
        "query": "Carters Beach TOP 10 Holiday Park",
        "kind": "후보"
      },
      {
        "time": "저녁",
        "title": "해변 일몰·캠핑장 취사",
        "detail": "안전한 곳에서 해안 산책.",
        "query": "",
        "kind": "계획"
      }
    ],
    "mapPoints": [
      {
        "name": "호키티카 해변",
        "lat": -42.717,
        "lon": 170.962,
        "query": "Hokitika Beach",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "그레이마우스",
        "lat": -42.45,
        "lon": 171.208,
        "query": "Greymouth town centre",
        "type": "break",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "팬케이크 록",
        "lat": -42.114,
        "lon": 171.328,
        "query": "Punakaiki Pancake Rocks",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "Carters Beach TOP 10 Holiday Park",
        "lat": -41.74962,
        "lon": 171.55495,
        "query": "Carters Beach TOP 10 Holiday Park",
        "type": "stay",
        "time": "18:00 전후",
        "description": "전원 사이트 후보 · 예약 미확인",
        "required": false
      }
    ],
    "sources": [
      {
        "label": "NZTA 실시간 도로 상황",
        "url": "https://journeys.nzta.govt.nz/"
      },
      {
        "label": "DOC 트레킹·폐쇄 안내",
        "url": "https://www.doc.govt.nz/"
      },
      {
        "label": "팬케이크 록 DOC",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/west-coast/places/paparoa-national-park/things-to-do/tracks/pancake-rocks-and-blowholes-walk/"
      }
    ],
    "meals": {
      "breakfast": "캠퍼밴",
      "lunch": "준비한 도시락",
      "dinner": "웨스트포트 캠핑장 취사"
    }
  },
  {
    "n": 26,
    "region": "웨스트포트 → 불러 협곡 → 머치슨 → 아벨태즈먼",
    "subtitle": "물개와 협곡을 거쳐 황금빛 해변으로",
    "km": 227,
    "drive": "모투에카 기준 약 227km · 일반차 3시간 7분 + 물개·해변 우회 별도",
    "stay": "s26abel",
    "stayGroup": "abel",
    "stayNight": 1,
    "stayNights": 2,
    "sleep": "Kaiteriteri Reserve Campground",
    "summary": "오전 케이프 파울윈드·타우랑가베이 물개 전망, 불러협곡과 머치슨을 지나 모투에카 또는 카이테리테리 2박.",
    "tips": "박싱데이 영업 확인 후 Westport/Motueka 한 곳만 장보기. 카약·수상택시 3인 사전 예약 추천. 물개 최소 20m 거리 유지.",
    "rainPlan": "해안 산책 축소하고 SH6 도로 통제 확인 후 이동. 카약 운영사에 다음 날 기상 확인.",
    "tomorrow": "아벨태즈먼 카약·수상택시·해안 트레킹 하루.",
    "timeline": [
      {
        "time": "08:30–10:00",
        "title": "케이프 파울윈드·타우랑가베이",
        "detail": "등대 또는 물개 전망대 짧은 해안 산책. 동물과 거리 유지.",
        "query": "Tauranga Bay Seal Colony Car Park",
        "kind": "계획"
      },
      {
        "time": "10:30",
        "title": "웨스트포트 출발",
        "detail": "SH6 불러 협곡 방향.",
        "query": "Westport New Zealand",
        "kind": "계획"
      },
      {
        "time": "12:00–13:00",
        "title": "불러협곡·머치슨 점심",
        "detail": "출렁다리는 영업 확인 시 선택. 도시락 또는 카페.",
        "query": "Buller Gorge Swingbridge",
        "kind": "계획"
      },
      {
        "time": "14:00 전후",
        "title": "머치슨 경유",
        "detail": "휴식 후 SH6 북상.",
        "query": "Murchison New Zealand",
        "kind": "계획"
      },
      {
        "time": "16:00 전후",
        "title": "모투에카 장보기",
        "detail": "카약 준비용 과일·물·도시락만 보충.",
        "query": "Motueka New Zealand",
        "kind": "계획"
      },
      {
        "time": "17:00 전후",
        "title": "아벨태즈먼 2박 체크인",
        "detail": "Kaiteriteri Reserve 또는 Motueka/Bethany 후보. 실제 공실 미확인.",
        "query": "Kaiteriteri Recreation Reserve Campground",
        "kind": "후보"
      },
      {
        "time": "저녁",
        "title": "황금빛 해변·휴식",
        "detail": "카약 집결 및 물때 확인.",
        "query": "Kaiteriteri Beach",
        "kind": "계획"
      }
    ],
    "mapPoints": [
      {
        "name": "타우랑가베이 물개 전망",
        "lat": -41.74917,
        "lon": 171.46417,
        "query": "Tauranga Bay Seal Colony Car Park",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "웨스트포트",
        "lat": -41.75,
        "lon": 171.6,
        "query": "Westport New Zealand",
        "type": "break",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "머치슨",
        "lat": -41.8,
        "lon": 172.33,
        "query": "Murchison New Zealand",
        "type": "break",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "모투에카",
        "lat": -41.11,
        "lon": 173.01,
        "query": "Motueka town centre",
        "type": "break",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "Kaiteriteri Reserve Campground",
        "lat": -41.03647,
        "lon": 173.01737,
        "query": "Kaiteriteri Recreation Reserve Campground",
        "type": "stay",
        "time": "17:00 전후",
        "description": "전원 사이트 후보 · 예약 미확인",
        "required": false
      }
    ],
    "sources": [
      {
        "label": "NZTA 실시간 도로 상황",
        "url": "https://journeys.nzta.govt.nz/"
      },
      {
        "label": "DOC 트레킹·폐쇄 안내",
        "url": "https://www.doc.govt.nz/"
      },
      {
        "label": "아벨태즈먼 지역 관광",
        "url": "https://www.nelsontasman.nz/"
      },
      {
        "label": "카이테리테리 캠핑장",
        "url": "https://experiencekaiteriteri.co.nz/campground/"
      }
    ],
    "meals": {
      "breakfast": "캠퍼밴",
      "lunch": "머치슨 또는 도시락",
      "dinner": "아벨태즈먼 캠핑장 취사"
    }
  },
  {
    "n": 27,
    "region": "아벨태즈먼 국립공원",
    "subtitle": "카약·수상택시·황금빛 해안 트레킹",
    "km": 26,
    "drive": "모투에카↔카이테리테리 기준 약 26km / 해변 숙박 시 최소 이동",
    "stay": "s26abel",
    "stayGroup": "abel",
    "stayNight": 2,
    "stayNights": 2,
    "sleep": "Kaiteriteri Reserve Campground",
    "summary": "이동 없는 체류일. 카약과 수상택시/코스트트랙 결합 상품, 또는 수상택시와 트레킹 선택. 카이테리테리 해변에서 여유 있게 마무리.",
    "tips": "카약 안전교육·구명조끼·기상·물때·귀환 수상택시 확인. 3인 예약 미확인. 무리한 코스 결합 금지.",
    "rainPlan": "카약 결항 시 운영사 변경/환불 확인. 개방된 해안 산책, 카이테리테리·모투에카 카페로 전환.",
    "tomorrow": "넬슨, 말버러 와인 산지, 카이코우라로 이동.",
    "timeline": [
      {
        "time": "07:30–08:30",
        "title": "아침·카약 체크인",
        "detail": "운영사에 따라 Mārahau 또는 Kaiteriteri 집결. 실제 업체 시간이 우선.",
        "query": "Kaiteriteri Beach",
        "kind": "계획"
      },
      {
        "time": "09:00–12:30",
        "title": "가이드 반일 카약",
        "detail": "Split Apple Rock 등 업체 지정 코스 선택; 파도와 바람에 따라 변경.",
        "query": "Abel Tasman Kayaks Marahau",
        "kind": "선택"
      },
      {
        "time": "12:30–13:30",
        "title": "점심·해변 휴식",
        "detail": "도시락·물 보충.",
        "query": "",
        "kind": "계획"
      },
      {
        "time": "13:30–16:30",
        "title": "수상택시·코스트트랙",
        "detail": "수상택시 왕복 또는 편도+지정 해안 산책 구간. 마지막 배 시간·도착지·물때 확인. 결합 상품이 아니면 한 일정만 선택.",
        "query": "Abel Tasman Water Taxi Kaiteriteri",
        "kind": "선택"
      },
      {
        "time": "17:00 이후",
        "title": "같은 캠핑장 2박째",
        "detail": "캠핑장 휴식·BBQ. 다음 날 차량 이동 준비.",
        "query": "Kaiteriteri Recreation Reserve Campground",
        "kind": "후보"
      }
    ],
    "mapPoints": [
      {
        "name": "카이테리테리 해변·수상택시",
        "lat": -41.035,
        "lon": 173.018,
        "query": "Kaiteriteri Beach",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "마라하우 카약 집결 후보",
        "lat": -41.006,
        "lon": 173.006,
        "query": "Abel Tasman Kayaks Marahau",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "Kaiteriteri Reserve Campground",
        "lat": -41.03647,
        "lon": 173.01737,
        "query": "Kaiteriteri Recreation Reserve Campground",
        "type": "stay",
        "time": "17:00 전후",
        "description": "전원 사이트 후보 · 예약 미확인",
        "required": false
      }
    ],
    "sources": [
      {
        "label": "NZTA 실시간 도로 상황",
        "url": "https://journeys.nzta.govt.nz/"
      },
      {
        "label": "DOC 트레킹·폐쇄 안내",
        "url": "https://www.doc.govt.nz/"
      },
      {
        "label": "Abel Tasman Kayaks",
        "url": "https://www.abeltasmankayaks.co.nz/guided-kayak-tours/"
      },
      {
        "label": "아벨태즈먼 국립공원 DOC",
        "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/abel-tasman-national-park/"
      }
    ],
    "meals": {
      "breakfast": "캠퍼밴",
      "lunch": "해변 도시락",
      "dinner": "캠핑장 취사"
    }
  },
  {
    "n": 28,
    "region": "아벨태즈먼 → 넬슨 → 말버러 → 카이코우라",
    "subtitle": "와인 산지와 동해안 바다",
    "km": 294,
    "drive": "모투에카 출발 기준 약 294km · 일반차 4시간 20분 + 관광",
    "stay": "s28north",
    "sleep": "Kaikōura TOP 10 Holiday Park",
    "summary": "넬슨 짧은 시내 관광, Havelock 홍합 또는 블레넘 점심, Cloudy Bay 와이너리 선택, Ohau Point 물개 전망 후 카이코우라 1박. 고래투어 제외.",
    "tips": "운전자는 시음하지 않음. 대체 공휴일 영업 확인. 지연 시 넬슨 또는 와이너리 생략. 해안 전망대 안전 표지 준수.",
    "rainPlan": "와이너리·카페를 짧게 이용하고 해안 도로 및 숙박 도착을 우선.",
    "tomorrow": "반도 해안 트래킹 짧은 구간 후 크라이스트처치. 차량 반납 계약 시각 우선.",
    "timeline": [
      {
        "time": "07:30–08:00",
        "title": "아벨태즈먼 출발",
        "detail": "캠핑장 체크아웃·SH60/SH6 이동.",
        "query": "",
        "kind": "계획"
      },
      {
        "time": "09:00–10:00",
        "title": "넬슨 시내",
        "detail": "대성당과 시내 산책, 공예점은 영업 시 선택.",
        "query": "Nelson Cathedral",
        "kind": "계획"
      },
      {
        "time": "11:30–12:30",
        "title": "Havelock 또는 블레넘 점심",
        "detail": "홍합·현지식, 휴일 영업 확인.",
        "query": "Havelock Marlborough",
        "kind": "선택"
      },
      {
        "time": "13:00–14:00",
        "title": "말버러 와이너리",
        "detail": "Cloudy Bay 등 한 곳 방문·구매. 운전자는 시음 금지.",
        "query": "Cloudy Bay Cellar Door Marlborough",
        "kind": "선택"
      },
      {
        "time": "16:00–16:30",
        "title": "오하우포인트 물개 전망",
        "detail": "안전한 지정 전망구역에서 해안과 물개 관찰.",
        "query": "Ohau Point Seal Colony",
        "kind": "계획"
      },
      {
        "time": "17:30–18:30",
        "title": "카이코우라 캠핑장 도착",
        "detail": "1박 후보. 해산물 식사·해안 산책.",
        "query": "Kaikoura TOP 10 Holiday Park 34 Beach Road",
        "kind": "후보"
      }
    ],
    "mapPoints": [
      {
        "name": "넬슨",
        "lat": -41.27,
        "lon": 173.28,
        "query": "Nelson city centre",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "블레넘·말버러",
        "lat": -41.51,
        "lon": 173.96,
        "query": "Blenheim New Zealand",
        "type": "break",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "오하우포인트 물개 전망대",
        "lat": -42.248534,
        "lon": 173.829632,
        "query": "Ohau Point Seal Colony",
        "type": "sight",
        "time": "16:00",
        "description": "SH1 지정 전망대",
        "required": true
      },
      {
        "name": "카이코우라 해안",
        "lat": -42.4,
        "lon": 173.68,
        "query": "Kaikoura esplanade",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "Kaikōura TOP 10 Holiday Park",
        "lat": -42.39619,
        "lon": 173.6802,
        "query": "Kaikoura TOP 10 Holiday Park 34 Beach Road",
        "type": "stay",
        "time": "18:00 전후",
        "description": "전원 사이트 후보 · 예약 미확인",
        "required": false
      }
    ],
    "sources": [
      {
        "label": "NZTA 실시간 도로 상황",
        "url": "https://journeys.nzta.govt.nz/"
      },
      {
        "label": "DOC 트레킹·폐쇄 안내",
        "url": "https://www.doc.govt.nz/"
      },
      {
        "label": "말버러 관광",
        "url": "https://www.marlboroughnz.com/"
      },
      {
        "label": "Cloudy Bay",
        "url": "https://www.cloudybay.com/en-nz/visit-us/marlborough"
      },
      {
        "label": "카이코우라 관광",
        "url": "https://www.kaikoura.co.nz/"
      }
    ],
    "meals": {
      "breakfast": "캠퍼밴",
      "lunch": "Havelock 홍합 또는 블레넘",
      "dinner": "크레이피시·해산물(영업 확인)"
    }
  },
  {
    "n": 29,
    "region": "카이코우라 → 크라이스트처치",
    "subtitle": "해안 산책에서 도시의 마지막 저녁으로",
    "km": 181,
    "drive": "약 181km · 일반차 2시간 28분 + 반납 및 관광",
    "stay": "hotel29",
    "summary": "아침 카이코우라 반도 해안 산책은 계약상 차량 반납시간이 허용할 때만. 크라이스트처치 이동 후 기존 에어비앤비 체크인. 차량 반납일·시간은 계약 확인.",
    "tips": "반납 계약이 29일이면 관광을 줄이고 일찍 출발; 30일 계약이면 29일 차량 정리·안전한 주차 확보 후 30일 반납. 기존 숙박 예약은 변경하지 않음.",
    "rainPlan": "해안 트레킹을 생략하고 SH1 이동·숙소 체크인 우선.",
    "tomorrow": "10시 체크아웃·짐 보관·도심 쇼핑, 19시 공항 목표, 약 22시 출국.",
    "timeline": [
      {
        "time": "07:00–08:30",
        "title": "카이코우라 반도 해안 산책",
        "detail": "반납 시각이 허용할 때만 Point Kean 짧은 구간. 물개에게 접근하지 않기.",
        "query": "Kaikoura Peninsula Walkway",
        "kind": "선택"
      },
      {
        "time": "이른 오전",
        "title": "크라이스트처치 출발",
        "detail": "약 181km, 캠퍼밴과 휴식 포함 3시간 이상 확보. 예약 반납시간에 맞춰 출발.",
        "query": "Christchurch New Zealand",
        "kind": "계획"
      },
      {
        "time": "계약서 기준",
        "title": "캠퍼밴 정리·반납",
        "detail": "연료·오수·외관 사진 및 계약상 반납시간 확인. 30일 계약이면 다음 날 진행.",
        "query": "Maui Christchurch campervan hire",
        "kind": "계약 확인"
      },
      {
        "time": "오후",
        "title": "리버사이드 마켓·에이번강",
        "detail": "시간과 차량 주차 여건에 맞춰 점심·산책.",
        "query": "Riverside Market Christchurch",
        "kind": "계획"
      },
      {
        "time": "15:00 이후",
        "title": "기존 에어비앤비 체크인",
        "detail": "기존 예약 유지. 실제 체크인 안내와 짐 보관 확인.",
        "query": "Christchurch Central City",
        "kind": "확정 숙박"
      },
      {
        "time": "저녁",
        "title": "시내 쇼핑·저녁",
        "detail": "기념품·초콜릿 및 귀국 준비.",
        "query": "",
        "kind": "계획"
      }
    ],
    "mapPoints": [
      {
        "name": "카이코우라 반도",
        "lat": -42.417,
        "lon": 173.718,
        "query": "Point Kean Car Park Kaikoura",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "캠퍼밴 반납(계약 확인)",
        "lat": -43.49,
        "lon": 172.55,
        "query": "maui Christchurch campervan hire",
        "type": "transfer",
        "time": "",
        "description": "",
        "required": true
      },
      {
        "name": "리버사이드 마켓",
        "lat": -43.533,
        "lon": 172.634,
        "query": "Riverside Market Christchurch",
        "type": "sight",
        "time": "",
        "description": "",
        "required": true
      }
    ],
    "sources": [
      {
        "label": "NZTA 실시간 도로 상황",
        "url": "https://journeys.nzta.govt.nz/"
      },
      {
        "label": "DOC 트레킹·폐쇄 안내",
        "url": "https://www.doc.govt.nz/"
      },
      {
        "label": "카이코우라 관광",
        "url": "https://www.kaikoura.co.nz/"
      },
      {
        "label": "Riverside Market",
        "url": "https://riverside.nz/"
      }
    ],
    "meals": {
      "breakfast": "캠퍼밴",
      "lunch": "시내 또는 이동식",
      "dinner": "크라이스트처치 시내"
    }
  }
];
const dayId=n=>'2026-12-'+n;
const info=(key,rank,name,url,summary,facilities,date,nights,lat,lon,caution='')=>({id:key+'-'+rank,name,url,mapQuery:name+' New Zealand',summary,facilities,rank,status:'candidate',liveAvailability:'unverified',rankReason:summary,booking:date+' 체크인 · '+nights+'박 · 성인 3명 · 실제 Maui River 차량 길이 확인 후 Powered Site 조회.',caution:caution||'성수기 공실·최소박수·최종요금 및 캠퍼밴 접근 확인.',estimatedPrice:'공식 예약 단계에서 실제 3인 요금 확인.',sources:[{label:'시설·예약 안내',url}],lat,lon});
const group=(key,date,nights,region,candidates)=>({key,date:dayId(date),nights,region,candidates,rankingNote:'동선·전원 시설·관광 접근 기준 추천순. 기존 선택 후보는 유지됩니다.',checkedAt:'2026-12-23',availabilityStatus:'not_checked_live',availabilityNote:'실시간 공실·요금·최소박수 확인 전입니다. 예약 확정 아님.'});
const powered=['전원 사이트','공용주방','샤워','세탁'];
const groups=[
group('westport',25,1,'웨스트포트',[
info('westport',1,'Carters Beach TOP 10 Holiday Park','https://stay.hampshireholidayparks.co.nz/carters-beach/accommodation/powered-sites','해변과 일몰, 다음 날 물개 전망 동선.',[...powered,'덤프스테이션'],'12/25',1,-41.74962,171.55495),
info('westport',2,'Westport Kiwi Holiday Park','https://westportholidaypark.co.nz/','시내 장보기·조용한 숲속 캠핑.',powered,'12/25',1),
info('westport',3,'Gentle Annie Seaside Accommodation','https://gentleannie.co.nz/','북쪽 해변 자연 캠프. 우회가 생겨 대안으로만.', ['전원 사이트 여부 확인','해변'],'12/25',1,undefined,undefined,'대형차 수용·전원 가능 여부와 추가 운전 확인.')]),
group('abel-tasman',26,2,'아벨태즈먼 · 모투에카',[
info('abel-tasman',1,'Kaiteriteri Reserve Campground','https://experiencekaiteriteri.co.nz/campground/','황금빛 해변 바로 앞, 카약·수상택시 접근 우수.',[...powered,'덤프스테이션'],'12/26',2,-41.03647,173.01737),
info('abel-tasman',2,'Motueka TOP 10 Holiday Park','https://www.motuekatop10.co.nz/accommodation/powered-hard-site/','모투에카 시내 장보기와 전원·공동시설 이용 편리.',powered,'12/26',2),
info('abel-tasman',3,'Bethany Park','https://www.bethanypark.co.nz/contact/','카이테리테리 인근, 문의형 예약.',powered,'12/26',2,undefined,undefined,'12/28~1/10 만실 공지(26~28 공실 미확인); 28일 체크아웃 조건으로 문의.')]),
group('kaikoura',28,1,'카이코우라',[
info('kaikoura',1,'Kaikōura TOP 10 Holiday Park','https://stay.hampshireholidayparks.co.nz/kaikoura/accommodation/powered-sites','시내·반도 산책에 편리. 큰 전원 사이트 요청.',[...powered,'덤프스테이션'],'12/28',1,-42.39619,173.68020),
info('kaikoura',2,'Alpine-Pacific Holiday Park','https://alpine-pacific.co.nz/','시내 접근 편리.',powered,'12/28',1),
info('kaikoura',3,'Peketa Beach Holiday Park','https://www.kaikourapeketabeach.co.nz/','남쪽 해변; 다음 날 크라이스트처치로 출발하기 편리.',powered,'12/28',1)])
];
const dayTips={
23:{theme:'호수·하스트패스·서해안 절경',see:'하웨아 호수, 블루풀스, 선더크리크·로어링빌리 폭포, 나이츠포인트, 파링가 호수.',eat:'하스트 화이트베이트 프리터 또는 피시앤칩스; 캠핑장 BBQ.',do:'블루풀스 90분과 두 폭포 짧은 산책.',extra:'팬테일 폭포는 블루풀스와 선더크리크 사이 선택 정차. 늦으면 파링가 생략.',shop:'와나카에서 연료·물·간식, 하스트는 부족분만.',link:'https://www.doc.govt.nz/'},
24:{theme:'09:00 출발 · 폭스빙하부터 북상',see:'폭스빙하 → 매서슨 호수 → 프란츠요셉 빙하.',eat:'13:15~14:00 점심, 18시 이후 캠퍼밴 저녁.',do:'트레킹 17.3km · 차량 약 71.4km·90분 · 캠핑장 17:20 복귀.',extra:'비가 강해지면 첫 전망대 또는 짧은 산책으로 단축.',shop:'성탄절 식량은 잔량 확인 후 필요한 경우만 영업 종료 전 보충.',link:'https://www.doc.govt.nz/'},
25:{theme:'크리스마스 서해안',see:'호키티카 해변, 팬케이크 록과 블로홀.',eat:'전날 마련한 도시락·취사.',do:'팬케이크 록 약 30분 산책.',extra:'호키티카 협곡은 우회 시간이 충분하면 선택.',shop:'휴업 가정·사전 장보기.',link:'https://www.westcoast.co.nz/'},
26:{theme:'물개와 불러 협곡',see:'타우랑가베이 물개 전망, 불러강과 머치슨, 카이테리테리 해변.',eat:'머치슨 점심·캠핑장 식사.',do:'케이프 파울윈드 짧은 산책, 출렁다리 선택.',extra:'늦으면 등대보다 타우랑가베이 물개 전망 우선.',shop:'Westport 또는 Motueka 한 곳에서 필요한 것만.',link:'https://www.nelsontasman.nz/'},
27:{theme:'아벨태즈먼 해양 국립공원',see:'황금빛 해변·청록 바다·Split Apple Rock.',eat:'해변 도시락 및 캠핑장 취사.',do:'카약+수상택시·코스트트랙 결합 또는 한 가지 체험.',extra:'배와 트레킹 코스·물때·마지막 귀환편 확인.',shop:'물·간식·햇빛 차단 용품.',link:'https://www.abeltasmankayaks.co.nz/guided-kayak-tours/'},
28:{theme:'넬슨과 말버러 와인, 카이코우라 해안',see:'넬슨 시내, 말버러 포도밭, 오하우포인트 물개.',eat:'Havelock 초록입홍합 또는 카이코우라 크레이피시.',do:'와이너리 방문 및 안전한 해안 전망. 운전자 시음 금지.',extra:'지연 시 넬슨·와이너리 중 하나 생략.',shop:'반납 전 남은 재료만 소량 보충.',link:'https://www.marlboroughnz.com/'},
29:{theme:'카이코우라에서 크라이스트처치',see:'반도 해안·Riverside Market·Avon River.',eat:'리버사이드 마켓 현지식.',do:'반납 계약 시각 우선. 여유 시 짧은 해안 산책.',extra:'30일 반납 계약이면 29일 안전한 주차와 짐 정리.',shop:'식재료 소진·귀국 기념품.',link:'https://riverside.nz/'}
};
export const coastalGuide=n=>dayTips[n]||null;
export function applyCoastalGuide(d){
 const originalFranz=d.campGroups.find(g=>g.key==='franz-josef');
 if(originalFranz){
  originalFranz.date=dayId(23);originalFranz.nights=2;
  originalFranz.rankingNote='12/23~25 2박 · 대형차 전원 사이트 우선. TOP 10을 1순위로 제안하되 기존 사용자 선택은 유지.';
  originalFranz.candidates.sort((a,b)=>Number(!a.name.includes('TOP 10'))-Number(!b.name.includes('TOP 10')));
  originalFranz.candidates.forEach((c,i)=>{c.rank=i+1;c.booking='12/23 체크인·12/25 체크아웃, 성인 3명·전원 사이트·차량 길이 확인. 확정 예약 아님.';c.rankReason=c.summary;if(c.name.includes('TOP 10')){c.lat=-43.373076;c.lon=170.181357;}});
 }
 d.campGroups=d.campGroups.filter(g=>!['haast','punakaiki','arthurs-pass','christchurch','nelson','blenheim','westport','abel-tasman','kaikoura'].includes(g.key));
 d.campGroups.push(...structuredClone(groups));
 const revised=new Set(plans.map(p=>dayId(p.n)));
 d.attractions=d.attractions.filter(a=>!a.dates.some(date=>revised.has(date)));
 for(const p of plans){
  const day=d.days.find(x=>x.id===dayId(p.n));if(!day)continue;
  const {n,...fields}=p;
  delete day.stayGroup;delete day.stayNights;delete day.stayNight;
  Object.assign(day,structuredClone(fields),{title:p.region,pace:p.n===24||p.n===27?'체류 관광':'이동·관광',status:p.n===29?'confirmed':'candidate',timelineLabel:p.n===24?'2026.12.24 수정 · 09:00 출발 계획 · 이후 시각은 예상 · 트랙·도로 상황 확인':'2026.12.23 수정 · 뉴질랜드 현지 추천 시각 · 숙박/체험 공실 및 교통 미확인',primary:structuredClone(p.mapPoints.find(x=>x.type==='sight')||p.mapPoints[0]),highlights:p.timeline.filter(x=>x.query&&x.kind!=='후보').slice(0,6).map(x=>x.title),am:p.n===24?'09:00 출발 · 폭스빙하 · 매서슨 호수':p.timeline.slice(0,3).map(x=>x.title).join(' · '),pm:p.n===24?'13:15 점심 · 프란츠요셉 빙하 · 17:20 복귀':p.timeline.slice(3,6).map(x=>x.title).join(' · '),eve:p.timeline.at(-1).title,links:[]});
  const highlights=p.timeline.filter(x=>x.query&&x.kind!=='후보'&&x.kind!=='확정 숙박'&&x.kind!=='계약 확인').map(x=>({name:x.title,whatToDo:x.detail,duration:x.time}));
  const optionalTours=p.n===27?[{name:'아벨태즈먼 가이드 카약·수상택시',duration:'반일~하루',whatToEnjoy:'해안 카약·수상택시와 코스트트랙, 운영사 상품에 맞춰 선택.',when:'12/27 예약 후보',note:'성인 3명 실제 상품·가격·좌석·물때 확인, 결제하지 않음.',links:[{label:'카약 상품 안내',url:'https://www.abeltasmankayaks.co.nz/guided-kayak-tours/'}]}]:[];
  d.attractions.push({id:'dec23-route-'+p.n,dates:[day.id],region:day.region,title:p.subtitle,summary:p.summary,highlights,optionalTours,sources:p.sources});
 }
 const dep=d.days.find(x=>x.id===dayId(30));if(dep){dep.timeline.splice(2,0,{"time":"계약상 30일 반납인 경우","title":"캠퍼밴 반납 및 이동","detail":"계약서 반납시간대로 진행. 연료·오수 처리와 짐 보관을 먼저 끝내고 19시 공항 도착 목표 유지.","kind":"계약 확인","query":"Maui Christchurch campervan hire"});dep.tips='계약상 30일 반납이면 영업소 운영시간과 반납 조건을 먼저 확인합니다. 19시 공항 도착 목표 유지. 기존 항공권·숙소 예약 유지.';}
 // Retire obsolete unbooked southern-detour checklist items without modifying saved state.
 d.checks=d.checks.filter(x=>!['v1-27-15','v26-doc-booking'].includes(x.id));
 d.checks.push({id:'dec23-road-and-camp',day:23,dayId:dayId(23),due:dayId(23),title:'SH6 도로·DOC 트랙 개방 및 프란츠요셉 2박 예약 확인'},{id:'dec23-abel-book',day:27,dayId:dayId(27),due:dayId(26),title:'아벨태즈먼 2박·카약/수상택시 3인 예약 확인'});
 return d;
}
