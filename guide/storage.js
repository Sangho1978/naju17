import {firebaseConfig, tripId, firebaseSdkVersion, cloudDeployment} from './firebase-config.js?v=29.0';

/** Device-first storage. Configured Firebase SDKs can be prepared without signing in. */
const DATABASE = 'hanstrip-travel-notebook';
const FALLBACK_KEY = 'hanstrip-notebook-v2:';
const FILE_LIMIT = 10 * 1024 * 1024;
const FILE_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
const STORAGE_TIMEOUT_MS = 3000;
const subscribers = new Set();
const configured = !!(firebaseConfig?.apiKey && firebaseConfig?.projectId && firebaseConfig?.appId && !Object.values(firebaseConfig).some(v => String(v).startsWith('YOUR_')));
const remoteFilesEnabled = cloudDeployment?.storageEnabled === true;
const blank = () => ({checks:{}, notes:{}, camps:{}, expenses:{}, outbox:{}});
let profile = 'local', data = blank(), attachments = [], db = null, persistent = false;
let storageMode = 'uninitialized', storageGuardError = null;
const volatileProfiles = new Map();
let initialized, cloud = null, connecting = null, authEpoch = 0, switchingProfile = false, revision = Date.now();
let preparedCloud = null, preparingCloud = null;
let cloudPreparation = {configured, ready:false, status:configured?'idle':'unconfigured'};
let deviceProfile = 'local', profileSwitchTail = Promise.resolve(), pendingProfileSwitches = 0;
const activeWrites = new Set();
const flushingSessions = new Set(), repeatFlushSessions = new Set();
const nextRevision = () => (revision = Math.max(Date.now(), revision + 1));
export let connectionStatus = configured ? 'configured' : 'local-only';
let connection = {status:connectionStatus, label:configured ? 'Firebase 설정 완료 · 로그인 전' : '이 기기에 저장', pending:0};

const clone = value => JSON.parse(JSON.stringify(value));
function key(value) {
  const s = String(value ?? '');
  if (!s || s.length > 120 || ['__proto__','constructor','prototype'].includes(s) || !/^[\p{L}\p{N}._:/-]+$/u.test(s)) throw Error('저장 항목의 ID가 올바르지 않습니다.');
  return s;
}
function textValue(value, max, label) {
  if (typeof value !== 'string' || value.length > max) throw Error(`${label} 입력값을 확인하세요.`);
  return value;
}
function expenseValue(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) throw Error('경비 형식을 확인하세요.');
  const amount = Number(record.amount);
  if (!Number.isFinite(amount) || amount < 0 || amount > 1000000000) throw Error('금액은 0~10억 사이의 숫자로 입력하세요.');
  const date = String(record.date ?? '');
  if (!/^(2026-12-\d{2}|12\/\d{2})$/.test(date)) throw Error('여행 날짜를 선택하세요.');
  const currency = String(record.currency ?? 'NZD');
  if (!['NZD','KRW','CNY','USD'].includes(currency)) throw Error('지원하는 통화를 선택하세요.');
  return {
    id:key(record.id || crypto.randomUUID()), date,
    label:textValue(String(record.label ?? record.title ?? ''),200,'항목'), amount,currency,
    category:textValue(String(record.category ?? '기타'),50,'분류'),
    note:textValue(String(record.note ?? ''),2000,'메모'),payer:textValue(String(record.payer??''),50,'결제자'),split:['all','personal'].includes(record.split)?record.split:''
  };
}
function setConnection(next) {
  connection = {...connection,...next};
  connectionStatus = connection.status;
  emit();
}
export function getState() {
  return {checks:clone(data.checks), notes:clone(data.notes), camps:clone(data.camps),
    expenses:Object.values(data.expenses).map(clone), persistent,
    connection:{...connection,...(connection.accessRequest?{accessRequest:{...connection.accessRequest}}:{}),pending:Object.keys(data.outbox).length}, profile,
    cloudPreparation:{...cloudPreparation},
    backend:['indexeddb','localstorage'].includes(storageMode)?storageMode:'memory',attachmentsAvailable:!!db};
}
export function getAttachments() { return attachments.map(x => ({...x})); }
export function onChange(fn) {
  if (typeof fn !== 'function') throw Error('변경 알림 함수가 필요합니다.');
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}
function emit() {
  for (const fn of subscribers) {try {fn(getState());} catch (error) {console.error('Notebook listener failed',error);}}
}
function storageFailure(code,message) {
  const error=new Error(message);error.code=code;return error;
}
function isolateDeviceStorage(error) {
  const old=db;db=null;
  try {old?.close();} catch {}
  storageMode='memory';storageGuardError=error;persistent=false;
  volatileProfiles.set(profile,clone(data));
  connection={...connection,error:`${error.message||'기기 기록을 안전하게 읽지 못했습니다.'} 기존 저장 기록을 보존하기 위해 기기 쓰기를 중단했습니다. 새 입력은 임시로 유지되며 백업으로 내려받을 수 있습니다.`};
}
function idbRequest(store, operation, ...args) {
  return new Promise((resolve,reject) => {
    if (!db) return reject(Error('이 브라우저에서 파일 저장소를 사용할 수 없습니다.'));
    let tx,request,timer,settled=false;
    const finish=(ok,value)=>{
      if(settled)return;settled=true;clearTimeout(timer);
      if(ok)resolve(value);else reject(value);
    };
    try {
      tx = db.transaction(store,['put','delete'].includes(operation) ? 'readwrite' : 'readonly');
      request = tx.objectStore(store)[operation](...args);
      tx.oncomplete = () => finish(true,request.result);
      tx.onerror = tx.onabort = () => finish(false,tx.error || request.error || Error('기기 저장에 실패했습니다.'));
      request.onerror = () => finish(false,request.error || Error('기기 기록을 처리하지 못했습니다.'));
      timer=setTimeout(()=>{
        const label={notebook:'여행 기록',checks:'준비 체크',attachments:'첨부파일'}[store]||'기기 기록';
        const action=['put','delete'].includes(operation)?'저장':'읽기';
        const error=storageFailure('IDB_TRANSACTION_TIMEOUT',`${label} ${action} 응답이 3초 안에 오지 않았습니다.`);
        finish(false,error);
        try {tx.abort();} catch {}
        isolateDeviceStorage(error);
      },STORAGE_TIMEOUT_MS);
    }catch(error){finish(false,error);}
  });
}
function openDatabase() {
  return new Promise((resolve,reject) => {
    let done = false, request,timer;
    const finish = (value,error) => {
      if(!done){done=true;clearTimeout(timer);if(error)reject(error);else resolve(value);}
      else if(value)try{value.close();}catch{}
    };
    try {
      request = indexedDB.open(DATABASE,2);
      request.onupgradeneeded = () => {
        if(done){try{request.transaction?.abort();}catch{}return;}
        const connection = request.result;
        if (!connection.objectStoreNames.contains('checks')) connection.createObjectStore('checks');
        if (!connection.objectStoreNames.contains('attachments')) connection.createObjectStore('attachments',{keyPath:'id'});
        if (!connection.objectStoreNames.contains('notebook')) connection.createObjectStore('notebook');
      };
      request.onsuccess = () => {
        request.result.onversionchange = () => request.result.close();
        finish(request.result);
      };
      request.onerror = () => finish(null);
      request.onblocked = () => finish(null);
      timer=setTimeout(()=>finish(null,storageFailure('IDB_OPEN_TIMEOUT','기기 저장소 열기 응답이 3초 안에 오지 않았습니다.')),STORAGE_TIMEOUT_MS);
    } catch {finish(null);}
  });
}
async function loadProfile(nextProfile, stillCurrent = () => true) {
  let saved,nextMode=storageMode,hasFallbackSnapshot=false;
  if(storageMode==='memory')saved=volatileProfiles.has(nextProfile)?clone(volatileProfiles.get(nextProfile)):null;
  else {
    let raw=null;
    try {raw=localStorage.getItem(FALLBACK_KEY+nextProfile);} catch(error) {if(!db)throw error;}
    // A fallback snapshot is authoritative for this profile, even after IDB recovers.
    // Never silently replace newer fallback notes with the older IDB snapshot.
    hasFallbackSnapshot=raw!==null;
    if(hasFallbackSnapshot){saved=JSON.parse(raw);nextMode='localstorage';}
    else if(db){saved=await idbRequest('notebook','get',nextProfile);nextMode='indexeddb';}
    else {saved=null;nextMode='localstorage';}
  }
  if((saved||hasFallbackSnapshot)&&(!saved||!['checks','notes','camps','expenses','outbox'].every(k=>saved[k]&&typeof saved[k]==='object'&&!Array.isArray(saved[k]))))throw storageFailure('INVALID_STORED_PROFILE','저장된 여행 기록의 형식을 확인하지 못했습니다.');
  const loaded = saved && ['checks','notes','camps','expenses','outbox'].every(k=>saved[k] && typeof saved[k]==='object' && !Array.isArray(saved[k])) ? saved : blank();
  if (!saved && nextProfile==='local' && db && nextMode==='indexeddb') {
    const [keys,values] = await Promise.all([idbRequest('checks','getAllKeys'),idbRequest('checks','getAll')]);
    loaded.checks = Object.fromEntries(keys.flatMap((k,i)=>{try{return [[key(k),!!values[i]]];}catch{return [];}}));
  }
  let loadedAttachments=[];
  if(db){
    const beforeAttachments={...connection};
    try{loadedAttachments=(await idbRequest('attachments','getAll')).filter(x=>(x.profile||'local')===nextProfile).map(x=>({...x,storageId:x.id,id:x.attachmentId||x.id}));}
    catch(error){
      if(nextMode!=='localstorage')throw error;
      // The text snapshot was already read safely from LS. An independent file
      // read failure must not make those text records unwritable.
      const old=db;db=null;try{old?.close();}catch{}
      storageGuardError=null;connection=beforeAttachments;
    }
  }
  if(!stillCurrent()) throw Error('연결 상태가 바뀌어 이전 작업을 중단했습니다.');
  profile=nextProfile;data=loaded;attachments=loadedAttachments;storageMode=nextMode;persistent=nextMode!=='memory';
  if(!['signed-in','error'].includes(connection.status))connection={...connection,label:storageMode==='localstorage'?'텍스트 기기 저장':configured?'Firebase 설정 완료 · 로그인 전':'이 기기에 저장'};
  revision=Math.max(revision,...Object.values(data.outbox).map(x=>Number.isFinite(x.clientUpdatedAt)?x.clientUpdatedAt:0));
}
async function persist() {
  if(storageMode==='memory'){
    volatileProfiles.set(profile,clone(data));persistent=false;emit();
    throw storageGuardError||Error('기기 쓰기가 중단되어 임시로 보관했습니다. 백업 파일을 내려받으세요.');
  }
  try {
    if (storageMode==='indexeddb'&&db) await idbRequest('notebook','put',clone(data),profile);
    else localStorage.setItem(FALLBACK_KEY+profile,JSON.stringify(data));
    persistent=true;
  } catch {
    persistent=false;
    if(storageMode!=='memory')connection={...connection,error:'이 기기에 저장하지 못했습니다. 백업 파일을 내려받으세요.'};
    emit();
    throw storageGuardError||Error(connection.error);
  }
}
export function initStore() {
  if(!initialized) initialized=(async()=>{
    try {
      try {db=await openDatabase();}
      catch(error){if(error.code==='IDB_OPEN_TIMEOUT')db=null;else throw error;}
      storageMode=db?'indexeddb':'localstorage';
      await loadProfile('local');persistent=true;
    } catch(error) {isolateDeviceStorage(error);}
    if(typeof window!=='undefined') window.addEventListener('online',()=>{if(cloud) void syncNow().catch(()=>{});});
    emit();return getState();
  })();
  return initialized;
}
const recordId = (kind,id) => kind+'__'+encodeURIComponent(id);
function trackWrite(operation) {
  let task;
  try {task=Promise.resolve(operation());} catch(error) {return Promise.reject(error);}
  activeWrites.add(task);
  task.then(()=>activeWrites.delete(task),()=>activeWrites.delete(task));
  return task;
}
async function runMutation(kind,operation) {
  await initStore();writable(kind);
  return trackWrite(operation);
}
function serializeProfileSwitch(operation) {
  ++pendingProfileSwitches;switchingProfile=true;
  const task=profileSwitchTail.then(async()=>{
    await initStore();
    // Finish existing writes in their original profile before changing records.
    // A failed in-flight save aborts this switch instead of dropping that input.
    await Promise.all([...activeWrites]);
    return operation();
  });
  profileSwitchTail=task.catch(()=>{});
  return task.finally(()=>{--pendingProfileSwitches;switchingProfile=pendingProfileSwitches>0;});
}
async function releaseCloudSession() {
  if(!cloud)return;
  const old=cloud;cloud=null;
  for(const unsubscribe of old.unsubscribers)unsubscribe();
  await old.authSDK.signOut(old.auth).catch(()=>{});
}
async function restoreDeviceProfile() {
  try {await loadProfile(deviceProfile);}
  catch(error) {
    // Preserve unreadable disk records and never write a blank replacement.
    profile=deviceProfile;data=blank();attachments=[];isolateDeviceStorage(error);
  }
}
function deviceConnection() {
  return {status:configured?'configured':'local-only',label:storageMode==='localstorage'?'텍스트 기기 저장':configured?'로그아웃 · 이 기기에 저장':'이 기기에 저장',pending:0,
    ...(storageMode==='memory'&&storageGuardError?{error:connection.error}:{} )};
}
/** Select an already verified device-local identity; this is not Firebase auth. */
export async function activateDeviceProfile(uuid) {
  if(typeof uuid!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(uuid))throw Error('기기 프로필 ID가 올바르지 않습니다.');
  const nextProfile='device:'+uuid.toLowerCase();
  ++authEpoch; // A later device choice cancels an outstanding cloud login.
  return serializeProfileSwitch(async()=>{
    const wasCloud=!!cloud;
    await releaseCloudSession();
    try {await loadProfile(nextProfile);}
    catch(error) {
      if(wasCloud)await restoreDeviceProfile();
      connection={...deviceConnection(),error:error.message};connectionStatus=connection.status;emit();
      throw error;
    }
    deviceProfile=nextProfile;
    connection=deviceConnection();connectionStatus=connection.status;emit();
    return getState();
  });
}
function writable(kind) {
  if(switchingProfile) throw Error('계정을 연결하는 중입니다. 잠시 후 다시 저장하세요.');
  if(cloud && ['camp','expense'].includes(kind) && !['owner','editor'].includes(connection.role)) throw Error('공동 기록을 변경할 수 있는 권한이 없습니다.');
}
async function mutate(kind,id,value,deleted=false,expectedProfile) {
  return runMutation(kind,async()=>{
  id=key(id);
  if(expectedProfile!==undefined&&expectedProfile!==profile) throw Error('작성 중 계정이 바뀌었습니다. 원래 계정으로 돌아가 저장하세요.');
  const bucket={check:'checks',note:'notes',camp:'camps',expense:'expenses'}[kind];
  if(deleted) delete data[bucket][id]; else data[bucket][id]=value;
  // Device-only records are not silently uploaded into a newly signed-in account.
  if(cloud) data.outbox[recordId(kind,id)]={kind,key:id,value:deleted?null:value,deleted,clientUpdatedAt:nextRevision()};
  await persist();
  if(profile==='local' && kind==='check' && db && storageMode==='indexeddb') await idbRequest('checks','put',value,id);
  emit();
  if(cloud) void flushOutbox();
  return {savedLocally:true,cloud:cloud?'pending':'off'};
  });
}
export async function setCheck(id,value) {if(typeof value!=='boolean') throw Error('완료 표시는 true/false 값이 필요합니다.');return mutate('check',id,value);}
export async function setNote(id,value,options={}) {return mutate('note',id,textValue(value,12000,'메모'),false,options.expectedProfile);}
export async function selectCamp(id,value) {return mutate('camp',id,textValue(String(value),200,'야영장'));}
export async function setExpense(record,options={}) {const item=expenseValue(record);await mutate('expense',item.id,item,false,options.expectedProfile);return item;}
export async function deleteExpense(id) {return mutate('expense',id,null,true);}
export async function addAttachment(record) {
  return runMutation('attachment',async()=>{
  if(!record?.blob || !(record.blob instanceof Blob) || !FILE_TYPES.has(record.blob.type) || record.blob.size<=0 || record.blob.size>FILE_LIMIT) throw Error('10MB 이하의 PDF, JPG, PNG, WebP 파일을 선택하세요.');
  const saved={id:key(record.id||crypto.randomUUID()),name:textValue(String(record.name||'여행 서류'),250,'파일명'),date:textValue(String(record.date||''),30,'날짜'),blob:record.blob,profile,storageScope:'device',createdAt:Date.now()};
  saved.storageId=profile==='local'?saved.id:profile+'::'+saved.id;
  await idbRequest('attachments','put',{...saved,id:saved.storageId,attachmentId:saved.id});
  if(saved.profile!==profile) throw Error('계정이 바뀌었습니다. 파일은 추가를 시작한 기기 프로필에 보관했습니다.');
  attachments=attachments.filter(x=>x.id!==saved.id).concat(saved);emit();return saved;
  });
}
export async function deleteAttachment(id) {
  return runMutation('attachment',async()=>{
  const originalProfile=profile;
  id=key(id);
  const file=attachments.find(x=>x.id===id);
  if(!file) throw Error('이 기기의 해당 파일을 찾지 못했습니다.');
  await idbRequest('attachments','delete',file.storageId||file.id);
  if(originalProfile===profile) {attachments=attachments.filter(x=>x.id!==id);emit();}
  });
}
export async function exportData() {
  await initStore();
  return {format:'hanstrip-notebook',version:2,tripId,exportedAt:new Date().toISOString(),
    checks:clone(data.checks),notes:clone(data.notes),camps:clone(data.camps),expenses:Object.values(data.expenses).map(clone),
    attachmentPolicy:'첨부파일 원본은 포함되지 않습니다. 원본 PDF·사진을 별도로 보관하세요.',
    attachments:attachments.map(({id,name,date,blob})=>({id,name,date,size:blob.size,type:blob.type}))};
}
export async function importData(input) {
  return runMutation('import',async()=>{
  if(!input||input.format!=='hanstrip-notebook'||input.version!==2||input.tripId!==tripId) throw Error('이 여행 수첩의 v2 백업 파일을 선택하세요.');
  const actions=[];
  for(const [bucket,kind] of [['checks','check'],['notes','note'],['camps','camp']]) {
    const values=input[bucket];
    if(!values||typeof values!=='object'||Array.isArray(values)||Object.keys(values).length>1000) throw Error('백업 파일의 항목 형식 또는 개수를 확인하세요.');
    for(const [id,value] of Object.entries(values)) {
      key(id);writable(kind);
      if(kind==='check'&&typeof value!=='boolean') throw Error('백업 파일의 완료 표시가 잘못되었습니다.');
      if(kind==='note') textValue(value,12000,'백업 메모');
      if(kind==='camp') textValue(value,200,'백업 야영장');
      actions.push([kind,id,value]);
    }
  }
  if(!Array.isArray(input.expenses)||input.expenses.length>2000) throw Error('백업 파일의 경비 형식을 확인하세요.');
  for(const item of input.expenses) {const value=expenseValue(item);writable('expense');actions.push(['expense',value.id,value]);}
  // Validate the entire import before changing any local data. Merge preserves other records.
  for(const [kind,id,value] of actions) {
    data[{check:'checks',note:'notes',camp:'camps',expense:'expenses'}[kind]][id]=value;
    if(cloud) data.outbox[recordId(kind,id)]={kind,key:id,value,deleted:false,clientUpdatedAt:nextRevision()};
  }
  await persist();emit();if(cloud) void flushOutbox();
  return {imported:actions.length,attachmentsImported:0};
  });
}

function cloudRecordPath(kind,id,session=cloud) {
  const root=['trips',tripId];
  return ['camp','expense'].includes(kind)?[...root,'shared',recordId(kind,id)]:[...root,'members',session.user.uid,'records',recordId(kind,id)];
}
async function flushOutbox() {
  if(!cloud||connection.status!=='signed-in'||switchingProfile) return;
  const currentCloud=cloud,currentProfile=profile;
  if(flushingSessions.has(currentCloud)) {repeatFlushSessions.add(currentCloud);return;}
  flushingSessions.add(currentCloud);
  try {
    for(const [id,item] of Object.entries(data.outbox)) {
      if(cloud!==currentCloud||profile!==currentProfile||switchingProfile) break;
      const revision=item.clientUpdatedAt;
      const reference=currentCloud.firestore.doc(currentCloud.db,...cloudRecordPath(item.kind,item.key,currentCloud));
      await currentCloud.firestore.setDoc(reference,{
        ...item,updatedBy:currentCloud.user.uid,updatedAt:currentCloud.firestore.serverTimestamp()
      });
      if(cloud!==currentCloud||profile!==currentProfile||switchingProfile) break;
      if(data.outbox[id]?.clientUpdatedAt===revision) delete data.outbox[id];
      await trackWrite(()=>persist());
      // A peer update can arrive while our pending write suppresses snapshots.
      // After acknowledgement, reconcile the server value when no newer local edit exists.
      if(!data.outbox[id]) {
        const latest=await currentCloud.firestore.getDocFromServer(reference);
        if(cloud!==currentCloud||profile!==currentProfile||switchingProfile) break;
        if(latest.exists()&&!data.outbox[id]) {applyRemoteRecord(id,latest.data());await trackWrite(()=>persist());}
      }
    }
    if(cloud===currentCloud) connection={...connection,error:undefined};
  } catch(error) {
    if(cloud===currentCloud) connection={...connection,error:'동기화 대기 중입니다. 기기 저장은 유지됩니다.',lastErrorCode:error.code||'sync-failed'};
  } finally {
    flushingSessions.delete(currentCloud);emit();
    if(repeatFlushSessions.delete(currentCloud)&&cloud===currentCloud) void flushOutbox();
  }
}
function applyRemoteRecord(id,item,removed=false) {
  if(!['check','note','camp','expense'].includes(item.kind)||!item.key||data.outbox[id]) return false;
  try {
    key(item.key);
    if(recordId(item.kind,item.key)!==id) return false;
    if(!removed&&!item.deleted) {
      if(item.kind==='check'&&typeof item.value!=='boolean') return false;
      if(item.kind==='note') textValue(item.value,12000,'원격 메모');
      if(item.kind==='camp') textValue(item.value,200,'원격 야영장');
      if(item.kind==='expense') {expenseValue(item.value);if(item.value.id!==item.key)return false;}
    }
  } catch {return false;}
  const bucket={check:'checks',note:'notes',camp:'camps',expense:'expenses'}[item.kind];
  if(removed||item.deleted) delete data[bucket][item.key];else data[bucket][item.key]=item.value;
  return true;
}
function watchRecords(reference) {
  const watchedCloud=cloud,watchedProfile=profile;
  return cloud.firestore.onSnapshot(reference, snapshot=>{
    if(cloud!==watchedCloud||profile!==watchedProfile||switchingProfile) return;
    let changed=false;
    for(const change of snapshot.docChanges()) {
      changed=applyRemoteRecord(change.doc.id,change.doc.data(),change.type==='removed')||changed;
    }
    if(changed) void trackWrite(()=>persist().then(emit)).catch(()=>{});
  },error=>{if(cloud===watchedCloud) setConnection({status:'error',label:'원격 연결 확인 필요',error:'공유 권한 또는 네트워크를 확인하세요. 기기 기록은 보존됩니다.',lastErrorCode:error.code});});
}
/** Load SDKs and prepare in-memory Auth BEFORE a user's Google-login click. */
export function prepareCloud() {
  if(!configured) return Promise.resolve({...cloudPreparation});
  if(preparedCloud&&cloudPreparation.ready) return Promise.resolve({...cloudPreparation});
  if(preparingCloud) return preparingCloud;
  cloudPreparation={configured:true,ready:false,status:'loading'};emit();
  preparingCloud=(async()=>{
    await initStore();
    const base=`https://www.gstatic.com/firebasejs/${firebaseSdkVersion}/`;
    const [appSDK,authSDK,firestore,storage]=await Promise.all([
      import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js'),
      remoteFilesEnabled?import(base+'firebase-storage.js'):Promise.resolve(null)
    ]);
    const app=appSDK.getApps().find(a=>a.name==='hanstrip')||appSDK.initializeApp(firebaseConfig,'hanstrip');
    if(app.options.projectId!==firebaseConfig.projectId) throw Error('다른 Firebase 프로젝트가 열려 있습니다. 페이지를 새로고침해 주세요.');
    let auth;
    try {
      // Avoid starting Auth's default IndexedDB persistence in browsers where
      // IndexedDB cannot open. Popup support remains available explicitly.
      auth=authSDK.initializeAuth(app,{persistence:authSDK.inMemoryPersistence,popupRedirectResolver:authSDK.browserPopupRedirectResolver});
    }catch(error){
      if(error.code!=='auth/already-initialized')throw error;
      auth=authSDK.getAuth(app);
    }
    await authSDK.setPersistence(auth,authSDK.inMemoryPersistence);
    preparedCloud={app,authSDK,auth,firestore,db:firestore.getFirestore(app),storage};
    cloudPreparation={configured:true,ready:true,status:'ready'};emit();
    return {...cloudPreparation};
  })().catch(error=>{
    preparedCloud=null;
    cloudPreparation={configured:true,ready:false,status:'error',error:error.message||'Google 연결 준비를 마치지 못했습니다.',errorCode:error.code||'cloud-prepare-failed'};
    emit();return {...cloudPreparation};
  }).finally(()=>{preparingCloud=null;});
  return preparingCloud;
}
function accessRequestError(identity,reason) {
  const error=storageFailure('access-request','여행 구성원 승인이 필요합니다. 아래 Google 계정과 UID를 관리자에게 알려주세요.');
  error.accessRequest={...identity};error.reason=reason;
  return error;
}
async function verifiedGoogleIdentity(authSDK,user,assertAttempt) {
  const result=await authSDK.getIdTokenResult(user);
  assertAttempt();
  const claims=result.claims||{};
  if(claims.email_verified!==true||claims.firebase?.sign_in_provider!=='google.com'
      ||typeof claims.email!=='string'||!claims.email||claims.email.includes('/')) {
    throw storageFailure('verified-google-required','이메일이 확인된 Google 계정으로 연결해 주세요.');
  }
  return {uid:user.uid,email:claims.email,displayName:typeof user.displayName==='string'?user.displayName:typeof claims.name==='string'?claims.name:''};
}
async function acceptMemberInvite(prepared,identity,assertAttempt) {
  const {firestore,db:firestoreDB}=prepared;
  const memberRef=firestore.doc(firestoreDB,'trips',tripId,'members',identity.uid);
  const inviteRef=firestore.doc(firestoreDB,'trips',tripId,'memberInvites',identity.email);
  return firestore.runTransaction(firestoreDB,async transaction=>{
    assertAttempt();
    const existing=await transaction.get(memberRef);
    assertAttempt();
    if(existing.exists()) {
      const member=existing.data();
      // An invitation cannot reactivate or replace an existing membership.
      if(member.active!==true||!['owner','editor','viewer'].includes(member.role)) {
        throw storageFailure('member-inactive','이 계정의 여행 접근 권한이 비활성화되어 있습니다. 관리자에게 확인해 주세요.');
      }
      return member;
    }
    const invitation=await transaction.get(inviteRef);
    assertAttempt();
    if(!invitation.exists())throw accessRequestError(identity,'invite-not-found');
    const invite=invitation.data();
    if(invite.active!==true||!['owner','editor','viewer'].includes(invite.role)
        ||typeof invite.displayName!=='string'||!invite.displayName.trim()) {
      throw accessRequestError(identity,'invite-not-active');
    }
    // Rules permit exactly these five fields. Email is the exact verified token
    // claim: no lowercasing, trimming, local PIN, or locally selected name.
    const member={active:true,role:invite.role,displayName:invite.displayName,email:identity.email,createdAt:firestore.serverTimestamp()};
    transaction.set(memberRef,member);
    return member;
  });
}
// Cancel authorization immediately without moving records; callers can finish
// saving the current profile before the asynchronous disconnect cleanup.
export function cancelPendingCloudConnection() {
  if(!connecting)return false;
  ++authEpoch;
  return true;
}
export function connectCloud() {
  if(connecting)return connecting;
  if(!configured)return Promise.reject(storageFailure('cloud-unconfigured','Firebase 프로젝트가 아직 연결되지 않았습니다. 현재 기기 저장을 이용하세요.'));
  if(cloudDeployment?.googleSignInEnabled===false)return Promise.reject(storageFailure('google-provider-pending','Google 로그인 제공업체 설정을 마친 뒤 연결할 수 있습니다. 현재 기기 기록은 유지됩니다.'));
  if(!preparedCloud||!cloudPreparation.ready) {
    void prepareCloud();
    return Promise.reject(storageFailure('cloud-not-ready','Google 연결을 준비하고 있습니다. 준비가 끝나면 연결 버튼을 다시 눌러주세요.'));
  }
  if(switchingProfile||activeWrites.size)return Promise.reject(storageFailure('cloud-busy','기록 저장이나 이름 전환이 끝난 뒤 Google 연결 버튼을 다시 눌러주세요.'));
  if(cloud&&connection.status==='signed-in')return Promise.resolve(getState());
  const prepared=preparedCloud,attempt=++authEpoch;
  let popup;
  try {
    // Intentionally before ANY await: Safari must receive the real user click.
    popup=prepared.authSDK.signInWithPopup(prepared.auth,new prepared.authSDK.GoogleAuthProvider());
  }catch(error){popup=Promise.reject(error);}
  connecting=finishCloudConnection(prepared,popup,attempt).finally(()=>{connecting=null;});
  setConnection({status:'connecting',label:'Google 계정 연결 중',uid:undefined,email:undefined,displayName:undefined,role:undefined,accessRequest:undefined,error:undefined,lastErrorCode:undefined});
  return connecting;
}
async function finishCloudConnection(prepared,popup,attempt) {
  const assertAttempt=()=>{if(attempt!==authEpoch)throw storageFailure('cloud-cancelled','로그인 요청이 취소되었습니다.');};
  const {authSDK,auth,firestore,db:firestoreDB,storage,app}=prepared;
  try {
    const {user}=await popup;
    assertAttempt();
    const identity=await verifiedGoogleIdentity(authSDK,user,assertAttempt);
    const member=await acceptMemberInvite(prepared,identity,assertAttempt);
    assertAttempt();
    const session={authSDK,auth,firestore,db:firestoreDB,storage,bucket:storage?storage.getStorage(app):null,user,unsubscribers:[]};
    await serializeProfileSwitch(async()=>{
      assertAttempt();
      // Keep the old profile/outbox intact while the popup is open. Once its
      // in-flight writes finish, detach old watchers without signing out the
      // new Google user that the popup has just authenticated.
      if(cloud){const old=cloud;cloud=null;for(const unsubscribe of old.unsubscribers)unsubscribe();}
      cloud=session;
      await loadProfile('cloud:'+firebaseConfig.projectId+':'+tripId+':'+user.uid,()=>attempt===authEpoch);
      assertAttempt();
      setConnection({status:'signed-in',label:'Firebase 연결됨',uid:user.uid,email:identity.email,
        displayName:typeof member.displayName==='string'&&member.displayName?member.displayName:identity.displayName,
        role:member.role,accessRequest:undefined,error:undefined,lastErrorCode:undefined});
    });
    assertAttempt();
    if(cloud!==session)throw Error('로그인 요청이 취소되었습니다.');
    session.unsubscribers.push(watchRecords(firestore.collection(firestoreDB,'trips',tripId,'members',user.uid,'records')));
    session.unsubscribers.push(watchRecords(firestore.collection(firestoreDB,'trips',tripId,'shared')));
    void flushOutbox();
    return getState();
  }catch(error){
    if(attempt!==authEpoch) {
      if(authSDK&&auth&&!cloud) await authSDK.signOut(auth).catch(()=>{});
      throw error;
    }
    await serializeProfileSwitch(async()=>{
      if(attempt!==authEpoch)return;
      await releaseCloudSession();
      if(authSDK&&auth) await authSDK.signOut(auth).catch(()=>{});
      await restoreDeviceProfile();
      const request=error.code==='access-request'?{...error.accessRequest}:undefined;
      setConnection({status:request?'access-request':'error',label:request?'여행 구성원 승인 대기':'연결하지 못함 · 기기 저장 사용',
        uid:undefined,email:undefined,displayName:undefined,role:undefined,accessRequest:request,
        error:error.message||'Firebase 연결에 실패했습니다.',lastErrorCode:error.code});
    });
    throw error;
  }
}
export async function disconnectCloud() {
  ++authEpoch;
  return serializeProfileSwitch(async()=>{
    await releaseCloudSession();
    await restoreDeviceProfile();
    connection=deviceConnection();connectionStatus=connection.status;emit();return getState();
  });
}
export async function syncNow() {if(!cloud) throw Error('로그인 후 동기화할 수 있습니다.');if(connection.status!=='signed-in') throw Error('연결을 다시 확인하려면 로그아웃 후 로그인하세요.');await flushOutbox();return getState();}

/** Explicit file actions; adding a local attachment never uploads it automatically. */
function fileSession() {
  if(!remoteFilesEnabled)throw storageFailure('storage-not-enabled','원격 파일 보관은 아직 연결하지 않았습니다. 현재 기기 보관과 기존 서류 링크를 이용해 주세요.');
  if(!cloud||connection.status!=='signed-in'||switchingProfile) throw Error('로그인 후 파일을 이용할 수 있습니다.');
  return {session:cloud,profile};
}
function assertFileSession(context) {
  if(cloud!==context.session||profile!==context.profile||connection.status!=='signed-in'||switchingProfile) throw Error('계정이 바뀌어 이전 파일 작업을 중단했습니다.');
}
export async function uploadAttachment(id) {
  const context=fileSession(),session=context.session;
  const file=attachments.find(x=>x.id===id);
  if(!file) throw Error('현재 기기에 파일이 없습니다.');
  const path=`trips/${tripId}/documents/${session.user.uid}/${key(id)}`;
  await session.storage.uploadBytes(session.storage.ref(session.bucket,path),file.blob,{contentType:file.blob.type});
  assertFileSession(context);
  const metadata={name:file.name,date:file.date,size:file.blob.size,contentType:file.blob.type,storagePath:path,ownerUid:session.user.uid,updatedAt:session.firestore.serverTimestamp()};
  await session.firestore.setDoc(session.firestore.doc(session.db,'trips',tripId,'members',session.user.uid,'files',id),metadata);
  assertFileSession(context);
  return {id,uploaded:true};
}
export async function getCloudAttachments() {
  if(!remoteFilesEnabled)throw storageFailure('storage-not-enabled','원격 파일 보관은 아직 연결하지 않았습니다. 현재 기기 보관과 기존 서류 링크를 이용해 주세요.');
  if(!cloud) return [];
  const context=fileSession(),session=context.session;
  const snapshot=await session.firestore.getDocs(session.firestore.collection(session.db,'trips',tripId,'members',session.user.uid,'files'));
  assertFileSession(context);
  return snapshot.docs.map(doc=>({id:doc.id,...doc.data()}));
}
export async function downloadAttachment(id) {
  const context=fileSession(),session=context.session;
  const snapshot=await session.firestore.getDocFromServer(session.firestore.doc(session.db,'trips',tripId,'members',session.user.uid,'files',key(id)));
  assertFileSession(context);
  if(!snapshot.exists()) throw Error('원격 파일을 찾지 못했습니다.');
  const metadata=snapshot.data();
  const blob=await session.storage.getBlob(session.storage.ref(session.bucket,metadata.storagePath),FILE_LIMIT);
  assertFileSession(context);
  return addAttachment({id,name:metadata.name,date:metadata.date,blob});
}

// Use the same authenticated app for explicitly requested notification actions.
export function getCloudApp() {
  if(!cloud||connection.status!=='signed-in'||!cloud.auth.currentUser)throw Error('저장 설정에서 등록된 여행 계정으로 먼저 연결하세요.');
  return cloud.auth.app;
}

