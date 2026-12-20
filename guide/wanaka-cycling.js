// Wānaka cycling recommendations · 2026-12-20 · public travel information only.
export const bikeStops = {
 start:['와나카 관광안내소 / 시내',-44.694976,169.135216,'호숫가 출발·복귀 기준점'],
 eely:['Eely Point',-44.68036,169.11946,'소나무 숲, 작은 반도, 보트·호수 전망'],
 bremner:['Bremner Bay',-44.678068,169.122820,'얕고 잔잔한 호수와 자갈 해변'],
 beacon:['Beacon Point',-44.664280,169.123315,'호수와 남알프스 파노라마'],
 outlet:['Lake Wānaka Outlet (캠프 인근)',-44.664435,169.148530,'클루서강 발원지 주변의 푸른 물빛'],
 river:['Outlet Track (강변 참고점)',-44.66986,169.16965,'맑은 클루서강·그늘진 숲길, 약 3km 트랙'],
 albert:['Albert Town (Gunn Road 트랙 입구 인근)',-44.672412,169.183621,'강변 마을, 점심·카페 후 복귀'],
 tree:['That Wānaka Tree',-44.698479,169.117461,'호수 속 버드나무와 설산 사진; 좌표는 나무 위치이므로 물가에서 감상'],
 rippon:['Rippon Winery',-44.695491,169.105506,'포도밭·루비섬 전망; 시음 30분 무료, 예약 필수. 음주 후 주행 금지'],
 waterfall:['Waterfall Creek / Ruby Island Road 주차장 인근',-44.686973,169.097292,'호숫가·루비섬 전망, 쉬운 코스 반환점'],
 damper:['Damper Bay (만의 위치)',-44.656222,169.065944,'조용한 자갈 해변 및 만의 풍경; 좌표는 수역 참고점, 트랙 표지판 이용'],
 glendhu:['Glendhu Bay (주차장 인근)',-44.668613,169.033833,'호수·마운트 어스파이어링 전망'],
 hawea:['Lake Hāwea Esplanade',-44.6102,169.2761,'하웨아 호수 전망, 셔틀 하차 후 출발'],
 wave:['Hawea River Wave / Camp Hill Bridge',-44.650070,169.245927,'강 서핑·카약 파도 관람 (활동 여부는 현장 상황에 따름)']
};
export const bikeShops=[
 ['Green Toad',-44.695600,169.134088,'139 Ardmore Street, Pembroke Mall','09:00–17:00',35,45,60,85,'https://green-toad.squarespace.com/bike-rentals','전기자전거 최저 게시가'],
 ['Bike Lounge',-44.696124,169.135771,'39 Helwick Street','08:45–17:00',30,50,69,99,'https://www.bikelounge.co.nz/bike-rentals','일반 MTB 반나절 가성비; 대여 시간 확인'],
 ['Racers Edge',-44.694090,169.140099,'22 Ardmore Street','09:00–17:30',45,65,99,139,'https://racersedge.co.nz/pages/wanaka-mountain-bike-hire','고급 MTB/전기 MTB'],
 ['Wanaka Bike Tours',-44.694976,169.135216,'103 Ardmore Street, i-SITE 앞','예약 시간 기준',null,100,100,130,'https://wanakabiketours.co.nz/hawea-wanaka_trails/','편도 셔틀 전문; 하웨아 셔틀 포함 MTB $125~, E-bike $165~']
];
const east=['start','eely','bremner','beacon','outlet','river','albert'];
const west=['start','tree','rippon','waterfall','damper','glendhu'];
const shortWest=west.slice(0,4);
export const bikeRoutes=[
 {id:'recommended',name:'추천 · 동쪽 + 서쪽 일부',distance:'약 30–35km',duration:'09:00–16:30 (관광 포함)',grade:'쉬움~보통',color:'#177e70',stops:[...east,...east.slice(0,-1).reverse(),...shortWest.slice(1),...shortWest.slice(0,-1).reverse()],visits:[...east,...shortWest.slice(1)],note:'A 왕복 후 B의 Waterfall Creek까지만. 일반 일정의 Mount Iron·퍼즐링월드/크루즈를 대신하는 선택안, 숙박과 장보기는 유지. 와인 시음은 별도 이동.'},
 {id:'east',name:'A · Outlet / Albert Town',distance:'왕복 약 23km',duration:'2.5–3.5시간',grade:'쉬움',color:'#2471a3',stops:[...east,...east.slice(0,-1).reverse()],visits:east,note:'호숫가와 강변의 연속 트랙. 일반 MTB도 가능; 왕복 동일 경로.'},
 {id:'west',name:'B · Rippon / Glendhu Bay',distance:'왕복 약 30km',duration:'3–5시간',grade:'중상급 (일부 Grade 5)',color:'#b06a25',stops:[...west,...west.slice(0,-1).reverse()],visits:west,note:'Waterfall Creek 이후 가파르고 좁고 거친 구간. 숙련자만 연장하고 초보자는 Waterfall Creek에서 반환. 전기 MTB도 난이도를 낮춰주지는 않음.'},
 {id:'hawea',name:'C · Hāwea → Wānaka',distance:'편도 약 30km',duration:'3–4시간',grade:'쉬움~보통',color:'#7547a7',stops:['hawea','wave',...east.slice().reverse()],visits:['hawea','wave',...east.slice().reverse()],note:'와나카에서 셔틀로 하웨아까지 이동 후 강 따라 복귀; 출렁다리 계단은 자전거를 들고 이동. 셔틀 예약 별도.'}
];
export const bikeSchedule=[
 ['09:00','Green Toad에서 전기자전거 3대 대여','helmet·배터리·잠금장치·반납 17:00 확인'],
 ['09:30','Eely Point / Bremner Bay','호숫가와 숲길'],
 ['10:15','Beacon Point','호수 파노라마 전망'],
 ['10:45','Lake Outlet / Outlet Track','클루서강 발원지와 강변'],
 ['11:30','Albert Town 도착','강변 산책·점심'],
 ['12:30','와나카 복귀 출발','같은 호숫가 트랙으로 돌아오기'],
 ['13:45','That Wānaka Tree','사진 촬영'],
 ['14:30','리폰 주변','호숫가에서 포도밭 풍경; 사유지 관광 목적만 출입 금지'],
 ['15:30','Waterfall Creek','이곳에서 반환 (시간 부족하면 생략)'],
 ['16:30','자전거 반납','이후 장보기·내일 이동 준비, 시음은 별도 이동']
];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gps=p=>p[1].toFixed(6)+', '+p[2].toFixed(6);
const mapUrl=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(gps(p));
const link=(title,url)=>'<a class="btn small" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(title)+'</a>';
const official='https://uppercluthatrackstrust.org.nz/tracks-maps/';
export function cyclingEntry(d){
 if(d && d.id!=='2026-12-22')return '';
 return '<section class="panel" style="margin:12px 0;border-left:4px solid #177e70"><div class="mini-heading"><h2>🚲 12/22 와나카 자전거 추천 일정</h2><span class="pill plan">추천 · 미예약</span></div><p>09:00~16:30 · 약 30–35km · Green Toad 전기 MTB 3인 NZ$255 예상. 동쪽 강변 왕복 + 와나카 나무·리폰 주변·Waterfall Creek. 기존 산책·체험 대신 선택.</p><a class="btn primary" href="#cycling">자전거 코스 지도 · 좌표 · 대여소 →</a></section>';
}
export function renderCyclingGuide(){
 return '<header id="main-content" class="panel"><span class="small-label">12/22 · WĀNAKA</span><h1>와나카 자전거 코스</h1><p>3명 기준 · 시내 출발·반납 · 추천 코스와 대안 3개</p><a class="btn" href="#day/10">12/22 하루 일정</a> '+link('공식 트랙 지도',official)+'</header><section class="panel" style="margin-top:12px"><h2>코스 선택 및 지도</h2><label for="bike-route">표시할 코스</label><select id="bike-route" style="width:100%;margin:8px 0;padding:10px">'+bikeRoutes.map(r=>'<option value="'+r.id+'">'+esc(r.name)+'</option>').join('')+'</select><div id="bike-route-info" aria-live="polite"></div><div id="bike-map" aria-label="자전거 코스와 대여소 지도" style="height:clamp(300px,55vh,490px);border-radius:12px;background:#e6efed"></div><p class="meta">색상 점선은 경유 순서의 개략 연결선이며 실제 트랙 선형·길찾기가 아닙니다. 파란 원은 대여소. 공식 트랙 지도와 현장 표지판을 우선하세요. GPS는 장소 인근 참고점이며 물가·만·나무 좌표는 도착 지점이 아닙니다.</p><div id="bike-stop-list"></div></section><section class="panel" style="margin-top:12px"><h2>추천 하루 일정</h2>'+bikeSchedule.map(([t,n,v])=>'<div class="guide-line"><b>'+esc(t)+'</b><span><strong>'+esc(n)+'</strong><br>'+esc(v)+'</span></div>').join('')+'<p class="notice-box">기존 일정의 선택 체험을 대체하는 추천안이며 예약 완료가 아닙니다. 와이너리 시음은 예약 후 반납 뒤 택시 등으로 방문 (단축 영업일 및 실제 시간 확인). 예약이 없으면 와인 구매 목적만 방문 가능.</p>'+link('Rippon 무료 시음 예약','https://rippon.co.nz/pages/tastings')+'</section><section class="panel" style="margin-top:12px"><h2>대여소 · 가격 비교</h2><p>2026.12.20 게시 요금 · NZD/1인 (4시간 / 하루). 실제 재고·영업·연휴·반납시각은 예약 전 확인.</p>'+bikeShops.map(p=>'<article style="border-bottom:1px solid #d7e0dd;padding:12px 0"><h3>'+esc(p[0])+'</h3><p>'+esc(p[3])+' · '+esc(p[4])+'<br>'+esc(p[10])+'</p><p>일반 MTB: '+(p[5]===null?'미확인':'$'+p[5])+' / $'+p[6]+'<br>전기 MTB: $'+p[7]+' / $'+p[8]+'</p><p class="meta">GPS (주소 기반 근사) '+gps(p)+'</p>'+link('위치',mapUrl(p))+' '+link('요금·예약',p[9])+'</article>').join('')+'<p class="notice-box green"><b>Green Toad 3인 예상</b> · 반나절 NZ$180 · 하루 NZ$255 (716원/NZD 가정 약 182,580원, 1인 60,860원). 실결제 경비에는 반영하지 않음.</p></section><section class="panel" style="margin-top:12px"><h2>출처 · 트랙 상태</h2>'+link('Upper Clutha Tracks Trust',official)+' '+link('DOC Outlet Track','https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/wanaka-area/things-to-do/outlet-track/')+' '+link('Wānaka Hāwea River Track','https://wanaka.co.nz/listing/h%C4%81wea-river-track/27242/')+' '+link('Waterfall Creek / Glendhu Bay','https://wanaka.co.nz/listing/glendhu-bay-track/27231/')+' '+link('Lake Outlet 현지 안내','https://www.thesaunawanaka.co.nz/getting-here')+' '+link('Glendhu 주차장 GPS 참고','https://nzfrenzysouth.wordpress.com/glendhu-bay-lakefront-track-f3/')+'</section>';
}
export function mountCyclingGuide(root){
 const select=root.querySelector('#bike-route'),mapEl=root.querySelector('#bike-map'),info=root.querySelector('#bike-route-info'),list=root.querySelector('#bike-stop-list');
 if(!select||!mapEl||!info||!list)return;
 let map,layer;
 if(window.L){map=L.map(mapEl,{scrollWheelZoom:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19}).addTo(map);}
 else mapEl.textContent='지도를 불러오지 못했습니다. 아래 지점별 구글지도 링크를 사용하세요.';
 function update(){
  const r=bikeRoutes.find(x=>x.id===select.value)||bikeRoutes[0];
  info.innerHTML='<h3>'+esc(r.name)+'</h3><p><b>'+esc(r.distance)+' · '+esc(r.duration)+' · '+esc(r.grade)+'</b></p><p>'+esc(r.note)+'</p>';
  list.innerHTML='<h3>경유지 GPS · 볼거리</h3>'+r.visits.map((id,i)=>{const p=bikeStops[id];return '<div class="guide-line"><b>'+ (i+1)+'. '+esc(p[0])+'</b><span>'+esc(p[3])+'<br><code>'+gps(p)+'</code> '+link('지도에서 보기',mapUrl(p))+'</span></div>';}).join('')+'<p class="meta">지도와 지점 번호는 주요 방문 순서입니다. 왕복 구간은 같은 트랙으로 복귀합니다.</p>';
  if(!map)return;if(layer)layer.remove();layer=L.layerGroup().addTo(map);
  const coords=r.stops.map(id=>bikeStops[id].slice(1,3));
  L.polyline(coords,{color:r.color,dashArray:'6 8',weight:3,opacity:.75}).addTo(layer);
  r.visits.forEach((id,i)=>{const p=bikeStops[id];L.marker(p.slice(1,3),{icon:L.divIcon({className:'trip-pin-v44',html:'<span style="display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:'+r.color+';color:white;border:2px solid white;font:700 13px Arial">'+(i+1)+'</span>',iconSize:[28,28],iconAnchor:[14,14]})}).addTo(layer).bindPopup('<b>'+esc(p[0])+'</b><br>'+esc(p[3])+'<br>'+gps(p)+'<br>'+link('구글 지도',mapUrl(p)));});
  bikeShops.forEach(p=>L.circleMarker(p.slice(1,3),{radius:8,color:'#15488e',fillColor:'#2978cf',fillOpacity:1,weight:2}).addTo(layer).bindPopup('<b>대여소 · '+esc(p[0])+'</b><br>'+esc(p[3])+'<br>'+gps(p)+'<br>'+link('위치',mapUrl(p))+' '+link('예약',p[9])));
  map.fitBounds(L.latLngBounds([...coords,...bikeShops.map(p=>p.slice(1,3))]),{padding:[24,24],maxZoom:14});
 }
 update();select.addEventListener('change',update);return ()=>{select.removeEventListener('change',update);map?.remove();};
}
