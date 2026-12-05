// Routing is limited to this app's guide and legacy document.
const LEGACY_ANCHORS = new Set(["legacy-guide-update-styles","navLinks","tripGuideBannerTitle","view-nz","tripWeatherHero","nz-air-section","nz-map-section","mapShell-nz","mapViewport-nz","leaf-nz","fallback-nz","offlineSvg-nz","water-nz","svgRoutes-nz","svgMarkers-nz","roadBadge-nz","mapConnection-nz","dayBar-nz","routeSummary-nz","mapPointInfo-nz","nz-days-section","thumbs-nz","table-nz","nz-detail-section","detailDayBar-nz","tripWeather","tripWeatherTitle","tripWeatherPlace","tripWeatherRefresh","tripWeatherStatus","tripWeatherBody","detailPhoto-nz","dayGuide-nz","detailHead-nz","miniSvg-nz","miniRoutes-nz","miniMarkers-nz","detailGoogle-nz","detailTitle-nz","detailSubtitle-nz","timeline-nz","detailNotes-nz","nz-spots-section","guideFilters-nz","spots-nz","paid-ledger","nz-stays-section","rank-15","rank-16","rank-17","rank-19","rank-21","rank-23","rank-24","rank-26","rank-27","rank-28","camps-nz","nz-budget-section","air-nz","food-nz","fx-nz","rent4-nz","rent6-nz","km-nz","total-nz","totalNote-nz","per-nz","scenarios-nz","trip-documents","budgetRows-nz","tickets-nz","nz-grocery-section","nz-groceryCount","nz-grocery-rate-nz","nz-grocery-people","nz-grocery-days","nz-grocery-search","nz-grocery-categories","nz-groceryTableBody","nz-groceryTotals","nz-grocerySelected","nz-groceryBudget","nz-grocerySourcesList","nz-planner-section","planStatus-nz","planBoard-nz","planSchedule-nz","planNear-nz","planCount-nz","planSearch-nz","planFilters-nz","planCatalog-nz","nz-food-section","foodDone-nz","foodPhotos-nz","foodDayStrip-nz","foodToday-nz","foodPlaces-nz","foodTaste-nz","foodSummary-nz","foodRecipeSearch-nz","foodRecipeFilter-nz","foodRecipeGrid-nz","sources-nz","data-nz","guide-data","geo-data","photoModal","grocery-data","food-data","planDetailBar-"]);
const GUIDE_ROUTE = /^(?:home|days|day|stays|stay|notifications|install|tours|map|budget|docs|checks|food|more|settings|sources)(?:\/[A-Za-z0-9_.-]{1,120})?$/;

export function normalizeLegacyAnchor(value='') {
  if(typeof value!=='string')return '';
  let anchor=value.replace(/^#/,'');
  try {anchor=decodeURIComponent(anchor);} catch {return '';}
  return /^[A-Za-z][A-Za-z0-9_.:-]{0,159}$/.test(anchor)?anchor:'';
}

export function legacyLoginDestination(legacyHref,hash='') {
  const target=new URL('./guide/',legacyHref);
  target.searchParams.set('next','legacy');
  const anchor=normalizeLegacyAnchor(hash);
  if(anchor)target.searchParams.set('anchor',anchor);
  target.hash='home';
  return target.href;
}

export function legacyReturnDestination(guideHref,search='') {
  const params=new URLSearchParams(search);
  if(params.get('next')!=='legacy')return null;
  const target=new URL('../legacy.html',guideHref);
  target.hash=normalizeLegacyAnchor(params.get('anchor')||'');
  return target.href;
}

export function entryDestination(rootHref,hash='') {
  const target=new URL('./guide/',rootHref);
  const anchor=normalizeLegacyAnchor(hash);
  if(LEGACY_ANCHORS.has(anchor))return legacyLoginDestination(rootHref,hash);
  let route='';
  try {route=decodeURIComponent(String(hash).replace(/^#/,''));} catch {}
  target.hash=GUIDE_ROUTE.test(route)?route:'home';
  return target.href;
}
