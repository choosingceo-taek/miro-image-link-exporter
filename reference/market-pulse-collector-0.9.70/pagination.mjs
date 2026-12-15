import {snapshotListing,productUrl} from './adapters.mjs';
import {prepareCategory} from './queue.mjs';
// Only follows controls actually present on the category page; never guesses URLs.
export function pageForward({click=false}={}){
 const visible=el=>!!el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden';
 const enabled=el=>!el.disabled&&el.getAttribute('aria-disabled')!=='true'&&!el.classList.contains('disabled');
 const scope=document.querySelector('main,[role="main"]')||document;
 const controls=[...scope.querySelectorAll('a,button,[role="button"]')];
 // Shopify infinite-scroll pages expose a real next URL in head, not a visible button.
 const declared=document.querySelector('link[rel="next"][href]');
 if(declared){try{const u=new URL(declared.getAttribute('href'),location.href);if(u.protocol==='https:'&&u.origin===location.origin&&u.pathname===location.pathname&&u.href!==location.href)return {found:true,url:u.href,label:'Declared next page'};}catch{}}
 const label=el=>((el.getAttribute('aria-label')||'')+' '+(el.getAttribute('title')||'')+' '+(el.textContent||'')).trim().replace(/\s+/g,' ');
 const next=controls.find(el=>visible(el)&&enabled(el)&&(el.matches('a[rel="next"]')||/^(?:(?:go to )?next(?: page)?|load more(?: products)?|show more(?: products)?|view more(?: products)?|see more(?: products)?|다음(?: 페이지)?|더 보기|더보기|›|»|→)$/i.test(label(el))))||[...document.querySelectorAll('a[rel="next"]')].find(el=>visible(el)&&enabled(el));
 if(!next)return {found:false};
 const href=next.getAttribute('href');let url=null;if(href){try{const u=new URL(href,location.href);if(u.protocol==='https:'&&u.origin===location.origin&&u.href!==location.href&&!href.startsWith('#'))url=u.href;}catch{}}
 if(click&&!url){next.click();return {found:true,clicked:true,label:label(next)};}
 return {found:true,url,label:label(next)};
}
// Infinite-scroll collections have no Next button. Trigger their bottom sentinel.
export async function scrollCollection({retryBottom=false}={}){
 const root=document.scrollingElement||document.documentElement;
 const visible=el=>!!el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden';
 const loading=[...document.querySelectorAll('[aria-busy="true"],.infinite-scroll-request,.infinite-scroll-loading,.loading-overlay:not(.hidden)')].some(visible);
 const scope=document.querySelector('main,[role="main"]');
 const container=scope&&[scope,...scope.querySelectorAll('div')].find(el=>el.scrollHeight>el.clientHeight+100&&el.clientHeight>250&&/auto|scroll/.test(getComputedStyle(el).overflowY));
 const target=container||root;const before=target.scrollTop;
 if(retryBottom&&before+target.clientHeight>=target.scrollHeight-10){target.scrollTop=Math.max(0,before-Math.max(300,target.clientHeight*.9));window.dispatchEvent(new Event('scroll'));await new Promise(resolve=>setTimeout(resolve,180));}
 target.scrollTop=Math.min(target.scrollHeight,before+Math.max(500,Math.round(target.clientHeight*.8)));
 window.dispatchEvent(new Event('scroll'));
 return {atEnd:target.scrollTop+target.clientHeight>=target.scrollHeight-10,loading,moved:target.scrollTop>before+1};
}
export async function scanCategory(api,tabId,brand,{cancelled=()=>false,pause=ms=>new Promise(r=>setTimeout(r,ms)),onPage=async()=>{},maxPages=300,maxItems=Infinity,initialUrls=[]}={}){
 const limit=Number.isInteger(maxItems)&&maxItems>0?maxItems:Infinity;
 const seen=new Set(initialUrls.map(url=>productUrl(url,brand)).filter(Boolean)),visited=new Set(),categorySeen=new Set();let stagnant=0,pages=0,pending=null,contentWaits=0,emptyWaits=0,bottomQuiet=0,lastReportedUrl=null;
 const delayedGrid=['stradivarius','bershka','pull-and-bear'].includes(brand);const quietRequired=delayedGrid?12:4;
 while(pages<maxPages){
  if(cancelled())return {pages,reason:'stopped',complete:false};
  if(seen.size>=limit)return {pages,reason:'item_limit_reached',complete:true,scope:'requested_limit'};
  await prepareCategory(api,tabId,{cancelled,pause,scrollSteps:0});
  const [{result:page}]=await api.scripting.executeScript({target:{tabId},func:snapshotListing});
  const signature=[...new Set(page.links.map(l=>productUrl(l.url,brand)).filter(Boolean))].sort().join('|');
  if(delayedGrid&&!signature&&!pending){if(++emptyWaits>=20)return {pages,reason:page.links.length?'unrecognized_product_links':'product_grid_not_loaded',complete:false,observed_link_count:page.links.length,observed_links:page.links.slice(0,3).map(l=>l.url)};await api.scripting.executeScript({target:{tabId},func:scrollCollection});await pause(750);continue;}emptyWaits=0;
  const wantedPage=Number(new URL(pending?.url||page.url).searchParams.get('page'));
  const wrongGrid=brand==='brandy-melville'&&wantedPage>0&&page.renderedPages?.length&&!page.renderedPages.includes(wantedPage);
  if(page.loading||wrongGrid||(pending&&(signature===pending.signature||!signature))){
   if(++contentWaits>=30)return {pages,reason:'next_page_content_not_loaded',complete:false};
   await pause(500);continue;
  }
  if(pending?.pageNumber&&page.pageNumber&&page.pageNumber<=pending.pageNumber){if(++contentWaits>=30)return {pages,reason:'page_number_not_advanced',complete:false};await pause(500);continue;}
  pending=null;contentWaits=0;
  const links=[];let fresh=0;
  for(const link of page.links){const key=productUrl(link.url,brand);if(!key)continue;if(!seen.has(key)){if(seen.size>=limit)break;seen.add(key);fresh++;}links.push(link);}
  for(const link of links)categorySeen.add(productUrl(link.url,brand));
  pages++;
  // Polling unchanged grids must not rewrite the full draft and rebuild every
  // collected image card. Navigation is still reported, even for duplicate pages.
  if(fresh||lastReportedUrl!==page.url){await onPage({...page,links},pages);lastReportedUrl=page.url;}
  if(seen.size>=limit)return {pages,reason:'item_limit_reached',complete:true,scope:'requested_limit'};
  if(page.productTotal&&categorySeen.size>=page.productTotal)return {pages,reason:'declared_total_reached',complete:true};
  stagnant=fresh?0:stagnant+1;
  // Motel's official server listing is already complete for this page: use its
  // declared pagination instead of scrolling through the unloaded Voyado grid.
  const officialPage=brand==='motel-rocks'&&page.listingBasis==='official_noscript_listing';
  const scroll=officialPage?{atEnd:true,moved:false,loading:false}:(await api.scripting.executeScript({target:{tabId},func:scrollCollection,args:[{retryBottom:delayedGrid&&bottomQuiet>0}]}))[0].result;
  bottomQuiet=scroll?.atEnd&&!scroll?.moved&&!scroll?.loading&&!fresh?bottomQuiet+1:0;
  if(scroll?.moved||scroll?.atEnd===false){stagnant=0;await pause(1200);continue;}
  const [{result:next}]=await api.scripting.executeScript({target:{tabId},func:pageForward,args:[{click:false}]});
  if(!next.found){
   // Re-read after several quiet rounds, allowing delayed asynchronous batches.
   if(bottomQuiet>=quietRequired){if(delayedGrid)return {pages,reason:'loading_paused_resume_available',complete:false};return {pages,reason:page.pageNumber<page.pageCount?'next_page_control_missing':'scroll_exhausted',complete:!(page.pageNumber<page.pageCount)};}
   await pause(1800);continue;
  }
  if(stagnant>=2&&!page.pageNumber)return {pages,reason:'no_new_products',complete:false};
  if(next.url){if(visited.has(next.url))return {pages,reason:'repeated_next_url',complete:false};visited.add(page.url);visited.add(next.url);pending={url:next.url,signature};await api.tabs.update(tabId,{url:next.url});}
  else {const [{result:clicked}]=await api.scripting.executeScript({target:{tabId},func:pageForward,args:[{click:true}]});if(clicked?.clicked)pending={url:page.url,signature,pageNumber:page.pageNumber};}
  await pause(1800);
 }
 return {pages,reason:'page_safety_limit',complete:false};
}
