import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { prepData as p } from '../guide/prep-data.js';
import { renderPreparation } from '../guide/prep-ui.js';

const trip=JSON.parse(await readFile(new URL('../guide/trip-data.json',import.meta.url),'utf8'));
const counts=p.mealPlan.reduce((out,row)=>{row.types.forEach((type,i)=>{if(type==='cook')out[i]++});return out},[0,0,0]);
assert.deepEqual(counts,[p.meta.cookBreakfasts,p.meta.cookLunches,p.meta.cookDinners]);
assert.equal(counts.reduce((a,b)=>a+b,0),p.meta.groupMeals);
for(const row of p.mealPlan)assert.equal(trip.days[row.dayIndex-1].id,row.date,'Meal links must point to the correct trip day');
const milford=p.mealPlan.find(row=>row.date==='2026-12-20');
assert.equal(milford.types[1],'included');
assert.match(milford.note,/바우처.*1명/,'Do not turn the one confirmed voucher into three confirmed reservations');
assert.match(milford.note,/동행2명/);
assert.equal(trip.milford.participantsConfirmed,1);
assert.equal(p.meta.riceKg,5);
assert.ok(p.meta.riceKg>=16*p.meta.people*0.09,'Rice must cover the stated 16 shared rice meals');

const packing=p.packingGroups.flatMap(x=>x.items);
for(const rows of [packing,p.shopping,p.carryFoods,p.entryChecklist,p.priceRows]){
  assert.equal(new Set(rows.map(x=>x.id)).size,rows.length,'IDs must remain unique within each saved category');
  for(const row of rows){
    for(const id of row.sourceIds||[])assert.ok(p.sources[id]?.url,`Missing source ${id}`);
    for(const id of row.reviewIds||[])assert.ok(p.reviews.some(x=>x.id===id),`Missing review ${id}`);
  }
}
for(const id of ['fresh','fresh_garlic','pork_products','honey','dry_soup','pork_ingredient_exception','neoguri','ojingeo','seafood-unknown']){
  assert.notEqual(p.carryFoods.find(x=>x.id===id)?.decision,'bring',`${id} cannot be a carry-from-Korea recommendation without conditions`);
}
assert.equal(p.priceRows.length,20);
for(const row of p.priceRows){assert.ok(row.nzd>0&&row.krw>0);assert.equal(row.sourceIds.length,2);assert.match(row.note,/수집 시점/);}
const rice=p.priceRows.find(x=>x.id==='rice');assert.equal(rice.nzd,21.9/5);
const ramen=p.priceRows.find(x=>x.id==='ramen');assert.equal(ramen.nzd,13.99);assert.equal(ramen.krw,4150);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ctx={data:trip,state:{checks:{'prep-pack-passport':true},profile:'qa'},esc,icon:()=>'',heading:(a,b,c)=>`<h1>${esc(b)}</h1><p>${esc(c)}</p>`,external:(label,url)=>`<a href="${esc(url)}">${esc(label)}</a>`,mapURL:x=>'https://example.test/?q='+encodeURIComponent(x),checkRows:rows=>rows.map(x=>`<input data-check="${esc(x.id)}">`).join('')};
for(const tab of ['packing','shopping','entry','prices','meals','audit']){
  const html=renderPreparation(ctx,tab);
  assert.doesNotMatch(html,/undefined|NaN|\[object Object\]/);
  for(const marker of ['data-check','data-detail-key']){
    const ids=[...html.matchAll(new RegExp(`${marker}="([^"]+)"`,'g'))].map(x=>x[1]);
    assert.equal(new Set(ids).size,ids.length,`${tab}: duplicate ${marker}`);
  }
  assert.ok(html.includes('v1-20-10'),'Preserve the existing Milford reservation check');
}
console.log(`Preparation verified: ${packing.length} packing items, ${p.shopping.length-1} shopping checks, ${p.carryFoods.length} food decisions, ${p.priceRows.length} price comparisons; meals ${counts.join('/')}.`);
