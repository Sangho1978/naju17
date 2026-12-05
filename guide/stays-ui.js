/**
 * Chronological stay views. This module only renders existing trip records.
 * Selection events keep using app.js's delegated [data-camp-group] handler.
 */

const ACCOMMODATION_NAMES = {
  gz: ['광저우', 'tourbobook', 'beijing road', '베이징루'],
  s16: ['마운트쿡', '글렌태너', 'glentanner'],
  s17: ['퀸즈타운', '퀸스타운', 'creeksyde'],
  s19: ['테아나우', '테 아나우', 'te anau', 'lakeview'],
  hotel29: ['크라이스트처치', 'airbnb', 'hereford']
};

const NO_STAY_RECEIPT = /밀포드|크루즈|투어|관광|nze?ta|캠퍼밴|캠핑카|차량|항공|이티켓|렌탈|헬기/i;
const isISO = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value || ''));
const dayISO = day => isISO(day.id) ? day.id : String(day.date || '');
const nextDate = iso => {
  if (!isISO(iso)) return '';
  const date = new Date(iso + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
};
const md = value => isISO(value) ? value.slice(5).replace('-', '/') : String(value || '');
const normalizeMD = value => {
  const match = String(value || '').match(/(?:^|\D)(\d{1,2})[\/-](\d{1,2})$/);
  return match ? `${Number(match[1])}/${Number(match[2])}` : String(value || '');
};
const dateValue = value => {
  const [month, day] = normalizeMD(value).split('/').map(Number);
  return month * 100 + day;
};
const routeFor = entry => '#stay/' + encodeURIComponent(entry.id);

function uniqueDocs(rows) {
  return [...new Map(rows.filter(row => Array.isArray(row) && row[1]).map(row => [row[1], row])).values()];
}

/**
 * A voucher's date list includes checkout in the legacy data. Using only
 * docsFor(checkInDay) would attach the previous hotel's voucher to this stay.
 * Match accommodation vouchers by their first stay date, and receipts by
 * the property's existing name/region, never by an overlapping date alone.
 */
function documentsForStay(data, entry) {
  const rows = data.docs || [];
  if (entry.kind === 'flight' || entry.kind === 'return') {
    const dates = new Set(entry.days.map(day => normalizeMD(day.date)));
    return uniqueDocs(rows.filter(row => row[2] === '항공' && (row[3] || []).some(date => dates.has(normalizeMD(date)))));
  }

  const firstDate = normalizeMD(entry.firstDay.date);
  const aliases = [
    ...(ACCOMMODATION_NAMES[entry.stayKey] || []),
    entry.confirmed?.place,
    entry.selectedCamp?.name
  ].filter(Boolean).map(name => name.toLocaleLowerCase());
  const ownsName = name => aliases.some(alias => String(name).toLocaleLowerCase().includes(alias));
  const vouchers = rows.filter(row => {
    if (row[2] !== '숙박') return false;
    const dates = (row[3] || []).map(normalizeMD).sort((a, b) => dateValue(a) - dateValue(b));
    return dates.length ? dates[0] === firstDate : ownsName(row[0]);
  });
  const receipts = rows.filter(row => row[2] === '영수증' && !NO_STAY_RECEIPT.test(row[0]) && ownsName(row[0]));
  return uniqueDocs([...vouchers, ...receipts]);
}

/**
 * Returns consecutive, date-sorted stay records without changing source data.
 * Stable ids: gz, s15, s16, ... hotel29; flights/return include their ISO date.
 * Call again after a camp selection so the chosen name and details stay fresh.
 */
export function buildStayEntries(ctx) {
  const data = ctx.data;
  const days = [...(data.days || [])].sort((a, b) => dayISO(a).localeCompare(dayISO(b)));
  const batches = [];

  for (const day of days) {
    const stayKey = day.stay || 'stay-' + dayISO(day);
    const previous = batches[batches.length - 1];
    const adjacent = previous && nextDate(dayISO(previous.days[previous.days.length - 1])) === dayISO(day);
    if (previous && previous.stayKey === stayKey && adjacent && stayKey !== 'end') previous.days.push(day);
    else batches.push({ stayKey, days: [day] });
  }

  const keyCounts = new Map();
  for (const batch of batches) keyCounts.set(batch.stayKey, (keyCounts.get(batch.stayKey) || 0) + 1);

  return batches.map(batch => {
    const firstDay = batch.days[0];
    const lastDay = batch.days[batch.days.length - 1];
    const startDate = dayISO(firstDay);
    const kind = batch.stayKey === 'flight' ? 'flight' : batch.stayKey === 'end' ? 'return' : 'lodging';
    const group = ctx.campGroup?.(firstDay) || (data.campGroups || []).find(item => item.date === startDate) || null;
    const selectedCamp = group ? (ctx.chosenCamp?.(group) || group.candidates[0]) : null;
    const confirmed = (data.confirmedStays || []).find(item => item.key === batch.stayKey) || null;
    const duplicateKey = keyCounts.get(batch.stayKey) > 1;
    const id = kind !== 'lodging' || duplicateKey ? `${batch.stayKey}-${startDate}` : batch.stayKey;
    const sleep = ctx.sleepOf?.(firstDay) || firstDay.sleep || '';
    const name = kind === 'flight' ? `기내박 · ${firstDay.title}` : kind === 'return' ? '귀가 · 숙박 없음' : selectedCamp?.name || confirmed?.place || sleep.split(' · ')[0];
    const status = kind !== 'lodging' ? 'transit' : group ? 'candidate' : confirmed?.status || firstDay.status || 'candidate';
    const nights = kind === 'return' ? 0 : batch.days.length;
    const endDate = nights ? nextDate(dayISO(lastDay)) : '';
    const region = group?.region || confirmed?.loc || (batch.stayKey === 'gz' ? '광저우' : firstDay.region || '');
    const note = selectedCamp ? (selectedCamp.facilities || []).slice(0, 2).join(' · ') : confirmed?.note || (kind === 'flight' ? '기내에서 보내는 밤 · 항공권 확인' : kind === 'return' ? firstDay.title : sleep.split(' · ').slice(1).join(' · '));
    const entry = {
      ...batch, id, kind, firstDay, lastDay, startDate, endDate,
      nights, group, selectedCamp, confirmed, name, status, region, note
    };
    entry.documents = documentsForStay(data, entry);
    return entry;
  });
}

function statusBadge(ctx, entry) {
  if (entry.kind === 'flight') return '<span class="pill plan">기내박</span>';
  if (entry.kind === 'return') return '<span class="pill plan">귀국일</span>';
  return ctx.badge(entry.status);
}

function kindLabel(entry) {
  if (entry.kind === 'flight') return '항공 이동';
  if (entry.kind === 'return') return '여행 마무리';
  if (entry.group || entry.confirmed?.typ === 'powered' || entry.confirmed?.typ === 'nonpowered') return '캠핑';
  return '호텔·숙소';
}

function documentLabel(row, index) {
  if (row[2] === '항공') return `이티켓 ${index + 1}`;
  if (row[2] === '영수증') return '결제 영수증';
  if (/한글|국문/.test(row[0])) return '한글 바우처';
  if (/예약확인/.test(row[0])) return '예약확인서';
  return '바우처';
}

function documentButtons(ctx, entry) {
  if (!entry.documents.length) return `<span class="stay-doc-empty">${entry.kind !== 'lodging' ? '연결된 항공권 없음' : entry.status === 'candidate' ? '미예약 · 바우처 없음' : '연결된 숙박 서류 없음'}</span>`;
  return entry.documents.map((row, index) => {
    const url = 'https://drive.google.com/file/d/' + encodeURIComponent(row[1]) + '/view';
    return `<a class="btn small stay-doc-link" href="${ctx.esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${ctx.esc(row[0])} · 새 창">${ctx.icon('docs')}<span>${ctx.esc(documentLabel(row, index))}</span></a>`;
  }).join('');
}

function entryRow(ctx, entry) {
  const e = ctx.esc;
  const dateLabel = entry.kind === 'return' ? '귀국일' : entry.kind === 'flight' ? `기내 ${entry.nights}박` : `${entry.nights}박`;
  return `<li class="stay-overview-item"><article class="stay-overview-row ${entry.kind === 'lodging' ? '' : 'stay-transit-row'}" aria-labelledby="stay-title-${e(entry.id)}">
    <div class="stay-row-date"><time datetime="${e(entry.startDate)}">${e(md(entry.startDate))}</time>${entry.endDate ? `<span class="stay-date-end"><span aria-hidden="true">→ </span><span class="sr-only">${entry.kind === 'flight' ? '도착일' : '체크아웃'} </span><time datetime="${e(entry.endDate)}">${e(md(entry.endDate))}</time></span>` : ''}<small>${dateLabel}</small></div>
    <div class="stay-row-main"><div class="stay-row-meta"><span>${e(kindLabel(entry))}${entry.kind === 'lodging' && entry.region ? ' · ' + e(entry.region) : ''}</span>${statusBadge(ctx, entry)}</div><h2 id="stay-title-${e(entry.id)}"><a class="stay-title-link" href="${routeFor(entry)}"><span>${e(entry.name)}</span><span class="stay-open-arrow" aria-hidden="true">›</span></a></h2>${entry.note ? `<p class="stay-row-note">${e(entry.note)}</p>` : ''}</div>
    <div class="stay-row-docs" aria-label="${e(entry.kind === 'lodging' ? '숙박 바우처와 영수증' : '관련 항공권')}">${documentButtons(ctx, entry)}</div>
  </article></li>`;
}

function summaryStats(entries) {
  const total = entries.reduce((sum, entry) => {
    if (entry.kind === 'flight') sum.flight += entry.nights;
    else if (entry.kind === 'lodging') sum[entry.status === 'confirmed' ? 'confirmed' : 'candidate'] += entry.nights;
    return sum;
  }, { confirmed: 0, candidate: 0, flight: 0 });
  return `<div class="stay-summary-stats" aria-label="전체 숙박 상태"><span><b>${total.confirmed}박</b> 예약 확인</span><span><b>${total.candidate}박</b> 미예약</span><span><b>${total.flight}박</b> 기내</span></div>`;
}

/** Render the whole trip, or resolve a legacy #stays/{camp-group} detail. */
export function renderStays(ctx, key = '') {
  if (key) return renderStayDetail(ctx, key);
  const entries = buildStayEntries(ctx);
  return `<div class="stays-ui">${ctx.heading('EVERY NIGHT, IN ORDER', '전체 숙박', '광저우부터 귀국까지 날짜순으로 모았습니다. 숙소 제목을 누르면 상세 안내와 미예약 추천 3곳을 볼 수 있습니다.')}
    ${summaryStats(entries)}
    <p class="stay-list-help">연속 숙박은 한 줄로 묶었습니다. 날짜의 오른쪽은 체크아웃일이며, 기내박은 다음 날 도착일입니다.</p>
    <ol class="stay-overview" role="list" aria-label="날짜순 전체 숙박과 항공 이동">${entries.map(entry => entryRow(ctx, entry)).join('')}</ol>
    <p class="stay-list-footnote">미예약 숙소에는 현재 선택한 후보가 표시됩니다. 후보 선택은 실제 예약을 진행하지 않습니다.</p>
  </div>`;
}

function dateFacts(ctx, entry) {
  const e = ctx.esc;
  const items = entry.kind === 'return' ? [['귀국일', md(entry.startDate)], ['숙박', '없음']] : [
    [entry.kind === 'flight' ? '출발일' : '체크인', md(entry.startDate)],
    [entry.kind === 'flight' ? '도착일' : '체크아웃', md(entry.endDate)],
    ['박수', `${entry.nights}박${entry.kind === 'flight' ? ' · 기내' : ''}`]
  ];
  if (entry.confirmed?.typ === 'powered') items.push(['사이트', '전원']);
  if (entry.confirmed?.typ === 'nonpowered') items.push(['사이트', '무전원']);
  if (entry.confirmed?.loc) items.push(['위치', entry.confirmed.loc]);
  return `<dl class="stay-facts">${items.map(([label, value]) => `<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>`;
}

function dayLinks(ctx, entry) {
  const checkOutDay = entry.endDate ? ctx.data.days.find(day => dayISO(day) === entry.endDate) : null;
  const days = [...entry.days, ...(checkOutDay ? [checkOutDay] : [])];
  return `<div class="stay-day-links"><span>연결된 하루 일정</span><div class="actions">${days.map(day => `<a class="btn small" href="#day/${Number(day.dayIndex)}">${ctx.esc(day.date)}${day.dow ? ' (' + ctx.esc(day.dow) + ')' : ''}${day === checkOutDay && entry.kind === 'lodging' ? ' · 체크아웃' : ''}</a>`).join('')}</div></div>`;
}

function stayDocumentPanel(ctx, entry) {
  const title = entry.kind === 'lodging' ? '바우처·영수증' : '항공권';
  if (entry.documents.length) return ctx.panel(title, `<div class="stay-detail-docs">${ctx.docRows(entry.documents)}</div>`, 'stay-doc-panel');
  const text = entry.kind !== 'lodging' ? '이 이동에 연결된 항공권이 없습니다.' : entry.status === 'candidate' ? '아직 예약 전이라 연결된 숙박 바우처가 없습니다.' : '이 숙박에 연결된 서류가 없습니다.';
  return ctx.panel(title, `<p class="meta">${text}</p>`, 'stay-doc-panel');
}

function stayTimeline(ctx, entry) {
  if (entry.group) return '';
  let items = [];
  if (entry.kind !== 'lodging') {
    items = entry.days.flatMap(day => (day.timeline || []).filter(item => /항공|공항|출발|도착|환승|탑승/.test(`${item.kind || ''} ${item.title || ''}`)).map(item => ({ ...item, day })));
  } else {
    items = entry.days.flatMap(day => (day.timeline || []).filter(item => /체크인|숙소|야영지|캠핑장|야영장/.test(item.title || '') && !/공항|항공/.test(item.title || '')).map(item => ({ ...item, day })));
    const checkout = ctx.data.days.find(day => dayISO(day) === entry.endDate);
    if (checkout) {
      const aliases = ACCOMMODATION_NAMES[entry.stayKey] || [];
      const checkoutItems = (checkout.timeline || []).filter(item => {
        const title = item.title || '';
        return /체크아웃|짐 보관|짐 수령/.test(title) || /체크아웃/.test(item.detail || '') || (/출발/.test(title) && aliases.some(alias => title.toLowerCase().includes(alias)));
      });
      items.push(...checkoutItems.map(item => ({ ...item, day: checkout })));
    }
  }
  if (!items.length) return '';
  return ctx.panel(entry.kind === 'lodging' ? '숙박과 연결된 일정' : '이동 일정', `<div class="stay-context-list">${items.map(item => `<article class="stay-context-item"><span class="small-label">${ctx.esc(item.day.date)} · ${ctx.esc(item.time || '')}</span><h3>${ctx.esc(item.title)}</h3><p>${ctx.esc(item.detail || '')}</p></article>`).join('')}</div><p class="meta stay-time-note">시간은 기존 일정의 권장 계획과 예약 안내를 따릅니다. 정확한 수속·입실 조건은 연결된 바우처를 확인해 주세요.</p>`, 'stay-context-panel');
}

function confirmedSummary(ctx, entry) {
  const e = ctx.esc;
  const confirmed = entry.confirmed;
  const text = entry.kind === 'lodging' ? confirmed?.note || entry.note || entry.firstDay.summary || '' : entry.firstDay.summary || '';
  const payments = confirmed?.paidKRW ? `<p class="stay-payment"><span>기록된 결제액</span><b>${e(ctx.fmt(confirmed.paidKRW))}원</b>${confirmed.quote3 ? `<span>NZ$${e(ctx.fmt(confirmed.quote3))}</span>` : ''}</p>` : '';
  const links = confirmed?.link ? `<div class="actions">${ctx.external('숙소 안내', confirmed.link)}${confirmed.loc ? ctx.external('지도', ctx.mapURL(confirmed.place + ' ' + confirmed.loc)) : ''}</div>` : '';
  return `<section class="panel stay-detail-summary"><div class="stay-detail-status">${statusBadge(ctx, entry)}<span>${e(kindLabel(entry))}</span></div>${dateFacts(ctx, entry)}${text ? `<p class="stay-detail-note">${e(text)}</p>` : ''}${payments}${links}${dayLinks(ctx, entry)}</section>`;
}

function candidateSummary(ctx, entry) {
  const e = ctx.esc;
  const selected = entry.selectedCamp;
  return `<section class="panel stay-detail-summary"><div class="stay-detail-status">${statusBadge(ctx, entry)}<span>${e(entry.group.region)} · 현재 내 후보</span></div>${dateFacts(ctx, entry)}<p class="stay-selected-description">${e(selected?.summary || '')}</p>${selected?.facilities?.length ? `<ul class="facilities">${selected.facilities.map(item => `<li>${e(item)}</li>`).join('')}</ul>` : ''}<p class="stay-choice-note">아래에서 후보를 바꾸면 이 목록과 여행 일정에 반영됩니다. 실제 예약은 숙소에서 별도로 진행하세요.</p>${dayLinks(ctx, entry)}</section>`;
}

function campComparison(ctx, entry) {
  const e = ctx.esc;
  const group = entry.group;
  return `<section class="camp-section stay-camp-comparison" aria-labelledby="stay-candidates-title"><div class="camp-group-head"><div><h2 id="stay-candidates-title">미예약 추천 ${group.candidates.length}곳</h2><p>${e(group.rankingNote || '')}</p></div><span class="pill candidate">${entry.nights}박 · 미예약</span></div><div class="camp-grid">${group.candidates.map(camp => ctx.campCard(camp, group)).join('')}</div><p class="stay-comparison-note">${e(group.availabilityNote || '')}</p>${group.checkedAt ? `<p class="meta">평판·시설 정보 확인일 ${e(group.checkedAt.replaceAll('-', '.'))} · CamperMate 추천 비율은 별점이 아닙니다.</p>` : ''}</section>`;
}

function neighbourLinks(ctx, entries, entry) {
  const index = entries.findIndex(item => item.id === entry.id);
  const previous = entries[index - 1];
  const next = entries[index + 1];
  return `<nav class="stay-detail-navigation" aria-label="이전·다음 숙박">${previous ? `<a href="${routeFor(previous)}"><span>← 이전</span><b>${ctx.esc(md(previous.startDate))} · ${ctx.esc(previous.name)}</b></a>` : '<span></span>'}${next ? `<a href="${routeFor(next)}"><span>다음 →</span><b>${ctx.esc(md(next.startDate))} · ${ctx.esc(next.name)}</b></a>` : '<span></span>'}</nav>`;
}

/** Render #stay/{stable id}; camp-group keys are accepted for legacy links. */
export function renderStayDetail(ctx, id) {
  let key = String(id || '');
  try { key = decodeURIComponent(key); } catch { /* Unknown malformed route gets the empty state below. */ }
  const entries = buildStayEntries(ctx);
  const entry = entries.find(item => item.id === key || item.group?.key === key);
  const back = '<a class="btn soft" href="#stays">전체 숙박</a>';
  if (!entry) return `<div class="stays-ui stay-detail">${ctx.heading('STAY DETAILS', '숙박을 찾을 수 없습니다', '전체 숙박 목록에서 날짜를 다시 선택해 주세요.', back)}</div>`;
  const subtitle = entry.kind === 'return' ? `${md(entry.startDate)} · 귀국일` : `${md(entry.startDate)} → ${md(entry.endDate)} · ${entry.nights}박${entry.kind === 'flight' ? ' · 기내' : ''}`;
  return `<div class="stays-ui stay-detail">${ctx.heading(subtitle, entry.name, entry.kind === 'lodging' ? entry.region : entry.firstDay.title, back)}<div class="stay-detail-top">${entry.group ? candidateSummary(ctx, entry) : confirmedSummary(ctx, entry)}${stayDocumentPanel(ctx, entry)}</div>${entry.group ? campComparison(ctx, entry) : stayTimeline(ctx, entry)}${neighbourLinks(ctx, entries, entry)}</div>`;
}
