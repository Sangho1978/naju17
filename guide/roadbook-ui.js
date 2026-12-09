import { roadbookData as road } from './roadbook-data.js?v=46.0';

const list = x => Array.isArray(x) ? x : [];
const money = n => 'NZ$' + Number(n).toLocaleString('ko-KR', { maximumFractionDigits: 2 });
const krw = n => Math.round(n * road.meta.fx.rate).toLocaleString('ko-KR') + '원';
const md = d => String(d).slice(5).replace('-', '/');
const shopById = id => road.shops.find(s => s.id === id);
const mapQuery = s => s.query || [s.name, s.address, 'New Zealand'].filter(Boolean).join(', ');
const mapLink = s => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery(s));
const directions = s => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapQuery(s)) + '&travelmode=driving';
const refs = (ctx, rows) => '<div class="road-sources">' + [...new Map(list(rows).map(s=>[s.url,s])).values()].map(s => ctx.external(s.label, s.url, 'road-source')).join('') + '</div>';

export function roadMapTabs(selected = 'route') {
  return '<nav class="road-map-tabs" aria-label="지도 종류">' + [['route', '#map', '여행 동선'], ['markets', '#markets', '마트·장보기'], ['golf', '#golf', '골프장']].map(([id, url, title]) =>
    `<a href="${url}"${selected === id ? ' aria-current="page"' : ''}>${title}</a>`).join('') + '</nav>';
}

function mapFrame(ctx, place, kind) {
  const e = ctx.esc;
  return `<div class="road-map-view"><iframe title="${e(place.name)} 위치 지도" src="https://www.google.com/maps?q=${encodeURIComponent(mapQuery(place))}&output=embed&hl=ko" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><div class="road-map-caption">매장명·공식 주소로 조회한 Google 지도입니다. 지도 로딩이 안 되면 아래 새 창 버튼을 이용하세요.</div></div><article class="road-map-info"><span class="road-eyebrow">${e(place.region)} · ${kind === 'golf' ? '골프장' : '장보기'}</span><h2>${e(place.name)}</h2><p class="road-address">${e(place.address)}</p>${place.opening ? `<p><b>운영 안내</b> ${e(place.opening)}</p>` : ''}${place.holiday ? `<p class="road-warning">${e(place.holiday)}</p>` : ''}${place.bestBuys ? `<p><b>여기서 살 것</b> ${e(place.bestBuys.join(' · '))}</p>` : ''}${place.note ? `<p>${e(place.note)}</p>` : ''}<div class="actions">${ctx.external('Google 지도 열기', mapLink(place), 'btn small soft')}${ctx.external('현재 위치에서 길찾기', directions(place), 'btn small')}${place.website ? ctx.external('공식 안내', place.website, 'btn small') : ''}</div>${refs(ctx, place.sources)}</article>`;
}

function powerGuide(ctx) {
  const e = ctx.esc, p = road.power;
  return `<section class="road-power"><header><span class="road-eyebrow">12/15 · 12/16 모두 무전원</span><h2>${e(p.title)}</h2><p>${e(p.summary)}</p></header><div class="road-power-grid">${p.states.map(s => `<article><span class="road-badge ${s.id === 'cold' ? 'road-green' : 'road-amber'}">${e(s.label)}</span><h3>${e(s.title)}</h3><p>${e(s.description)}</p><ul>${s.items.map(x => `<li>${e(x)}</li>`).join('')}</ul></article>`).join('')}</div><details data-detail-key="road-power-checks"><summary>인수할 때 확인할 것·첫 두 밤 취사</summary><div class="road-detail"><ul>${p.checks.map(x => `<li>${e(x)}</li>`).join('')}</ul><div class="road-first-meals">${p.firstMeals.map(m => `<article><b>${e(md(m.date))}</b><p>${e(m.menu)}</p><small>${e(m.backup)}</small></article>`).join('')}</div>${refs(ctx, p.sources)}</div></details></section>`;
}

function stageCard(ctx, stage) {
  const e = ctx.esc, main = shopById(stage.storeId);
  const alternates = list(stage.alternativeIds).map(shopById).filter(Boolean);
  return `<article class="road-stage" id="road-stage-${e(stage.id)}"><header><time datetime="${e(stage.date)}">${e(md(stage.date))}</time><div><span class="road-eyebrow">${e(stage.when)}</span><h3>${e(stage.title)}</h3></div><a class="btn small" href="#day/${stage.dayIndex}">이날 일정</a></header><div class="road-stage-body"><p>${e(stage.purpose)}</p><div class="road-stage-store"><b>${e(main.name)}</b><span>${e(main.address)}</span><div class="actions"><a class="btn small soft" href="#markets/${e(main.id)}">마트 지도·구매 추천</a>${ctx.external('길찾기', directions(main), 'btn small')}</div></div><div class="road-buy-summary">${stage.items.slice(0, 3).map(x => `<span><b>${e(x.name)}</b> ${e(x.quantity)}</span>`).join('')}</div><details data-detail-key="road-stage-list-${e(stage.id)}"><summary>구매 수량·대안·다음 보충 보기</summary><div class="road-detail"><ul class="road-buy-list">${stage.items.map(x => `<li><b>${e(x.name)}</b><strong>${e(x.quantity)}</strong>${x.note ? `<span>${e(x.note)}</span>` : ''}</li>`).join('')}</ul>${alternates.length ? `<p><b>대체 장소</b> ${alternates.map(s => `<a href="#markets/${e(s.id)}">${e(s.name)}</a>`).join(' · ')}. ${e(stage.alternativeNote || '기본 매장과 대안 중 필요한 한 곳만 선택합니다.')}</p>` : ''}<p class="road-next-buy"><b>다음 보충</b> ${e(stage.next)}</p>${stage.note ? `<p class="road-warning">${e(stage.note)}</p>` : ''}</div></details></div></article>`;
}

function retailComparison(ctx) {
  const e = ctx.esc;
  return `<section class="road-section" id="road-prices"><header class="road-section-heading"><div><span class="road-eyebrow">같은 상품·같은 용량</span><h2>어디서 사는 게 유리할까</h2></div><a href="#checks/prices" class="btn small">한국·NZ 물가도 보기</a></header><p>${e(road.priceNote)}</p><div class="road-table-scroll"><table class="road-price-table"><caption>공식 온라인 지점별 표시가격 표본 · NZD · 조회 ${e(road.meta.checkedAt)}</caption><thead><tr><th scope="col">품목</th><th scope="col">${e(road.priceStoreA)}</th><th scope="col">${e(road.priceStoreB)}</th><th scope="col">차이·구매 판단</th></tr></thead><tbody>${road.prices.map(p => `<tr><th scope="row">${e(p.name)}<small>${e(p.pack)}</small></th><td>${money(p.a.price)}<small>${e(p.a.condition || '일반 표시가')}</small>${ctx.external('판매가 근거', p.a.url, 'road-source')}</td><td>${money(p.b.price)}<small>${e(p.b.condition || '일반 표시가')}</small>${ctx.external('판매가 근거', p.b.url, 'road-source')}</td><td><b>${p.a.price === p.b.price ? '표시가 같음' : money(Math.abs(p.b.price - p.a.price)) + ' 차이'}</b><small>${e(p.note)}</small></td></tr>`).join('')}</tbody></table></div><div class="road-buy-rules">${road.buyRules.map(r => `<article><h3>${e(r.title)}</h3><p>${e(r.text)}</p></article>`).join('')}</div></section>`;
}

export function renderMarkets(ctx, storeId = '', embedded = false) {
  const e = ctx.esc, selected = shopById(storeId) || road.shops[0];
  return `<div class="roadbook road-markets" data-roadbook="markets">${embedded ? '' : ctx.heading('SHOPPING ALONG OUR ROUTE', '구간별 마트·장보기', '3명 · 첫 두 밤 무전원 · 어느 날, 어디서, 얼마나 살지 연결했습니다.')}${roadMapTabs('markets')}<div class="road-jump-links"><a href="#markets/${e(selected.id)}" data-road-jump="road-store-map">마트 위치</a><button type="button" data-road-jump="road-stages">구간별 구매</button><button type="button" data-road-jump="road-prices">지점 가격 비교</button><a href="#checks/shopping">전체 수량 체크</a></div>${powerGuide(ctx)}<section class="road-section" id="road-store-map"><header class="road-section-heading"><div><span class="road-eyebrow">이동 경로에서 찾기</span><h2>마트 위치와 추천 구매품</h2></div><label class="road-select-label">매장 선택<select data-road-store>${road.shops.map(s => `<option value="${e(s.id)}"${selected.id === s.id ? ' selected' : ''}>${e(s.region + ' · ' + s.name)}</option>`).join('')}</select></label></header><div class="road-map-layout">${mapFrame(ctx, selected, 'store')}</div><p class="road-muted">대안 매장까지 모두 방문하는 계획은 아닙니다. 냉장고 상태와 실제 잔량을 보고 필요한 매장 한 곳을 고르세요.</p></section><section class="road-section" id="road-stages"><header class="road-section-heading"><div><span class="road-eyebrow">날짜 순 구매 계획</span><h2>장을 보는 날과 그냥 지나가는 날</h2></div></header><p>${e(road.stageIntro)}</p><div class="road-stage-grid">${road.stages.map(s => stageCard(ctx, s)).join('')}</div></section>${retailComparison(ctx)}<p class="road-muted">장보기·골프 추천은 예약 또는 주문이 아닙니다. 식품 반입은 <a href="#checks/entry">입국·식품 기준</a>, 전체 구매 체크는 <a href="#checks/shopping">3인 장보기</a>에서 이어집니다.</p></div>`;
}

export function renderDaySupplies(ctx, day) {
  const e = ctx.esc, stages = road.stages.filter(s => s.date === day.id);
  const message = road.dayNotes?.[day.id];
  if (!stages.length && !message) return '';
  return `<section class="panel road-day-supplies"><span class="road-eyebrow">오늘 장보기·보관</span><h2>${day.dayIndex <= 4 ? '무전원 야영 준비' : '다음 구간까지 필요한 만큼'}</h2>${stages.map(s => { const store = shopById(s.storeId); return `<p><b>${e(s.when)}</b><br>${e(store.name)}</p><p>${e(s.items.slice(0, 3).map(i => i.name + ' ' + i.quantity).join(' · '))}</p><div class="actions"><a class="btn small soft" href="#markets/${e(store.id)}">매장 지도·구매량</a>${ctx.external('길찾기', directions(store), 'btn small')}</div>`; }).join('')}${message ? `<p class="road-warning">${e(message)}</p>` : ''}</section>`;
}

export function renderDayGolf(ctx, day) {
  const e = ctx.esc, courses = road.golf.courses.filter(c => c.dayIndex === day.dayIndex && c.recommended);
  if (!courses.length) return '';
  return `<section class="panel road-day-golf"><span class="road-eyebrow">일정과 교체할 선택 체험</span><h2>이날 골프를 넣는다면</h2><p>${e(courses.map(c => c.name).join(' · '))}</p><p>${e(road.golf.dayNotes[day.id] || '')}</p><a class="btn small" href="#golf/${e(courses[0].id)}">클럽·카트 포함 비용 보기</a></section>`;
}

export function golfQuote(course, holes = 18, people = 3, ride = true, shoes = false) {
  const fees = course.fees[String(holes)];
  if (!fees) return { available: false, total: null, known: 0, pending: [], lines: [] };
  if (course.requiresDateQuote) return { available: true, dateQuote: true, total: null, known: 0, pending: ['방문일 코스·정비기간 요금'], lines: [] };
  const count = Math.max(1, Math.min(3, Number(people) || 3));
  const carts = ride && !fees.cartIncluded ? Math.ceil(count / (fees.cartCapacity || 2)) : 0;
  const lines = [], pending = [];
  const add = (name, price, n) => {
    if (!n) return;
    if (typeof price === 'number' && Number.isFinite(price)) lines.push({ name, unit: price, count: n, amount: price * n });
    else pending.push(name);
  };
  add('그린피', fees.green, count);
  add('클럽 대여' + (fees.clubLabel ? ' · ' + fees.clubLabel : ''), fees.club, count);
  if (fees.clubRateUnconfirmed) pending.push('클럽 $50/$100 적용 조건 확인');
  if (ride) {
    if (fees.cartUnavailable) pending.push('카트 이용 불가');
    else if (fees.cartIncluded) lines.push({ name: '카트 포함', unit: 0, count, amount: 0 });
    else add('2인승 카트', fees.cart, carts);
    if (fees.cartUnitUnconfirmed) pending.push('카트 대당 요금·좌석 확인');
  }
  if (!ride && typeof fees.trundler === 'number') add('수동 트롤리', fees.trundler, count);
  if (shoes) {
    if (course.shoesUnavailable) pending.push('신발 대여 없음 · 개인 신발 필요');
    else add('신발 대여', fees.shoes, count);
  }
  const known = lines.reduce((sum, row) => sum + row.amount, 0);
  const knownMax = known + (typeof fees.clubMax === 'number' && fees.clubMax > fees.club ? count * (fees.clubMax - fees.club) : 0);
  return { available: true, total: pending.length ? null : known, known, knownMax, pending, lines, carts, people: count };
}

function quoteMarkup(ctx, course, options) {
  const e = ctx.esc, q = golfQuote(course, options.holes, options.people, options.ride, options.shoes);
  if (!q.available) return '<div class="road-golf-quote"><b>이 홀 수의 국제 방문객 요금 미공개</b><p>해당 조건은 골프장 견적이 필요합니다.</p></div>';
  if (q.dateQuote) return '<div class="road-golf-quote"><b>12/18 정비기간 · 실제 견적 필요</b><p>코스와 적용 요금이 확인되기 전에는 총액을 확정하지 않습니다. 아래에 일반 성수기 참고값을 분리했습니다.</p></div>';
  const range = q.knownMax > q.known;
  return `<div class="road-golf-quote"><span>${q.total === null ? '미확인 조건이 있는 계획 금액' : '선택 조건의 계획 합계'} · ${q.people}명</span><strong>${money(q.known)}${range ? '–' + money(q.knownMax).replace('NZ$','') : ''}${q.total === null ? '<small> + 확인 필요</small>' : ''}</strong><small>약 ${krw(q.known)}${range ? '–' + krw(q.knownMax) : ''}${q.total === null ? ' · 미확인 조건 별도' : ' · 1인 평균 ' + money(q.total / q.people) + (range ? '–' + money(q.knownMax / q.people) : '')}</small><ul>${q.lines.map(l => `<li><span>${e(l.name)} ${money(l.unit)} × ${l.count}</span><b>${money(l.amount)}</b></li>`).join('')}</ul>${range ? '<p class="road-muted">클럽 대여료는 $50/$100의 적용 조건이 미공개입니다. 항목은 $50 기준이며, $100이 적용되면 1세트당 $50 추가하는 잠정 범위입니다.</p>' : ''}${q.pending.length ? `<p class="road-warning">${e(q.pending.join(' · '))}</p>` : ''}</div>`;
}

function golfCard(ctx, c, options) {
  const e = ctx.esc;
  return `<article class="road-golf-card" id="golf-${e(c.id)}"><header><span class="road-badge road-purple">${e(c.tag)}</span><span>${e(c.slot)}</span><h2>${e(c.name)}</h2><p>${e(c.description)}</p></header><div data-golf-quote="${e(c.id)}">${quoteMarkup(ctx, c, options)}</div><details data-detail-key="golf-details-${e(c.id)}"><summary>9·18홀 요금표·대여 조건·일정 조정</summary><div class="road-detail"><div class="road-table-scroll"><table class="road-fee-table"><thead><tr><th scope="col">조건</th><th scope="col">9홀</th><th scope="col">18홀</th></tr></thead><tbody>${[['green', '그린피 / 1명'], ['club', '클럽 / 1세트'], ['cart', '카트 / 1대'], ['shoes', '신발 / 1명']].map(([key, label]) => `<tr><th scope="row">${label}</th>${[9, 18].map(h => { const f = c.fees[String(h)]; const v = f?.[key]; return `<td>${key === 'cart' && f?.cartIncluded ? '그린피에 포함' : key === 'cart' && f?.cartUnavailable ? '대여 없음' : key === 'cart' && f?.cartUnitUnconfirmed ? money(v) + ' · 단위 확인' : key === 'shoes' && c.shoesUnavailable ? '대여 없음' : typeof v === 'number' ? money(v) + (key === 'club' && f.clubMax ? ' / ' + money(f.clubMax) : '') : '공개가 미확인'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p><b>요금 적용</b> ${e(c.rateBasis)}</p><p><b>일정 조정</b> ${e(c.schedule)}</p><p><b>대여·예약</b> ${e(c.rentalNote)}</p>${c.caution ? `<p class="road-warning">${e(c.caution)}</p>` : ''}${c.referenceNote ? `<p class="road-warning">${e(c.referenceNote)}</p>` : ''}${refs(ctx, c.sources)}</div></details><div class="road-golf-actions actions"><a class="btn small" href="#golf/${e(c.id)}" data-golf-map="${e(c.id)}">골프장 위치</a>${ctx.external('공식 요금·예약', c.website, 'btn small soft')}<a class="btn small" href="#day/${c.dayIndex}">추천일 일정</a></div></article>`;
}

const golfState = { holes: 18, people: 3, ride: true, shoes: false };
function golfConditionsText() {
  return `${golfState.holes}홀 · ${golfState.people}명 · 클럽 ${golfState.people}세트 · ${golfState.ride ? '2인승 카트 대여 시 ' + Math.ceil(golfState.people / 2) + '대' : '도보 · 공개 요금이 있는 수동 트롤리 포함'}${golfState.shoes ? ' · 신발 대여 추가' : ' · 신발 개인 준비'}. 공개가 없는 항목은 합계 확정 대신 추가 확인으로 표시합니다.`;
}
export function renderGolf(ctx, selectedId = '') {
  const e = ctx.esc, g = road.golf, selected = g.courses.find(c => c.id === selectedId);
  return `<div class="roadbook road-golf" data-roadbook="golf">${ctx.heading('GOLF ON THE SOUTH ISLAND', '골프·클럽 대여 비용', '한국에서 방문하는 성인 3명 기준 · 관광 일정과 바꿔 넣는 선택 체험')}${roadMapTabs('golf')}<section class="road-golf-intro"><span class="road-eyebrow">이번 동선에서의 추천</span><h2>${e(g.title)}</h2><p>${e(g.summary)}</p><div class="road-golf-top-picks">${g.topPicks.map(p => `<a href="#golf/${e(p.id)}"><span>${e(p.label)}</span><b>${e(g.courses.find(c => c.id === p.id)?.name)}</b></a>`).join('')}</div></section><section class="road-golf-controls" aria-label="골프 비용 계산 조건"><label>라운드<select data-golf-option="holes"><option value="9"${golfState.holes === 9 ? ' selected' : ''}>9홀</option><option value="18"${golfState.holes === 18 ? ' selected' : ''}>18홀</option></select></label><label>인원<select data-golf-option="people">${[1, 2, 3].map(n => `<option value="${n}"${golfState.people === n ? ' selected' : ''}>${n}명 · 클럽 ${n}세트</option>`).join('')}</select></label><label class="road-toggle"><input type="checkbox" data-golf-option="ride"${golfState.ride ? ' checked' : ''}>전원 카트 이용</label><label class="road-toggle"><input type="checkbox" data-golf-option="shoes"${golfState.shoes ? ' checked' : ''}>신발도 대여</label></section><p class="road-golf-calculation" data-golf-calculation aria-live="polite">${e(golfConditionsText())}</p><p class="road-muted">원화 환산: NZ$1 = ${road.meta.fx.rate.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}원 · ${e(road.meta.fx.date)} 기준. 실제 카드 수수료·환율 별도. 공·티·장갑은 포함 명시된 상품 외 별도이며, 대여 신발이 없는 코스도 있습니다.</p>${selected ? `<section class="road-section" id="road-golf-map"><header class="road-section-heading"><h2>${e(selected.name)} 위치</h2></header><div class="road-map-layout">${mapFrame(ctx, selected, 'golf')}</div></section>` : ''}<div class="road-golf-grid">${g.courses.map(c => golfCard(ctx, c, golfState)).join('')}</div><section class="road-golf-checks"><h2>예약 전 같이 확인할 것</h2><ul>${g.bookingChecks.map(x => `<li>${e(x)}</li>`).join('')}</ul><p>${e(g.unbookedNote)}</p></section></div>`;
}

export function bindRoadbook(root, ctx) {
  const onChange = event => {
    const el = event.target;
    if (el.matches?.('[data-road-store]')) { location.hash = 'markets/' + el.value; return; }
    const key = el.dataset?.golfOption;
    if (!key) return;
    golfState[key] = el.type === 'checkbox' ? el.checked : Number(el.value);
    for (const node of root.querySelectorAll('[data-golf-quote]')) {
      const c = road.golf.courses.find(c => c.id === node.dataset.golfQuote);
      if (c) node.innerHTML = quoteMarkup(ctx, c, golfState);
    }
    const status = root.querySelector('[data-golf-calculation]');
    if (status) status.textContent = golfConditionsText();
  };
  const onClick = event => {
    const jump = event.target.closest?.('[data-road-jump]');
    if (jump) { event.preventDefault(); root.querySelector('#' + jump.dataset.roadJump)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  };
  root.addEventListener('change', onChange); root.addEventListener('click', onClick);
  const hash = globalThis.location?.hash || '';
  const anchor = hash.startsWith('#markets/') ? '#road-store-map' : hash.startsWith('#golf/') ? '#road-golf-map' : '';
  const frame = anchor ? requestAnimationFrame(() => root.querySelector(anchor)?.scrollIntoView({ block: 'start' })) : null;
  return () => { if (frame !== null) cancelAnimationFrame(frame); root.removeEventListener('change', onChange); root.removeEventListener('click', onClick); };
}
