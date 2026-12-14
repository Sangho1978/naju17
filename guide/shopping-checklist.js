// Shopping records use existing notebook check/note storage; original item IDs never change.
const filters=new Map();
const PREFIX='shopping-v1-';
const CUSTOM=PREFIX+'custom-';
const CUSTOM_CATEGORIES=['한인마트 · 추가 품목','대형마트 · 추가 품목','생활용품점 / 대형마트 · 추가 품목'];
const marketNames=['한인마트','대형마트','생활용품점 / 대형마트'];
const noteKey=(id,field)=>PREFIX+field+'-'+id;
const checkKey=id=>'prep-shop-'+id;
const escNote=(ctx,key)=>String(ctx.readNote?.(key)??ctx.state?.notes?.[key]??'');
const isTotal=item=>item.kind==='total'||item.id==='vegetables';
const checked=(ctx,item)=>Boolean(ctx.state?.checks?.[checkKey(item.id)]);
const removed=(ctx,item)=>escNote(ctx,noteKey(item.id,'deleted'))==='1';
const getMarket=category=>String(category||'').split(' · ')[0];
const categoryOf=item=>item.category||'기본 장보기';
const fmt=v=>Array.isArray(v)?v.join(' · '):String(v??'');
const filterFor=ctx=>{
  const key=ctx.state?.profile||'default';
  if(!filters.has(key))filters.set(key,{query:'',status:'all',market:''});
  return filters.get(key);
};

export function shoppingItems(ctx,base){
  const rows=base.filter(item=>!isTotal(item));
  const seen=new Set(rows.map(x=>x.id));
  for(const [key,value] of Object.entries(ctx.state?.notes||{})){
    if(!key.startsWith(CUSTOM)||!value)continue;
    const id=key.slice(PREFIX.length);
    if(!/^custom-[0-9a-f-]{36}$/i.test(id)||seen.has(id))continue;
    try{
      const item=JSON.parse(value);
      const name=String(item.name||'').trim().slice(0,80);
      if(!name||!CUSTOM_CATEGORIES.includes(item.category))continue;
      rows.push({id,name,category:item.category,total:'',first:'',when:'',note:'',custom:true});seen.add(id);
    }catch{}
  }
  return rows;
}

function card(ctx,item){
  const e=ctx.esc, id=item.id, done=checked(ctx,item), qty=escNote(ctx,noteKey(id,'qty')),memo=escNote(ctx,noteKey(id,'memo')),profile=e(ctx.state?.profile||'default');
  const plan=fmt(item.first),total=fmt(item.total);
  const info=[total?'여행 전체: '+total:'',item.when?'보충: '+fmt(item.when):'',item.note||''].filter(Boolean);
  return '<article class="shop-check-row'+(done?' is-checked':'')+'" data-shop-row="'+e(id)+'" data-shop-search="'+e([item.name,categoryOf(item),plan,total,item.when,item.note].filter(Boolean).join(' '))+'">'+
    '<div class="shop-check-line"><label class="shop-check-label"><input type="checkbox" data-check="'+e(checkKey(id))+'"'+(done?' checked':'')+'><span><strong>'+e(item.name)+'</strong>'+
    (plan?'<small>첫 구매 추천: '+e(plan)+'</small>':'')+'</span></label>'+
    '<button type="button" class="shop-delete" data-shop-delete="'+e(id)+'" aria-label="'+e(item.name)+' 삭제">삭제</button></div>'+
    '<div class="shop-fields"><label>구매 수량<input type="text" autocomplete="off" maxlength="60" data-note="'+e(noteKey(id,'qty'))+'" data-note-profile="'+profile+'" value="'+e(qty)+'" placeholder="예: 2개, 500g"></label>'+
    '<label>간단 메모<input type="text" autocomplete="off" maxlength="240" data-note="'+e(noteKey(id,'memo'))+'" data-note-profile="'+profile+'" value="'+e(memo)+'" placeholder="예: 이미 있음, 브랜드"></label></div>'+
    (info.length?'<details class="shop-plan-detail" data-detail-key="shop-plan-'+e(id)+'"><summary>추천량·구매 참고</summary><p>'+info.map(e).join(' · ')+'</p></details>':'')+'</article>';
}

export function renderShoppingChecklist(ctx,base){
  const e=ctx.esc, filter=filterFor(ctx), rows=shoppingItems(ctx,base),live=rows.filter(x=>!removed(ctx,x)),trash=rows.filter(x=>removed(ctx,x));
  const done=live.filter(x=>checked(ctx,x)).length;
  const categories=[...new Set(live.map(categoryOf))];
  return '<section class="shop-checklist" data-shop-checklist>'+
    '<div class="shop-top"><div class="shop-progress-title"><div><h2>장보기 체크리스트</h2><p>구매 수량과 간단한 메모는 입력 후 자동 저장됩니다.</p></div><strong data-shop-count>'+done+' / '+live.length+'</strong></div>'+
    '<progress data-shop-progress max="'+Math.max(1,live.length)+'" value="'+done+'" aria-label="장보기 구매 완료율"></progress>'+
    '<div class="shop-progress-bottom"><span data-shop-remaining-count>남은 품목 '+(live.length-done)+'개</span><span data-shop-percent>완료 '+Math.round(done/Math.max(1,live.length)*100)+'%</span></div></div>'+
    '<div class="shop-tools"><div class="shop-filters"><label class="shop-search-label"><span>품목 검색</span><input type="search" data-shop-query placeholder="김치, 소고기, 세제…" value="'+e(filter.query)+'"></label>'+
    '<label><span>구매처</span><select data-shop-market><option value="">전체 마트</option>'+marketNames.map(x=>'<option value="'+e(x)+'"'+(filter.market===x?' selected':'')+'>'+e(x)+'</option>').join('')+'</select></label></div>'+
    '<div class="shop-filter-row"><div class="shop-segments" role="group" aria-label="구매 상태">'+[['all','전체'],['remaining','미구매'],['done','구매 완료']].map(([v,label])=>'<button type="button" data-shop-filter="'+v+'" aria-pressed="'+(filter.status===v)+'">'+label+'</button>').join('')+'</div>'+
    '<span data-shop-visible role="status"></span></div></div>'+
    '<details class="shop-add-panel" data-detail-key="shop-add"><summary>＋ 품목 추가</summary><form data-shop-add><label>품목명<input name="name" required maxlength="80" placeholder="추가할 품목"></label><label>구매처<select name="category">'+CUSTOM_CATEGORIES.map(c=>'<option value="'+e(c)+'">'+e(getMarket(c))+'</option>').join('')+'</select></label><button class="btn" type="submit">추가</button></form></details>'+
    '<div data-shop-groups>'+categories.map(cat=>{
      const items=live.filter(i=>categoryOf(i)===cat),count=items.filter(i=>checked(ctx,i)).length;
      return '<details class="prep-group shop-market-group" data-shop-group data-market="'+e(getMarket(cat))+'" data-detail-key="shopping-category-'+e(cat)+'" open>'+
       '<summary><span class="prep-group-title"><b>'+e(cat)+'</b></span><span class="prep-group-count" data-shop-group-count>'+count+' / '+items.length+'</span><span class="prep-chevron" aria-hidden="true"></span></summary>'+
       '<div class="shop-card-list">'+items.map(i=>card(ctx,i)).join('')+'</div></details>';
    }).join('')+'<div data-shop-empty class="shop-empty" hidden>현재 조건에 해당하는 품목이 없습니다.</div></div>'+
    '<details class="shop-trash" data-detail-key="shop-trash"><summary><span>삭제한 품목</span><b>'+trash.length+'개</b></summary>'+
    (trash.length?trash.map(i=>'<div class="shop-trash-row"><span>'+e(i.name)+'<small>'+e(categoryOf(i))+'</small></span><button type="button" class="btn small soft" data-shop-restore="'+e(i.id)+'">복원</button></div>').join(''):'<p>삭제한 품목이 없습니다.</p>')+
    '<p class="shop-trash-tip">삭제한 품목을 복원하면 기존 구매 체크·수량·메모가 유지됩니다.</p></details></section>';
}

export function bindShoppingChecklist(view,ctx,base){
  const root=view.querySelector('[data-shop-checklist]');
  if(!root)return ()=>{};
  const filter=filterFor(ctx), query=root.querySelector('[data-shop-query]'), market=root.querySelector('[data-shop-market]');
  let disposed=false,busy=false;
  const allRows=()=>[...root.querySelectorAll('[data-shop-row]')];
  function apply(openMatches=false){
    let visible=0;
    const searched=filter.query.trim().toLocaleLowerCase();
    for(const group of root.querySelectorAll('[data-shop-group]')){
      let count=0,complete=0,total=0;
      for(const row of group.querySelectorAll('[data-shop-row]')){
        const yes=row.querySelector('input[data-check]').checked;
        row.classList.toggle('is-checked',yes);complete+=Number(yes);total++;
        const detail=[row.dataset.shopSearch,...[...row.querySelectorAll('input[data-note]')].map(x=>x.value)].join(' ').toLocaleLowerCase();
        const matches=(!searched||detail.includes(searched))&&(!filter.market||group.dataset.market===filter.market)&&(filter.status==='all'||(filter.status==='done'?yes:!yes));
        row.hidden=!matches;if(matches)count++;
      }
      group.querySelector('[data-shop-group-count]').textContent=complete+' / '+total;
      group.hidden=!count;if(openMatches&&count)group.open=true;visible+=count;
    }
    const total=allRows().length, done=allRows().filter(x=>x.querySelector('input[data-check]').checked).length;
    root.querySelector('[data-shop-count]').textContent=done+' / '+total;
    root.querySelector('[data-shop-progress]').max=Math.max(1,total);
    root.querySelector('[data-shop-progress]').value=done;
    root.querySelector('[data-shop-remaining-count]').textContent='남은 품목 '+(total-done)+'개';
    const percent=root.querySelector('[data-shop-percent]');if(percent)percent.textContent='완료 '+Math.round(done/Math.max(1,total)*100)+'%';
    root.querySelector('[data-shop-visible]').textContent=visible+'개 표시';
    root.querySelector('[data-shop-empty]').hidden=visible!==0;
    root.querySelectorAll('[data-shop-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shopFilter===filter.status)));
  }
  function onInput(e){
    if(e.target===query){filter.query=query.value;apply(true);}
  }
  function onChange(e){
    if(e.target===market){filter.market=market.value;apply(true);}
    if(e.target.matches?.('input[data-check]'))apply();
  }
  async function persist(key,value,button,message){
    if(busy||typeof ctx.saveShopping!=='function')return;
    busy=true;if(button)button.disabled=true;
    try{
      await ctx.saveShopping(key,value);
      ctx.notify?.(message);
      if(!disposed)ctx.refreshShopping?.();
    }catch(err){ctx.notify?.(err?.message||'저장하지 못했습니다. 다시 시도하세요.');}
    finally{busy=false;if(button?.isConnected)button.disabled=false;}
  }
  function onClick(e){
    const button=e.target.closest?.('button');
    if(!button)return;
    if(button.dataset.shopFilter){filter.status=button.dataset.shopFilter;apply(true);return;}
    const deleting=button.dataset.shopDelete,restoring=button.dataset.shopRestore;
    if(deleting||restoring){
      e.preventDefault();e.stopPropagation();
      const id=deleting||restoring;
      if(!shoppingItems(ctx,base).some(x=>x.id===id))return;
      void persist(noteKey(id,'deleted'),deleting?'1':'',button,deleting?'목록에서 삭제했습니다. 하단에서 복원할 수 있습니다.':'품목을 복원했습니다.');
    }
  }
  function onSubmit(e){
    const form=e.target.closest?.('form[data-shop-add]');if(!form)return;
    e.preventDefault();e.stopPropagation();if(busy)return;
    const name=form.elements.name.value.trim(),category=form.elements.category.value;
    if(!name||!CUSTOM_CATEGORIES.includes(category)){ctx.notify?.('품목명과 구매처를 확인하세요.');return;}
    if(shoppingItems(ctx,base).some(x=>!removed(ctx,x)&&x.name.trim()===name&&getMarket(categoryOf(x))===getMarket(category))){ctx.notify?.('같은 구매처에 동일 품목이 있습니다.');return;}
    const id='custom-'+globalThis.crypto.randomUUID();
    filter.query='';filter.status='all';filter.market=getMarket(category);
    void persist(PREFIX+id,JSON.stringify({name,category}),form.querySelector('button[type="submit"]'),'품목을 추가했습니다.');
  }
  root.addEventListener('input',onInput);root.addEventListener('change',onChange);root.addEventListener('click',onClick);root.addEventListener('submit',onSubmit);
  apply();
  return ()=>{disposed=true;root.removeEventListener('input',onInput);root.removeEventListener('change',onChange);root.removeEventListener('click',onClick);root.removeEventListener('submit',onSubmit);};
}
