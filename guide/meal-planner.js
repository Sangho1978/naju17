// Restores the hansTrip menu-board interaction inside the current snuTrip notebook.
import {prepData} from './prep-data.js?v=47.0';
export const MEALS=['breakfast','lunch','dinner'];
const labels=['아침','점심','저녁'],types={cook:'직접 준비',outside:'외식·이동식',included:'투어 포함'};
const uiState=new Map();
const inventory=[
 ['건조블럭 김칫국','3회 · 3개씩(9개)'],['미역국','3회'],['계란국','1회'],
 ['건조블럭 된장국 + 계란후라이','3회 · 5개씩(15개)'],['북엇국','3회'],['소고기 무국','2회'],
 ['라면','4끼 · 4+3+4+3=14봉'],['햇반','첫 2박 · 3+2+3=8개'],
 ['김치전 / 감자전 / 호박전','각 1회'],['잔치국수','점심 2회'],
 ['프렌치토스트 / 시리얼','아침 각 3회'],['볶음밥','아침 2회'],['김치볶음밥','점심 2회'],['제육볶음','저녁 1회']
];
export const mealKey=(date,slot)=>'meal-plan-v1-'+date+'-'+slot;
export function mealValue(state,row,slot){
 const i=MEALS.indexOf(slot),fallback={text:row[slot]||'현장 상황에 맞춰 선택',type:row.types?.[i]||'cook'};
 try{
  const saved=JSON.parse(state?.notes?.[mealKey(row.date,slot)]||'null');
  if(saved&&typeof saved.text==='string'&&saved.text.trim()&&Object.hasOwn(types,saved.type))return {text:saved.text,type:saved.type};
 }catch{}
 return fallback;
}
export function mealRowFor(ctx,day){
 const row=prepData.mealPlan.find(r=>r.date===day.id);
 if(!row)return null;
 return Object.fromEntries(MEALS.map(slot=>[slot,mealValue(ctx.state,row,slot)]));
}
function model(ctx,dayIndex){
 const profile=ctx.state?.profile||'default';
 if(!uiState.has(profile))uiState.set(profile,{day:0,focus:3,query:'',filter:'all',selection:'',add:false});
 const m=uiState.get(profile);
 // A direct daily link opens its date; normal re-render preserves manual filter.
 if(dayIndex&&m.lastArgument!==dayIndex){m.day=dayIndex;m.focus=dayIndex;}
 if(!dayIndex&&m.lastArgument){m.day=0;}
 m.lastArgument=dayIndex||0;
 return m;
}
function counts(ctx){
 const out=MEALS.map(slot=>prepData.mealPlan.filter(r=>mealValue(ctx.state,r,slot).type==='cook').length);
 return [...out,out.reduce((a,b)=>a+b,0)];
}
function catalog(ctx,focus){
 // Recommended meal combinations and old hansTrip recipes are both available.
 const all=[],seen=new Set();
 const add=(id,text,type,group,slots=MEALS,days=null,extra=false)=>{
  if(typeof text!=='string'||!text||seen.has(text))return;
  seen.add(text);all.push({id,text,type,group,slots,days,extra});
 };
 for(const row of prepData.mealPlan){
  MEALS.forEach((slot,i)=>{
   if(row.types[i]==='cook')add('plan-'+row.dayIndex+'-'+slot,row[slot],'cook','추천 배치', [slot]);
  });
 }
 const custom=[
  ['북엇국','breakfast'],['프렌치토스트','breakfast'],['시리얼·우유','breakfast'],['볶음밥','breakfast'],
  ['건조블럭 김칫국','dinner'],['건조블럭 된장국','breakfast'],['미역국','dinner'],['계란국','dinner'],['소고기 무국','dinner'],
  ['라면','lunch,dinner'],['잔치국수','lunch,dinner'],['김치볶음밥','lunch'],['제육볶음','dinner'],
  ['김치전','lunch,dinner'],['감자전','lunch,dinner'],['호박전','lunch,dinner'],['양고기 구이','dinner'],
  ['소고기 구이','dinner'],['돼지고기 구이','dinner'],['햄구이','dinner'],['버섯구이','dinner'],['계란후라이','breakfast'],['햇반','breakfast,lunch,dinner']
 ];
 custom.forEach(([name,slot],i)=>add('ingredient-'+i,name,'cook','간단 메뉴·곁들임',slot.split(',')));
 const map={b:'breakfast',l:'lunch',d:'dinner'};
 for(const r of ctx.data?.food?.recipes||[])add('recipe-'+r.id,r.name,'cook','이전 hansTrip 요리',Array.from(r.meals||'bld',x=>map[x]).filter(Boolean));
 const i=focus-1;
 for(const p of ctx.data?.food?.places||[]){
  if(p.country==='nz'&&p.days?.includes(i))add('venue-'+p.id,(p.food||p.name)+' · '+p.name,'outside','선택 날짜의 현지 맛집',MEALS,p.days.map(v=>v+1));
 }
 for(const t of ctx.data?.food?.tastes||[]){
  if(t.country==='nz'&&t.days?.includes(i))add('taste-'+t.id,t.name,'cook','제철 음식·곁들임',MEALS,t.days.map(v=>v+1),true);
 }
 add('outside','현지식·외식','outside','이동·외식',MEALS);
 add('included','투어 포함 식사','included','이동·외식',MEALS);
 add('flight','기내식 / 공항 간단식','outside','이동·외식',MEALS);
 return all;
}
function palette(ctx,m){
 const e=ctx.esc,q=m.query.trim().toLowerCase();
 const menu=catalog(ctx,m.focus).filter(x=>(m.filter==='all'||m.filter==='outside'&&x.type!=='cook'||x.slots.includes(m.filter)&&x.type==='cook')&&(!q||[x.text,x.group].join(' ').toLowerCase().includes(q)));
 const groups=[...new Set(menu.map(x=>x.group))];
 return groups.map(group=>'<div class="meal-palette-group"><h4>'+e(group)+'</h4>'+menu.filter(x=>x.group===group).map(x=>'<button type="button" draggable="true" class="meal-menu-choice" data-meal-pick="'+e(x.id)+'" aria-pressed="'+(m.selection===x.id)+'">'+e(x.text)+(x.extra?' <small>곁들임</small>':'')+'</button>').join('')+'</div>').join('')||'<p class="meta">검색 결과 없음 · 칸에서 직접 수정할 수 있습니다.</p>';
}
function slotHTML(ctx,row,slot){
 const e=ctx.esc,value=mealValue(ctx.state,row,slot),i=MEALS.indexOf(slot);
 return '<div class="prep-meal-slot meal-edit-slot" data-meal-target="'+row.dayIndex+'|'+slot+'"><div><h3>'+labels[i]+'</h3><span class="prep-meal-type prep-meal-'+e(value.type)+'">'+e(types[value.type])+'</span></div><button type="button" class="meal-slot-button" data-meal-slot="'+row.dayIndex+'|'+slot+'" aria-label="'+e(row.date+' '+labels[i]+' '+value.text+' · 메뉴 배치')+'">'+e(value.text)+'</button><button type="button" class="meal-edit-button" data-meal-custom="'+row.dayIndex+'|'+slot+'">직접 수정</button></div>';
}
export function renderMealPlanner(ctx,dayIndex=0){
 const e=ctx.esc,m=model(ctx,dayIndex),rows=prepData.mealPlan,c=counts(ctx);
 return '<section class="meal-board" data-meal-board><div class="prep-section-head"><div><h2>19일 식단 편집</h2><p>메뉴를 선택한 뒤 날짜의 아침·점심·저녁을 누르세요. PC에서는 메뉴를 끌어 놓아도 됩니다. 곁들임 추가와 직접 수정도 지원합니다.</p></div></div>'+
 '<p class="prep-price-note">'+e(prepData.meta.mealAssumption)+'</p>'+
 '<details class="prep-disclosure" data-detail-key="meal-stock" open><summary><b>준비한 식재료 사용 계획</b><span>추천 초기 배치 기준</span></summary><div class="prep-disclosure-body meal-inventory">'+inventory.map(([name,qty])=>'<div><b>'+e(name)+'</b><span>'+e(qty)+'</span></div>').join('')+'</div></details>'+
 '<div class="prep-meal-summary" data-meal-counts>'+['아침','점심','저녁','직접 준비 총계'].map((name,i)=>'<span>'+name+' <b>'+c[i]+'회</b></span>').join('')+'</div>'+
 '<div class="prep-meal-controls"><label for="meal-date-filter">날짜별로 보기</label><select id="meal-date-filter" data-meal-date><option value="0">전체 식단</option>'+rows.map(r=>'<option value="'+r.dayIndex+'"'+(m.day===r.dayIndex?' selected':'')+'>'+e(r.date.slice(5).replace('-','/')+' · '+(ctx.data?.days?.[r.dayIndex-1]?.title||('DAY '+r.dayIndex)))+'</option>').join('')+'</select><a class="btn small" href="#checks/shopping">장보기</a><button type="button" class="btn small" data-meal-copy>식단 복사</button><button type="button" class="btn small" data-meal-reset>추천값 복원</button></div>'+
 '<div class="meal-board-layout"><aside class="meal-palette" aria-label="선택 가능한 메뉴"><div class="meal-palette-title"><h3>메뉴 선택</h3><span data-meal-focus>'+e(rows.find(r=>r.dayIndex===m.focus)?.date.slice(5)||'12-15')+' 기준</span></div><label class="sr-only" for="meal-search">메뉴 검색</label><input id="meal-search" data-meal-search type="search" placeholder="예: 북엇국, 양고기, 김치전" value="'+e(m.query)+'"><label class="sr-only" for="meal-filter">메뉴 분류</label><select id="meal-filter" data-meal-filter>'+[['all','전체 메뉴'],['breakfast','아침'],['lunch','점심'],['dinner','저녁'],['outside','외식·이동']].map(([v,label])=>'<option value="'+v+'"'+(m.filter===v?' selected':'')+'>'+label+'</option>').join('')+'</select><label class="meal-add"><input type="checkbox" data-meal-add'+(m.add?' checked':'')+'> 기존 메뉴에 곁들임으로 추가</label><div class="meal-picked" data-meal-status role="status" aria-live="polite">'+e(m.selection?'메뉴 선택됨 · 식사 칸을 누르세요.':'메뉴를 선택하세요.')+'</div><div class="meal-menu-list" data-meal-catalog>'+palette(ctx,m)+'</div></aside>'+
 '<div class="prep-meal-plan" data-meal-schedule>'+rows.map(row=>'<article class="prep-meal-day" data-prep-meal-card="'+row.dayIndex+'"'+(m.day&&m.day!==row.dayIndex?' hidden':'')+'><header><div><time datetime="'+row.date+'">'+e(row.date.slice(5).replace('-','/'))+'</time><button class="meal-day-focus" type="button" data-meal-focus-day="'+row.dayIndex+'">'+e(ctx.data?.days?.[row.dayIndex-1]?.title||('DAY '+row.dayIndex))+'</button></div><a class="prep-inline-link" href="#day/'+row.dayIndex+'">일정</a></header><div class="prep-meal-slots">'+MEALS.map(slot=>slotHTML(ctx,row,slot)).join('')+'</div><p class="prep-meal-note">'+e(row.note)+'</p></article>').join('')+'</div></div></section>';
}
export function bindMealPlanner(view,ctx,dayIndex=0){
 const root=view.querySelector('[data-meal-board]');if(!root)return ()=>{};
 const m=model(ctx,dayIndex);let busy=false,disposed=false,dragged=null,pointer=null;
 const q=sel=>root.querySelector(sel);
 const status=msg=>{if(!disposed&&q('[data-meal-status]'))q('[data-meal-status]').textContent=msg;};
 const updatePalette=()=>{if(disposed)return;q('[data-meal-catalog]').innerHTML=palette(ctx,m);q('[data-meal-focus]').textContent=prepData.mealPlan.find(r=>r.dayIndex===m.focus)?.date.slice(5)+' 기준';};
 function changeDay(day){m.day=day;m.focus=day||m.focus;root.querySelectorAll('[data-prep-meal-card]').forEach(c=>c.hidden=Boolean(day&&Number(c.dataset.prepMealCard)!==day));updatePalette();}
 function rowSlot(value){const [s,slot]=String(value).split('|'),row=prepData.mealPlan.find(r=>r.dayIndex===Number(s));return row&&MEALS.includes(slot)?{row,slot}:null;}
 function menu(id){return catalog(ctx,m.focus).find(x=>x.id===id);}
 async function save(target,value){
  if(!target||busy||typeof ctx.saveMeal!=='function')return;
  busy=true;try{
   await ctx.saveMeal(mealKey(target.row.date,target.slot),JSON.stringify(value));
   // app.js refreshes the shared note state on save; directly paint for focus-preserving screens too.
   ctx.state.notes[mealKey(target.row.date,target.slot)]=JSON.stringify(value);
   const old=root.querySelector('[data-meal-target="'+target.row.dayIndex+'|'+target.slot+'"]');
   if(!disposed&&old)old.outerHTML=slotHTML(ctx,target.row,target.slot);
   if(!disposed)q('[data-meal-counts]').querySelectorAll('b').forEach((b,i)=>b.textContent=counts(ctx)[i]+'회');
   status('저장됨 · '+target.row.date.slice(5)+' '+labels[MEALS.indexOf(target.slot)]+' 변경');
  }catch(e){status('저장하지 못했습니다: '+e.message);}finally{busy=false;}
 }
 function apply(value,id){
  const target=rowSlot(value),item=menu(id);if(!target||!item){status('메뉴를 먼저 선택하거나 직접 수정하세요.');return;}
  if(item.days&&!item.days.includes(target.row.dayIndex)){status('이 현지 메뉴는 다른 날짜의 동선입니다. 날짜를 먼저 선택하세요.');return;}
  const prev=mealValue(ctx.state,target.row,target.slot),adding=m.add||item.extra;
  void save(target,{text:adding?prev.text+' + '+item.text:item.text,type:adding?prev.type:item.type});
 }
 function onClick(ev){
  const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.mealPick){m.selection=b.dataset.mealPick;updatePalette();status('선택: '+(menu(m.selection)?.text||'')+' · 식사 칸을 누르세요.');}
  else if(b.dataset.mealSlot){if(m.selection)apply(b.dataset.mealSlot,m.selection);else status('오른쪽(모바일은 위) 메뉴를 선택하거나 직접 수정하세요.');}
  else if(b.dataset.mealFocusDay){m.focus=Number(b.dataset.mealFocusDay);updatePalette();status('이 날짜의 현지 맛집을 표시합니다.');}
  else if(b.dataset.mealCustom){const target=rowSlot(b.dataset.mealCustom);if(!target)return;const prev=mealValue(ctx.state,target.row,target.slot);
   const text=window.prompt('식사 메뉴를 직접 편집하세요.',prev.text);if(text===null||!text.trim())return;
   const type=window.prompt('식사 유형: 1 직접 준비 / 2 외식·이동식 / 3 투어 포함',prev.type==='cook'?'1':prev.type==='outside'?'2':'3');if(type===null)return;
   const nextType=({1:'cook',2:'outside',3:'included'})[type.trim()];if(!nextType){status('식사 유형은 1, 2, 3 중 입력하세요.');return;}
   void save(target,{text:text.trim().slice(0,500),type:nextType});
  }
  else if(b.hasAttribute('data-meal-copy')){
   const text=prepData.mealPlan.map(r=>[r.date,...MEALS.map((s,i)=>labels[i]+': '+mealValue(ctx.state,r,s).text)].join('\n')).join('\n\n');
   if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>status('19일 식단을 복사했습니다.')).catch(()=>window.prompt('식단 복사',text));else window.prompt('식단 복사',text);
  }
  else if(b.hasAttribute('data-meal-reset')&&!busy&&window.confirm('내 식단 편집을 모두 지우고 12/12 추천 식단으로 복원할까요?')){
   busy=true;(async()=>{try{for(const row of prepData.mealPlan)for(const slot of MEALS){const key=mealKey(row.date,slot);if(ctx.state.notes?.[key]){await ctx.saveMeal(key,'');ctx.state.notes[key]='';}}if(!disposed){root.querySelectorAll('[data-meal-target]').forEach(el=>{const t=rowSlot(el.dataset.mealTarget);el.outerHTML=slotHTML(ctx,t.row,t.slot);});q('[data-meal-counts]').querySelectorAll('b').forEach((el,i)=>el.textContent=counts(ctx)[i]+'회');status('추천값을 복원했습니다.');}}catch(e){status(e.message);}finally{busy=false;}})();
  }
 }
 function onChange(ev){const t=ev.target;if(t.matches('[data-meal-date]'))changeDay(Number(t.value));else if(t.matches('[data-meal-filter]')){m.filter=t.value;updatePalette();}else if(t.matches('[data-meal-add]'))m.add=t.checked;}
 function onInput(ev){if(ev.target.matches('[data-meal-search]')){m.query=ev.target.value;updatePalette();}}
 function onDragStart(ev){const b=ev.target.closest('[data-meal-pick]');if(!b)return;dragged=b.dataset.mealPick;ev.dataTransfer.setData('text/plain',dragged);ev.dataTransfer.effectAllowed='copy';}
 function onDragOver(ev){const slot=ev.target.closest('[data-meal-target]');if(slot&&dragged){ev.preventDefault();ev.dataTransfer.dropEffect='copy';slot.classList.add('meal-drag-over');}}
 function onDragLeave(ev){ev.target.closest('[data-meal-target]')?.classList.remove('meal-drag-over');}
 function onDrop(ev){const slot=ev.target.closest('[data-meal-target]');if(!slot||!dragged)return;ev.preventDefault();slot.classList.remove('meal-drag-over');apply(slot.dataset.mealTarget,dragged);dragged=null;}
 function onDragEnd(){dragged=null;root.querySelectorAll('.meal-drag-over').forEach(el=>el.classList.remove('meal-drag-over'));}
 const events={click:onClick,change:onChange,input:onInput,dragstart:onDragStart,dragover:onDragOver,dragleave:onDragLeave,drop:onDrop,dragend:onDragEnd};
 Object.entries(events).forEach(([n,fn])=>root.addEventListener(n,fn));
 return ()=>{disposed=true;Object.entries(events).forEach(([n,fn])=>root.removeEventListener(n,fn));};
}
