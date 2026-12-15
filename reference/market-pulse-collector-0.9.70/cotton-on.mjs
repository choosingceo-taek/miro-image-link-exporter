export function extractCottonComposition(text){
 const section=String(text||'').split(/\bcomposition(?=\b|main\s*:|outer\s*shell|lining)\s*:*/i)[1];if(!section)return null;
 const material=section.split(/\b(?:dimensions|size|care|wash before|product code|delivery)\b/i)[0].trim();
 return /\d+(?:\.\d+)?\s*%\s*[a-z]/i.test(material)?material.replace(/\s+/g,' ').slice(0,3000):null;
}
// Self-contained injected reader: semantic Composition label + product-owned images.
export function snapshotCottonOn(){
 const heading=document.querySelector('#pdpMain h1,.product-detail h1,.product-name,h1');
 const name=(heading?.textContent||'').trim();const pid=location.pathname.match(/\/([\d-]+)\.html$/)?.[1];
 const clean=el=>{
  if(!el)return '';const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),parts=[];let node;
  while((node=walker.nextNode())){if(!node.parentElement?.closest('script,style,nav,footer')){const value=node.textContent.trim();if(value)parts.push(value);}}
  return parts.join(' ').replace(/\u00a0/g,' ').trim();
 };
 let material=null;
 const labels=[...document.querySelectorAll('h2,h3,h4,dt,strong,b,span,div,p')].filter(el=>/^composition\s*:?$/i.test(clean(el)));
 for(const label of labels){let section=label;for(let depth=0;depth<4&&section;depth++,section=section.parentElement){
  const text=clean(section);if(text.length>12000)break;
  const tail=text.split(/\bcomposition(?=\b|main\s*:|outer\s*shell|lining)\s*:*/i)[1]?.split(/\b(?:dimensions|size|care|wash before|product code|delivery)\b/i)[0]?.trim();
  if(tail&&/\d+(?:\.\d+)?\s*%\s*[a-z]/i.test(tail)){material=tail.replace(/\s+/g,' ').slice(0,3000);break;}
 }if(material)break;}
 if(!material){
  const scopes=[...document.querySelectorAll('.product-description,.product-short-description,.product-content,#product-content,#pdpMain,[id*="description" i],[class*="composition" i]')].filter(el=>!el.closest('[class*="recommend"],[class*="related"],header,footer'));
  scopes.sort((a,b)=>clean(a).length-clean(b).length);
  for(const scope of scopes){const text=clean(scope);if(text.length>25000)continue;const section=text.split(/\bcomposition(?=\b|main\s*:|outer\s*shell|lining)\s*:*/i)[1]?.split(/\b(?:dimensions|size|care|wash before|product code|delivery)\b/i)[0]?.trim();if(section&&/\d+(?:\.\d+)?\s*%\s*[a-z]/i.test(section)){material=section.replace(/\s+/g,' ').slice(0,3000);break;}}
 }
 const candidates=[];
 for(const image of document.querySelectorAll('img')){
  if(image.closest('[class*="recommend"],[class*="related"],header,footer'))continue;
  const paths=[image.getAttribute('data-src'),image.getAttribute('data-original'),image.currentSrc,image.src].filter(Boolean);
  if(!(name&&image.alt?.toLowerCase().includes(name.toLowerCase()))&&!paths.some(s=>pid&&s.includes(pid)))continue;
  if(image.complete&&image.naturalWidth>50&&/^https:\/\//.test(image.currentSrc))candidates.unshift(image.currentSrc);
  for(const value of paths){try{const url=new URL(value,location.href);if(url.protocol==='https:'&&!/placeholder|spacer|transparent|blank\./i.test(url.href))candidates.push(url.href);}catch{}}
 }
 const descriptions=[...document.querySelectorAll('.product-description,.product-short-description,[itemprop="description"],#tab-description,.tab-description')].filter(el=>!el.closest('[class*="recommend"],[class*="related"]')).map(clean);
 return {name,material,image_url:candidates[0]||null,image_urls:[...new Set(candidates)],description:[...new Set(descriptions)].join(' '),sku:pid||null,composition_warning:material?null:'cotton_composition_label_or_percentages_not_found'};
}

