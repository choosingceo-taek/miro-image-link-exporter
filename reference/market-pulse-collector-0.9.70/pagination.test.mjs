import test from 'node:test';import assert from 'node:assert/strict';import {scanCategory,pageForward,scrollCollection} from './pagination.mjs';import {snapshotListing} from './adapters.mjs';
function mock(pages){let index=0;return {tabs:{get:async()=>({status:'complete'}),update:async()=>{index++;}},scripting:{executeScript:async({func,args})=>{if(func===scrollCollection)return [{result:{atEnd:true,loading:false}}];if(func===snapshotListing)return [{result:pages[index].page}];if(func===pageForward){const next=pages[index].next;if(args[0].click)index++;return [{result:next}];}return [{result:{blocked:false}}];}}};}
const page=n=>({url:'https://edikted.com/collections/new?page='+n,links:[{url:'https://edikted.com/products/product-'+n}]});
test('bottom retry exposes an upward scroll before returning down on a later task',async()=>{const prior={document:globalThis.document,window:globalThis.window};const root={scrollTop:1000,clientHeight:800,scrollHeight:1800},observed=[];globalThis.document={scrollingElement:root,querySelector:()=>null,querySelectorAll:()=>[]};globalThis.window={dispatchEvent:()=>observed.push(root.scrollTop)};try{const pending=scrollCollection({retryBottom:true});assert.ok(observed[0]<1000);assert.equal(observed.length,1);const result=await pending;assert.equal(observed.length,2);assert.ok(result.atEnd);}finally{Object.assign(globalThis,prior);}});
test('unchanged grid polls do not repeatedly persist and redraw results',async()=>{let callbacks=0;const result=await scanCategory(mock([{page:page(1),next:{found:false}}]),1,'edikted',{pause:async()=>{},onPage:async()=>callbacks++});assert.ok(result.complete);assert.equal(callbacks,1);assert.ok(result.pages>1);});
test('increased quota counts existing 30 and adds only 50 more toward 80',async()=>{const links=Array.from({length:100},(_,i)=>({url:'https://edikted.com/products/item-'+i}));const resultPages=[];const report=await scanCategory(mock([{page:{url:page(1).url,links},next:{found:false}}]),1,'edikted',{maxItems:80,initialUrls:links.slice(0,30).map(p=>p.url),pause:async()=>{},onPage:async p=>resultPages.push(p)});assert.equal(report.reason,'item_limit_reached');assert.equal(resultPages[0].links.length,80);assert.equal(new Set(resultPages[0].links.map(p=>p.url)).size,80);});
test('Motel official paginated list stops at 50 without scrolling the unloaded grid',async()=>{
 let index=0;const counts=[];const api={tabs:{get:async()=>({status:'complete'}),update:async()=>index++},scripting:{executeScript:async({func})=>{if(func===snapshotListing)return [{result:{url:'https://www.motelrocks.com/collections/trousers?page='+(index+1),listingBasis:'official_noscript_listing',productTotal:142,links:Array.from({length:16},(_,i)=>({url:'https://www.motelrocks.com/products/pant-'+(index*16+i)}))}}];if(func===scrollCollection)throw Error('Should follow declared Next, not scroll');if(func===pageForward)return [{result:{found:true,url:'https://www.motelrocks.com/collections/trousers?page='+(index+2)}}];return [{result:{blocked:false}}];}}};const report=await scanCategory(api,1,'motel-rocks',{maxItems:50,pause:async()=>{},onPage:async p=>counts.push(p.links.length)});assert.deepEqual(counts,[16,16,16,2]);assert.equal(index,3);assert.equal(report.reason,'item_limit_reached');
});
for(const [brand,url]of [['bershka','https://www.bershka.com/us/skirt-c0p12345.html'],['pull-and-bear','https://www.pullandbear.com/us/skirt-l01234567.html']])test(brand+' waits for delayed product hydration rather than completing at zero',async()=>{
 let reads=0,scrolls=0;const api={tabs:{get:async()=>({status:'complete'})},scripting:{executeScript:async({func})=>{if(func===snapshotListing){reads++;return [{result:{url:'https://'+new URL(url).hostname+'/us/',links:reads<9?[]:[{url}]}}];}if(func===scrollCollection){scrolls++;return [{result:{atEnd:true,moved:false,loading:false}}];}if(func===pageForward)return [{result:{found:false}}];return [{result:{blocked:false}}];}}};const collected=[];const report=await scanCategory(api,1,brand,{maxItems:1,pause:async()=>{},onPage:async p=>collected.push(...p.links)});assert.equal(report.reason,'item_limit_reached');assert.equal(collected.length,1);assert.equal(scrolls,8);
});
test('numbered pagination continues through a page containing only previously detected styles',async()=>{
 const first={...page(1),pageNumber:1,pageCount:2},second={...page(2),pageNumber:2,pageCount:2};const api=mock([{page:first,next:{found:true,url:second.url}},{page:second,next:{found:false}}]);let clicks=0;const run=api.scripting.executeScript;api.scripting.executeScript=async args=>{if(args.func===pageForward)clicks++;return run(args);};const report=await scanCategory(api,1,'edikted',{initialUrls:[first.links[0].url],pause:async()=>{}});assert.ok(report.complete);assert.ok(clicks>0);
});
test('Hollister accessible Go to next page label is recognized and clicked',()=>{
 const prior={document:globalThis.document,location:globalThis.location,getComputedStyle:globalThis.getComputedStyle};let clicks=0;
 const control={getClientRects:()=>[{}],disabled:false,classList:{contains:()=>false},getAttribute:n=>n==='aria-label'?'Go to next page':null,textContent:'',matches:()=>false,click:()=>clicks++};
 globalThis.getComputedStyle=()=>({visibility:'visible'});globalThis.document={querySelector:s=>s.startsWith('main')?{querySelectorAll:()=>[control]}:null,querySelectorAll:()=>[]};globalThis.location={href:'https://www.hollisterco.com/shop/us/womens-bottoms'};
 try{assert.equal(pageForward().found,true);assert.equal(pageForward({click:true}).clicked,true);assert.equal(clicks,1);}finally{Object.assign(globalThis,prior);}
});
test('finish scrolling the current page before following Next',async()=>{
 let scrolls=0,moved=false;const counts=[];const api=mock([{page:page(1),next:{found:true,url:page(2).url}},{page:page(2),next:{found:false}}]);const execute=api.scripting.executeScript;
 api.scripting.executeScript=async args=>{if(args.func===scrollCollection){scrolls++;return [{result:{atEnd:scrolls>2,moved:scrolls<=2}}];}if(args.func===pageForward&&!moved){assert.ok(scrolls>=3);moved=true;}return execute(args);};
 const result=await scanCategory(api,1,'edikted',{pause:async()=>{},onPage:async p=>counts.push(p.url)});assert.ok(moved);assert.ok(result.complete);assert.ok(counts.includes(page(2).url));
});
test('Motel official listing accumulates first 16 and final 1 before declared total',async()=>{
 const url='https://www.motelrocks.com/collections/new-trousers?page=';
 const first={url:url+1,productTotal:17,links:Array.from({length:16},(_,i)=>({url:'https://www.motelrocks.com/products/pant-'+i}))};
 const last={url:url+2,productTotal:17,links:[{url:'https://www.motelrocks.com/products/pant-16'}]};
 const collected=new Set();const result=await scanCategory(mock([{page:first,next:{found:true,url:url+2}},{page:last,next:{found:false}}]),1,'motel-rocks',{pause:async()=>{},onPage:async p=>p.links.forEach(l=>collected.add(l.url))});
 assert.equal(collected.size,17);assert.equal(result.pages,2);assert.equal(result.reason,'declared_total_reached');
});
test('Brandy navigation waits for the new grid instead of reusing the previous 20 products',async()=>{
 let moved=false,reads=0;const counts=[];const url='https://us.brandymelville.com/collections/clothing-pants';
 const api={tabs:{get:async()=>({status:'complete'}),update:async()=>{moved=true;}},scripting:{executeScript:async({func})=>{
  if(func===snapshotListing){const ready=moved&&++reads>=3;return [{result:{url:moved?url+'?page=2':url,renderedPages:ready?[1,2]:[1],links:Array.from({length:ready?40:20},(_,i)=>({url:'https://us.brandymelville.com/products/pants-'+i}))}}];}
  if(func===pageForward)return [{result:{found:true,url:url+'?page=2'}}];return [{result:{blocked:false}}];
 }}};
 const report=await scanCategory(api,1,'brandy-melville',{pause:async()=>{},maxItems:40,onPage:async p=>counts.push(p.links.length)});
 assert.deepEqual(counts,[20,40]);assert.equal(report.reason,'item_limit_reached');assert.equal(reads,3);
});
test('address-only change without any new products is partial, not a successful scan',async()=>{
 const p=page(1),api=mock([{page:p,next:{found:true,url:page(2).url}},{page:{...p,url:page(2).url},next:{found:false}}]);
 const report=await scanCategory(api,1,'edikted',{pause:async()=>{}});assert.equal(report.reason,'next_page_content_not_loaded');assert.equal(report.complete,false);assert.equal(report.pages,1);
});
test('hidden declared Next link is followed even without a visible pagination button',()=>{
 const oldDoc=globalThis.document,oldLocation=globalThis.location;
 globalThis.location={href:'https://us.brandymelville.com/collections/clothing-pants',origin:'https://us.brandymelville.com',pathname:'/collections/clothing-pants'};
 globalThis.document={querySelector:selector=>selector.startsWith('link')?{getAttribute:()=>'/collections/clothing-pants?page=2'}:{querySelectorAll:()=>[]}};
 try{assert.equal(pageForward().url,'https://us.brandymelville.com/collections/clothing-pants?page=2');}finally{globalThis.document=oldDoc;globalThis.location=oldLocation;}
});
test('requested item limit stops before another scroll or Next action and trims excess links',async()=>{
 const p={url:page(1).url,links:Array.from({length:80},(_,i)=>({url:'https://edikted.com/products/item-'+i}))};
 const api=mock([{page:p,next:{found:true,url:page(2).url}}]);let collected=[];
 const execute=api.scripting.executeScript;api.scripting.executeScript=async args=>{assert.notEqual(args.func,pageForward);assert.notEqual(args.func,scrollCollection);return execute(args);};
 const report=await scanCategory(api,1,'edikted',{maxItems:50,pause:async()=>{},onPage:async p=>collected=p.links});assert.equal(collected.length,50);assert.equal(report.reason,'item_limit_reached');assert.equal(report.pages,1);
});
test('duplicate links and prior routes do not consume additional quota',async()=>{const p={url:page(1).url,links:[{url:'https://edikted.com/products/old'},{url:'https://edikted.com/products/new'},{url:'https://edikted.com/products/new'},{url:'https://edikted.com/products/extra'}]};const result=await scanCategory(mock([{page:p,next:{found:false}}]),1,'edikted',{maxItems:2,initialUrls:['https://edikted.com/products/old'],pause:async()=>{}});assert.equal(result.pages,1);assert.equal(result.reason,'item_limit_reached');});
test('next-page links are visited and products accumulated',async()=>{const api=mock([{page:page(1),next:{found:true,url:page(2).url}},{page:page(2),next:{found:false}}]);const collected=[];const report=await scanCategory(api,1,'edikted',{pause:async()=>{},onPage:async p=>collected.push(...p.links.map(l=>l.url))});assert.equal(new Set(collected).size,2);assert.equal(report.complete,true);});
test('load-more controls accumulate products and repeated content stops without claiming completion',async()=>{const p=page(1),api=mock([{page:p,next:{found:true}},{page:p,next:{found:true}},{page:p,next:{found:true}}]);const report=await scanCategory(api,1,'edikted',{pause:async()=>{}});assert.equal(report.reason,'no_new_products');assert.equal(report.complete,false);});
test('infinite scroll collects additional batches with no Next control, including delayed loading',async()=>{
 let scrolls=0;const collected=new Set();const api={tabs:{get:async()=>({status:'complete'})},scripting:{executeScript:async({func})=>{
  if(func===pageForward)return [{result:{found:false}}];
  if(func===scrollCollection){scrolls++;return [{result:{atEnd:true,loading:scrolls<5}}];}
  if(func===snapshotListing)return [{result:{url:'https://us.brandymelville.com/collections/pants',links:Array.from({length:scrolls<2?20:scrolls<5?40:65},(_,i)=>({url:'https://us.brandymelville.com/products/pants-'+i}))}}];
  return [{result:{blocked:false}}];
 }}};
 const result=await scanCategory(api,1,'brandy-melville',{pause:async()=>{},onPage:async p=>p.links.forEach(l=>collected.add(l.url))});
 assert.equal(collected.size,65);assert.equal(result.reason,'scroll_exhausted');assert.ok(result.complete);
});
test('a permanently loading collection reaches safety limit without claiming completion',async()=>{
 const api=mock([{page:page(1),next:{found:false}}]);const execute=api.scripting.executeScript;api.scripting.executeScript=async args=>args.func===scrollCollection?[{result:{atEnd:true,loading:true}}]:execute(args);const result=await scanCategory(api,1,'edikted',{pause:async()=>{},maxPages:2});assert.equal(result.complete,false);assert.equal(result.reason,'page_safety_limit');
});
test('Stradivarius waits past a quiet bottom and accumulates replaced grid batches',async()=>{
 let scrolls=0;const collected=new Set();let nudged=false;
 const api={tabs:{get:async()=>({status:'complete'})},scripting:{executeScript:async({func,args})=>{
  if(func===snapshotListing){const batch=scrolls<8?0:scrolls<17?1:2;return [{result:{url:'https://www.stradivarius.com/us/women/clothing/skirts-n1950',links:Array.from({length:20},(_,i)=>({url:'https://www.stradivarius.com/us/skirt-l'+(10000+batch*20+i)}))}}];}
  if(func===scrollCollection){scrolls++;if(args?.[0]?.retryBottom)nudged=true;return [{result:{atEnd:true,loading:false,moved:false}}];}
  if(func===pageForward)return [{result:{found:false}}];return [{result:{blocked:false}}];
 }}};
 const report=await scanCategory(api,1,'stradivarius',{pause:async()=>{},onPage:async p=>p.links.forEach(l=>collected.add(l.url))});
 assert.equal(collected.size,60);assert.equal(report.complete,false);assert.equal(report.reason,'loading_paused_resume_available');assert.ok(nudged);assert.ok(scrolls>=29);
});

