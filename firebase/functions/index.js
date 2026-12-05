'use strict';

// Server only. The deployed Functions service account supplies credentials.
// This source does not create a project, enable billing, or deploy anything.
const {createHash, randomUUID} = require('node:crypto');
const {initializeApp, getApps} = require('firebase-admin/app');
const {getFirestore, Timestamp, FieldValue} = require('firebase-admin/firestore');
const {getMessaging} = require('firebase-admin/messaging');
const {onCall, HttpsError} = require('firebase-functions/v2/https');
const {onSchedule} = require('firebase-functions/v2/scheduler');
const logger = require('firebase-functions/logger');

if (!getApps().length) initializeApp();
const db = getFirestore();
const REGION = 'asia-northeast3';
const TRIP_ID = 'nz-south-island-2026';
const APP_ORIGIN = 'https://sangho1978.github.io';
const APP_URL = `${APP_ORIGIN}/naju17/guide/`;
const ZONES = new Set(['Asia/Seoul', 'Asia/Shanghai', 'Pacific/Auckland']);
const LEADS = new Set([10, 30, 60, 120]);
const MAX_EVENTS = 200;
const MAX_DEVICES = 5;
const MAX_ATTEMPTS = 3;
const EXPIRY_MS = 10 * 60 * 1000;
const LEASE_MS = 3 * 60 * 1000;
const CALL_OPTIONS = {region: REGION, timeoutSeconds: 30, maxInstances: 3, cors: [APP_ORIGIN]};
const INVALID_TOKEN_CODES = new Set([
  'messaging/registration-token-not-registered', 'messaging/invalid-registration-token'
]);
const RETRY_CODES = new Set([
  'messaging/server-unavailable', 'messaging/internal-error',
  'messaging/quota-exceeded', 'messaging/message-rate-exceeded',
  'messaging/device-message-rate-exceeded'
]);
const ts = value => Timestamp.fromMillis(value);
const ms = value => value && typeof value.toMillis === 'function' ? value.toMillis() : 0;
const iso = value => ms(value) ? new Date(ms(value)).toISOString() : null;
const hash = value => createHash('sha256').update(value).digest('hex');
const memberRef = uid => db.doc(`trips/${TRIP_ID}/members/${uid}`);
const settingsRef = uid => memberRef(uid).collection('reminderSettings').doc('main');
const devicesRef = uid => memberRef(uid).collection('pushDevices');
const tokenOwnerRef = key => db.doc(`pushTokenOwners/${key}`);

function invalid(message) { throw new HttpsError('invalid-argument', message); }
function object(value, keys) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) invalid('잘못된 요청입니다.');
  if (Object.keys(value).some(key => !keys.includes(key))) invalid('허용되지 않은 항목이 있습니다.');
  return value;
}
function text(value, max, name, optional = false) {
  if (optional && value === undefined) return '';
  if (typeof value !== 'string' || !value.trim() || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) {
    invalid(`${name} 형식이 잘못되었습니다.`);
  }
  return value.trim();
}
function principal(request, keys) {
  if (!request.auth || typeof request.auth.uid !== 'string' || !/^[^/]{1,128}$/.test(request.auth.uid)) {
    throw new HttpsError('unauthenticated', '먼저 여행 구성원 계정으로 로그인해 주세요.');
  }
  object(request.data, ['tripId', ...keys]);
  if (request.data.tripId !== TRIP_ID) throw new HttpsError('permission-denied', '허용되지 않은 여행입니다.');
  return request.auth.uid;
}
function active(snapshot) {
  const value = snapshot.exists ? snapshot.data() : {};
  return value.active === true && ['owner', 'editor', 'viewer'].includes(value.role);
}
function requireMember(snapshot) {
  if (!active(snapshot)) throw new HttpsError('permission-denied', '활성 여행 구성원만 사용할 수 있습니다.');
}
function ownerMatches(snapshot, uid, devicePath) {
  const value = snapshot.exists ? snapshot.data() : {};
  return value.uid === uid && value.tripId === TRIP_ID && value.devicePath === devicePath;
}
function localParts(instant, timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(new Date(instant));
  const p = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return {date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}`};
}
function validateSettings(data) {
  if (typeof data.enabled !== 'boolean') invalid('알림 사용 여부가 필요합니다.');
  const leadMinutes = data.leadMinutes === undefined ? 30 : data.leadMinutes;
  const atStart = data.atStart === undefined ? true : data.atStart;
  if (!LEADS.has(leadMinutes) || typeof atStart !== 'boolean') invalid('알림 시간 설정이 잘못되었습니다.');
  const input = data.events === undefined ? [] : data.events;
  if (!Array.isArray(input) || input.length > MAX_EVENTS) invalid('선택 일정은 최대 200개입니다.');
  const ids = new Set();
  const events = input.map(inputEvent => {
    object(inputEvent, ['id', 'title', 'dayId', 'startsAt', 'timeZone', 'dayIndex', 'isSuggested']);
    const id = text(inputEvent.id, 120, '일정 ID');
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_.:-]*$/.test(id) || ids.has(id)) invalid('일정 ID는 고유해야 합니다.');
    ids.add(id);
    const title = text(inputEvent.title, 160, '일정 이름');
    const dayId = text(inputEvent.dayId, 10, '일정 날짜');
    const timeZone = inputEvent.timeZone;
    const startsAt = text(inputEvent.startsAt, 24, '시작 시각');
    if (!ZONES.has(timeZone) || !/^\d{4}-\d{2}-\d{2}$/.test(dayId)
        || dayId < '2026-12-01' || dayId > '2027-01-01'
        || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(startsAt)) {
      invalid('여행 기간의 현지 날짜와 UTC 시작 시각을 입력해 주세요.');
    }
    const instant = Date.parse(startsAt);
    if (!Number.isFinite(instant) || new Date(instant).toISOString().slice(0, 19) !== startsAt.slice(0, 19)
        || localParts(instant, timeZone).date !== dayId) {
      invalid('현지 날짜, 시간대와 UTC 시작 시각이 일치하지 않습니다.');
    }
    let dayIndex = inputEvent.dayIndex;
    if (dayIndex === undefined) {
      dayIndex = Math.max(1, Math.min(19, Math.floor((Date.parse(dayId) - Date.UTC(2026, 11, 13)) / 86400000) + 1));
    }
    if (!Number.isInteger(dayIndex) || dayIndex < 1 || dayIndex > 19) invalid('여행 날짜 번호가 잘못되었습니다.');
    if (inputEvent.isSuggested !== undefined && typeof inputEvent.isSuggested !== 'boolean') invalid('계획 구분이 잘못되었습니다.');
    return {id, title, dayId, startsAt: new Date(instant).toISOString(), timeZone, dayIndex,
      isSuggested: inputEvent.isSuggested === true};
  }).sort((a, b) => a.id.localeCompare(b.id));
  return {enabled: data.enabled, leadMinutes, atStart, events};
}
function buildSchedule(settings, now) {
  const deliveries = [];
  let skippedPast = 0;
  if (settings.enabled) for (const event of settings.events) {
    for (const offsetMinutes of settings.atStart ? [settings.leadMinutes, 0] : [settings.leadMinutes]) {
      const fireAt = Date.parse(event.startsAt) - offsetMinutes * 60000;
      if (fireAt < now) { skippedPast += 1; continue; }
      deliveries.push({event, offsetMinutes, fireAt});
    }
  }
  deliveries.sort((a, b) => a.fireAt - b.fireAt);
  return {deliveries, skippedPast, nextFireAt: deliveries.length ? new Date(deliveries[0].fireAt).toISOString() : null};
}

exports.registerPushDevice = onCall(CALL_OPTIONS, async request => {
  const uid = principal(request, ['token', 'deviceId', 'platform', 'label']);
  const token = text(request.data.token, 4096, '알림 토큰');
  if (token.length < 20 || /\s/.test(token)) invalid('알림 토큰 형식이 잘못되었습니다.');
  const deviceId = text(request.data.deviceId, 100, '기기 ID');
  if (!/^[a-zA-Z0-9_-]{8,100}$/.test(deviceId)) invalid('기기 ID 형식이 잘못되었습니다.');
  const platform = text(request.data.platform === undefined ? 'web' : request.data.platform, 40, '기기 종류');
  const label = text(request.data.label, 80, '기기 이름', true);
  const deviceKey = hash(token);
  const ref = devicesRef(uid).doc(deviceKey);
  await db.runTransaction(async tx => {
    const membership = await tx.get(memberRef(uid));
    requireMember(membership);
    const owner = await tx.get(tokenOwnerRef(deviceKey));
    if (owner.exists && !ownerMatches(owner, uid, ref.path)) {
      throw new HttpsError('failed-precondition', '이 기기는 다른 계정에 등록되어 있습니다. 이전 계정에서 알림을 해제해 주세요.');
    }
    const enabled = await tx.get(devicesRef(uid).where('enabled', '==', true).limit(MAX_DEVICES + 1));
    const replaced = enabled.docs.filter(doc => doc.id !== deviceKey && doc.data().deviceId === deviceId);
    const remaining = enabled.docs.filter(doc => doc.id !== deviceKey && doc.data().deviceId !== deviceId);
    if (remaining.length >= MAX_DEVICES) throw new HttpsError('resource-exhausted', '알림 기기는 최대 5대입니다. 기존 기기를 해제해 주세요.');
    const oldOwners = replaced.length ? await tx.getAll(...replaced.map(doc => tokenOwnerRef(doc.id))) : [];
    replaced.forEach((doc, index) => {
      tx.update(doc.ref, {enabled: false, token: FieldValue.delete(), disabledReason: 'rotated', updatedAt: FieldValue.serverTimestamp()});
      if (ownerMatches(oldOwners[index], uid, doc.ref.path)) tx.delete(oldOwners[index].ref);
    });
    tx.set(ref, {deviceId, platform, label, token, enabled: true, lastSeenAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp()});
    tx.set(tokenOwnerRef(deviceKey), {uid, tripId: TRIP_ID, devicePath: ref.path, updatedAt: FieldValue.serverTimestamp()});
  });
  return {deviceKey, enabled: true};
});

exports.unregisterPushDevice = onCall(CALL_OPTIONS, async request => {
  const uid = principal(request, ['deviceKey']);
  const key = text(request.data.deviceKey, 64, '기기 키');
  if (!/^[a-f0-9]{64}$/.test(key)) invalid('기기 키 형식이 잘못되었습니다.');
  const ref = devicesRef(uid).doc(key);
  await db.runTransaction(async tx => {
    const [membership, device, owner] = await tx.getAll(memberRef(uid), ref, tokenOwnerRef(key));
    requireMember(membership);
    if (device.exists) tx.update(ref, {enabled: false, token: FieldValue.delete(), disabledReason: 'user', updatedAt: FieldValue.serverTimestamp()});
    if (ownerMatches(owner, uid, ref.path)) tx.delete(owner.ref);
  });
  return {deviceKey: key, disabled: true};
});

exports.saveReminderSettings = onCall(CALL_OPTIONS, async request => {
  const uid = principal(request, ['enabled', 'leadMinutes', 'atStart', 'events']);
  const settings = validateSettings(request.data);
  const fingerprint = hash(JSON.stringify(settings));
  const now = Date.now();
  const schedule = buildSchedule(settings, now);
  const revision = await db.runTransaction(async tx => {
    const [membership, current] = await tx.getAll(memberRef(uid), settingsRef(uid));
    requireMember(membership);
    const old = current.exists ? current.data() : {};
    if (old.fingerprint === fingerprint) return old.revision;
    // Bound write amplification from repeated UI clicks or an abusive member.
    // Turning reminders off always takes effect immediately.
    if (settings.enabled && ms(old.updatedAt) > now - 5000) throw new HttpsError('resource-exhausted', '설정을 저장한 뒤 5초 후 다시 변경해 주세요.');
    const revision = Number.isSafeInteger(old.revision) ? old.revision + 1 : 1;
    tx.set(settingsRef(uid), {...settings, fingerprint, revision, updatedAt: FieldValue.serverTimestamp()});
    for (const item of schedule.deliveries) {
      const id = hash(`${uid}|${revision}|${item.event.id}|${item.offsetMinutes}`);
      const ref = memberRef(uid).collection('reminderDeliveries').doc(id);
      tx.create(ref, {tripId: TRIP_ID, ownerUid: uid, revision, ...item,
        fireAt: ts(item.fireAt), dueAt: ts(item.fireAt), expiresAt: ts(item.fireAt + EXPIRY_MS),
        status: 'queued', attempts: 0, sentDeviceKeys: [], createdAt: ts(now), updatedAt: ts(now)});
    }
    return revision;
  });
  return {enabled: settings.enabled, leadMinutes: settings.leadMinutes, atStart: settings.atStart,
    revision, eventCount: settings.events.length, scheduledCount: schedule.deliveries.length,
    skippedPast: schedule.skippedPast, nextFireAt: schedule.nextFireAt, serverNow: new Date(now).toISOString()};
});

exports.getReminderSettings = onCall(CALL_OPTIONS, async request => {
  const uid = principal(request, []);
  requireMember(await memberRef(uid).get());
  const [saved, devices] = await Promise.all([
    settingsRef(uid).get(), devicesRef(uid).where('enabled', '==', true).limit(MAX_DEVICES).get()
  ]);
  const value = saved.exists ? saved.data() : {enabled: false, leadMinutes: 30, atStart: true, events: [], revision: 0};
  return {enabled: value.enabled === true, leadMinutes: value.leadMinutes, atStart: value.atStart,
    events: value.events, revision: value.revision, updatedAt: iso(value.updatedAt),
    devices: devices.docs.map(doc => ({deviceKey: doc.id, deviceId: doc.data().deviceId,
      platform: doc.data().platform, label: doc.data().label, enabled: true, lastSeenAt: iso(doc.data().lastSeenAt)}))};
});

function deliveryUid(ref) {
  const parts = ref.path.split('/');
  return parts.length === 6 && parts[0] === 'trips' && parts[1] === TRIP_ID
    && parts[2] === 'members' && parts[4] === 'reminderDeliveries' ? parts[3] : null;
}
async function claimDelivery(ref, now) {
  const uid = deliveryUid(ref);
  if (!uid) return null;
  return db.runTransaction(async tx => {
    const [snapshot, membership, settings] = await tx.getAll(ref, memberRef(uid), settingsRef(uid));
    if (!snapshot.exists) return null;
    const job = snapshot.data();
    if (job.status !== 'queued' || ms(job.dueAt) > now) return null;
    const current = settings.exists ? settings.data() : {};
    let stopped = null;
    if (!active(membership) || current.enabled !== true || job.revision !== current.revision
        || job.ownerUid !== uid || job.tripId !== TRIP_ID) stopped = 'cancelled';
    else if (ms(job.expiresAt) <= now) stopped = 'expired';
    else if (job.attempts >= MAX_ATTEMPTS) stopped = 'failed';
    if (stopped) { tx.update(ref, {status: stopped, updatedAt: ts(now)}); return null; }
    const claimId = randomUUID();
    tx.update(ref, {status: 'sending', claimId, leaseUntil: ts(now + LEASE_MS), attempts: job.attempts + 1, updatedAt: ts(now)});
    return {...job, uid, claimId, attempts: job.attempts + 1};
  });
}
async function finishDelivery(ref, claimId, changes) {
  await db.runTransaction(async tx => {
    const snapshot = await tx.get(ref);
    if (snapshot.exists && snapshot.data().status === 'sending' && snapshot.data().claimId === claimId) {
      tx.update(ref, {...changes, updatedAt: FieldValue.serverTimestamp()});
    }
  });
}
async function disableInvalidDevice(uid, device) {
  await db.runTransaction(async tx => {
    const [current, owner] = await tx.getAll(device.ref, tokenOwnerRef(device.id));
    // A token refreshed while this request was in flight must not be removed.
    if (current.exists && current.data().token === device.data().token) {
      tx.update(device.ref, {enabled: false, token: FieldValue.delete(), disabledReason: 'invalid-token', updatedAt: FieldValue.serverTimestamp()});
      if (ownerMatches(owner, uid, device.ref.path)) tx.delete(owner.ref);
    }
  });
}
function payloadFor(ref, job, tokens, now) {
  const event = job.event;
  const link = `${APP_URL}#day/${event.dayIndex}`;
  const timing = job.offsetMinutes === 0 ? '시작 시각' : `${job.offsetMinutes}분 전`;
  const local = localParts(Date.parse(event.startsAt), event.timeZone);
  const body = `${event.isSuggested ? '[권장 일정] ' : ''}${event.title} · ${local.date} ${local.time}`;
  return {tokens, notification: {title: `hansTrip · ${timing}`, body},
    data: {deliveryId: ref.id, tripId: TRIP_ID, eventId: event.id, dayId: event.dayId, dayIndex: String(event.dayIndex),
      startsAt: event.startsAt, timeZone: event.timeZone, offsetMinutes: String(job.offsetMinutes),
      isSuggested: String(event.isSuggested), url: link},
    webpush: {headers: {TTL: String(Math.max(0, Math.floor((ms(job.expiresAt) - now) / 1000))), Urgency: 'high'},
      notification: {tag: `hanstrip-${ref.id}`, renotify: false}, fcmOptions: {link}}};
}
async function deliver(ref, now) {
  const job = await claimDelivery(ref, now);
  if (!job) return;
  let dispatchStarted = false;
  try {
    // Recheck consent and membership immediately before choosing recipient tokens.
    const [membership, settings, available] = await Promise.all([
      memberRef(job.uid).get(), settingsRef(job.uid).get(),
      devicesRef(job.uid).where('enabled', '==', true).limit(MAX_DEVICES).get()
    ]);
    if (!active(membership) || !settings.exists || settings.data().enabled !== true || settings.data().revision !== job.revision) {
      await finishDelivery(ref, job.claimId, {status: 'cancelled'}); return;
    }
    const candidates = available.docs.filter(doc => typeof doc.data().token === 'string'
      && !(job.sentDeviceKeys || []).includes(doc.id)
      && (!Array.isArray(job.pendingDeviceKeys) || job.pendingDeviceKeys.includes(doc.id)));
    const owners = candidates.length ? await db.getAll(...candidates.map(doc => tokenOwnerRef(doc.id))) : [];
    const devices = candidates.filter((doc, i) => ownerMatches(owners[i], job.uid, doc.ref.path));
    if (!devices.length) {
      await finishDelivery(ref, job.claimId, {status: job.sentDeviceKeys.length ? 'sent' : 'no-devices'}); return;
    }
    if (Date.now() >= ms(job.expiresAt)) { await finishDelivery(ref, job.claimId, {status: 'expired'}); return; }
    dispatchStarted = true;
    const response = await getMessaging().sendEachForMulticast(payloadFor(ref, job, devices.map(doc => doc.data().token), Date.now()));
    const sent = [...job.sentDeviceKeys];
    const retry = [];
    const invalidDevices = [];
    const errors = [];
    response.responses.forEach((result, index) => {
      if (result.success) sent.push(devices[index].id);
      else {
        const code = result.error && result.error.code || 'messaging/unknown-error';
        errors.push(code);
        if (INVALID_TOKEN_CODES.has(code)) invalidDevices.push(devices[index]);
        else if (RETRY_CODES.has(code)) retry.push(devices[index].id);
      }
    });
    const retryAt = Date.now() + 60000 * 2 ** (job.attempts - 1);
    const canRetry = retry.length > 0 && job.attempts < MAX_ATTEMPTS && retryAt < ms(job.expiresAt);
    // Commit the send result before any optional token maintenance can fail.
    await finishDelivery(ref, job.claimId, {
      status: canRetry ? 'queued' : (sent.length ? 'sent' : 'failed'),
      sentDeviceKeys: [...new Set(sent)], pendingDeviceKeys: canRetry ? retry : [],
      dueAt: ts(retryAt), lastErrors: [...new Set(errors)], acceptedAt: sent.length ? ts(Date.now()) : null
    });
    await Promise.all(invalidDevices.map(device => disableInvalidDevice(job.uid, device)));
  } catch (error) {
    // An interrupted/ambiguous FCM request is NOT replayed: it may have succeeded.
    // Explicit per-device failures above are the only post-send retries.
    const retryAt = Date.now() + 60000;
    const canRetry = !dispatchStarted && job.attempts < MAX_ATTEMPTS && retryAt < ms(job.expiresAt);
    await finishDelivery(ref, job.claimId, {
      status: canRetry ? 'queued' : (dispatchStarted ? 'unknown' : 'failed'), dueAt: ts(retryAt),
      lastErrors: [typeof error.code === 'string' ? error.code.slice(0, 100) : 'delivery-error']
    }).catch(() => {}); // Lease expiry marks an uncommitted result unknown without resending.
    logger.warn('Reminder attempt did not complete', {deliveryId: ref.id, stage: dispatchStarted ? 'send-or-commit' : 'prepare'});
  }
}

exports.deliverTripReminders = onSchedule({
  region: REGION, schedule: '* * * * *', timeZone: 'UTC', retryCount: 0,
  timeoutSeconds: 90, maxInstances: 1, concurrency: 1, memory: '256MiB'
}, async () => {
  const now = Date.now();
  const collection = db.collectionGroup('reminderDeliveries');
  // A crashed send cannot be distinguished from an accepted send. Never blindly
  // replay it; preserve an honest unknown state for server-side inspection.
  const abandoned = await collection.where('status', '==', 'sending').where('leaseUntil', '<=', ts(now))
    .orderBy('leaseUntil').limit(100).get();
  await Promise.all(abandoned.docs.map(doc => db.runTransaction(async tx => {
    const fresh = await tx.get(doc.ref);
    if (fresh.exists && fresh.data().status === 'sending' && ms(fresh.data().leaseUntil) <= now) {
      tx.update(doc.ref, {status: 'unknown', lastErrors: ['interrupted-send'], updatedAt: ts(now)});
    }
  })));
  const queued = await collection.where('status', '==', 'queued').where('dueAt', '<=', ts(now))
    .orderBy('dueAt').limit(100).get();
  // Bounded concurrency keeps one member's device failure from blocking others.
  for (let start = 0; start < queued.docs.length; start += 5) {
    const outcomes = await Promise.allSettled(queued.docs.slice(start, start + 5).map(doc => deliver(doc.ref, now)));
    if (outcomes.some(outcome => outcome.status === 'rejected')) logger.warn('A reminder claim could not be processed');
  }
});
