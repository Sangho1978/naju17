# hansTrip 데이터 저장 및 Firebase 연결 설계

## 현재 프로젝트와 연결 상태 · 2026-12-05

이번 연결 대상은 **`naju17-a5698`**이며 **Spark 요금제를 유지한다**. 웹앱은 **`hansTrip New Zealand`**라는 이름으로 등록했고, Firestore **Standard / `(default)` / 서울 `asia-northeast3`** 생성도 완료했다. Authentication 초기화와 승인 도메인 추가는 확인했으나 Google 로그인 제공업체는 아직 비활성이다. 실제 사이트 로그인과 기록 쓰기·읽기는 미검증이므로 전체 연결을 완료로 표시하지 않는다.

| 항목 | 확인한 상태 | 설정·코드 위치 |
|---|---|---|
| Firebase 프로젝트·Spark 요금제 | Console에서 확인 | [프로젝트 Console](https://console.firebase.google.com/project/naju17-a5698/overview) |
| 웹앱 `hansTrip New Zealand` | 등록 완료 | Console → 프로젝트 설정 → 내 앱 |
| Firestore Standard / `(default)` / 서울 | 생성 완료 | Console → Firestore Database |
| 여행 문서 | 생성 완료 · `title: hansTrip New Zealand`, `timezone: Pacific/Auckland` | `trips/nz-south-island-2026` |
| 공개 웹앱 식별자 | 저장소에 반영 · 배포 사이트 확인 대기 | `guide/firebase-config.js` |
| Authentication 초기화 | 완료 | Console → Authentication |
| 승인 도메인 | `sangho1978.github.io` 추가 확인 완료 | Console → Authentication → Authorized domains |
| Google 로그인 제공업체 | 비활성 · 설정 저장이 자동 승인 검토에서 거절됨 | Console → Authentication → Sign-in method |
| Firestore Rules | Console 게시 완료 · 비로그인 여행 문서 읽기 거부 확인 | `firebase/firestore.rules`, Rules Playground |
| Firebase 웹 SDK `13.4.0` | 공식 예시 확인·실제 브라우저 SDK 준비 성공 | [웹 설정 문서](https://firebase.google.com/docs/web/setup), `guide/firebase-config.js` |
| 구성원 초대·최초 owner 등록 | 초대 없음 · 미등록 | `memberInvites`, `members`, `guide/storage.js` |
| 개인·공동 기록의 실제 동기화 | 원격 저장·조회 및 기기 간 검증 대기 | `guide/storage.js` |
| Cloud Storage | 활성화하지 않음 | `cloudDeployment.storageEnabled: false` |
| 예약 푸시 Functions·FCM 연결 | 배포·연결하지 않음 | `cloudDeployment.scheduledPushEnabled: false`, VAPID 미설정 |

현재 `firebase/firestore.rules` 전체를 Firebase Console에 붙여 넣고 게시하여 성공 알림을 확인했다. Rules Playground에서 **인증됨을 끈 상태의 `get /trips/nz-south-island-2026`** 요청에 ‘시뮬레이션된 읽기가 거부되었습니다.’ 결과를 확인했다. 별도 준비 화면에서 공개 Firebase SDK 로딩과 in-memory Auth 준비도 성공했다. 이 과정에서 Google 로그인이나 여행 기록 전송은 수행하지 않았다. 이 결과는 해당 비로그인 요청의 거부와 SDK 준비를 검증한 것이며, 구성원별 권한·첫 가입·실제 동기화 검증 완료를 뜻하지 않는다.

**Google 제공업체 설정 저장은 자동 승인 검토에서 거절되었다.** 사유는 개인 지원 이메일을 공개 연락처로 사용하는 승인 근거가 부족하다는 것이다. 따라서 제공업체 저장을 실행하지 못했고 Google 로그인은 비활성 상태로 남아 있다. 실제 이메일은 이 문서나 정적 배포 파일에 기록하지 않는다.

여행 ID는 `nz-south-island-2026`이다. DB 리전은 Console에서 정한 저장 위치이며 프런트엔드는 `getFirestore(app)`로 기본 DB에 연결한다. `guide/firebase-config.js`의 `cloudDeployment`에는 표시 이름·DB ID·리전·요금제·활성 범위를 함께 기록한다. `storageBucket`이나 `messagingSenderId`가 공개 웹앱 설정에 있어도 해당 기능을 활성화했다는 뜻은 아니다.

이번에는 **Firestore의 체크·메모·공동 후보·경비 동기화만 연결**한다. Storage와 예약 푸시는 준비 코드를 보관하되 사용하지 않으며, 결제 계정을 연결하거나 Blaze로 전환하지 않는다. Cloud Storage 이용과 Cloud Functions 배포에는 Blaze가 필요하다. FCM 자체의 무료 제공과 Functions·Cloud Scheduler의 배포·실행 조건은 구분한다. 근거: [Storage 요금제 변경 안내](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024), [Functions 시작하기](https://firebase.google.com/docs/functions/get-started), [예약 함수](https://firebase.google.com/docs/functions/schedule-functions), [Firebase 요금제](https://firebase.google.com/pricing).

## v28 이름 로그인과 Firebase의 관계

현재 이름 + 전화번호 뒤 4자리 로그인은 `guide/device-auth.js`의 **기기별 간편 로그인**이다. 실제 전화번호를 조회하거나 서버 회원을 생성하지 않는다. 처음 사용하는 각 기기에서 직접 등록하고, 브라우저에 salt와 PBKDF2 검증값을 보관한다. 공개 저장소에는 실제 번호와 연락처에서 만든 검증값을 넣지 않는다. 기기의 `device:{uuid}`는 Firebase UID가 아니며 Firestore 권한을 부여하지 않는다.

기존 `local` 기록은 원본을 보존하고, 사용자 선택 시 텍스트 기록만 이름별 프로필로 복사한다. 저장·백업 화면에서 이전 기록의 백업과 이전 첨부 원본을 열 수 있다. 클라우드 연결을 해제하거나 가입 권한 확인에 실패하면 직전에 사용하던 기기 프로필로 돌아간다.

원격 회원 인증은 **Google 로그인과 관리자 초대**를 사용한다. Google 계정의 검증된 이메일이 초대 문서와 일치하면 최초 1회 자신의 Firebase UID에 구성원 문서를 만들고, 이후에는 해당 구성원의 활성 상태와 역할을 확인한다. 4자리 번호만으로 Firebase에 로그인하거나 원격 기록에 접근할 수 없다. 번호를 정적 파일의 비밀번호 목록 또는 Firestore 권한으로 사용하지 않으며, 실제 이메일·UID·기기 PIN 검증값도 공개 저장소와 이 문서에 기록하지 않는다. 현재의 기기 로그인은 이미 공개된 여행 자료를 비공개로 전환하지 않는다.

## Firebase 작업은 어디에 있나요?

코드는 **[GitHub의 Sangho1978/naju17 저장소](https://github.com/Sangho1978/naju17)**에 있고, 연결 대상은 위의 Firebase 프로젝트다. 실제 공개 웹앱 식별자는 `guide/firebase-config.js`에 반영했다. 설정 파일이 존재하는 상태와 실제 로그인·원격 동기화가 검증된 상태를 구분하며, 최신 확인 범위는 위 상태표를 따른다. 클라우드에 로그인하지 않은 기록은 계속 해당 브라우저의 기기 프로필에 저장된다.

| 저장소 안의 파일 경로 | 준비한 내용 |
|---|---|
| `guide/storage.js` | 기기 저장, Google 로그인, 초대 기반 최초 구성원 등록, Firestore 동기화 |
| `guide/firebase-config.js` | `naju17-a5698` 공개 웹앱 설정과 Spark 연결 범위 |
| `guide/firebase-config.example.js` | 프로젝트 설정 입력 예시 |
| `guide/firebase-push-config.js` | 서비스워커용 공개 웹앱 설정 · 예약 푸시는 현재 비활성 |
| `guide/pwa.js` · `guide/sw.js` | 설치·서비스워커 등록과 푸시 수신 준비 · 페이지 캐시는 사용하지 않음 |
| `firebase/prepare-push-config.mjs` | 웹앱 설정에서 서비스워커용 설정 파일을 생성하는 스크립트 |
| `firebase/firestore.rules` | 본인 초대 조회·최초 구성원 생성·개인 및 공동 기록의 권한 규칙 |
| `firebase/storage.rules` | 향후 비공개 PDF·사진의 접근 권한과 파일 제한 · 이번에는 활성화하지 않음 |
| `firebase/firestore.indexes.json` | 데이터 조회에 필요한 인덱스 설정 |
| `firebase/functions/index.js` | 구성원별 알림 설정·기기 등록·예약 푸시 발송 서버 코드 · 아직 미배포 |
| `firebase/functions/package.json` | 알림 서버의 Node.js 버전과 Firebase 라이브러리 목록 |
| `firebase.json` | Firebase에 규칙과 설정을 배포할 때 사용하는 파일 |
| `firebase/README.md` | 이 안내문과 데이터 구조·연결 절차 |

Firestore와 여행 문서 생성, Authentication 초기화, 승인 도메인 추가, 보안 규칙 게시와 비로그인 여행 문서 읽기 거부는 확인했다. Google 제공업체 활성화, 관리자 초대와 최초 구성원 생성, 구성원별 권한 및 실제 기록 쓰기·읽기 검증은 남아 있다. 휴대폰·태블릿에서 같은 계정의 체크·메모가 함께 바뀌는지 확인한 뒤 계정 동기화 완료로 표시한다. 앱 종료 상태의 예약 푸시에는 별도 VAPID 키와 알림 서버 배포가 필요하며 이번 Spark 연결 범위에 포함하지 않는다.

## 현재 제공 범위

정적 여행 정보는 GitHub Pages에서 제공한다. 체크·메모·야영장 후보 선택·실경비는 기본적으로 브라우저에 저장하며, Google 계정으로 연결한 활성 구성원에게 Firestore 동기화를 제공하도록 설정 중이다. Firebase 연결은 사용자가 연결 버튼을 직접 누를 때 시작한다. 공개 일정과 개인 기록의 권한은 별도다.

현재 `guide/sw.js`는 설치·푸시 수신을 위한 서비스워커로 등록된다. 페이지 요청을 가로채거나 오프라인 파일 캐시를 만들지 않는다. 예약 푸시는 비활성 상태이며, 설치·활성 화면 알림·ICS 내보내기는 Firestore 동기화나 서버 푸시 배포 없이 사용할 수 있다.

Firebase 어댑터와 Firestore·Storage 규칙을 함께 준비했다. 연결 후 **Google 계정으로 로그인하고 구성원 권한을 확인한 사용자만** 원격 기록에 접근한다. 새 PDF·사진 원본은 기기에 보관하며, Storage 업로드와 아래 Cloud Functions 코드는 이번에 활성화하지 않는다. 파일이나 예약 메일을 자동 조회하는 서버 기능은 없다.

## 저장할 데이터

| 구분 | 기기·기존 저장 위치 | 원격 저장 위치와 이번 범위 | 읽기 / 쓰기 |
|---|---|---|---|
| 일자별 일정·관광·야영장 후보·출처 | 정적 JSON/JS | 계속 정적 파일 사용 | 누구나 읽기 / GitHub 배포 권한자 편집 |
| 준비 완료 표시 | IndexedDB 또는 localStorage | 구성원별 `records` | 본인만 읽기·쓰기 |
| 날짜별 개인 메모 | IndexedDB 또는 localStorage | 구성원별 `records` | 본인만 읽기·쓰기 |
| 공동 야영장 후보 선택 | IndexedDB 또는 localStorage | 여행 `shared` | 구성원 읽기 / owner·editor 쓰기 |
| 직접 입력한 실제 경비 | IndexedDB 또는 localStorage | 여행 `shared` | 구성원 읽기 / owner·editor 쓰기 |
| 기존 예약증빙 링크 | 원래 접근권한을 가진 외부 파일 | 링크만 유지 | 원본 제공자의 권한 적용 |
| 새 PDF·사진 | IndexedDB, 최대 10MB/개 | Storage + 파일 메타데이터 설계만 보관 · 이번 연결 제외 | 현재 기기 보관만 사용 |
| 관리자 초대 | 기기에 저장하지 않음 | `trips/{tripId}/memberInvites/{email}` | 검증된 Google 이메일의 본인 문서만 조회 / 관리자만 작성·변경 |
| 구성원·역할 | 기기 이름/PIN과 별개 | `trips/{tripId}/members/{uid}` | 본인 조회·초대와 일치하는 최초 생성 / 이후 관리자만 변경 |
| 선택한 알림 일정·알림 시간 | 기기 설정 | 구성원별 `reminderSettings` · 서버 연결 제외 | 향후 본인 읽기 / 인증된 Callable 서버만 쓰기 |
| 푸시 기기 토큰 | 서버 미연결 | 구성원별 `pushDevices`, 서버 전용 `pushTokenOwners` · 연결 제외 | 향후 서버만 읽기·쓰기, UI에는 기기 이름만 반환 |
| 예약 알림·발송 결과 | 서버 미연결 | 구성원별 `reminderDeliveries` · 연결 제외 | 향후 본인 읽기 / 검증된 서버만 쓰기 |

‘후보 선택’은 숙소를 예약하거나 결제했다는 의미가 아니다. 실경비는 사용자가 추가한 기록이며 기존 확정 결제액에 자동 합산하거나 예약 상태를 바꾸지 않는다.

## 컬렉션 구조

```text
trips/{tripId}
  memberInvites/{email}                 { active: true, role: owner|editor|viewer, displayName }
  members/{firebaseUid}                 { active: true, role, displayName, email, createdAt }
    records/check__{itemId}             개인 준비 체크
    records/note__{dayId}               개인 메모
    files/{attachmentId}                본인 파일 메타데이터
    reminderSettings/main               본인의 알림 사용·시간·선택 일정
    pushDevices/{sha256Token}            본인의 기기 토큰, 서버만 접근
    reminderDeliveries/{deliveryId}      UTC 발송 시각·선점·전송 결과
  shared/camp__{stayKey}                공동 숙박 후보
  shared/expense__{uuid}                공동 실제 경비
pushTokenOwners/{sha256Token}           토큰의 UID 소유권, 서버만 접근

Cloud Storage (이번 연결 제외):
  trips/{tripId}/documents/{firebaseUid}/{attachmentId}
```

위 구조의 `files`, `reminderSettings`, `pushDevices`, `reminderDeliveries`와 `pushTokenOwners`는 향후 파일·푸시용 설계이며 이번에는 서버 기능을 활성화하지 않는다.

### 관리자 초대와 최초 구성원 등록

상위 `trips` 문서와 `memberInvites`는 Firebase Console 또는 신뢰하는 Admin SDK에서 관리한다. 초대 문서의 ID는 로그인할 Google 계정의 **검증된 이메일과 정확히 같은 값**이며 `{active: true, role: "owner" | "editor" | "viewer", displayName}`을 저장한다. 실제 이메일과 UID는 Console의 비공개 데이터에만 넣고 이 문서나 정적 배포 파일에는 넣지 않는다.

브라우저는 Google 제공자로 인증했고 `email_verified == true`인 계정의 본인 초대만 단건 조회할 수 있다. 초대 목록 조회와 브라우저의 초대 작성·수정·삭제는 거절한다. 자신의 `members/{uid}`가 처음 만들어지는 경우에만 활성 초대와 정확히 일치하는 `active`, `role`, `displayName`, `email`, `createdAt: serverTimestamp()`를 쓸 수 있다. 대상 UID는 `request.auth.uid`와 같아야 하며 추가 필드와 임의 시각은 허용하지 않는다.

첫 owner도 관리자가 미리 만든 owner 초대를 이 절차로 수락한다. 앱의 `owner`는 여행 공동 기록의 역할이며 Google Cloud 프로젝트 IAM 권한을 부여하지 않는다. 기존 구성원의 역할 변경·비활성 해제·삭제는 관리자만 할 수 있다. 비활성 구성원은 초대를 다시 읽어 스스로 복구할 수 없다. 이미 등록된 구성원의 접근을 중지할 때는 그 `members/{uid}.active`도 `false`로 바꿔야 하며, 초대만 비활성화해도 기존 구성원이 자동 해제되지는 않는다.

초대가 없거나 비활성인 비회원은 Google 로그인에 성공해도 여행 기록에 접근하지 못한다. viewer는 공동 기록을 읽고 자신의 메모·체크를 쓸 수 있으며, owner와 editor는 공동 후보·경비를 수정할 수 있다. owner도 브라우저에서 역할을 올리거나 다른 회원을 추가할 수 없다.

공동 기록의 형태:

```json
{
  "kind": "camp",
  "key": "tekapo",
  "value": "tekapo-lake-mcgregor",
  "deleted": false,
  "clientUpdatedAt": 1796454000000,
  "updatedBy": "FIREBASE_UID",
  "updatedAt": "Firestore server timestamp"
}
```

`updatedAt`은 `serverTimestamp()`로 쓰며 규칙에서 `request.time`과 일치하는지 검사한다. `clientUpdatedAt`은 기기 내 대기 작업 식별용이며 권한·충돌의 최종 판단에 사용하지 않는다. 경비 삭제는 `deleted: true, value: null` 기록으로 남겨 오프라인 기기에도 삭제를 전달한다.

## 이번 Firestore 연결 절차

이 절차는 설정 순서와 검증 기준이다. 개별 항목의 완료 여부는 위 상태표를 따르며, 명령 예시가 있다는 이유로 배포 완료를 뜻하지 않는다.

1. `naju17-a5698` 프로젝트의 등록 웹앱 `hansTrip New Zealand`를 사용한다. **Firestore Standard / `(default)` / 서울 `asia-northeast3`** 생성은 완료했다.
2. Authentication 초기화와 Authorized domains의 `sangho1978.github.io` 추가는 완료했다. Google 로그인 제공업체는 지원 이메일의 공개 사용 승인 문제가 해결된 뒤 활성화해야 하며 현재 비활성이다. `/naju17/guide/` 경로는 승인 도메인에 넣지 않는다. 웹 설정의 `authDomain`은 Console에서 받은 `naju17-a5698.firebaseapp.com`을 사용한다. 앱은 사용자 클릭으로 Google 로그인 팝업을 열며 인증 세션은 메모리에만 유지하므로 새로고침 후 다시 로그인한다.
3. **Spark를 유지한다.** Storage 버킷·Functions·Cloud Scheduler를 활성화하거나 결제 요금제로 전환하지 않는다. Firestore 사용량은 프로젝트의 무료 할당량 안에서 확인한다.
4. 초대 기반 최초 가입을 포함한 `firebase/firestore.rules`를 검토하고 아래 접근 시나리오를 확인한다. `allow read, write: if true`나 시험모드 규칙으로 교체하지 않는다.
5. 현재 `firebase/firestore.rules` 전체의 Console 게시와 비로그인 여행 문서 읽기 거부 확인은 완료했다. 이후 관리자가 CLI를 사용할 때는 아래처럼 Firestore 규칙과 인덱스만 배포한다. 현재 저장소의 GitHub Pages 배포 방식은 바뀌지 않는다.

```sh
firebase deploy --only firestore:rules,firestore:indexes --project naju17-a5698
```

6. `trips/nz-south-island-2026` 문서는 `title: "hansTrip New Zealand"`, `timezone: "Pacific/Auckland"`로 생성했다. 구성원 초대는 아직 없다. 다음 단계에서 Console의 `memberInvites/{email}`에 최초 owner의 검증된 Google 이메일과 `active: true, role: "owner", displayName` 초대를 등록한다. 추가 구성원은 필요한 editor/viewer 역할로 각각 초대한다. 실제 이메일·UID는 공개 저장소에 기록하지 않으며 서비스 계정 비밀키를 HTML·GitHub에 넣지 않는다.
7. 실제 웹앱 설정을 반영한 `guide/firebase-config.js`를 GitHub Pages에 배포한다. Google 제공업체 활성화와 초대 등록을 확인한 후 `cloudDeployment.googleSignInEnabled`를 `true`로 바꾼다. 현재는 `false`이므로 앱에 연결 준비 중으로 표시하고 로그인 팝업을 열지 않는다. 웹 설정은 공개 앱 식별자이며 Security Rules를 대체하지 않는다. Firestore 연결만을 위해 VAPID나 서비스워커용 푸시 설정을 활성화하지 않는다.
8. 초대된 사용자가 사이트의 Google 연결 버튼을 직접 누른다. 첫 로그인에서 검증된 초대에 따라 본인 UID의 구성원 문서가 생성되고, 서버에서 활성 역할을 다시 확인하는지 검증한다. 초대가 없는 계정, 비활성 계정, 타인의 UID·초대로 생성하려는 요청이 거절되는지도 확인한다.
9. 실제 체크·메모 쓰기와 읽기를 확인하고, 같은 계정의 두 기기에서 동기화를 검증한다. 공동 후보·경비는 두 구성원으로 조회·편집 권한과 개인 기록 격리를 확인한다. 완료 전까지 문서의 상태를 ‘검증 대기’로 유지한다.

Google 로그인의 승인 도메인·웹앱 설정 근거는 [Google 로그인](https://firebase.google.com/docs/auth/web/google-signin), 외부 호스팅의 인증 흐름은 [리디렉션 권장사항](https://firebase.google.com/docs/auth/web/redirect-best-practices)을 참고한다. DB 리전 코드는 [Firestore 위치](https://firebase.google.com/docs/firestore/locations)에 따른다.

## 프런트엔드 API

```js
import {
  initStore, getState, onChange,
  setCheck, setNote, selectCamp, setExpense, deleteExpense,
  getAttachments, addAttachment, deleteAttachment,
  exportData, importData,
  prepareCloud, connectCloud, disconnectCloud, syncNow
} from './storage.js';

await initStore();
const state = getState();
// state.checks[id] -> boolean
// state.notes[dayId] -> string
// state.camps[stayKey] -> candidateId
// state.expenses -> [{id,date,label,amount,currency,category,note}]
// state.connection -> {status,label,pending,uid?,role?,error?}
// state.persistent -> device save is available
// state.backend -> indexeddb | localstorage | memory
// state.attachmentsAvailable -> this profile can use device file storage

await setCheck('v1-20-10', true);
await setNote('2026-12-20', '07:50 리셉션 도착');
await selectCamp('tekapo', 'tekapo-lake-mcgregor');
await setExpense({date:'2026-12-20',label:'저녁 장보기',amount:45,currency:'NZD',category:'식비'});

// Prepare before a user click; this does not sign in.
// await prepareCloud();
// In the user's click handler, invoke connectCloud() before any await.
// await connectCloud();
```

`connection.status`는 `local-only`, `configured`, `connecting`, `access-request`, `signed-in`, `error` 중 하나이다. `connecting`은 팝업 연결 진행, `access-request`는 검증된 Google 계정에 관리자 초대가 필요한 상태다. `getState().cloudPreparation`은 SDK 준비 상태를 제공한다. `configured`는 공개 연결 설정이 있다는 의미이며 Console 활성 상태나 실제 동기화 검증 완료를 뜻하지 않는다. `pending`은 아직 서버가 수락하지 않은 기록 개수다. 네트워크나 권한 오류가 나면 로컬 변경을 취소하지 않고 대기 상태를 유지한다. `onChange()`는 해제 함수를 반환한다. UI는 입력 중인 메모를 불필요하게 다시 그리지 않도록 상태 표시와 필요한 목록만 갱신한다.

## 기존 저장자료와 기기·계정 구분

기존 `hanstrip-travel-notebook` IndexedDB의 `checks`와 `attachments` 저장소를 삭제하지 않고 DB 버전을 2로 올린다. 확장된 `notebook` 저장소가 추가되며 기존 체크와 파일은 기기 프로필로 유지된다. 다른 탭이 구버전 DB를 열어 업그레이드를 막으면 파일 저장은 사용할 수 없고 작은 텍스트 기록은 localStorage로 대체한다. 구버전 탭을 닫고 새로고침해 IndexedDB가 회복되면 기존 첨부파일을 다시 사용할 수 있으며, 유효한 localStorage 텍스트 기록이 있는 프로필은 그 기록을 계속 사용한다.

로그인 전 기기 프로필과 로그인한 각 UID의 프로필은 구분한다. 파일의 IndexedDB 키도 프로필별로 구분하며, 다운로드 도중 계정이 바뀌면 이전 결과를 새 프로필로 가져오지 않는다. 회원 여부는 로그인할 때 서버에서 직접 확인한다. 로그인만으로 그 기기의 기존 메모·파일을 다른 사람의 계정에 자동 업로드하지 않는다. 기기 기록을 가져가려면 **로그인 전 ‘백업 내보내기’ → 로그인 → ‘백업 가져오기’**를 사용한다. 가져오기는 파일 전체를 검증한 뒤 ID별로 병합하며, 기존의 다른 기록을 지우지 않는다. 로그아웃하면 로그인 전 기기 프로필로 돌아온다.

IndexedDB 열기와 각 트랜잭션에는 3초 제한시간을 둔다. 열기 단계가 지연되면 텍스트 기록은 localStorage로 전환한다. 유효한 localStorage 스냅샷이 있는 프로필은 IndexedDB가 회복돼도 같은 스냅샷에서 기록을 이어가며, 예전 DB 내용을 덮거나 삭제하지 않는다. 파일 보관 가능 여부는 별도로 표시한다. 이미 열린 DB의 초기 기록을 안전하게 읽지 못한 경우에는 원본을 보호하기 위해 쓰기를 중단하고 저장 실패를 표시한다. 이때 새 입력은 메모리에만 남아 JSON 백업으로 내보낼 수 있다. 초기화 자체는 DB 기록을 다시 쓰지 않는다.

기기 저장은 같은 브라우저·사이트 origin에서만 보인다. 브라우저 데이터 삭제, 다른 프로필, 비공개 모드 종료에 대비해 JSON 백업을 보관할 수 있다. 백업에는 첨부파일 이름·날짜·용량만 포함되며 PDF·사진 원본은 포함하지 않는다.

## 첨부파일

현재 UI의 파일 추가는 기기에 보관하는 작업이다. **이번 Spark 연결에서는 Cloud Storage를 활성화하지 않는다.** Firestore에 연결해도 `addAttachment()`가 원본을 자동 업로드하지 않는다. 향후 별도 파일 동기화를 도입할 때 사용할 API만 준비했다.

```js
await uploadAttachment(attachmentId); // explicitly upload one selected local file
const files = await getCloudAttachments();
await downloadAttachment(attachmentId); // authenticated download into device storage
```

PDF, JPEG, PNG, WebP만 허용하며 10MB를 넘는 파일은 클라이언트와 Storage Rules에서 모두 거절한다. 파일명·메타데이터는 Firestore Rules로 검증한다. 원격 파일 삭제를 UI에 추가할 때는 Storage 객체와 메타데이터를 함께 정리하는 별도 동작을 구현해야 한다. 현재 `deleteAttachment()`는 기기에 보관된 파일만 삭제한다.

향후 Cloud Storage를 도입하려면 먼저 Blaze 요건과 비용을 검토해야 한다. 그때 Storage 규칙이 Firestore의 구성원 정보를 조회할 수 있도록 두 제품의 연결 권한을 설정하고, `getBlob()` 인증 다운로드에 필요한 버킷 CORS에 사이트 origin을 허용한다. 장기간 유효한 다운로드 토큰 URL을 공개 데이터에 넣지 않는다. 이 설정·배포는 이번 Firestore 연결에 포함하지 않는다.

## 충돌과 오프라인 동작

화면 변경은 프로필의 기기 저장소(IndexedDB 또는 localStorage)에 먼저 기록하고, 로그인 상태일 때만 개별 항목을 outbox에 넣는다. 저장소를 안전하게 사용할 수 없는 경우에는 위에서 설명한 임시 메모리·백업 보호를 따른다. 같은 체크·메모·후보·경비를 여러 기기에서 동시에 수정하면 **서버에 마지막으로 반영된 개별 기록이 최종값**이다. 서로 다른 항목은 문서를 따로 쓰므로 전체 여행 기록을 덮어쓰지 않는다. 전송 대기인 자신의 수정은 원격 snapshot으로 덮어쓰지 않는다. 서버가 저장을 수락하면 해당 문서를 한 번 더 읽어, 대기 중 도착했던 다른 기기의 갱신을 놓치지 않도록 한다. 따라서 기록 변경 1회당 보통 쓰기 1회와 추가 읽기 1회가 발생한다.

단일 메모의 글자를 동시에 합치는 기능은 없다. 중요한 공동 편집이 잦아지면 수정 이력 컬렉션과 서버 트랜잭션을 추가하는 것이 후속 범위다. 현재 정적 여행 일정 자체의 편집은 GitHub에서 검토·배포한다. Firestore의 브라우저 영구 캐시는 활성화하지 않으며 앱의 기기별 IndexedDB와 작업 대기열을 사용한다.

## 예약 푸시 알림 서버 — 준비 코드, 이번 연결 제외

`firebase/functions/index.js`는 Node.js 22 / Cloud Functions 2세대에서 실행하도록 작성했다. 모든 함수의 리전은 `asia-northeast3`이며 프런트엔드도 `getFunctions(app, 'asia-northeast3')`로 호출한다. 브라우저에서 선택한 일정만 서버에 전달하고, 서버가 기본 **30분 전 + 시작 시각**의 발송 시각을 UTC로 만든다. 사전 알림은 10·30·60·120분 중 하나를 선택할 수 있고 시작 시각 알림은 별도로 끌 수 있다. 날짜 검증 범위는 현지 날짜 기준 2026-12-01부터 2027-01-01까지다.

**현재 실제 서버 알림은 작동하지 않는다.** Firestore 연결용 웹앱 설정과 별개로 VAPID 공개 키는 미설정이며 Functions·Cloud Scheduler를 배포하지 않았다. 현재 프로젝트는 Spark를 유지하므로 이 예약 푸시 서버를 활성화하지 않는다. 설치 화면, 로컬 테스트 알림, 캘린더 파일의 성공은 서버 푸시 연결 성공을 뜻하지 않는다.

### 프런트엔드 호출 계약

공통으로 `tripId: 'nz-south-island-2026'`를 보낸다. UID, 수신자, 클릭 URL, 발송 시각 `fireAt`은 클라이언트에서 지정하지 못한다. 함수는 Firebase가 확인한 `request.auth.uid`와 관리자 등록 membership을 사용한다. 로그인만 했거나 `active: false`인 사람은 거절한다.

| Callable 함수 | 입력 | 반환 |
|---|---|---|
| `registerPushDevice` | `tripId, token, deviceId, platform?, label?` | `deviceKey, enabled: true` |
| `unregisterPushDevice` | `tripId, deviceKey` | `deviceKey, disabled: true` |
| `saveReminderSettings` | `tripId, enabled, leadMinutes?, atStart?, events?` | `enabled, leadMinutes, atStart, revision, eventCount, scheduledCount, skippedPast, nextFireAt, serverNow` |
| `getReminderSettings` | `tripId` | `enabled, leadMinutes, atStart, events, revision, updatedAt, devices` |

`events`는 선택한 일정만 넣는 최대 200개 배열이다. 각 일정의 필드는 아래와 같다. `startsAt`은 끝이 `Z`인 UTC ISO 문자열이어야 하며, 해당 `timeZone`으로 바꾼 날짜가 `dayId`와 일치해야 한다. 시간대는 `Asia/Seoul`, `Asia/Shanghai`, `Pacific/Auckland`만 허용한다. '오후'처럼 정확한 시각이 없는 항목의 시간을 서버가 만들어내지 않는다.

```js
const result = await httpsCallable(functions, 'saveReminderSettings')({
  tripId: 'nz-south-island-2026',
  enabled: true,
  leadMinutes: 30,
  atStart: true,
  events: [{
    id: 'timeline-2026-12-20-0',
    title: '밀포드 사운드 투어 출발',
    dayId: '2026-12-20',
    startsAt: '2026-12-19T19:00:00.000Z', // NZDT 12/20 08:00
    timeZone: 'Pacific/Auckland',
    dayIndex: 8,
    isSuggested: false
  }]
});
```

`id`는 영숫자로 시작하는 영숫자·`_ . : -` 최대 120자 고유 값, `title`은 최대 160자다. `dayIndex`는 연결할 여행의 1~19일차이며 생략하면 날짜에서 계산한다. 여행 전 준비 항목은 날짜를 그대로 보존하면서 여행 1일차 링크로 연결한다. `isSuggested: true`인 알림에는 ‘권장 일정’을 표시한다. 예시의 `startsAt`은 API 형식 설명이며 운영 시각은 실제 일정 데이터에서 가져온다.

기기 토큰은 20~4096자, `deviceId`는 영숫자·`_ -` 8~100자(UUID 사용 가능), `platform`은 최대 40자, `label`은 최대 80자다. 사용자 1명당 활성 기기는 최대 5대다. `getReminderSettings.devices`에는 `deviceKey, deviceId, platform, label, enabled, lastSeenAt`만 반환하며 토큰은 노출하지 않는다. 같은 기기의 토큰을 갱신하면 이전 토큰을 해제한다. 같은 토큰을 다른 UID에 자동 재배정하지 않으므로 공용 기기에서 계정을 바꾸기 전에 이전 계정의 기기 등록을 해제한다.

같은 설정을 반복 저장하면 동일 revision을 반환해 중복 예약을 만들지 않는다. 설정을 변경하면 새 revision을 만들고 이전 revision은 발송 때 취소한다. 이미 지난 알림 시각은 `skippedPast`로 보고하며 한꺼번에 보내지 않는다. 변경 저장은 5초 간격으로 제한하지만 알림 끄기는 즉시 허용한다. `unregisterPushDevice`는 해당 기기만 해제하고, `enabled: false` 저장은 본인 계정의 모든 기기에 대한 예약 발송을 중지한다.

### 발송·중복·실패 처리

`deliverTripReminders`는 매분 UTC 기준으로 도래한 문서를 찾는다. 트랜잭션으로 문서 1개를 선점하고 membership, opt-in, 설정 revision을 다시 확인한 후 본인 소유권이 확인된 활성 기기에만 보낸다. 토큰 문서와 토큰 소유권 인덱스는 클라이언트 읽기·쓰기를 모두 금지하고, 알림 설정·배송 문서도 서버만 변경할 수 있다. Admin SDK는 규칙을 우회할 수 있으므로 이 검증을 서버 코드 자체에 포함했다.

FCM이 명시적으로 일시 실패라고 응답한 기기만 1분·2분 간격으로 최대 3회 시도한다. 성공한 기기에는 같은 작업을 다시 보내지 않는다. 무효·해제 토큰은 비활성화하고 원문을 지운다. 서버가 전송 중 종료되거나 FCM 응답을 받지 못해 성공 여부를 알 수 없는 경우에는 `unknown`으로 남기고 자동 재전송하지 않는다. 이는 중복 발송을 줄이기 위한 선택이며, 해당 알림이 누락될 수 있다. 예약 시각에서 10분이 지나면 만료하여 오래된 알림을 뒤늦게 보내지 않는다.

문서의 `sent`는 FCM이 한 대 이상의 기기에 대한 요청을 받아들였다는 뜻이며 사용자가 실제로 보았다는 뜻이 아니다. 전송 요청 직전까지 취소를 확인하지만 이미 전송 중인 요청은 철회할 수 없다. 1분 스케줄러, 네트워크와 OS의 절전·알림 설정 때문에 초 단위 정시 도착이나 정확히 한 번의 수신을 보장하지 않는다. 잠금 화면·앱 종료 상태 수신은 실제 기기에서 따로 검증한다.

메시지는 `notification + data` 형식이며 고유 delivery ID를 알림 `tag`에 넣는다. 백그라운드 FCM SDK가 알림을 자동 표시하므로 같은 메시지를 `onBackgroundMessage`에서 다시 `showNotification()` 하지 않는다. 포그라운드는 `onMessage`로 화면 토스트를 표시하면 된다. 클릭 URL은 서버가 `https://sangho1978.github.io/naju17/guide/#day/1`부터 `#day/19` 사이에서만 만든다.

### 향후 별도 도입할 때 수행할 작업

아래는 미래의 예약 푸시 도입 절차이며 현재 실행 범위가 아니다. Firestore 연결을 완료하기 위해 수행할 필요가 없다.

1. 위의 계정 동기화 연결과 활성 구성원 등록을 완료한다. 이후 별도로 Blaze 전환 여부와 Functions·Cloud Scheduler의 배포·실행 비용을 결정한다. 이번 작업에서는 과금 요금제로 전환하거나 유료 리소스를 활성화하지 않는다.
2. Firebase Console의 Cloud Messaging에서 Web Push 인증서(VAPID 공개 키)를 준비하고 `guide/firebase-config.js`의 `notificationConfig.vapidKey`에 넣는다. 같은 파일의 `firebaseConfig`를 채운 뒤 저장소 루트에서 `node firebase/prepare-push-config.mjs`를 실행해 `guide/firebase-push-config.js`를 생성하고 두 설정 파일을 함께 웹에 배포한다. 웹앱 설정을 바꿀 때마다 이 생성 단계를 다시 실행한다. 서비스 계정 비밀키를 웹앱에 넣지 않는다. Cloud Functions는 배포 환경의 기본 인증정보를 사용한다.
3. Node.js 22 환경에서 저장소 루트 기준 아래 명령으로 라이브러리를 설치·검사하고, 선택한 프로젝트에만 배포한다. 이 명령은 이 문서를 작성하며 실행하지 않았다.

```sh
npm install --prefix firebase/functions
npm --prefix firebase/functions run check
firebase deploy --only firestore:rules,firestore:indexes,functions --project naju17-a5698
```

4. 인덱스가 준비된 뒤 실제 구성원이 직접 알림을 허용하고 기기를 등록한다. iPhone·Android 각각에서 활성 화면, 잠금 화면, 앱 종료 상태를 확인한다. 에뮬레이터만으로 실제 FCM 수신을 입증할 수 없다.
5. 타 계정 토큰 등록 거절, 비회원 호출 거절, 알림 끄기, 같은 설정 반복 저장, 시각 변경, 토큰 해제, 중복 스케줄러 실행을 확인한다. 여행이 끝나면 예약 작업을 중지하고 보관할 설정·배송 이력을 정한다.

공식 문서: [Callable 인증과 오류](https://firebase.google.com/docs/functions/callable), [예약 함수와 중복 실행](https://firebase.google.com/docs/functions/schedule-functions), [Node.js 런타임](https://firebase.google.com/docs/functions/manage-functions), [Admin SDK 발송](https://firebase.google.com/docs/cloud-messaging/send/admin-sdk), [웹 수신과 자동 알림 표시](https://firebase.google.com/docs/cloud-messaging/web/receive-messages), [무효 토큰 관리](https://firebase.google.com/docs/cloud-messaging/manage-tokens).

## 권한 점검 시나리오

| 요청 | 기대 결과 |
|---|---|
| 로그인하지 않은 사용자가 Firestore/Storage 조회·작성 | 거절 |
| 로그인했지만 초대·members 문서가 없는 사용자 | 자신의 구성원 존재 조회와 검증된 Google 이메일의 본인 초대 단건 조회 외 거절 |
| Google 외 제공자 또는 검증되지 않은 이메일로 최초 가입 | 거절 |
| 활성 초대를 가진 사용자의 본인 members 최초 생성 | 초대와 정확히 같은 필드·역할, 본인 UID, 서버 시각일 때만 허용 |
| 다른 이메일의 초대 조회·목록 조회·브라우저에서 초대 변경 | 거절 |
| 타인의 UID로 구성원 생성 또는 초대 역할보다 높은 역할 요청 | 거절 |
| 기존 구성원 덮어쓰기·비활성 구성원 스스로 복구 | 거절 |
| inactive 구성원 | 개인·공동 기록과 파일 거절 |
| viewer의 공동 후보/경비 변경 | 거절 |
| viewer의 자신의 체크/메모 변경 | 허용 |
| editor의 공동 후보/경비 변경 | 허용 |
| editor가 다른 사용자의 개인 메모/파일 읽기 | 거절 |
| owner가 브라우저에서 역할 변경·자기 승격 | 거절 |
| 10MB 초과 또는 허용 MIME 외 업로드 | 거절 |
| 기록에 예약번호 등 미정의 필드 추가 | 거절 |
| 잘못된 updatedBy 또는 클라이언트 임의 server timestamp | 거절 |
| 정의하지 않은 Firestore/Storage 경로 | 거절 |

Firestore·여행 문서 생성과 Authentication 초기화·승인 도메인은 확인했다. Security Rules는 Console에 게시했고, Rules Playground에서 인증을 끈 `get /trips/nz-south-island-2026`의 읽기 거부를 확인했다. Google 제공업체는 비활성이고 구성원 초대는 없다. 처음부터 끝까지의 로그인·초대 기반 첫 가입·기록 쓰기/읽기와 구성원별 원격 권한 검증은 아직 수행하지 않았다. 실제 확인 결과를 받은 항목만 위 상태표에 완료로 반영한다. 로컬 입력·백업 검증과 코드 구문 검사는 별개다. Storage 관련 행은 향후 활성화 시의 기대 결과이며 이번에 원격 파일 업로드를 시험했다는 의미가 아니다.

## 공식 문서

2026-12-05 확인. Firebase 모듈 SDK CDN 버전은 `13.4.0`으로 고정했으며, [공식 웹 설정 문서](https://firebase.google.com/docs/web/setup)의 gstatic ESM 예시에서 해당 버전을 직접 확인했다.

- [웹 SDK 설정](https://firebase.google.com/docs/web/setup)
- [CDN과 모듈 SDK](https://firebase.google.com/docs/web/alt-setup)
- [Google 로그인](https://firebase.google.com/docs/auth/web/google-signin)
- [외부 호스팅과 인증 리디렉션](https://firebase.google.com/docs/auth/web/redirect-best-practices)
- [인증 상태 유지](https://firebase.google.com/docs/auth/web/auth-state-persistence)
- [Firestore 위치·서울 리전](https://firebase.google.com/docs/firestore/locations)
- [Firestore 규칙 조건](https://firebase.google.com/docs/firestore/security/rules-conditions)
- [필드별 검증](https://firebase.google.com/docs/firestore/security/rules-fields)
- [Storage 규칙과 Firestore 구성원 조회](https://firebase.google.com/docs/storage/security/rules-conditions)
- [Firestore 오프라인 동작과 충돌](https://firebase.google.com/docs/firestore/manage-data/enable-offline)
- [규칙 검증과 배포](https://firebase.google.com/docs/rules/get-started)
- [Storage의 Blaze 요금제 요건](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024)
- [Functions 배포 요건](https://firebase.google.com/docs/functions/get-started)
- [예약 함수와 Cloud Scheduler](https://firebase.google.com/docs/functions/schedule-functions)
- [Firebase 요금제](https://firebase.google.com/pricing)
