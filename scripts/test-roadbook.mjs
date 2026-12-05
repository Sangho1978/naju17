import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { roadbookData as road } from '../guide/roadbook-data.js';
import { prepData as prep } from '../guide/prep-data.js';
import { applyRoadbookTripUpdates } from '../guide/roadbook-trip-updates.js';
import { golfQuote, renderMarkets, renderGolf, renderDaySupplies, renderDayGolf } from '../guide/roadbook-ui.js';

const originalTrip = JSON.parse(await readFile(new URL('../guide/trip-data.json', import.meta.url), 'utf8'));
const trip = applyRoadbookTripUpdates(structuredClone(originalTrip));
assert.deepEqual(trip.docs, originalTrip.docs, 'Public planning updates must preserve existing document records');
assert.deepEqual(trip.milford, originalTrip.milford, 'Public planning updates must preserve confirmed Milford records');
const course = id => road.golf.courses.find(c => c.id === id);
const shop = id => road.shops.find(s => s.id === id);
for (const rows of [road.shops, road.stages, road.prices, road.golf.courses]) {
  assert.equal(new Set(rows.map(x => x.id)).size, rows.length);
}
for (const stage of road.stages) {
  assert.equal(trip.days[stage.dayIndex - 1].id, stage.date, 'Shopping must attach to the correct trip date');
  assert.ok(shop(stage.storeId), 'Every shopping stage must have a verified store');
  for (const id of stage.alternativeIds) assert.ok(shop(id));
}
for (const c of road.golf.courses) {
  assert.ok(trip.days[c.dayIndex - 1]);
  assert.ok(c.sources.length && c.address && c.query);
}
assert.match(shop('hornby').address, /418 Main South/);
assert.match(shop('three_parks').address, /83 Sir Tim Wallis/);
assert.match(shop('franz').holiday, /12\/25.*휴무/);
assert.match(prep.shopping.find(x => x.id === 'eggs').first, /^12개/);
assert.match(prep.mealPlan.find(x => x.date === '2026-12-16').lunch, /참치/);
assert.equal(trip.confirmedStays.find(x => x.key === 's16').typ, 'nonpowered');
assert.equal(trip.milford.participantsConfirmed, 1);

// Compare against independent calculations from the published visitor fee sheets.
for (const [id, nine, eighteen] of [
  ['queenstown_gc', 485, 920], ['wanaka_gc', 365, 585],
  ['arrowtown_gc', 560, 955], ['cairns_tekapo', 265, 280]
]) {
  assert.equal(golfQuote(course(id), 9, 3, true, false).total, nine);
  assert.equal(golfQuote(course(id), 18, 3, true, false).total, eighteen);
}
assert.equal(golfQuote(course('wanaka_gc'), 18, 2, true, false).total, 370);
assert.equal(golfQuote(course('queenstown_gc'), 9, 3, true, false).carts, 2);
assert.equal(golfQuote(course('queenstown_gc'), 9, 2, true, false).carts, 1);
assert.equal(golfQuote(course('frankton'), 9, 3, false, false).total, 151.5);
assert.equal(golfQuote(course('frankton'), 9, 3, true, false).total, null);
assert.equal(golfQuote(course('te_anau_gc'), 9, 3, true, false).known, 315);
assert.equal(golfQuote(course('te_anau_gc'), 9, 3, true, false).total, null);
assert.equal(golfQuote(course('arrowtown_gc'), 9, 3, true, true).total, null, 'Unavailable rental shoes cannot be treated as free');
assert.equal(golfQuote(course('queenstown_gc'), 18, 3, true, true).total, null, 'Unpublished shoe hire is unknown, not zero');
assert.equal(golfQuote(course('clearwater'), 9, 3, true, true).available, false);
const cw = golfQuote(course('clearwater'), 18, 3, true, true);
assert.equal(cw.known, 1215);
assert.equal(cw.knownMax, 1365);
assert.equal(cw.total, null, 'Clearwater club-rate applicability must be confirmed');
assert.equal(golfQuote(course('millbrook'), 18, 3, true, true).dateQuote, true);
assert.equal(golfQuote(course('millbrook'), 18, 3, true, true).total, null);

const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const ctx = {data:trip, state:{checks:{},profile:'qa'}, esc,
  heading:(a,b,c)=>`<h1>${esc(b)}</h1><p>${esc(c)}</p>`,
  external:(label,url,cls='')=>`<a class="${esc(cls)}" href="${esc(url)}">${esc(label)}</a>`};
for (const html of [renderMarkets(ctx), renderMarkets(ctx, 'franz'), renderGolf(ctx), renderGolf(ctx, 'clearwater'), ...trip.days.map(d => renderDaySupplies(ctx,d) + renderDayGolf(ctx,d))]) {
  assert.doesNotMatch(html, /undefined|NaN|\[object Object\]/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(ids.length, new Set(ids).size, 'No duplicate HTML ids');
}
const markets = renderMarkets(ctx, 'franz');
assert.match(markets, /google\.com\/maps\?q=/);
assert.match(markets, /Franz%20Josef/);
assert.match(markets, /12\/25/);
const golf = renderGolf(ctx);
assert.match(golf, /실제 견적 필요/);
assert.doesNotMatch(golf.slice(golf.indexOf('id="golf-millbrook"')), /<strong>NZ\$0/);
console.log(`Roadbook verified: ${road.shops.length} stores, ${road.stages.length} dated shopping plans, ${road.prices.length} retail comparisons, ${road.golf.courses.length} golf options. Visitor fees, cart rounding, rental uncertainty and dates verified.`);
