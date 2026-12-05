# hansTrip · 남섬 여행 수첩

## Firebase 연결 작업 · 2026-12-05

**`naju17-a5698` 프로젝트의 Firestore 동기화를 연결 중입니다. 실제 로그인과 기록 저장·조회 검증은 아직 완료로 표시하지 않습니다.**

| 항목 | 현재 확인한 상태 |
|---|---|
| Firebase 프로젝트 | `naju17-a5698` · Console에서 확인 |
| 요금제 | Spark 유지 · 과금 요금제로 전환하지 않음 |
| 등록 웹앱 | `hansTrip New Zealand` · 등록 완료 |
| Firestore | Standard, `(default)`, 서울 `asia-northeast3` · 생성 완료 |
| 여행 문서 | `trips/nz-south-island-2026` 생성 완료 · `title: hansTrip New Zealand`, `timezone: Pacific/Auckland` |
| 웹앱 설정 | `guide/firebase-config.js`에 공개 웹앱 식별자 반영 · 배포 사이트 확인 대기 |
| Authentication·승인 도메인 | 초기화 완료 · `sangho1978.github.io` 추가 확인 완료 |
| Google 로그인 제공업체 | 비활성 · 제공업체 설정 저장이 자동 승인 검토에서 거절됨 |
| Firestore Rules | Console 게시 완료 · Rules Playground의 비로그인 여행 문서 읽기 거부 확인 |
| Firebase 웹 SDK | `13.4.0` · [공식 웹 설정 문서](https://firebase.google.com/docs/web/setup)의 gstatic ESM 예시 확인 · 실제 브라우저 SDK 준비 성공 |
| 구성원 초대·최초 owner 등록 | 초대 없음 · 미등록 |
| 실제 동기화 | 같은 계정의 기기 간 체크·메모, 공동 후보·경비 저장·조회 검증 대기 |
| Cloud Storage·예약 푸시 서버 | 이번 연결 범위에 포함하지 않음 · 비활성 유지 |

현재 `firebase/firestore.rules` 전체를 Console에 게시했고 성공 알림을 확인했습니다. Rules Playground에서 인증을 끄고 `get /trips/nz-south-island-2026`을 실행하여 읽기 거부를 확인했습니다. 구성원별 권한과 실제 로그인·동기화 검증은 아직 남아 있습니다.

Google 제공업체 설정 저장은 **개인 지원 이메일을 공개 연락처로 사용하는 승인 근거가 부족하다는 사유로 자동 승인 검토가 거절**하여 실행하지 못했습니다. 제공업체가 활성화되지 않았으므로 처음부터 끝까지의 실제 Google 로그인과 동기화는 미검증 상태입니다. 해당 이메일은 이 문서에 기록하지 않습니다.

이름과 4자리 PIN은 **기기의 프로필 잠금**입니다. 원격 기록은 Google 로그인으로 확인한 계정과 관리자가 만든 초대 문서로 접근합니다. 초대된 계정은 첫 연결에서 자신의 Firebase UID에 해당하는 여행 구성원 문서를 만들며, 이후에는 그 구성원의 권한을 적용합니다. 실제 이메일·UID·PIN 검증값은 공개 문서나 배포 파일에 기록하지 않습니다.

현재 연결 범위와 남은 검증은 [Firebase 연결 설계](firebase/README.md)에 정리했습니다. 프로젝트는 [Firebase Console](https://console.firebase.google.com/project/naju17-a5698/overview)에서 확인합니다.

## v30: 로그인 입구와 정보별 강조색

- 루트 주소는 `guide/` 로그인으로 바로 이어집니다. 기본 화면은 이름·비밀번호·로그인 유지·로그인 버튼으로 정리했으며, 이름 선택 목록이나 비밀번호 방식 설명은 표시하지 않습니다. 첫 기기 등록에는 비밀번호 확인 필드가 추가됩니다. 실제 연락처나 미리 정한 비밀번호는 배포 파일에 넣지 않습니다.
- 오늘 일정은 파랑, 숙박·바우처는 보라, 확인할 일은 주황, 확정 상태는 초록, 날씨는 하늘색, 환율·경비는 청록으로 구분합니다.
- 기존 자료는 로그인 후 보이는 작은 버튼으로 새 창에서 엽니다. `legacy.html`을 직접 열어도 기기 로그인이 없으면 로그인 화면으로 이동하며, 로그인 후 요청한 자료 위치로 돌아갑니다. 로그아웃·만료·뒤로 가기 복원 시 다시 로그인 상태를 확인합니다.
- 현재는 **각 기기에 등록하는 간편 로그인**입니다. 화면 진입은 로그인 뒤로 제한하지만 GitHub Pages 정적 파일과 공개 저장소를 서버에서 비공개로 바꾸는 기능은 아닙니다. 전화번호 소유 확인·서버 회원 인증과는 구분합니다. 4자리 번호는 강한 비밀번호가 아닙니다. 비공개 자료의 서버 접근 제어는 아래 Firebase 인증과 별개입니다.
- `guide/device-auth.js`는 임의 salt와 PBKDF2-SHA-256(600,000회) 검증값만 브라우저에 보관합니다. 입력 번호는 서버로 보내거나 파일에 기록하지 않습니다. 연속 오류 5회 후 60초 대기, 로그아웃, 최대 30일 로그인 유지, 다른 탭의 로그아웃 반영을 지원합니다.
- `device:{uuid}` 프로필마다 체크·메모·후보·경비·첨부와 알림 설정을 구분합니다. 이름 등록 전 `local` 기록은 자동 이전하거나 삭제하지 않습니다. 첫 등록 시 선택적으로 복사하거나 저장·백업에서 기존 기록/첨부를 다시 열 수 있습니다. JSON 백업에는 파일 원본이 포함되지 않습니다.
- 로그인 전의 앱 설치 안내는 접힌 작은 영역으로 제공합니다. iPhone은 Safari 공유 → 홈 화면에 추가 → 웹 앱으로 열기(옵션이 있으면 켜기), Android는 제공된 설치 버튼 또는 Chrome 메뉴를 사용합니다. 설치 요청과 실제 설치 완료, 홈 화면 앱으로 실행 중인 상태를 구분합니다.
- `guide/login-ui.js/.css`와 `guide/install-ui.js/.css`가 해당 화면입니다. `guide/#install`은 로그인하지 않아도 설치 안내로 이동합니다. 로그인 후에는 오늘 일정과 설치·알림 메뉴로 이어집니다.
- Firestore 계정 동기화는 위 상태표에 따라 연결·검증 중입니다. 이름 로그인은 Google 계정과 Firebase 구성원 확인을 우회하지 않습니다. 앱 종료 상태의 예약 푸시는 비활성 상태입니다.

## v27: 오늘 중심 화면과 설치·알림

- `index.html`은 로그인 입구로 연결합니다. 기존 루트의 날짜·항공·계산표 앵커는 로그인 후 `legacy.html`의 해당 위치로 이어집니다.
- 홈은 현지 시각, 날씨, 기준환율, 다음 시각 있는 일정, 오늘 준비, 오늘 밤 숙소를 보여줍니다. 여행 전·후는 실제 오늘과 여행일 미리보기를 구분합니다. 날짜를 선택하면 `#home/{dayIndex}`에서 요약을 봅니다.
- 전체 숙박은 광저우·캠핑·CHC 숙소·기내박·귀가를 날짜순 15행으로 표시하며, 제목을 누르면 상세와 추천 후보를 엽니다. 숙박 바우처·영수증은 체크인과 숙소명을 기준으로 연결합니다.
- 긴 일정·관광 설명은 제목을 눌러 펼칩니다. 메모·체크·후보·경비의 기존 식별자와 저장소는 유지합니다.
- `guide/manifest.webmanifest`, PNG 아이콘, `guide/pwa.js`, 푸시 전용 `guide/sw.js`가 홈 화면 설치를 지원합니다. iPhone/iPad는 Safari 공유 → 홈 화면에 추가 → 설치된 앱 실행 순서입니다. 전체 오프라인 캐시는 제공하지 않습니다.
- `guide/#notifications`에서 사전 알림 10/30/60/120분과 시작 시각 알림, 일정별 포함 여부·시각을 정합니다. 기본 30분 전 + 시작 시각입니다. 현재는 앱이 활성화된 동안 화면 알림과 두 알람이 들어간 ICS 캘린더 내보내기를 사용할 수 있습니다.
- **FCM 예약 푸시 서버는 미연결·미배포**입니다. Spark 요금제를 유지하는 이번 Firestore 연결에 `firebase/functions`와 Cloud Scheduler 배포는 포함하지 않습니다. 준비 항목에 시각이 없으면 09:00을 추천값으로 제시하며 사용자가 조절할 수 있습니다.
- 환율은 Frankfurter API의 기준환율이며 기준일·조회시각을 표시합니다. 실시간 체결가나 카드 결제환율이 아닙니다. 조회 실패 시 과거 계획환율을 명확히 구분합니다. 날씨는 Open-Meteo 응답의 실제 날짜가 일치할 때만 표시합니다.


2026년 12월 13–31일 광저우 경유 뉴질랜드 남섬 여행을 위한 한국어 여행 수첩입니다.

- **새 여행 수첩:** https://sangho1978.github.io/naju17/guide/
- **기존 전체 자료:** https://sangho1978.github.io/naju17/legacy.html
- **12월 20일 밀포드 일정:** https://sangho1978.github.io/naju17/guide/#day/8

## 제공하는 화면

| 화면 | 내용 |
|---|---|
| 여행 홈 | 현지 시각·날씨·기준환율, 다음 일정, 오늘 준비와 오늘 밤 숙소 |
| 하루 일정 | 19일의 시간대별 동선, 볼거리·산책, 선택 체험, 식사, 비 오는 날 대안, 다음 날 준비 |
| 숙박·야영장 | 예약 숙박과 7개 미예약 지역의 추천 후보 3곳씩, 출처·시설·예약 방식·주의사항 |
| 관광·체험 | 클룩·마이리얼트립·운영사·DOC 정보와 실제 상품 링크 |
| 여행 지도 | 남섬 동선, 날짜별 방문지, 선택한 숙소를 반영한 Google Maps 길찾기 |
| 여행 경비 | 증빙 확인액과 계획값 구분, 통화별 추가 지출 기록 |
| 자료·준비 | 기존 예약 서류 22건, 기기 내 PDF·사진, 준비 체크 30항목, 식사·장보기 자료 |
| 저장·동기화 | 기기 저장 상태, JSON 백업 내보내기·가져오기, Google 계정의 Firestore 연결·검증 |
| 앱 설치·일정 알림 | 홈 화면 설치, 일정별 알림 선택·시각 조절, 활성 화면 알림, ICS 내보내기 |

휴대폰 하단 메뉴, 태블릿의 일정·보조 정보 배치, 데스크톱 왼쪽 메뉴를 제공합니다. 기존 전체 자료의 지도·식단 편집·계산기도 링크로 이어집니다.

## 정보 기준

여행 정보 확인일은 **2026-12-05**입니다. 모든 일정 시각은 해당 방문지 현지 시각입니다.

- 12/15 Lake McGregor Campervan Site는 사용자가 지정한 **최우선 미예약 후보**입니다.
- 야영장 추천순은 공개 평판, 시설, 차량 적합성, 이동 동선을 종합한 편집 순위입니다. 실시간 잔여석이나 확정 견적을 뜻하지 않습니다.
- 12/20 Fiordland Tours의 밀포드 투어는 운영사 픽업 메일과 클룩 바우처에 맞춰 07:50 리셉션 도착 권장, 08:00 출발, 약 17:30 귀환으로 안내합니다. 확인된 바우처는 성인 1명분입니다.
- Glentanner 예약의 Tent Site에 7.7m Maui River를 수용할 수 있는지, 동행 2명의 밀포드 예약, 미예약 캠핑장의 최종 조건은 별도 확인 항목입니다.
- 추가 체험은 선택지입니다. 긴 하이킹과 보트·헬기 체험을 하루에 모두 수행하는 일정으로 안내하지 않습니다.
- 산책로, 도로, 주차요금, 휴일 운영은 링크된 공식 안내를 출발 전에 다시 확인합니다.
- 날씨는 Open-Meteo가 반환한 **방문 날짜의 예보가 있는 경우에만** 표시합니다. 범위 밖 날짜의 예보를 다른 날짜로 대체하지 않습니다.

공개 데이터에는 새 이메일 원문, 예약번호, QR 코드, 인증 비밀키를 넣지 않습니다. 기존 서류 링크는 원본 제공자의 접근권한을 따릅니다. 개인 메모와 새 첨부 원본은 정적 배포 파일에 포함되지 않습니다.

## 파일 구조

```text
index.html                    로그인 화면으로 이동
legacy.html                   로그인 후 여는 기존 전체 여행 자료
guide/entry-routing.js        입구·기존 자료 반환 경로
guide/legacy-gate.js          기존 자료의 기기 로그인 확인
guide/index.html              새 UI 진입점
guide/app.js                  화면·입력·상세·지도
guide/device-auth.js          기기 등록·이름/PIN 검증·로그인 유지
guide/login-ui.js             로그인 화면과 첫 등록 안내
guide/install-ui.js           로그인 전·후 공통 설치 카드
guide/dashboard.js            오늘 화면·현지 시각·날씨·환율
guide/stays-ui.js              전체 숙박·바우처·상세
guide/notifications.js         설치·일정 알림 설정
guide/reminder-model.js        시각 변환·알림 대상·ICS 내보내기
guide/pwa.js                   설치와 서비스워커 등록
guide/style.css               반응형 디자인
guide/trip-data.json           일정·관광·숙박·출처 데이터
guide/storage.js              IndexedDB 및 선택적 Firebase 어댑터
guide/firebase-config.js      naju17-a5698 웹앱 설정·연결 범위
guide/firebase-config.example.js
guide/firebase-push-config.js 서비스워커용 공개 설정 · 예약 푸시 비활성
guide/sw.js                   캐시 없는 푸시 수신 서비스워커
guide/manifest.webmanifest
guide/assets/                 아이콘과 표지 사진
firebase/                     DB·파일 권한 규칙과 연결 설명
firebase/prepare-push-config.mjs  웹 설정에서 서비스워커 설정 생성
firebase/functions/           예약 푸시 서버 코드 · 아직 미배포
firebase.json                 규칙·인덱스·Functions 배포 설정
```

빌드 단계나 프런트엔드 패키지 설치 없이 정적 HTTP 서버에서 실행됩니다. GitHub Pages는 기존 `main` 브랜치 배포를 사용합니다. 메모·후보·지출·체크의 ID는 변경하지 않는 것이 원칙이며, 캠핑장 후보 ID는 순위와 독립적입니다.

## 저장과 Firebase

기본 상태에서는 브라우저의 IndexedDB에 기록을 보관하며, 텍스트 저장의 대체 경로로 localStorage를 사용합니다. IndexedDB 열기가 지연될 때도 텍스트 기록은 대체 저장소에 보관하며, 그 프로필은 이후에도 같은 저장 경로에서 기록을 이어갑니다. 파일 보관 가능 여부는 서류함에 별도로 표시합니다. 기존 수첩의 체크·첨부파일을 보존하는 마이그레이션을 제공합니다. JSON 백업에는 메모·체크·후보·추가 경비와 첨부 메타데이터가 포함되고 **PDF·사진 원본은 포함되지 않습니다**.

현재 대상은 `naju17-a5698`의 서울 기본 Firestore 데이터베이스입니다. 프로젝트 공개 설정과 이번 연결 범위는 `guide/firebase-config.js`에 있으며, 실제 활성 상태는 이 문서 위의 상태표를 따릅니다. Google 로그인의 검증된 이메일과 일치하는 관리자 초대가 있어야 최초 구성원을 생성할 수 있습니다. 이후 구성원별 개인 체크·메모와 여행 공동 후보·경비를 구분합니다.

클라우드 로그인은 기존 기기 자료의 자동 업로드를 뜻하지 않습니다. 기기 기록을 옮길 때는 JSON 백업 내보내기·가져오기를 사용합니다. 새 PDF·사진 원본은 계속 기기에 보관합니다. Cloud Storage는 활성화하지 않으며, VAPID 키와 예약 푸시 Functions도 이번 작업에서 연결하지 않습니다. [Storage의 Blaze 요건](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024)과 [Functions 배포 요건](https://firebase.google.com/docs/functions/get-started)은 별도 도입 시 확인할 사항입니다.

컬렉션 구조, 역할, Security Rules, 연결 순서, 충돌 처리와 남은 실제 연결 검증은 [Firebase 연결 설계](firebase/README.md)를 참고하세요. 서비스 계정 키는 이 저장소에 넣지 않습니다.

## 연결과 기기 보관

일정 화면을 새로 열거나 외부 Google Drive 서류, Google Maps, 예약 사이트, 날씨·인증을 사용할 때 인터넷 연결이 필요합니다. 이미 연 화면의 체크·메모·추가 지출은 기기에 저장할 수 있습니다. 브라우저 데이터 삭제나 기기 변경 전에 백업을 보관하세요.

페이지 요청은 일반 네트워크를 사용하고 서비스워커는 설치·푸시 수신을 담당합니다. 개인 기록이 있는 IndexedDB·localStorage를 삭제하지 않습니다. 네트워크와 기기 저장소 응답에 제한시간을 둡니다.

## 표지 사진

**Hooker Valley Track, Mount Cook, New Zealand** · Bonito Coquito · [Wikimedia Commons 원본](https://commons.wikimedia.org/wiki/File:Hooker_Valley_Track,_Mount_Cook,_New_Zealand.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). 웹 표시용으로 크기를 줄였으며 화면에서 잘라 보이거나 어두운 오버레이가 적용됩니다. 사진의 라이선스는 사진에 적용됩니다.


## v31: 공개 여행일지 연결

별도 공개 사진 일지 사이트를 오늘 일정·주 메뉴·자료 화면·로그인 하단에 연결했습니다. 공개 읽기는 로그인 없이 가능하고, 글과 사진 작성은 새 일지 사이트의 작성자 인증을 사용합니다. 기존 여행 앱의 기기 로그인과 별개입니다.

`guide/journal-link.js`에서 공개 사이트 주소와 날짜별 보기/쓰기 링크를 관리합니다. 새 일지의 데이터와 사진은 Sites의 D1/R2에 저장하며, 이 GitHub 저장소나 Firebase에 사진을 자동으로 넣지 않습니다.
