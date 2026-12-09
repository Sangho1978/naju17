import { prepData } from './prep-data.js?v=34.0';

import {renderMarkets} from './roadbook-ui.js?v=34.0';

// Preparation is a view over reviewed data. Checkbox writes remain in app.js.
const TABS = [
  ['packing', '준비물', 'checks'], ['shopping', '3인 장보기', 'food'],
  ['route', '구간별 마트', 'map'], ['entry', '입국·식품', 'docs'], ['prices', '한국·NZ 물가', 'budget'],
  ['meals', '하루 식단', 'days'], ['audit', '다시 확인한 것', 'info']
];
const DECISIONS = {
  bring: ['한국 준비 후보', 'teal'], local: ['현지에서 구매', 'blue'],
  check: ['제품 확인 필요', 'amber'], avoid: ['이번 짐에서 제외', 'rose']
};
const MEAL_TYPES = { cook: '직접 준비', outside: '외식', included: '포함 식사' };
const filterState = new Map();
const arr = value => Array.isArray(value) ? value : [];
const number = value => typeof value === 'number' && Number.isFinite(value) ? value : null;
const fmt = value => Number(value).toLocaleString('ko-KR', { maximumFractionDigits: 2 });
const won = value => Math.round(Number(value)).toLocaleString('ko-KR') + '원';
const md = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value || '')) ? value.slice(5).replace('-', '/') : String(value || '');
const idFor = (id, kind = 'pack') => String(id || '').startsWith('prep-') ? String(id) : 'prep-' + kind + '-' + id;
const checked = (ctx, id) => Boolean(ctx.state?.checks?.[id]);
const fxRate = () => number(prepData.meta?.fx) ?? number(prepData.meta?.fx?.rate) ?? number(prepData.meta?.fx?.krwPerNzd);
const sourceById = id => prepData.sources?.[id];
const listText = value => Array.isArray(value) ? value.join(' · ') : String(value ?? '');
const shoppingTotal = item => item.kind === 'total' || item.id === 'vegetables';

function sourceLinks(ctx, ids, label = '') {
  const rows = [...new Set(arr(ids))].map(sourceById).filter(source => source?.url);
  if (!rows.length) return '';
  return '<div class="prep-source-links">' + (label ? '<span>' + ctx.esc(label) + '</span>' : '') +
    rows.map(source => ctx.external(source.label || '근거 보기', source.url, 'prep-source-link')).join('') + '</div>';
}

function reviewLinks(ctx, ids) {
  const rows = arr(ids).map(id => arr(prepData.reviews).find(review => review.id === id)).filter(Boolean);
  return rows.length ? '<div class="prep-source-links"><span>후기 원문</span>' +
    rows.map(review => ctx.external(review.title || '여행 후기', review.url, 'prep-source-link')).join('') + '</div>' : '';
}

function sectionTitle(title, note = '', action = '') {
  return '<div class="prep-section-head"><div><h2>' + title + '</h2>' +
    (note ? '<p>' + note + '</p>' : '') + '</div>' + action + '</div>';
}

function checklistRow(ctx, item, kind = 'pack') {
  const e = ctx.esc, id = idFor(item.id, kind), done = checked(ctx, id);
  const details = item.note || arr(item.sourceIds).length;
  return '<div class="prep-check-item' + (done ? ' is-checked' : '') + '" data-prep-item data-prep-search="' +
    e([item.name, item.note, item.where, item.quantity].filter(Boolean).join(' ')) + '">' +
    '<label class="prep-check-label"><input type="checkbox" data-check="' + e(id) + '"' + (done ? ' checked' : '') + '>' +
    '<span class="prep-check-copy"><span class="prep-item-title">' + e(item.name) + '</span>' +
    '<span class="prep-item-facts">' + (item.quantity ? '<b>' + e(listText(item.quantity)) + '</b>' : '') +
    (item.where ? '<span class="prep-location">' + e(item.where) + '</span>' : '') +
    (item.priority ? '<span class="prep-priority">' + e(item.priority) + '</span>' : '') +
    '</span></span></label>' + (details ? '<details class="prep-item-detail" data-detail-key="prep-note-' + e(kind + '-' + item.id) +
    '"><summary><span>확인할 점' + (arr(item.sourceIds).length ? '·근거' : '') + '</span></summary><div>' +
    (item.note ? '<p>' + e(item.note) + '</p>' : '') + sourceLinks(ctx, item.sourceIds) + '</div></details>' : '') + '</div>';
}

function summary(ctx) {
  const e = ctx.esc, meta = prepData.meta || {};
  const items = arr(prepData.packingGroups).flatMap(group => arr(group.items));
  const count = items.filter(item => checked(ctx, idFor(item.id))).length;
  return '<section class="prep-summary" aria-label="준비 기준과 진행 상태">' +
    '<div class="prep-summary-stat"><span>함께 준비</span><strong>' + e(meta.people ?? 3) + '<small>명</small></strong></div>' +
    '<div class="prep-summary-stat"><span>캠퍼밴 생활</span><strong>' + e(meta.nights ?? 14) + '<small>박</small></strong></div>' +
    '<div class="prep-summary-stat"><span>일행이 함께 준비할 식사</span><strong>' + e(meta.groupMeals ?? 32) + '<small>끼</small></strong></div>' +
    '<div class="prep-summary-stat"><span>혼합 식단 기준 쌀</span><strong>' + e(meta.riceKg ?? 5) + '<small>kg</small></strong></div>' +
    '<div class="prep-summary-progress"><span>준비물 체크 <b data-prep-overall-count>' + count + ' / ' + items.length + '</b></span>' +
    '<progress data-prep-overall-progress max="' + (items.length || 1) + '" value="' + count + '" aria-label="준비물 완료 항목"></progress>' +
    '<small>체크는 내 준비 기록입니다.</small></div></section>';
}

function navigation(ctx, selected) {
  return '<nav class="prep-tabs" aria-label="여행 준비 메뉴">' + TABS.map(([key, label, icon]) =>
    '<a class="prep-tab" data-prep-tab="' + key + '" href="#checks/' + key + '"' +
    (key === selected ? ' aria-current="page"' : '') + '>' + ctx.icon(icon) + '<span>' + label + '</span></a>'
  ).join('') + '</nav>';
}

function packing(ctx) {
  const e = ctx.esc, filter = filterState.get(ctx.state?.profile || 'default') || {};
  const groups = arr(prepData.packingGroups);
  return sectionTitle('가방에 넣기 전, 하나씩', '수량은 성인 3명 기준입니다. 개인용과 공용을 구분해 준비하세요.') + '<section class="panel"><h2>공동 준비물 체크리스트 v3.5</h2><p>190개 준비물 · 공통/개별/담당자 · 추가·삭제·카테고리 변경. Google 계정 연결 전에는 기기에만 저장됩니다.</p><a class="btn primary" href="./shared-checklist.html">최신 공동 체크리스트 열기</a></section>' +
    '<div class="prep-check-tools"><label class="prep-search"><span class="sr-only">준비물 검색</span><input type="search" data-prep-search-input value="' +
    e(filter.query || '') + '" placeholder="준비물·수량·메모 검색" autocomplete="off"></label>' +
    '<label class="prep-filter-toggle"><input type="checkbox" data-prep-remaining' + (filter.remaining ? ' checked' : '') + '>남은 항목만</label>' +
    '<button class="btn small" type="button" data-prep-expand>모두 펼치기</button></div>' +
    '<p class="prep-filter-status" data-prep-filter-status role="status" aria-live="polite"></p>' +
    '<div class="prep-packing-groups">' + groups.map((group, index) => {
      const rows = arr(group.items), done = rows.filter(item => checked(ctx, idFor(item.id))).length;
      return '<details class="prep-group" data-prep-group data-detail-key="prep-group-' + e(group.id) + '"' + (index === 0 ? ' open' : '') + '>' +
        '<summary><span class="prep-group-number">' + String(index + 1).padStart(2, '0') + '</span><span class="prep-group-title"><b>' + e(group.title) +
        '</b>' + (group.scope ? '<small>' + e(group.scope) + '</small>' : '') + '</span><span class="prep-group-count" data-prep-group-count>' + done + '/' +
        rows.length + '</span><span class="prep-chevron" aria-hidden="true"></span></summary>' +
        '<div class="prep-group-body">' + rows.map(item => checklistRow(ctx, item)).join('') + '</div></details>';
    }).join('') + '</div><p class="prep-footnote">식품의 체크 표시는 준비 여부를 기록합니다. 반입 조건은 <a href="#checks/entry">입국·식품</a>에서 함께 확인하세요.</p>';
}

function riceScenarios(ctx) {
  const e = ctx.esc;
  const rows = arr(prepData.meta?.riceScenarios || prepData.riceScenarios);
  const scenarios = rows.length ? rows : [
    { label: '혼합 식단', quantity: '5kg', note: '밥·빵·면·외식을 함께 먹는 현재 장보기 기준' },
    { label: '밥을 자주', quantity: '8–9kg', note: '아침과 점심까지 밥을 자주 먹는다면 추가 구매' },
    { label: '밥은 가끔', quantity: '3kg', note: '외식·빵·면을 늘릴 때의 시작 분량' }
  ];
  return '<details class="prep-disclosure" data-detail-key="prep-rice"><summary><b>쌀은 얼마나 사면 될까?</b><span>식사 스타일 3가지</span></summary>' +
    '<div class="prep-disclosure-body"><div class="prep-rice-grid">' + scenarios.map((row, index) =>
      '<article class="prep-rice-card' + (index === 0 ? ' is-current' : '') + '"><span>' + e(row.label || row.name || row.title || '') +
      '</span><strong>' + e(row.quantity || row.amount || row.riceKg && row.riceKg + 'kg' || '') + '</strong><p>' + e(row.note || row.description || '') + '</p></article>'
    ).join('') + '</div><p class="prep-footnote">여행 전체의 쌀 사용량입니다. 즉석밥을 더 가져오면 그만큼 생쌀 구매량을 줄이고, 남은 양을 보며 보충하세요.</p></div></details>';
}

function budgetCards(ctx) {
  const e = ctx.esc, budget = prepData.meta?.budget || {}, fx = fxRate();
  const range = (min, max, currency = 'NZ$') => number(min) !== null && number(max) !== null ? currency + fmt(min) + '–' + fmt(max) : '';
  const food = range(budget.min, budget.max), household = range(budget.householdMin, budget.householdMax);
  const carry = number(budget.carryKrwMin) !== null && number(budget.carryKrwMax) !== null ? won(budget.carryKrwMin) + '–' + won(budget.carryKrwMax) : '';
  const rows = [
    food && ['현지 식재료 계획', food, fx ? '약 ' + won(budget.min * fx) + '–' + won(budget.max * fx) : '식사 횟수·선택 품목에 따라 조정'],
    household && ['현지 소모품 별도', household, '봉투·세제 등 필요한 것만'],
    carry && ['한국에서 챙길 식품', carry, '예산용 범위 · 제품·수량 확정 전']
  ].filter(Boolean);
  return rows.length ? '<div class="prep-budget-grid">' + rows.map(row => '<div class="prep-budget-card"><span>' + e(row[0]) +
    '</span><strong>' + e(row[1]) + '</strong><small>' + e(row[2]) + '</small></div>').join('') + '</div>' +
    (prepData.meta?.budgetNote ? '<p class="prep-budget-note"><b>예산에 포함한 범위</b> ' + e(prepData.meta.budgetNote) + '</p>' : '') : '';
}

function shopping(ctx) {
  const e = ctx.esc, rows = arr(prepData.shopping);
  const categories = [...new Set(rows.map(item => item.category || '기본 장보기'))];
  return sectionTitle('3명분, 한 번에 다 사지 않기', '전체 사용량과 첫 장보기 분량을 나눴습니다. 첫 두 밤 무전원 조건에 맞춰 냉장 식품을 줄였습니다.', '<a class="btn soft" href="#markets">구간별 마트·지도</a>') +
    budgetCards(ctx) + riceScenarios(ctx) +
    '<div class="prep-section-head"><div><h2>첫 장보기 목록</h2><p>체크는 품목의 준비 상태입니다. 여행 전체량과 첫 구매량을 구분해 보세요.</p></div><a class="btn small" href="#checks/meals">식단 기준 보기</a></div>' +
    '<div class="prep-shopping-groups">' + categories.map((category, index) => '<details class="prep-group prep-shop-group" data-detail-key="prep-shop-' + index + '" open>' +
      '<summary><span class="prep-group-title"><b>' + e(category) + '</b></span><span class="prep-group-count">' +
      rows.filter(item => (item.category || '기본 장보기') === category).length + '개</span><span class="prep-chevron" aria-hidden="true"></span></summary>' +
      '<div class="prep-group-body"><div class="prep-shop-head" aria-hidden="true"><span>품목</span><span>전체 사용 계획</span><span>첫 구매</span><span>보충 시점</span></div>' +
      rows.filter(item => (item.category || '기본 장보기') === category).map(item => {
        const id = idFor(item.id, 'shop');
        if (shoppingTotal(item)) {
          return '<article class="prep-shop-item prep-shop-total"><div class="prep-shop-row"><div class="prep-shop-total-name"><span class="prep-total-label">합계</span><b>' +
            e(item.id === 'vegetables' ? '채소 전체 목표 (아래 3묶음 합계)' : item.name) + '</b></div><div data-label="전체 사용 계획">' +
            e(listText(item.total)) + '</div><div class="prep-first-quantity" data-label="첫 구매">' + e(listText(item.first)) +
            '</div><div class="prep-shop-when" data-label="보충 시점">' + e(listText(item.when)) + '</div></div>' +
            '<p class="prep-shop-total-note">' + e(item.note || '아래 세부 품목을 합한 양입니다. 별도로 중복 구매하지 않습니다.') + '</p></article>';
        }
        return '<article class="prep-shop-item' + (checked(ctx, id) ? ' is-checked' : '') + '" data-prep-item>' +
          '<div class="prep-shop-row"><label class="prep-shop-name"><input type="checkbox" data-check="' + e(id) + '"' + (checked(ctx, id) ? ' checked' : '') +
          '><b>' + e(item.name) + '<span class="sr-only"> 구매 확인</span></b></label><div data-label="전체 사용 계획">' + e(listText(item.total)) +
          '</div><div class="prep-first-quantity" data-label="첫 구매">' + e(listText(item.first)) + '</div><div class="prep-shop-when" data-label="보충 시점">' +
          e(listText(item.when)) + '</div></div>' + (item.note ? '<details class="prep-item-detail" data-detail-key="prep-shop-note-' + e(item.id) +
          '"><summary>구매 메모</summary><div><p>' + e(item.note) + '</p></div></details>' : '') + '</article>';
      }).join('') + '</div></details>').join('') + '</div>' + shoppingStages(ctx) + shops(ctx);
}

function shoppingStages(ctx) {
  const e = ctx.esc, stages = arr(prepData.stages);
  if (!stages.length) return '';
  return sectionTitle('언제, 어디서 보충할까', '다음 대형 마트까지의 이동과 휴일을 함께 생각합니다.') +
    '<ol class="prep-stages">' + stages.map((stage, index) => '<li><div class="prep-stage-top"><span>' + String(index + 1).padStart(2, '0') +
      '</span><time>' + e(md(stage.date)) + '</time></div><h3>' + e(stage.place) + '</h3><p>' + e(listText(stage.items)) +
      '</p>' + (stage.note ? '<small>' + e(stage.note) + '</small>' : '') + '</li>').join('') + '</ol>';
}

function shops(ctx) {
  const e = ctx.esc, rows = arr(prepData.shops);
  if (!rows.length) return '';
  return '<details class="prep-disclosure" data-detail-key="prep-shops"><summary><b>장보기 장소·지도</b><span>' + rows.length +
    '곳</span></summary><div class="prep-disclosure-body"><div class="prep-shop-cards">' + rows.map(shop =>
      '<article class="prep-shop-card"><span class="prep-eyebrow">' + e(shop.area || '') + '</span><h3>' + e(shop.name) + '</h3>' +
      (shop.address ? '<p class="prep-address">' + e(shop.address) + '</p>' : '') + (shop.note ? '<p>' + e(shop.note) + '</p>' : '') +
      '<div class="actions">' + (shop.url ? ctx.external('매장 안내', shop.url) : '') +
      ctx.external('지도', shop.map || ctx.mapURL(shop.address || shop.name)) + '</div></article>'
    ).join('') + '</div></div></details>';
}

function carryFoods(ctx) {
  const e = ctx.esc, rows = arr(prepData.carryFoods);
  return sectionTitle('한국에서 가져올 식품·양념', '상업용 포장이나 통과 후기만으로 모든 제품이 허용되는 것은 아닙니다. 현재 제품의 원료와 가공 상태를 확인하세요.') +
    '<div class="prep-scope-note"><b>이번 라면 검토 범위</b><p>국내 판매 봉지 제품을 기준으로, 너구리는 얼큰한너구리 120g·오징어짬뽕은 124g을 잠정 대조했습니다. 실제 포장이 다르거나 해물라면의 정확한 상품이 정해지면 원재료부터 다시 확인합니다. 아래 표시는 준비 방향이며 모든 제품의 반입 가능 여부가 확정됐다는 뜻은 아닙니다.</p></div>' +
    '<div class="prep-decision-key" aria-label="준비 방향">' + Object.values(DECISIONS).map(([label, tone]) =>
      '<span class="prep-badge prep-' + tone + '">' + label + '</span>').join('') + '</div>' +
    '<div class="prep-food-grid">' + rows.map(item => {
      const [label, tone] = DECISIONS[item.decision] || DECISIONS.check;
      const id = idFor(item.id, 'food'), canCheck = item.decision === 'bring' || item.decision === 'check';
      return '<article class="prep-food-card prep-food-' + tone + '"><div class="prep-food-top"><span class="prep-badge prep-' + tone + '">' + label + '</span>' +
        (item.quantity ? '<span class="prep-food-quantity">' + e(item.quantity) + '</span>' : '') + '</div><h3>' + e(item.name) + '</h3>' +
        '<p class="prep-food-verdict">' + e(item.verdict || '') + '</p>' +
        '<details class="prep-disclosure prep-food-evidence" data-detail-key="prep-food-' + e(item.id) + '"><summary>공식 조건·후기 근거</summary><div class="prep-disclosure-body">' +
        '<div class="prep-evidence-block"><h4>공식 조건</h4><p>' + e(item.official || '현재 제품의 분류와 성분 확인이 필요합니다.') + '</p>' +
        sourceLinks(ctx, item.sourceIds) + '</div><div class="prep-evidence-block"><h4>후기로 확인된 범위</h4><p>' +
        e(item.review || '이 제품의 신고 후 통과 원문 후기는 확인하지 못했습니다.') + '</p>' + reviewLinks(ctx, item.reviewIds) + '</div></div></details>' +
        (canCheck ? '<label class="prep-food-check"><input type="checkbox" data-check="' + e(id) + '"' + (checked(ctx, id) ? ' checked' : '') +
        '><span>제품·준비 여부 확인</span></label>' : '') + '</article>';
    }).join('') + '</div>';
}

function entry(ctx) {
  const e = ctx.esc;
  return '<section class="prep-entry-callout"><div class="prep-callout-icon">' + ctx.icon('docs') + '</div><div><span class="prep-eyebrow">입국 전 가장 먼저</span>' +
    '<h2>음식은 작은 양념까지 모두 신고</h2><p>허용 조건에 맞는 식품도 신고 대상입니다. 제품과 짐을 검사한 뒤 최종 반입 여부가 결정됩니다.</p>' +
    '<a class="prep-inline-link" href="https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/how-to-declare-items-when-arriving-in-nz" target="_blank" rel="noopener noreferrer">MPI 공식 신고 안내 ↗</a>' +
    '</div></section>' + sectionTitle('입국 전 체크', '서류·식품·야외 장비를 함께 확인하세요.') +
    '<div class="prep-entry-checks">' + arr(prepData.entryChecklist).map(item => checklistRow(ctx, item, 'entry')).join('') + '</div>' +
    carryFoods(ctx) + reviews(ctx) + englishList(ctx);
}

function reviews(ctx) {
  const e = ctx.esc, rows = arr(prepData.reviews);
  if (!rows.length) return '';
  return '<details class="prep-disclosure" data-detail-key="prep-reviews"><summary><b>실제 여행 후기·확인 범위</b><span>' + rows.length +
    '개 자료</span></summary><div class="prep-disclosure-body"><p class="prep-evidence-note">후기는 당시 여행자의 경험입니다. 품목별 통과 경험, 준비 과정, 오래된 사례를 구분하며 이번 제품의 반입 허가로 보지 않습니다.</p>' +
    '<div class="prep-reviews">' + rows.map(review => '<article class="prep-review"><div class="prep-review-meta">' +
      (review.date ? '<span>게시 ' + e(review.date) + '</span>' : '<span>게시일 확인 제한</span>') +
      (review.tripDate ? '<span>여행 ' + e(review.tripDate) + '</span>' : '') + '</div><h3>' + e(review.title) + '</h3><p>' +
      e(review.summary || '') + '</p>' + (review.limitation ? '<p class="prep-review-limit"><b>확인 한계</b> ' + e(review.limitation) + '</p>' : '') +
      (review.confidence ? '<p class="prep-review-confidence">' + e(review.confidence) + '</p>' : '') +
      ctx.external('후기 원문 보기', review.url, 'prep-source-link') + '</article>').join('') + '</div></div></details>';
}

function englishList(ctx) {
  if (!prepData.englishFoodList) return '';
  return '<details class="prep-disclosure" data-detail-key="prep-english-food"><summary><b>공항에서 보여줄 영문 식품 목록</b><span>예시 · 실제 짐에 맞춰 수정</span></summary>' +
    '<div class="prep-disclosure-body"><p>아래는 준비안의 예시입니다. 가져가지 않는 것은 지우고, 실제 제품·수량·원료와 맞춰 편집한 뒤 사용하세요. 목록은 입국 신고를 대신하지 않습니다.</p>' +
    '<label class="sr-only" for="prep-food-list-example">편집용 영문 식품 목록 예시</label><textarea id="prep-food-list-example" class="prep-food-list" readonly spellcheck="false">' +
    ctx.esc(prepData.englishFoodList) + '</textarea><div class="actions"><button type="button" class="btn soft" data-prep-copy>편집할 예시 복사</button>' +
    '<span class="prep-copy-status" data-prep-copy-status role="status" aria-live="polite"></span></div></div></details>';
}

function prices(ctx) {
  const e = ctx.esc, meta = prepData.meta || {}, rate = fxRate(), rows = arr(prepData.priceRows);
  const fxDate = meta.fx?.date || meta.fx?.asOf || meta.fx?.checkedAt || meta.checkedAt;
  const fxSources = arr(meta.fx?.sourceIds).length ? meta.fx.sourceIds : [meta.fx?.sourceId || meta.fxSourceId].filter(Boolean);
  return sectionTitle('한국에서 가져갈까, 현지에서 살까?', '같은 단위로 맞춘 판매처 가격을 비교합니다. 도시 전체의 평균 물가가 아닙니다.') +
    '<div class="prep-fx"><div>' + ctx.icon('budget') + '<span>비교용 환율 스냅샷</span></div><strong>' + (rate ? 'NZ$1 = ' + won(rate) : '환율 확인 필요') +
    '</strong><small>' + e(fxDate || '') + ' 기준 · 카드 수수료·환전 스프레드 별도</small></div>' + sourceLinks(ctx, fxSources, '환율 근거') +
    '<p class="prep-price-note">' + e(meta.priceNote || '규격·할인·회원가·배송비 포함 여부는 각 행의 메모와 출처를 확인하세요.') + '</p>' +
    '<div class="prep-table-scroll" role="region" aria-label="한국과 뉴질랜드 식품 가격 비교, 좌우로 스크롤" tabindex="0"><table class="prep-price-table">' +
    '<caption>품목별 같은 단위 가격 · ' + e(meta.checkedAt || '확인일은 출처 참조') + '</caption>' +
    '<thead><tr><th scope="col">품목·비교 단위</th><th scope="col">뉴질랜드</th><th scope="col">원화 환산</th><th scope="col">한국</th><th scope="col">판매처·가격 조건</th></tr></thead><tbody>' +
    rows.map(item => {
      const nz = number(item.nzd), kr = number(item.krw), converted = nz !== null && rate ? nz * rate : null;
      return '<tr><th scope="row"><b>' + e(item.name) + '</b><span>' + e(item.unit || '') + '</span></th><td class="prep-price-number">' +
        (nz !== null ? 'NZ$' + fmt(nz) : e(item.nzd ?? '확인 필요')) + '</td><td class="prep-price-number">' +
        (converted !== null ? '약 ' + won(converted) : '—') + '</td><td class="prep-price-number">' +
        (kr !== null ? won(kr) : e(item.krw ?? '확인 필요')) + '</td><td><details class="prep-price-detail" data-detail-key="prep-price-' + e(item.id) + '"><summary>판매처·포장·가격 조건</summary><p class="prep-retailers">' +
        (item.nzLabel ? '<span><b>NZ</b> ' + e(item.nzLabel) + '</span>' : '') +
        (item.krLabel ? '<span><b>한국</b> ' + e(item.krLabel) + '</span>' : '') + '</p>' +
        (item.note ? '<p class="prep-price-row-note">' + e(item.note) + '</p>' : '') + sourceLinks(ctx, item.sourceIds) + '</details></td></tr>';
    }).join('') + '</tbody></table></div>' + budgetCards(ctx) +
    '<p class="prep-footnote">식품을 한국에서 더 사는 경우에도 수하물 무게와 입국 조건을 함께 확인하세요. 비교 가격은 출발 전 실제 장바구니에서 다시 확인합니다.</p>' +
    '<div class="actions"><a class="btn soft" href="#checks/shopping">수량별 장보기 보기</a><a class="btn" href="#checks/entry">식품 반입 조건 보기</a></div>';
}

function meals(ctx, dayIndex) {
  const e = ctx.esc, rows = arr(prepData.mealPlan), meta = prepData.meta || {};
  const selected = rows.some(row => Number(row.dayIndex) === Number(dayIndex)) ? Number(dayIndex) : 0;
  return sectionTitle('하루 식단에서 장보기 수량까지', '성인 3명이 함께 먹는 한 끼를 1회로 계산했습니다. 준비용 식단이며 예약 내용을 바꾸지 않습니다.') +
    (meta.mealAssumption ? '<p class="prep-price-note">' + e(meta.mealAssumption) + '</p>' : '') +
    '<div class="prep-meal-summary"><span>아침 <b>' + e(meta.cookBreakfasts ?? '—') + '회</b></span><span>점심 <b>' +
    e(meta.cookLunches ?? '—') + '회</b></span><span>저녁 <b>' + e(meta.cookDinners ?? '—') + '회</b></span><span>함께 준비할 식사 <b>' +
    e(meta.groupMeals ?? 32) + '회</b></span></div><div class="prep-meal-controls"><label for="prep-meal-day">날짜별로 보기</label>' +
    '<select id="prep-meal-day" data-prep-meal-day><option value="0"' + (!selected ? ' selected' : '') + '>전체 식단</option>' +
    rows.map(row => '<option value="' + Number(row.dayIndex) + '"' + (selected === Number(row.dayIndex) ? ' selected' : '') + '>' +
      e(md(row.date)) + ' · DAY ' + Number(row.dayIndex) + '</option>').join('') + '</select>' +
    '<a class="btn small" href="#checks/shopping">이 식단의 장보기</a></div><div class="prep-meal-plan">' +
    rows.map(row => '<article class="prep-meal-day" data-prep-meal-card="' + Number(row.dayIndex) + '"' +
      (selected && selected !== Number(row.dayIndex) ? ' hidden' : '') + '><header><div><time>' + e(md(row.date)) +
      '</time><span>DAY ' + Number(row.dayIndex) + '</span></div><a class="prep-inline-link" href="#day/' + Number(row.dayIndex) + '">하루 일정 보기 →</a></header>' +
      '<div class="prep-meal-slots">' + ['breakfast', 'lunch', 'dinner'].map((meal, index) => {
        const type = arr(row.types)[index] || 'cook';
        return '<div class="prep-meal-slot"><div><h3>' + ['아침', '점심', '저녁'][index] + '</h3><span class="prep-meal-type prep-meal-' + e(type) + '">' +
          e(MEAL_TYPES[type] || type) + '</span></div><p>' + e(row[meal] || '현장 상황에 맞춰 선택') + '</p></div>';
      }).join('') + '</div>' + (row.note ? '<p class="prep-meal-note">' + e(row.note) + '</p>' : '') + '</article>').join('') + '</div>';
}

function audit(ctx) {
  const e = ctx.esc;
  return sectionTitle('기존 자료를 가져와 다시 확인했습니다', '인원·수량·물가·입국 조건의 차이를 한곳에서 볼 수 있습니다.') +
    '<div class="prep-audit-list">' + arr(prepData.audit).map((item, index) => '<article class="prep-audit-card"><header><span>' +
      String(index + 1).padStart(2, '0') + '</span><h3>' + e(item.title) + '</h3></header><div class="prep-audit-compare"><div><span>기존 자료</span><p>' +
      e(item.before) + '</p></div><div><span>이번 준비 기준</span><p>' + e(item.after) + '</p></div></div></article>').join('') + '</div>' +
    '<div class="prep-audit-method"><h2>자료를 읽는 기준</h2><p>공식 규정은 반입 조건, 판매처는 조회 시점의 가격, 여행 후기는 그 여행자의 경험을 설명합니다. 품목별 확인 범위와 남은 불확실성을 함께 표시했습니다.</p>' +
    '<p>이 준비안의 식사 횟수와 수량은 계산을 위한 계획입니다. 실제 식사량·외식·캠퍼밴 냉장고 공간에 맞춰 첫 구매 뒤 조절하세요.</p></div>';
}

function sourceFootnotes(ctx, tab) {
  const e = ctx.esc;
  let ids = [];
  if (tab === 'packing') ids = arr(prepData.packingGroups).flatMap(group => arr(group.items).flatMap(item => arr(item.sourceIds)));
  else if (tab === 'entry') ids = [...arr(prepData.entryChecklist), ...arr(prepData.carryFoods)].flatMap(item => arr(item.sourceIds));
  else if (tab === 'prices') ids = arr(prepData.priceRows).flatMap(item => arr(item.sourceIds));
  else if (tab === 'audit') ids = Object.keys(prepData.sources || {});
  const rows = [...new Set(ids)].map(id => ({ id, ...sourceById(id) })).filter(source => source.url);
  if (!rows.length) return '';
  return '<details class="prep-disclosure prep-source-directory" data-detail-key="prep-sources-' + tab + '"><summary><b>이 화면의 출처·확인일</b><span>' +
    rows.length + '개</span></summary><div class="prep-disclosure-body"><ul>' + rows.map(source => '<li>' +
      ctx.external(source.label || '자료 보기', source.url, 'prep-source-link') +
      (source.checkedAt ? '<small>확인 ' + e(source.checkedAt) + '</small>' : '') +
      (source.note ? '<p>' + e(source.note) + '</p>' : '') + '</li>').join('') + '</ul></div></details>';
}

function existingChecks(ctx) {
  const rows = [...arr(ctx.data?.checks)].sort((a, b) => String(a.due || '').localeCompare(String(b.due || '')));
  if (!rows.length || typeof ctx.checkRows !== 'function') return '';
  const done = rows.filter(row => checked(ctx, row.id)).length;
  return '<details class="prep-disclosure prep-existing-checks" data-detail-key="prep-existing-trip-checks"><summary><b>기존 여행 확인사항</b><span>' +
    done + ' / ' + rows.length + ' 완료</span></summary><div class="prep-disclosure-body"><p class="prep-footnote">예약·차량·이동 확인사항을 기존 완료 기록과 함께 이어서 볼 수 있습니다.</p>' +
    ctx.checkRows(rows) + '</div></details>';
}

export function renderPreparation(ctx, tab = 'packing', dayIndex = 0) {
  const selected = TABS.some(item => item[0] === tab) ? tab : 'packing';
  const pages = { packing, shopping, route:ctx=>renderMarkets(ctx,'',true), entry, prices, meals, audit };
  return '<div class="prep-ui" data-prep-ui data-prep-page="' + selected + '">' +
    ctx.heading('READY FOR OUR SOUTH ISLAND TRIP', '여행 준비·장보기', '기존 일정에서 이어온 성인 3명의 준비안 · ' +
      String(prepData.meta?.checkedAt || '출처별 확인일 참조') + ' 확인') + summary(ctx) + navigation(ctx, selected) +
    '<section class="prep-tab-content" aria-label="' + TABS.find(item => item[0] === selected)[1] + '">' +
    pages[selected](ctx, dayIndex) + '</section>' + sourceFootnotes(ctx, selected) + existingChecks(ctx) + '</div>';
}

export function bindPreparation(root, ctx) {
  const view = root?.matches?.('[data-prep-ui]') ? root : root?.querySelector?.('[data-prep-ui]');
  if (!view) return () => {};
  const profile = ctx.state?.profile || 'default';
  const search = view.querySelector('[data-prep-search-input]');
  const remaining = view.querySelector('[data-prep-remaining]');
  const status = view.querySelector('[data-prep-filter-status]');
  let disposed = false;

  function updateCounts() {
    let done = 0, total = 0;
    for (const group of view.querySelectorAll('[data-prep-group]')) {
      const inputs = [...group.querySelectorAll('input[data-check]')];
      const count = inputs.filter(input => input.checked).length;
      const label = group.querySelector('[data-prep-group-count]');
      if (label) label.textContent = count + '/' + inputs.length;
      done += count; total += inputs.length;
    }
    if (total) {
      const label = view.querySelector('[data-prep-overall-count]'), progress = view.querySelector('[data-prep-overall-progress]');
      if (label) label.textContent = done + ' / ' + total;
      if (progress) { progress.max = total; progress.value = done; }
    }
  }

  function applyFilter(openMatches = false) {
    if (!search) return;
    const query = search.value.trim().toLocaleLowerCase(), onlyRemaining = Boolean(remaining?.checked);
    filterState.set(profile, { query: search.value, remaining: onlyRemaining });
    let visible = 0;
    for (const group of view.querySelectorAll('[data-prep-group]')) {
      let groupCount = 0;
      for (const row of group.querySelectorAll('[data-prep-item]')) {
        const complete = Boolean(row.querySelector('input[data-check]')?.checked);
        row.hidden = (onlyRemaining && complete) || !String(row.dataset.prepSearch || '').toLocaleLowerCase().includes(query);
        if (!row.hidden) groupCount++;
      }
      group.hidden = groupCount === 0;
      if (openMatches && query && groupCount) group.open = true;
      visible += groupCount;
    }
    if (status) status.textContent = query || onlyRemaining ? visible + '개 항목 표시' : '';
  }

  function onInput(event) {
    if (event.target === search) applyFilter(true);
  }
  function onChange(event) {
    const target = event.target;
    if (target.matches?.('input[data-check]')) {
      target.closest('[data-prep-item]')?.classList.toggle('is-checked', target.checked);
      updateCounts(); applyFilter();
    }
    if (target === remaining) applyFilter();
    if (target.matches?.('[data-prep-meal-day]')) {
      for (const card of view.querySelectorAll('[data-prep-meal-card]')) {
        card.hidden = target.value !== '0' && card.dataset.prepMealCard !== target.value;
      }
    }
  }
  async function onClick(event) {
    const expand = event.target.closest?.('[data-prep-expand]');
    if (expand) {
      const groups = [...view.querySelectorAll('[data-prep-group]')].filter(group => !group.hidden);
      const shouldOpen = groups.some(group => !group.open);
      groups.forEach(group => { group.open = shouldOpen; });
      expand.textContent = shouldOpen ? '모두 접기' : '모두 펼치기';
    }
    const copy = event.target.closest?.('[data-prep-copy]');
    if (copy) {
      const field = view.querySelector('.prep-food-list'), message = view.querySelector('[data-prep-copy-status]');
      if (!field?.value) return;
      copy.disabled = true;
      try {
        if (!globalThis.navigator?.clipboard?.writeText) throw new Error('clipboard unavailable');
        await navigator.clipboard.writeText(field.value);
        if (!disposed && message) message.textContent = '예시를 복사했습니다. 실제 짐과 맞게 편집해 사용하세요.';
      } catch {
        if (!disposed) {
          field.focus(); field.select();
          if (message) message.textContent = '목록을 선택했습니다. 기기의 복사 메뉴를 사용하세요.';
        }
      } finally { if (!disposed) copy.disabled = false; }
    }
  }
  function onKeydown(event) {
    const active = event.target.closest?.('[data-prep-tab]');
    if (!active || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const tabs = [...view.querySelectorAll('[data-prep-tab]')], index = tabs.indexOf(active);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
      (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    event.preventDefault();
    tabs[next].focus(); tabs[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  view.addEventListener('input', onInput);
  view.addEventListener('change', onChange);
  view.addEventListener('click', onClick);
  view.addEventListener('keydown', onKeydown);
  updateCounts(); applyFilter();
  return () => {
    disposed = true;
    view.removeEventListener('input', onInput);
    view.removeEventListener('change', onChange);
    view.removeEventListener('click', onClick);
    view.removeEventListener('keydown', onKeydown);
  };
}
