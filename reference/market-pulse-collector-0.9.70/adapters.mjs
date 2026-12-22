export const adapters=[
{"id":"white-fox","name":"White Fox Boutique","hosts":["whitefoxboutique.com.au","www.whitefoxboutique.com.au"],"productPath":"^/(?:collections/[^/]+/)?products/[^/]+/?$"},
{"id":"skims","name":"SKIMS","hosts":["skims.com","www.skims.com"],"productPath":"^/(?:[a-z]{2}-[a-z]{2}/)?(?:collections/[^/]+/)?products/[^/]+/?$"},
{"id":"csb","name":"CSB","hosts":["shopcsb.com","www.shopcsb.com","au.shopcsb.com"],"productPath":"^/(?:[a-z]{2}(?:-[a-z]{2})?/)?(?:collections/[^/]+/)?products/[^/]+/?$"},
{"id":"aerie","name":"Aerie","hosts":["www.ae.com","ae.com"],"productPath":"^/(?:us|intl)/en/p/aerie/.+/[0-9]+_[0-9]+_[0-9]+/?$"},
{"id":"american-eagle","name":"American Eagle","hosts":["www.ae.com","ae.com"],"productPath":"^/(?:us|intl)/en/p/(?!aerie/).+/[0-9]+_[0-9]+_[0-9]+/?$"},
{"id":"aritzia","name":"Aritzia","hosts":["www.aritzia.com","aritzia.com"],"productPath":"/product/[^/]+/[0-9]+\\.html$"},
{"id":"abercrombie","name":"Abercrombie","hosts":["www.abercrombie.com","abercrombie.com"],"productPath":"^/shop/[^/]+/p/[^/]+/?$"},
{"id":"pacsun","name":"Pacsun","hosts":["www.pacsun.com","pacsun.com"],"productPath":"/[^/]*[0-9]{8,}\\.html$"},
{"id":"princess-polly","name":"Princess Polly","hosts":["us.princesspolly.com","www.princesspolly.com","princesspolly.com"],"productPath":"/(?:collections/[^/]+/)?products/[^/]+/?$"},
{"id":"subdued","name":"Subdued","hosts":["www.subdued.com","subdued.com"],"productPath":"^/[a-z]{2}_[a-z]{2}/[^/]+\\.html$"},
 {id:'urban-outfitters',name:'Urban Outfitters',hosts:['www.urbanoutfitters.com','urbanoutfitters.com'],productPath:'^/shop/[^/]+/?$'},
 {id:'garage',name:'Garage',hosts:['www.garageclothing.com','garageclothing.com'],productPath:'/p/[^/]+/[^/]+\\.html$'},
 {id:'pull-and-bear',name:'Pull&Bear',hosts:['www.pullandbear.com','pullandbear.com'],productPath:'-l[0-9]+(?:\\.html)?/?$'},
 {id:'bershka',name:'Bershka',hosts:['www.bershka.com','bershka.com'],productPath:'-(?:c[0-9]+p|p)[0-9]+\\.html$'},
 {id:'edikted',name:'Edikted',hosts:['edikted.com','www.edikted.com','edikted.co.uk','www.edikted.co.uk'],productPath:'/(?:collections/[^/]+/)?products/[^/]+/?$'},
 {id:'cotton-on',name:'Cotton On',hosts:['cottonon.com','www.cottonon.com'],productPath:'/[0-9][0-9-]*\\.html$'},
 {id:'stradivarius',name:'Stradivarius',hosts:['www.stradivarius.com','stradivarius.com'],productPath:'-l[0-9]+(?:\\.html)?/?$'},
 {id:'brandy-melville',name:'Brandy Melville',hosts:['us.brandymelville.com'],productPath:'/(?:collections/[^/]+/)?products/[^/]+/?$'},
 {id:'motel-rocks',name:'Motel Rocks',hosts:['www.motelrocks.com','motelrocks.com'],productPath:'/(?:collections/[^/]+/)?products/[^/]+/?$'},
 {id:'hollister',name:'Hollister',hosts:['www.hollisterco.com','hollisterco.com'],productPath:'^/shop/[^/]+/p/[^/]+/?$'}
];
export function snapshotListing({watch=false,stopWatch=false}={}){
 const watchKey='__marketPulseListingWatch';
 if(stopWatch){globalThis[watchKey]?.observer?.disconnect();clearTimeout(globalThis[watchKey]?.timer);delete globalThis[watchKey];}
 const seen=new Set();let links=[],productTotal=null,listingBasis='rendered_page';
 const roots=[document];if(/(^|\.)(stradivarius|bershka|pullandbear)\.com$/.test(location.hostname))for(let i=0;i<roots.length;i++)for(const el of roots[i].querySelectorAll('*'))if(el.shadowRoot)roots.push(el.shadowRoot);
 for(const a of roots.flatMap(root=>[...root.querySelectorAll('a[href]')])){
  if(a.closest('nav,header,footer,[class*="recommend"],[class*="related"]'))continue;
  if(seen.has(a.href)&&!/(^|\.)aritzia\.com$/.test(location.hostname))continue;seen.add(a.href);
  const card=a.closest('[class*=product-card],[class*=product-tile],[class*=product-item],[data-testid*=product-card],[data-testid^="plp-product-tile-"],.card-wrapper');const img=a.querySelector('img')||card?.querySelector('img');const name=a.getAttribute('aria-label')||(/(^|\.)aritzia\.com$/.test(location.hostname)?a.getAttribute('title')?.split(' | ')[0]:null)||card?.querySelector('h2,h3,h4,[class*=product-name],[class*=product-title]')?.textContent||a.textContent.trim()||img?.alt||'';let image=img?.currentSrc||img?.getAttribute('data-src')||img?.src||null;if(/(^|\.)bershka\.com$/.test(location.hostname)&&img){const srcset=img.getAttribute('srcset')||img.getAttribute('data-srcset')||img.closest('picture')?.querySelector('source[srcset]')?.getAttribute('srcset')||'';const choices=[...srcset.matchAll(/(?:^|,\s*)(\S+?)\s+(\d+(?:\.\d+)?)(?:w|x)(?=\s*(?:,|$))/g)].sort((a,b)=>Number(b[2])-Number(a[2]));image=choices[0]?.[1]||img.getAttribute('data-src')||image;if(image)try{image=new URL(image,location.href).href;}catch{}}links.push({url:a.href,name:name.trim(),image_url:image});
 }
 if(/(^|\.)(stradivarius|bershka|pullandbear)\.com$/.test(location.hostname)){
  const add=(value,name='',image=null)=>{try{const u=new URL(value,location.href);if(u.hostname.replace(/^www\./,'')!==location.hostname.replace(/^www\./,'')||!/(?:-l\d+(?:\.html)?|-(?:c\d+p|p)\d+\.html)\/?$/i.test(u.pathname)||u.protocol!=='https:'||u.username||u.password||seen.has(u.href))return;seen.add(u.href);links.push({url:u.href,name,image_url:image});}catch{}};
  for(const root of roots){for(const el of root.querySelectorAll('[data-href],[data-url],[role="link"][href]'))add(el.getAttribute('data-href')||el.getAttribute('data-url')||el.getAttribute('href'),el.getAttribute('aria-label')||el.textContent?.trim()||'',el.querySelector('img')?.currentSrc);
   // Standard public structured product/list data, not private application state.
   const visit=(node,depth=0)=>{if(!node||depth>12)return;if(Array.isArray(node)){node.forEach(n=>visit(n,depth+1));return;}if(typeof node!=='object')return;const types=[node['@type']].flat();if(types.some(t=>['Product','ProductGroup','ListItem'].includes(t))){add(node.url||node.item?.url,node.name||node.item?.name||'',typeof node.image==='string'?node.image:null);}for(const key of ['@graph','mainEntity','itemListElement','item','hasVariant'])visit(node[key],depth+1);};
   for(const script of root.querySelectorAll('script[type="application/ld+json"]'))try{visit(JSON.parse(script.textContent));}catch{}
  }
 }
 if(/(^|\.)motelrocks\.com$/.test(location.hostname)){const liveGrid=document.querySelector('.voyado-collection [data-ref="grid"]');const liveCount=liveGrid?.querySelectorAll('a[href*="/products/"]').length||0;for(const script of document.querySelectorAll('noscript')){const html=script.textContent||'';if(!html.includes('collection-main'))continue;const doc=new DOMParser().parseFromString(html,'text/html');const collection=doc.querySelector('collection-main');const fallback=[],unique=new Set();for(const a of doc.querySelectorAll('collection-main a[href*="/products/"]')){const url=new URL(a.getAttribute('href'),location.href).href;if(unique.has(url))continue;unique.add(url);const card=a.closest('.product-card'),im=card?.querySelector('img');fallback.push({url,name:card?.querySelector('[class*="title"],[class*="heading"],h2,h3,h4')?.textContent?.trim()||im?.alt||'',image_url:im?.getAttribute('src')?new URL(im.getAttribute('src'),location.href).href:null});}if(fallback.length&&(!liveCount||fallback.length>liveCount)){links=fallback;productTotal=Number(collection?.getAttribute('total'))||null;listingBasis='official_noscript_listing';break;}}}
 const renderedPages=[...new Set([...document.querySelectorAll('#main-collection-product-grid [data-grid-page]')].map(el=>Number(el.getAttribute('data-grid-page'))).filter(Number.isFinite))];
 const loading=!!document.querySelector('#CollectionProductGrid .collection.loading');
 const pagination=document.querySelector('[data-testid="pagination"]');
 const pageMatch=pagination?.textContent?.match(/(\d+)\s+of\s+(\d+)/i);
 const result={url:location.href,links,renderedPages,loading,productTotal,listingBasis,pageNumber:pageMatch?Number(pageMatch[1]):null,pageCount:pageMatch?Number(pageMatch[2]):null};
 if(watch){let state=globalThis[watchKey];if(!state){state={links:new Map(),timer:null};globalThis[watchKey]=state;const capture=()=>{const snapshot=snapshotListing();for(const link of snapshot.links){try{const u=new URL(link.url);if(!/(?:-l\d+(?:\.html)?|-(?:c\d+p|p)\d+\.html)\/?$/i.test(u.pathname))continue;const key=u.origin+u.pathname,old=state.links.get(key);if(state.links.size>=10000&&!old)continue;state.links.set(key,{...link,name:old?.name||link.name,image_url:old?.image_url||link.image_url,source_category_url:snapshot.url});}catch{}}};state.capture=capture;state.observer=new MutationObserver(()=>{clearTimeout(state.timer);state.timer=setTimeout(capture,120);});state.observer.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href','src','srcset','data-href','data-url']});}state.capture();result.links=[...state.links.values()];}
 return result;
}
export function adapterFor(url,brandId){try{const u=new URL(url);return adapters.find(a=>(!brandId||a.id===brandId)&&a.hosts.includes(u.hostname)&&(brandId||!['aerie','american-eagle'].includes(a.id)||new RegExp(a.productPath,'i').test(u.pathname)))||null;}catch{return null;}}
export function productUrl(value,brandId){
 try{const u=new URL(value),adapter=adapterFor(u.href,brandId);if(u.protocol!=='https:'||u.username||u.password||!adapter||!new RegExp(adapter.productPath,'i').test(u.pathname))return null;return u.origin+u.pathname;}catch{return null;}
}
// Runs inside the product tab; returns only product-specific text, never whole body content.
export function snapshotProduct(){
 const meta=name=>document.querySelector(`meta[property="${name}"],meta[name="${name}"]`)?.content||null;
 const text=el=>{if(!el)return '';const clone=el.cloneNode(true);clone.querySelectorAll('script,style,nav').forEach(n=>n.remove());return (el.getAttribute('content')||clone.textContent).replace(/\s+/g,' ').trim();};
 const first=selectors=>selectors.map(s=>document.querySelector(s)).find(Boolean);
 const heading=first(['main h1','[role="main"] h1','h1']);
 const descriptions=[...document.querySelectorAll('[itemprop="description"],.product__description,.product-description,.product-detail-description,.product-info-description,.product-single__description,.product__description.rte,[data-testid="product-description"],[data-qa-anchor="product-description"]')].filter(el=>!el.closest('[class*="recommend"],[class*="related"],footer')).map(text);
 const materials=[...document.querySelectorAll('[itemprop="material"],.product-composition,.composition,[data-testid="composition"],[data-qa-anchor="composition"],.fabric-content')].filter(el=>!el.closest('[class*="recommend"],[class*="related"],footer')).map(text);
 const title=document.title,body=document.body?.innerText?.slice(0,2000)||'';
 const blocked=/access denied|request rejected|verify you are human|unusual traffic|robot check|temporarily blocked|too many requests|just a moment|pardon our interruption/i.test(title+' '+body);
 const pacsun=/(^|\.)pacsun\.com$/.test(location.hostname);
 const ownName=pacsun?text(first(['.product-name','.product-detail h1','[itemprop="name"]']))||meta('og:title'):null;
 const ownImage=pacsun?first(['.primary-image','.product-image-container img','.product-image img','.pdp-main img[itemprop="image"]','[itemprop="image"]']):null;
 const modelImage=/(^|\.)(hollisterco|abercrombie)\.com$/.test(location.hostname)?[...document.querySelectorAll('img')].filter(el=>!el.closest?.('nav,header,footer,[class*="recommend"],[class*="related"]')).find(el=>/\/is\/image\/anf\/[^/?]+_model\d+(?:\?|$)/i.test(el.currentSrc||el.getAttribute?.('data-src')||el.src||'')):null;
 return {url:location.href,blocked,scripts:[...document.querySelectorAll('script[type="application/ld+json"]')].map(el=>el.textContent),fallback:{model_image_url:modelImage?.currentSrc||modelImage?.src||null,name:text(heading)||ownName,description:[...new Set(descriptions)].join(' '),material:[...new Set(materials)].join('; ')||null,image_url:meta('og:image:secure_url')||meta('og:image')||(ownImage?.currentSrc||ownImage?.getAttribute('data-src')||ownImage?.src)||null,color:text(first(['[itemprop="color"]','[data-testid="selected-color"]','.selected-color-name']))||null,price:meta('product:price:amount')||meta('og:price:amount')||(pacsun?text(first(['.price-sales','.sales .value','[itemprop="price"]'])):null),currency:meta('product:price:currency')||meta('og:price:currency'),sku:text(first(['[itemprop="sku"]']))||null}};
}
