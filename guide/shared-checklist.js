import {firebaseConfig,tripId,firebaseSdkVersion} from './firebase-config.js?v=29.0';
const status=document.getElementById('cloud-status'),connect=document.getElementById('cloud-connect'),disconnect=document.getElementById('cloud-disconnect'),bridge=window.checklistCloudBridge;
let api,auth,db,stop=null,epoch=0;
const show=t=>status.textContent=t;
try {
 const base='https://www.gstatic.com/firebasejs/'+firebaseSdkVersion+'/';
 const [app,a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const instance=app.initializeApp(firebaseConfig,'shared-checklist');
 auth=a.getAuth(instance);await a.setPersistence(auth,a.inMemoryPersistence);db=f.getFirestore(instance);api={a,f};connect.disabled=false;
 show('기기 저장 모드 · 공유 연결은 Google 로그인 및 관리자 초대 필요');
}catch(e){show('기기 저장 모드 · Firebase SDK 준비 실패: '+e.message)}
connect.onclick=async()=>{
 if(!api)return; const token=++epoch;connect.disabled=true;show('Google 로그인 및 구성원 권한 확인 중…');
 const {a,f}=api;
 try{
  const {user}=await a.signInWithPopup(auth,new a.GoogleAuthProvider());
  if(token!==epoch)return;
  const claims=(await user.getIdTokenResult()).claims;
  if(!user.email||claims.email_verified!==true||claims.firebase?.sign_in_provider!=='google.com')throw Error('검증된 Google 계정이 필요합니다.');
  const memberRef=f.doc(db,'trips',tripId,'members',user.uid),inviteRef=f.doc(db,'trips',tripId,'memberInvites',user.email);
  const member=await f.runTransaction(db,async tx=>{
   const existing=await tx.get(memberRef);
   if(existing.exists())return existing.data();
   const inv=await tx.get(inviteRef);
   if(!inv.exists()||!inv.data().active)throw Error('관리자 초대가 필요합니다.');
   const {role,displayName}=inv.data();const m={active:true,role,displayName,email:user.email,createdAt:f.serverTimestamp()};tx.set(memberRef,m);return m;
  });
  if(token!==epoch)return;
  if(!member.active||!['owner','editor','viewer'].includes(member.role))throw Error('활성 구성원 권한이 없습니다.');
  const col=f.collection(db,'trips',tripId,'checklist');
  // Confirm server access before replacing local view.
  await f.getDocsFromServer(col);
  if(token!==epoch)return;
  const fail=e=>show('공유 수정 실패 · '+e.message);
  bridge.join({editable:['owner','editor'].includes(member.role),fail,write:async(id,patch)=>{
   if(token!==epoch)throw Error('공유 연결이 종료되었습니다.');
   show('공유 변경 전송 중…');
   await f.setDoc(f.doc(col,id),{...patch,updatedBy:user.uid,updatedAt:f.serverTimestamp()},{merge:true});
  }});
  disconnect.hidden=false;
  stop=f.onSnapshot(col,{includeMetadataChanges:true},snap=>{
   if(token!==epoch)return;
   bridge.apply(snap.docs.map(d=>({id:d.id,data:d.data()})));
   show(snap.metadata.hasPendingWrites?'공유 변경 전송 중…':snap.metadata.fromCache?'공유 목록 · 오프라인 캐시':'공유 연결됨 · '+member.displayName+' · '+(member.role==='viewer'?'읽기 전용':'실시간 동기화'));
  },e=>show('공유 연결 오류 · '+e.message));
 }catch(e){if(token===epoch){await a.signOut(auth).catch(()=>{});show('기기 저장 모드 · 공유 연결 실패: '+e.message);connect.disabled=false}}
};
disconnect.onclick=async()=>{++epoch;stop?.();stop=null;bridge.leave();disconnect.hidden=true;connect.disabled=false;await api.a.signOut(auth).catch(()=>{});show('기기 저장 모드 · 공유 연결 해제됨')};
