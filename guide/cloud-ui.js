import {firebaseConfig,cloudDeployment} from './firebase-config.js?v=29.0';

const roles={owner:'여행 관리자',editor:'공동 편집',viewer:'열람'};
export function cloudStatusLabel(connection){
  return cloudDeployment.googleSignInEnabled===false&&connection.status==='configured'
    ?'기기 저장 · 계정 연결 준비 중':connection.label;
}

export function renderCloudConnection({state,esc}){
  const s=state.connection,preparation=state.cloudPreparation||{},pending=s.accessRequest;
  let body;
  if(!firebaseConfig?.projectId){
    body='<p>계정 동기화 설정을 준비하고 있습니다. 기기 저장과 백업을 이용할 수 있습니다.</p>';
  }else if(s.status==='signed-in'){
    body=`<p><b>${esc(s.displayName||'여행 구성원')}</b> · ${esc(roles[s.role]||s.role)}</p>
      ${s.email?`<p class="meta">${esc(s.email)}</p>`:''}
      <p>체크·메모는 내 계정에, 숙박 후보·추가 경비는 여행 공동 기록에 동기화합니다.</p>
      <div class="actions"><button class="btn primary" id="sync-now">지금 동기화</button><button class="btn" id="disconnect-cloud">Google 계정 연결 해제</button></div>`;
  }else if(cloudDeployment.googleSignInEnabled===false){
    body='<p class="notice-box"><b>Google 계정 연결 준비 중</b><br>데이터베이스와 접근 규칙을 준비했습니다. Google 로그인 설정을 마무리하면 이곳에서 계정을 연결할 수 있습니다.</p><p class="meta">지금 입력한 기록은 이 기기에 보관됩니다. 다른 기기로 옮길 때는 아래 백업을 이용하세요.</p><button class="btn primary" disabled>계정 연결 준비 중</button>';
  }else{
    const busy=s.status==='connecting';
    const ready=preparation.ready&&!busy;
    body=`<p>초대받은 Google 계정으로 연결하면 다른 기기에서도 내 체크·메모와 공동 기록을 이어서 볼 수 있습니다.</p>
      ${pending?`<div class="notice-box"><b>여행 구성원 초대가 필요합니다.</b><p>${esc(pending.email||'이 계정')} 계정을 여행 관리자에게 알려주세요. 초대가 완료되면 다시 연결하세요.</p><details><summary>연결할 계정 정보</summary><p class="meta">이름: ${esc(pending.displayName||'미입력')}<br>이메일: ${esc(pending.email||'미확인')}<br>계정 ID: <code style="overflow-wrap:anywhere">${esc(pending.uid)}</code></p></details></div>`:''}
      ${preparation.error?`<p class="notice-box">${esc(preparation.error)}</p>`:''}
      <div class="actions"><button class="btn primary" id="connect-cloud" ${ready?'':'disabled'}>${busy?'계정 연결 중…':ready?'Google 계정으로 연결':'연결 기능 준비 중…'}</button>${!preparation.ready&&preparation.status!=='loading'?'<button class="btn" id="prepare-cloud">연결 준비 다시 시도</button>':''}</div>
      <p class="meta">기기의 기존 기록을 옮기려면 먼저 백업을 내보내고, 계정을 연결한 뒤 백업을 가져오세요.</p>`;
  }
  return `<section class="panel settings-section"><div class="mini-heading"><h2>다른 기기와 동기화</h2><span class="pill ${s.status==='signed-in'?'confirmed':'plan'}">${s.status==='signed-in'?'계정 연결됨':'기기 저장 중'}</span></div>${body}<p class="meta" style="margin-top:14px">이름·전화번호 뒤 4자리 로그인은 이 기기의 수첩을 엽니다. Google 계정 연결은 여러 기기의 기록을 동기화할 때 사용합니다.</p></section>`;
}

export function renderBackendInfo({esc,external}){
  return `<section class="panel settings-section"><h2>Firebase 연결 현황</h2>
    <p>뉴질랜드 여행 전용 프로젝트 <b>${esc(firebaseConfig?.projectId||'미설정')}</b>를 사용합니다. 데이터베이스는 서울 리전에 있습니다.</p>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>항목</th><th>현재 상태</th></tr></thead><tbody>
      <tr><td>웹앱</td><td>${esc(cloudDeployment.appName)}</td></tr>
      <tr><td>데이터베이스</td><td>Firestore · ${esc(cloudDeployment.databaseId)}<br><span class="meta">서울 · ${esc(cloudDeployment.firestoreRegion)}</span></td></tr>
      <tr><td>구성원 접근 규칙</td><td>${cloudDeployment.firestoreRulesDeployed?'적용 완료':'적용 준비 중'}</td></tr>
      <tr><td>Google 로그인</td><td>${cloudDeployment.googleSignInEnabled?'사용 가능 · 초대받은 계정':'설정 마무리 대기'}</td></tr>
      <tr><td>파일·바우처</td><td>${cloudDeployment.storageEnabled?'클라우드 파일 보관 사용 가능':'기기 보관·기존 Drive 원본 링크'}</td></tr>
      <tr><td>앱 종료 후 자동 푸시</td><td>${cloudDeployment.scheduledPushEnabled?'서버 알림 사용 가능':'미연결 · 캘린더 알림 이용 가능'}</td></tr>
    </tbody></table></div>
    <p class="meta">현재 ${esc(cloudDeployment.plan)} 요금제입니다. 연결 코드와 데이터 구조는 기존 GitHub 저장소에 함께 보관했습니다.</p>
    <div class="actions"><a class="btn soft" href="#notifications">앱 설치·일정 알림</a>${external('Firebase 작업 폴더','https://github.com/Sangho1978/naju17/tree/main/firebase')}</div>
  </section>
  <details class="panel settings-section" data-detail-key="firebase-files"><summary>연결 파일과 데이터 보관 방식</summary><div class="disclosure-body">
    <ul class="source-code-list"><li><code>guide/firebase-config.js</code><span>공개 웹앱 설정과 서비스별 연결 상태</span></li><li><code>guide/storage.js</code><span>기기 저장·Google 계정 연결·Firestore 동기화</span></li><li><code>firebase/firestore.rules</code><span>초대된 여행 구성원과 개인 기록의 접근 규칙</span></li><li><code>firebase/functions/index.js</code><span>예약 푸시 서버 구현 · 현재 미배포</span></li></ul>
    <p>체크·메모는 계정별 개인 기록이며, 숙박 후보·추가 경비는 공동 기록입니다. 새 구성원 초대와 권한 변경은 프로젝트 관리자가 처리합니다. PDF·사진 원본은 현재 기기 보관 또는 기존 Drive 링크를 사용합니다.</p>
    <div class="actions">${external('설정·배포 문서','https://github.com/Sangho1978/naju17/blob/main/firebase/README.md')}${external('프런트 연결 설정','https://github.com/Sangho1978/naju17/blob/main/guide/firebase-config.js')}${external('Firestore 규칙','https://github.com/Sangho1978/naju17/blob/main/firebase/firestore.rules')}</div>
  </div></details>`;
}
