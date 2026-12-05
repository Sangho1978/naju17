// A device-local UI lock, not authorization for Firebase or any network service.
// Only salted verifiers and small account/session records persist in this browser.
// A person who controls browser storage can change these records.

const NAMES = new Set(['한상호', '정형모', '류준호']);
const PREFIX = 'hanstrip-device-auth-v1:';
const ACCOUNT_PREFIX = PREFIX + 'account:';
const SESSION_KEY = PREFIX + 'session';
const LOGOUT_KEY = PREFIX + 'logout';
const ITERATIONS = 600000;
const SESSION_LIFETIME = 30 * 24 * 60 * 60 * 1000;
const FAILURE_LIMIT = 5;
const COOLDOWN = 60000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const listeners = new Set();
let initialized = false;
let currentSession = null;
let operationEpoch = 0;
let expiryTimer = null;

function authError(code, message, extra = {}) {
  return Object.assign(new Error(message), {name: 'DeviceAuthError', code}, extra);
}
function invalidCredentials() {
  return authError('invalid-credentials', '이름과 PIN을 확인해 주세요.');
}
function storageError() {
  return authError('storage-unavailable', '이 브라우저에 기기 계정이나 로그인 상태를 저장할 수 없습니다. 저장 공간과 브라우저 설정을 확인해 주세요.');
}
function cancelled() {
  return authError('cancelled', '로그인 요청이 변경되었습니다. 현재 계정을 다시 확인해 주세요.');
}
function normalizeName(value) {
  if (typeof value !== 'string' || value.length > 80) return null;
  const name = value.normalize('NFC').replace(/\s+/gu, '');
  return NAMES.has(name) ? name : null;
}
function isPin(value) { return typeof value === 'string' && /^[0-9]{4}$/.test(value); }
function rememberValue(value) {
  if (value === undefined) return false;
  if (typeof value !== 'boolean') throw invalidCredentials();
  return value;
}
function storage(kind) {
  try {
    const target = globalThis[kind];
    if (!target || typeof target.getItem !== 'function' || typeof target.setItem !== 'function'
        || typeof target.removeItem !== 'function') throw storageError();
    return target;
  } catch { throw storageError(); }
}
function read(kind, key) {
  try { return storage(kind).getItem(key); } catch { throw storageError(); }
}
function write(kind, key, value) {
  try {
    const target = storage(kind);
    target.setItem(key, value);
    if (target.getItem(key) !== value) throw storageError();
  } catch { throw storageError(); }
}
function remove(kind, key) {
  try {
    const target = storage(kind);
    target.removeItem(key);
    if (target.getItem(key) !== null) throw storageError();
  } catch { throw storageError(); }
}
function cryptoProvider() {
  const provider = globalThis.crypto;
  if (!provider?.subtle || typeof provider.getRandomValues !== 'function') {
    throw authError('crypto-unavailable', '이 브라우저에서 기기 PIN을 안전하게 등록할 수 없습니다. HTTPS 주소에서 지원되는 브라우저로 열어주세요.');
  }
  return provider;
}
function randomId() {
  const provider = cryptoProvider();
  if (typeof provider.randomUUID === 'function') return provider.randomUUID();
  const bytes = provider.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = toHex(bytes);
  return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}
function toHex(bytes) { return Array.from(bytes, value => value.toString(16).padStart(2, '0')).join(''); }
function fromHex(value) { return Uint8Array.from(value.match(/../g), part => parseInt(part, 16)); }
function accountKey(name) { return ACCOUNT_PREFIX + encodeURIComponent(name); }
function readAccount(name) {
  const raw = read('localStorage', accountKey(name));
  if (raw === null) return null;
  try {
    const account = JSON.parse(raw);
    if (!account || account.version !== 1 || account.name !== name || !UUID.test(account.id)
        || account.algorithm !== 'PBKDF2-SHA256' || !/^[0-9a-f]{32}$/.test(account.salt)
        || !/^[0-9a-f]{64}$/.test(account.verifier) || !Number.isInteger(account.iterations)
        || account.iterations < ITERATIONS || account.iterations > 2000000
        || !Number.isFinite(account.createdAt) || account.createdAt <= 0
        || !Number.isFinite(account.lastUsedAt) || account.lastUsedAt < 0
        || !Number.isInteger(account.failedAttempts) || account.failedAttempts < 0 || account.failedAttempts > FAILURE_LIMIT
        || !Number.isFinite(account.lockedUntil) || account.lockedUntil < 0) throw new Error();
    return account;
  } catch {
    // Preserve malformed account data instead of overwriting a prior verifier.
    throw authError('storage-corrupt', '저장된 기기 계정 정보를 읽을 수 없습니다. 이 브라우저의 계정 저장 상태를 확인해 주세요.');
  }
}
function writeAccount(account) {
  write('localStorage', accountKey(account.name), JSON.stringify(account));
}
function logoutRevision() { return read('localStorage', LOGOUT_KEY) || ''; }
function publicSession(session = currentSession) {
  return session ? {id: session.id, name: session.name, expiresAt: session.expiresAt, remember: session.remember} : null;
}
function emit() {
  for (const listener of listeners) {
    try { listener(publicSession()); } catch { /* Observers cannot change auth completion. */ }
  }
}
function discardMatchingSession(kind, session) {
  try {
    const raw = read(kind, SESSION_KEY);
    if (raw && JSON.parse(raw).nonce === session.nonce) remove(kind, SESSION_KEY);
  } catch { /* Expiry still clears in-memory access if storage became unavailable. */ }
}
function scheduleExpiry() {
  if (expiryTimer !== null) globalThis.clearTimeout(expiryTimer);
  expiryTimer = null;
  if (!currentSession) return;
  expiryTimer = globalThis.setTimeout(() => {
    expiryTimer = null;
    if (currentSession && currentSession.expiresAt <= Date.now()) expireSession();
    else scheduleExpiry();
  }, Math.max(0, Math.min(currentSession.expiresAt - Date.now(), 2147483647)));
}
function setSession(session) {
  const changed = currentSession?.nonce !== session?.nonce;
  currentSession = session;
  scheduleExpiry();
  if (changed) emit();
}
function expireSession() {
  const old = currentSession;
  operationEpoch += 1;
  if (old) discardMatchingSession(old.remember ? 'localStorage' : 'sessionStorage', old);
  setSession(null);
}
function readSession(kind, remember, revision) {
  let raw;
  try { raw = read(kind, SESSION_KEY); } catch { return null; }
  if (!raw) return null;
  let session;
  try {
    session = JSON.parse(raw);
    if (!session || session.version !== 1 || !UUID.test(session.id) || !UUID.test(session.nonce)
        || !NAMES.has(session.name) || session.remember !== remember || session.logoutRevision !== revision
        || !Number.isFinite(session.issuedAt) || !Number.isFinite(session.expiresAt)
        || session.expiresAt <= Date.now() || session.issuedAt > Date.now() + 60000
        || session.expiresAt - session.issuedAt !== SESSION_LIFETIME) throw new Error();
    const account = readAccount(session.name);
    if (!account || account.id !== session.id) throw new Error();
    return session;
  } catch {
    // Clear the rejected session only; never erase an account or someone else's new session.
    try { if (read(kind, SESSION_KEY) === raw) remove(kind, SESSION_KEY); } catch {}
    return null;
  }
}
function restoreSession() {
  try {
    const revision = logoutRevision();
    // A tab-scoped login takes precedence over a remembered login from another tab.
    const session = readSession('sessionStorage', false, revision) || readSession('localStorage', true, revision);
    setSession(session);
  } catch { setSession(null); }
}
function ensureInitialized() {
  if (initialized) return;
  initialized = true;
  globalThis.addEventListener?.('storage', event => {
    if (event.key !== null && event.key !== SESSION_KEY && event.key !== LOGOUT_KEY
        && !event.key?.startsWith(ACCOUNT_PREFIX)) return;
    // Logout markers also invalidate tab sessions and in-flight derivations.
    operationEpoch += 1;
    restoreSession();
  });
  restoreSession();
}
function beginOperation() {
  ensureInitialized();
  return {epoch: ++operationEpoch, logoutRevision: logoutRevision()};
}
function assertCurrent(operation) {
  if (operation.epoch !== operationEpoch || operation.logoutRevision !== logoutRevision()) throw cancelled();
}
function assertWritableStorage() {
  // Check before spending time deriving a verifier. Silent/nonpersistent writes fail too.
  const probe = PREFIX + 'probe:' + randomId();
  for (const kind of ['localStorage', 'sessionStorage']) {
    write(kind, probe, '1');
    remove(kind, probe);
  }
}
async function deriveVerifier(pin, salt, iterations) {
  const provider = cryptoProvider();
  const input = new TextEncoder().encode(pin);
  let key;
  try { key = await provider.subtle.importKey('raw', input, 'PBKDF2', false, ['deriveBits']); }
  finally { input.fill(0); }
  const bits = await provider.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: fromHex(salt), iterations}, key, 256);
  return toHex(new Uint8Array(bits));
}
function equalVerifier(a, b) {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index += 1) difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return difference === 0;
}
function checkCooldown(account, now) {
  if (account.lockedUntil > now) {
    throw authError('rate-limited', '입력 내용을 확인한 뒤 잠시 후 다시 시도해 주세요.', {retryAt: account.lockedUntil});
  }
}
function effectiveFailures(account, now) {
  return account.lockedUntil && account.lockedUntil <= now ? 0 : account.failedAttempts;
}
function commitSession(account, remember, operation) {
  assertCurrent(operation);
  const now = Date.now();
  const session = {version: 1, id: account.id, name: account.name, issuedAt: now,
    expiresAt: now + SESSION_LIFETIME, remember, nonce: randomId(), logoutRevision: operation.logoutRevision};
  const target = remember ? 'localStorage' : 'sessionStorage';
  const other = remember ? 'sessionStorage' : 'localStorage';
  const oldTarget = read(target, SESSION_KEY);
  const oldOther = read(other, SESSION_KEY);
  try {
    write(target, SESSION_KEY, JSON.stringify(session));
    remove(other, SESSION_KEY);
    assertCurrent(operation);
  } catch (error) {
    // Roll back only our own attempted session; keep any newer cross-tab login.
    try {
      const raw = read(target, SESSION_KEY);
      if (raw && JSON.parse(raw).nonce === session.nonce) {
        if (oldTarget === null) remove(target, SESSION_KEY); else write(target, SESSION_KEY, oldTarget);
      }
      if (read(other, SESSION_KEY) === null && oldOther !== null) write(other, SESSION_KEY, oldOther);
    } catch {}
    throw error;
  }
  setSession(session);
  assertCurrent(operation);
  return publicSession(session);
}

export async function initDeviceAuth() {
  ensureInitialized();
  return getDeviceSession();
}

export function getDeviceSession() {
  if (currentSession && currentSession.expiresAt <= Date.now()) expireSession();
  return publicSession();
}

export function findDeviceAccount(value) {
  const name = normalizeName(value);
  if (!name) return null;
  const account = readAccount(name);
  if (!account) return null;
  const now = Date.now();
  return {id: account.id, name, createdAt: account.createdAt,
    lockedUntil: account.lockedUntil > now ? account.lockedUntil : 0,
    attemptsRemaining: Math.max(0, FAILURE_LIMIT - effectiveFailures(account, now))};
}

export async function registerDeviceAccount({name: inputName, pin, confirmation, remember: inputRemember} = {}) {
  const operation = beginOperation();
  const name = normalizeName(inputName);
  const remember = rememberValue(inputRemember);
  if (!name || !isPin(pin) || !isPin(confirmation) || pin !== confirmation) throw invalidCredentials();
  if (readAccount(name)) throw authError('account-exists', '이 기기에 이미 등록된 이름입니다. PIN으로 로그인해 주세요.');
  assertWritableStorage();
  const salt = toHex(cryptoProvider().getRandomValues(new Uint8Array(16)));
  const verifier = await deriveVerifier(pin, salt, ITERATIONS);
  assertCurrent(operation);
  // A registration in another tab must never replace a completed account.
  if (readAccount(name)) throw authError('account-exists', '이 기기에 이미 등록된 이름입니다. PIN으로 로그인해 주세요.');
  const now = Date.now();
  const account = {version: 1, id: randomId(), name, algorithm: 'PBKDF2-SHA256',
    iterations: ITERATIONS, salt, verifier, createdAt: now, lastUsedAt: now, failedAttempts: 0, lockedUntil: 0};
  writeAccount(account);
  try { return commitSession(account, remember, operation); }
  catch (error) {
    // The verifier may already be durable. Do not delete a credential another tab could use.
    error.accountRegistered = true;
    throw error;
  }
}

export async function signInDeviceAccount({name: inputName, pin, remember: inputRemember} = {}) {
  const operation = beginOperation();
  const name = normalizeName(inputName);
  const remember = rememberValue(inputRemember);
  if (!name || !isPin(pin)) throw invalidCredentials();
  const original = readAccount(name);
  if (!original) throw invalidCredentials();
  checkCooldown(original, Date.now());
  assertWritableStorage();
  const verifier = await deriveVerifier(pin, original.salt, original.iterations);
  assertCurrent(operation);
  const account = readAccount(name);
  if (!account || account.id !== original.id || account.salt !== original.salt || account.verifier !== original.verifier) throw cancelled();
  const now = Date.now();
  checkCooldown(account, now);
  if (!equalVerifier(verifier, account.verifier)) {
    const failedAttempts = Math.min(FAILURE_LIMIT, effectiveFailures(account, now) + 1);
    const lockedUntil = failedAttempts >= FAILURE_LIMIT ? now + COOLDOWN : 0;
    writeAccount({...account, failedAttempts, lockedUntil});
    if (lockedUntil) checkCooldown({lockedUntil}, now);
    throw invalidCredentials();
  }
  writeAccount({...account, failedAttempts: 0, lockedUntil: 0, lastUsedAt: now});
  return commitSession(account, remember, operation);
}

export function signOutDeviceAccount() {
  ensureInitialized();
  operationEpoch += 1;
  setSession(null);
  let failed = false;
  // This marker invalidates sessionStorage logins in other tabs as well.
  // It is an event revision, not a secret or an authentication credential.
  const marker = `${Date.now()}:${operationEpoch}:${Math.random().toString(36).slice(2)}`;
  try { write('localStorage', LOGOUT_KEY, marker); } catch { failed = true; }
  for (const kind of ['localStorage', 'sessionStorage']) {
    try { remove(kind, SESSION_KEY); } catch { failed = true; }
  }
  if (failed) throw storageError();
  return null;
}

export function onDeviceAuthChange(listener) {
  if (typeof listener !== 'function') throw new TypeError('listener must be a function');
  listeners.add(listener);
  return () => listeners.delete(listener);
}
