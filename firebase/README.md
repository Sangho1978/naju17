# hansTrip 데이터 저장 및 Firebase 연결 설계

## 현재 제공 범위

정적 여행 정보는 GitHub Pages에서 제공하며, 체크·메모·야영장 후보 선택·실경비·첨부파일은 현재 브라우저에 저장한다. **Firebase 프로젝트는 아직 연결하지 않았다.** `guide/firebase-config.js`의 설정값은 `null`이다. 기본 화면에서는 Firebase SDK를 내려받거나 인증·원격 DB 요청을 보내지 않는다.

실행 가능한 Firebase 어댑터와 Firestore·Storage 규칙을 함께 준비했다. Firebase 연결 후 **로그인 버튼을 누른 구성원만** 원격 기록에 접근한다. 공개 일정과 개인 예약 원본은 다른 저장 경로를 사용한다. 캘린더 알림, 백그라운드 푸시, 예약 자동조회는 이 어댑터의 기능에 포함되지 않는다.

## 저장할 데이터

| 구분 | 현재 저장 위치 | Firebase 연결 후 | 읽기 / 쓰기 |
|---|---|---|---|
| 일자별 일정·관광·야영장 후보·출처 | 정적 JSON/JS | 계속 정적 파일 사용 | 누구나 읽기 / GitHub 배포 권한자 편집 |
| 준비 완료 표시 | IndexedDB 또는 localStorage | 구성원별 `records` | 본인만 읽기·쓰기 |
| 날짜별 개인 메모 | IndexedDB 또는 localStorage | 구성원별 `records` | 본인만 읽기·쓰기 |
| 공동 야영장 후보 선택 | IndexedDB 또는 localStorage | 여행 `shared` | 구성원 읽기 / owner·editor 쓰기 |
| 직접 입력한 실제 경비 | IndexedDB 또는 localStorage | 여행 `shared` | 구성원 읽기 / owner·editor 쓰기 |
| 기존 예약증빙 링크 | 원래 접근권한을 가진 외부 파일 | 링크만 유지 | 원본 제공자의 권한 적용 |
| 새 PDF·사진 | IndexedDB, 최대 10MB/개 | 명시적 업로드 시 Storage + 파일 메타데이터 | 활성 구성원 본인의 경로만 읽기·쓰기 |
| 구성원·역할 | 없음 | `trips/{tripId}/members/{uid}` | 본인 역할 조회 / Console 또는 신뢰하는 서버만 변경 |

‘후보 선택’은 숙소를 예약하거나 결제했다는 의미가 아니다. 실경비는 사용자가 추가한 기록이며 기존 확정 결제액에 자동 합산하거나 예약 상태를 바꾸지 않는다.

## 컬렉션 구조

```text
trips/{tripId}
  members/{firebaseUid}                 { active: true, role: owner|editor|viewer }
    records/check__{itemId}             개인 준비 체크
    records/note__{dayId}               개인 메모
    files/{attachmentId}                본인 파일 메타데이터
  shared/camp__{stayKey}                공동 숙박 후보
  shared/expense__{uuid}                공동 실제 경비

Cloud Storage:
  trips/{tripId}/documents/{firebaseUid}/{attachmentId}
```

상위 `trips` 문서와 구성원 문서는 Firebase Console 또는 Admin SDK에서 생성한다. 브라우저에서는 생성·수정·삭제할 수 없다. 비회원은 로그인에 성공해도 여행 기록을 읽거나 쓸 수 없다. viewer는 공동 기록을 읽고 자신의 메모·체크를 쓸 수 있으며, owner와 editor는 공동 후보·경비를 수정할 수 있다. owner도 브라우저에서 역할을 올리거나 회원을 추가할 수 없다.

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

## 연결 절차

1. 사용자가 선택한 Firebase 프로젝트에서 Web App을 등록하고 **Firestore Standard / 기본 데이터베이스 `(default)`**를 만든다. Storage 규칙의 Firestore 조회가 기본 DB를 사용한다.
2. Firebase Authentication에서 Google 로그인을 켜고 Authorized domains에 `sangho1978.github.io`를 추가한다. 앱에서 로그인 팝업을 직접 누르는 방식이다. 로그인 세션은 메모리에만 유지되므로 새로고침 후 다시 로그인한다.
3. 실제 도입 시 해당 프로젝트의 결제·할당량·Storage 사용조건을 콘솔에서 확인하고 예산 알림을 설정한다. 이 작업에서 요금제나 유료 서비스를 생성·변경하지 않았다.
4. 먼저 제공된 Security Rules를 검토하고 Emulator 또는 Rules Simulator로 아래 접근 시나리오를 검사한다. `allow read, write: if true`나 시험모드 규칙으로 교체하지 않는다.
5. 프로젝트 관리자 계정으로 아래 명령을 실행한다. 현재 저장소의 GitHub Pages 배포 방식은 바뀌지 않는다.

```sh
firebase deploy --only firestore:rules,firestore:indexes,storage --project YOUR_PROJECT_ID
```

6. Console에서 `trips/nz-south-island-2026` 문서를 만들고, 구성원별 `members/{실제 Firebase UID}` 문서를 `{active: true, role: "owner"}` 또는 editor/viewer로 등록한다. 서비스 계정 비밀키를 HTML·GitHub에 넣지 않는다. Admin SDK는 서버에서만 사용한다.
7. `guide/firebase-config.example.js`의 웹 설정을 실제 Web App 설정으로 채워 `guide/firebase-config.js`에 반영하고 GitHub Pages에 배포한다. 웹 설정은 앱 식별자이며 Security Rules를 대체하지 않는다.
8. 사이트에서 로그인 버튼을 눌러 자신의 기기와 태블릿 간 체크·메모 동기화를 확인하고, 두 구성원으로 공동 후보·경비를 확인한다.

Storage 규칙이 Firestore의 구성원 정보를 조회할 수 있도록 콘솔/CLI가 요구하는 두 제품 연결 권한을 활성화해야 한다. `getBlob()`으로 인증된 파일을 다운로드하려면 해당 Storage 버킷의 CORS에 사이트 origin을 허용한다. 장기간 유효한 다운로드 토큰 URL을 공개 데이터에 넣는 방식은 사용하지 않는다.

## 프런트엔드 API

```js
import {
  initStore, getState, onChange,
  setCheck, setNote, selectCamp, setExpense, deleteExpense,
  getAttachments, addAttachment, deleteAttachment,
  exportData, importData,
  connectCloud, disconnectCloud, syncNow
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

// Call this only from a user's login click.
// await connectCloud();
```

`connection.status`는 `local-only`, `configured`, `signed-in`, `error` 중 하나이다. `pending`은 아직 서버가 수락하지 않은 기록 개수다. 네트워크나 권한 오류가 나면 로컬 변경을 취소하지 않고 대기 상태를 유지한다. `onChange()`는 해제 함수를 반환한다. UI는 입력 중인 메모를 불필요하게 다시 그리지 않도록 상태 표시와 필요한 목록만 갱신한다.

## 기존 저장자료와 기기·계정 구분

기존 `hanstrip-travel-notebook` IndexedDB의 `checks`와 `attachments` 저장소를 삭제하지 않고 DB 버전을 2로 올린다. 확장된 `notebook` 저장소가 추가되며 기존 체크와 파일은 기기 프로필로 유지된다. 다른 탭이 구버전 DB를 열어 업그레이드를 막으면 파일 저장은 사용할 수 없고 작은 텍스트 기록은 localStorage로 대체한다. 구버전 탭을 닫고 새로고침하면 기존 IndexedDB 자료를 다시 사용할 수 있다.

로그인 전 기기 프로필과 로그인한 각 UID의 프로필은 구분한다. 파일의 IndexedDB 키도 프로필별로 구분하며, 다운로드 도중 계정이 바뀌면 이전 결과를 새 프로필로 가져오지 않는다. 회원 여부는 로그인할 때 서버에서 직접 확인한다. 로그인만으로 그 기기의 기존 메모·파일을 다른 사람의 계정에 자동 업로드하지 않는다. 기기 기록을 가져가려면 **로그인 전 ‘백업 내보내기’ → 로그인 → ‘백업 가져오기’**를 사용한다. 가져오기는 파일 전체를 검증한 뒤 ID별로 병합하며, 기존의 다른 기록을 지우지 않는다. 로그아웃하면 로그인 전 기기 프로필로 돌아온다.

IndexedDB 열기와 각 트랜잭션에는 3초 제한시간을 둔다. 열기 단계가 지연되면 텍스트 기록은 localStorage로 전환한다. 유효한 localStorage 스냅샷이 있는 프로필은 IndexedDB가 회복돼도 같은 스냅샷에서 기록을 이어가며, 예전 DB 내용을 덮거나 삭제하지 않는다. 파일 보관 가능 여부는 별도로 표시한다. 이미 열린 DB의 초기 기록을 안전하게 읽지 못한 경우에는 원본을 보호하기 위해 쓰기를 중단하고 저장 실패를 표시한다. 이때 새 입력은 메모리에만 남아 JSON 백업으로 내보낼 수 있다. 초기화 자체는 DB 기록을 다시 쓰지 않는다.

기기 저장은 같은 브라우저·사이트 origin에서만 보인다. 브라우저 데이터 삭제, 다른 프로필, 비공개 모드 종료에 대비해 JSON 백업을 보관할 수 있다. 백업에는 첨부파일 이름·날짜·용량만 포함되며 PDF·사진 원본은 포함하지 않는다.

## 첨부파일

현재 UI의 파일 추가는 기기에 보관하는 작업이다. Firebase를 연결해도 `addAttachment()`가 원본을 자동 업로드하지 않는다. 향후 UI에서 사용자에게 선택 버튼을 제공할 수 있도록 다음 API를 준비했다.

```js
await uploadAttachment(attachmentId); // explicitly upload one selected local file
const files = await getCloudAttachments();
await downloadAttachment(attachmentId); // authenticated download into device storage
```

PDF, JPEG, PNG, WebP만 허용하며 10MB를 넘는 파일은 클라이언트와 Storage Rules에서 모두 거절한다. 파일명·메타데이터는 Firestore Rules로 검증한다. 원격 파일 삭제를 UI에 추가할 때는 Storage 객체와 메타데이터를 함께 정리하는 별도 동작을 구현해야 한다. 현재 `deleteAttachment()`는 기기에 보관된 파일만 삭제한다.

## 충돌과 오프라인 동작

화면 변경은 먼저 IndexedDB에 기록하고, 로그인 상태일 때만 개별 항목을 outbox에 넣는다. 같은 체크·메모·후보·경비를 여러 기기에서 동시에 수정하면 **서버에 마지막으로 반영된 개별 기록이 최종값**이다. 서로 다른 항목은 문서를 따로 쓰므로 전체 여행 기록을 덮어쓰지 않는다. 전송 대기인 자신의 수정은 원격 snapshot으로 덮어쓰지 않는다. 서버가 저장을 수락하면 해당 문서를 한 번 더 읽어, 대기 중 도착했던 다른 기기의 갱신을 놓치지 않도록 한다. 따라서 기록 변경 1회당 보통 쓰기 1회와 추가 읽기 1회가 발생한다.

단일 메모의 글자를 동시에 합치는 기능은 없다. 중요한 공동 편집이 잦아지면 수정 이력 컬렉션과 서버 트랜잭션을 추가하는 것이 후속 범위다. 현재 정적 여행 일정 자체의 편집은 GitHub에서 검토·배포한다. Firestore의 브라우저 영구 캐시는 활성화하지 않으며 앱의 기기별 IndexedDB와 작업 대기열을 사용한다.

## 권한 점검 시나리오

| 요청 | 기대 결과 |
|---|---|
| 로그인하지 않은 사용자가 Firestore/Storage 조회·작성 | 거절 |
| 로그인했지만 members 문서가 없는 사용자 | 자신의 membership 존재 조회 외 거절 |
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

프로젝트를 연결하지 않았으므로 원격 인증·동기화·실제 Security Rules 배포 테스트는 아직 수행하지 않았다. 로컬 입력·백업 검증과 코드 구문 검사는 별도로 수행한다.

## 공식 문서

2026-12-05 확인. Firebase 모듈 SDK CDN 버전은 공식 예시의 `13.4.0`을 고정했다.

- [웹 SDK 설정](https://firebase.google.com/docs/web/setup)
- [CDN과 모듈 SDK](https://firebase.google.com/docs/web/alt-setup)
- [Google 로그인](https://firebase.google.com/docs/auth/web/google-signin)
- [인증 상태 유지](https://firebase.google.com/docs/auth/web/auth-state-persistence)
- [Firestore 규칙 조건](https://firebase.google.com/docs/firestore/security/rules-conditions)
- [필드별 검증](https://firebase.google.com/docs/firestore/security/rules-fields)
- [Storage 규칙과 Firestore 구성원 조회](https://firebase.google.com/docs/storage/security/rules-conditions)
- [Firestore 오프라인 동작과 충돌](https://firebase.google.com/docs/firestore/manage-data/enable-offline)
- [규칙 검증과 배포](https://firebase.google.com/docs/rules/get-started)
