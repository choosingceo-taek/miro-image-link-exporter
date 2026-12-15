export function colorOptions(...sources){
 const result=[];for(const source of sources)for(const item of [source||[]].flat()){const entry=typeof item==='string'?{name:item}:item;if(!entry||typeof entry.name!=='string'||!entry.name.trim())continue;const name=entry.name.trim().slice(0,200),safe=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}};
  const value={name,url:safe(entry.url),image_url:safe(entry.image_url)};const old=result.find(c=>c.name.toLowerCase()===name.toLowerCase());if(old){old.url||=value.url;old.image_url||=value.image_url;}else result.push(value);
 }return result;
}
export function mergeColorOptions(existing,incoming){
 existing.color_options=colorOptions(existing.color_options,existing.color?{name:existing.color,url:existing.url,image_url:existing.image_url}:[],incoming.color_options,incoming.color?{name:incoming.color,url:incoming.url,image_url:incoming.image_url}:[]);
 return existing;
}
// Runs in the product tab. Only named swatches from color-specific controls.
export function snapshotColorOptions(){
 const result=[];const scope=document.querySelector('main,[role="main"]')||document;
 for(const el of scope.querySelectorAll('[data-color],[data-color-name],[data-swatch-name],[aria-label*="color" i],[aria-label*="colour" i],.color-swatch,.colour-swatch,[class*="color-swatches"] a,[class*="color-swatches"] button')){
  if(el.closest('[class*="recommend" i],[class*="related" i],header,footer'))continue;
  let name=el.getAttribute('data-color-name')||el.getAttribute('data-swatch-name')||el.getAttribute('data-color')||el.getAttribute('title')||el.getAttribute('aria-label')||el.querySelector('img')?.alt;
  if(!name)continue;name=name.replace(/^(?:select\s+)?colou?r\s*:?\s*/i,'').trim();if(!name||name.length>150||/^(?:choose|select|available|all|more)\b|\b(?:swatches|options|selected|unavailable)\b/i.test(name))continue;
  const anchor=el.matches('a[href]')?el:el.closest('a[href]');const image=el.querySelector('img');result.push({name,url:anchor?.href||null,image_url:image?.currentSrc||image?.src||null});
 }return result;
}
