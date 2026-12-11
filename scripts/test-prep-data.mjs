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
  if(tab!=='packing')assert.ok(html.includes('v1-20-10'),'Preserve the existing Milford reservation check');
  if(tab==='meals'){assert.equal((html.match(/data-meal-target=/g)||[]).length,57);assert.ok(html.includes('Fergburger'));assert.ok(html.includes('식단 편집'));}
}
// The requested default menu frequencies and stock quantities are exact.
const all=p.mealPlan.flatMap(r=>[r.breakfast,r.lunch,r.dinner]),b=p.mealPlan.map(r=>r.breakfast),l=p.mealPlan.map(r=>r.lunch),d=p.mealPlan.map(r=>r.dinner);
for(const [list,re,want] of [[all,/김칫국\(/,3],[all,/미역국/,3],[all,/계란국/,1],[b,/된장국\(5개\).*계란후라이/,3],[b,/북엇국/,3],[all,/소고기 무국/,2],[l,/라면 \d봉/,4],[all,/김치전/,1],[all,/감자전/,1],[all,/호박전/,1],[l,/잔치국수/,2],[b,/프렌치토스트/,3],[b,/시리얼/,3],[b,/볶음밥/,2],[l,/김치볶음밥/,2],[d,/제육볶음/,1]])assert.equal(list.filter(x=>re.test(x)).length,want,String(re));
assert.equal(l.reduce((sum,x)=>sum+Number(x.match(/라면 (\d)봉/)?.[1]||0),0),14);
assert.equal(all.reduce((sum,x)=>sum+Number(x.match(/햇반 (\d)개/)?.[1]||0),0),8);
const html=await readFile(new URL('../guide/shared-checklist.html',import.meta.url),'utf8');
const inline=html.match(/<script>\n(const cats=[\s\S]+?)<\/script>/)[1];
new Function(inline);
const base=inline.slice(0,inline.indexOf('state=migrateSplit(state);'));
const checklist=new Function('localStorage',base+';return {raw,baseCount,receiptBaseCount,migrateSplit,receiptPurchases,receiptTotal}')(undefined);
for(const item of ['마늘','양파','대파 (파)'])assert.ok(checklist.raw.some(row=>row[0]===item),item);
assert.equal(Object.values(checklist.receiptPurchases).flat().reduce((sum,r)=>sum+r[2],0),checklist.receiptTotal);
const old={receipts20261211:true,additions:[['개인 추가품','1',0]],[checklist.receiptBaseCount]:{done:true,owner:'공통'}};
assert.equal(checklist.migrateSplit(old)[checklist.baseCount].done,true,'Existing custom records must survive the split');
console.log(`Preparation verified: ${packing.length} packing items, ${p.shopping.length-1} shopping checks, ${p.carryFoods.length} food decisions, ${p.priceRows.length} price comparisons; meals ${counts.join('/')}.`);
