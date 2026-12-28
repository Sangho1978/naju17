// Town and landmark centres, in latitude/longitude. Links join visits in travel order.
const places={
 chc:['크라이스트처치',-43.53,172.63],tekapo:['테카포',-44.00,170.48],
 cook:['아오라키 마운트쿡',-43.74,170.10],glentanner:['글렌태너',-43.91,170.13],
 cromwell:['크롬웰',-45.04,169.20],queen:['퀸즈타운',-45.03,168.66],
 glenorchy:['글레노키',-44.85,168.38],teanau:['테아나우',-45.42,167.72],
 milford:['밀포드사운드',-44.67,167.93],wanaka:['와나카',-44.70,169.14],
 haast:['하스트',-43.88,169.04],fox:['폭스 빙하 마을',-43.46,170.02],
 franz:['프란츠조셉',-43.39,170.18],hokitika:['호키티카',-42.72,170.96],
 grey:['그레이마우스',-42.45,171.21],puna:['푸나카이키',-42.12,171.33],
 arthur:['아서스패스',-42.94,171.56],castle:['캐슬힐',-43.23,171.72],
 westport:['웨스트포트',-41.75,171.60],murchison:['머치슨',-41.80,172.33],motueka:['모투에카',-41.11,173.01],kaiteriteri:['카이테리테리',-41.03647,173.01737],nelson:['넬슨',-41.27,173.28],
 havelock:['해블록',-41.28,173.77],picton:['픽턴',-41.289,174.007],blenheim:['블레넘',-41.51,173.96],kaikoura:['카이코우라',-42.40,173.68],gorebay:['고어베이',-42.85469,173.31192],cheviot:['체비엇',-42.81111,173.27397],amberley:['앰벌리',-43.149822,172.720205],kaiapoi:['카이아포이 LPG',-43.380229,172.660917],chcstay:['숙소 짐 하차',-43.531891,172.640447],fuel29:['디젤·AdBlue',-43.49920,172.54300],maui29:['Maui 반납',-43.475105,172.554968]
};
const shared=[['chc','tekapo'],['tekapo','cook','glentanner'],['glentanner','cromwell','queen'],['queen','glenorchy','queen'],['queen','teanau'],['teanau','milford','teanau'],['teanau','cromwell','wanaka'],['wanaka'],['wanaka','haast'],['haast','fox','franz']];
const tails={
 1:[['franz'],['franz','hokitika','grey','puna'],['puna','grey','arthur'],['arthur','castle','chc'],['chc']],
 2:[['wanaka','haast','fox','franz'],['franz','fox','franz'],['grey','puna','westport','murchison','motueka','kaiteriteri'],['kaiteriteri'],['kaiteriteri','motueka','nelson','havelock','picton'],['picton','blenheim','kaikoura'],['kaikoura','gorebay','cheviot','amberley','kaiapoi','chcstay','fuel29','maui29','chc']]
};
export function northernPoints(date){
 const route=tails[2][date-23];
 return route?.map(id=>({name:places[id][0],lat:places[id][1],lon:places[id][2],type:'sight',query:places[id][1]+','+places[id][2],description:'추천 북부 해안 경로의 지역 대표 위치'}))||[];
}
const milestones=['teanau','milford','queen','wanaka','tekapo','franz','puna','arthur','nelson','blenheim','kaikoura','chc'];
const names={1:'산악 귀환',2:'북부 해안 귀환'};
function graph(map,plan,selected=0){
 const start=plan===2?shared.slice(0,8):shared;const days=[...start,...tails[plan],['chc']];
 const g=map.geo;
 const xy=id=>{const [,lat,lon]=places[id];return [g.dx+(lon-g.lonmin)*g.fac*g.sc,g.dy+(g.latmax-lat)*g.sc];};
 const path=(ids,color,width)=>'<polyline points="'+ids.map(id=>xy(id).join(',')).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
 const color=plan===1?'#a54521':'#2856aa';
 const ids=days.flat(),active=days[selected-3]||[];
 const keys=[...new Set(ids)];
 const pins=keys.map((id,i)=>{const [x,y]=xy(id);return '<g><title>'+places[id][0]+'</title><circle cx="'+x+'" cy="'+y+'" r="5.2" fill="#203e35" stroke="white" stroke-width=".6"/><text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" fill="white" font-size="5.2" font-weight="700">'+(i+1)+'</text></g>';}).join('');
 return '<figure class="route-atlas"><figcaption>'+names[plan]+'</figcaption><svg viewBox="305 294 303 280" role="img" aria-label="'+names[plan]+' 남섬 전체 경로"><rect x="305" y="294" width="303" height="280" fill="#e5f1f3"/>'+map.coastline+path(start.flat(),'#397b63',1.8)+path(tails[plan].flat(),color,2.5)+(active.length?path(active,'#d99410',3.6):'')+pins+(active.length?active.map(id=>{const [x,y]=xy(id);return '<circle cx="'+x+'" cy="'+y+'" r="5" fill="none" stroke="#ac7200" stroke-width="1"/>';}).join(''):'')+'</svg><div class="atlas-keys">'+keys.map((id,i)=>'<span><b>'+(i+1)+'</b> '+places[id][0]+'</span>').join('')+'</div></figure>';
}
export function routeOverview(map,n,selected){
 const rows=tails[2].map((ids,i)=>'<tr><th>12/'+(23+i)+'</th><td>'+ids.map(id=>places[id][0]).join(' → ')+'</td></tr>').join('');
 return '<section class="atlas-section"><h2>'+(selected?'선택 날짜 지도':'남섬 전체 여행 지도')+'</h2><p>초록은 12/15~22, 파랑은 12/23~29 변경된 북부 해안 귀환 동선입니다. 지도 선은 지역 간 순서 표시이며 실제 도로 안내는 아래 길찾기 버튼을 이용하세요. 노란색은 선택한 날짜입니다.</p><div class="atlas-grid" style="grid-template-columns:minmax(0,1fr)">'+graph(map,2,selected)+'</div>'+(selected?'<a class="btn small" href="#map">전체 여행 지도</a>':'<details open><summary>12/23~29 변경된 북부 해안 일정</summary><table><thead><tr><th>날짜</th><th>방문 순서</th></tr></thead><tbody>'+rows+'</tbody></table></details>')+'</section>';
}
