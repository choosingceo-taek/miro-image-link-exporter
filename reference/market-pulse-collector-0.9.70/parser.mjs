import {productUrl} from './adapters.mjs';
import {pickProduct,makeRecord} from './product-record.mjs';
export const canonical=(value,brandId='urban-outfitters')=>productUrl(value,brandId);
export function flatten(value) {
  if(Array.isArray(value))return value.flatMap(flatten);
  if(!value||typeof value!=='object')return [];
  return [value,...(value['@graph']?flatten(value['@graph']):[]),...(value.mainEntity?flatten(value.mainEntity):[])];
}
export function classify(p) {
  const own=[p.name,p.description].join(' ');
  if(/\b(sweat\s*pants?|joggers?|leather|suede|denim|jeans?|jorts?|cargo|corduroy|woven|twill|poplin|flannel|satin|linen)\b/i.test(own))return '제외: 대상 밖 소재 또는 스타일';
  if(!/\b(pants?|trousers?|leggings?|skirts?|skorts?|shorts?|capris?)\b/i.test(p.name||''))return '검토: 바텀 상품인지 확인 필요';
  if(!/\b(knit(?:ted)?|jersey|ribbed|ponte|leggings?|pointelle|interlock|tricot|yoga)\b/i.test(own))return '검토: 소프트 소재 구조 미확인';
  if(!p.image_url)return '검토: 이미지 미확인';
  return null;
}
export function itemType(name){return /skort/i.test(name)?'Skorts':/skirt/i.test(name)?'Skirts':/short/i.test(name)?'Shorts':/capri/i.test(name)?'Capris':/legging/i.test(name)?'Leggings':/flare/i.test(name)?'Flared pants':/straight/i.test(name)?'Straight pants':'Other pants';}
export function parseDocument(doc,url,{brandId='urban-outfitters',fallback={}}={}){
  const nodes=[...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(el=>{try{return flatten(JSON.parse(el.textContent));}catch{return [];}});
  const raw=pickProduct(nodes,url)||{};
  const text=value=>{const e=doc.createElement('div');e.innerHTML=String(value||'');return e.textContent.replace(/\s+/g,' ').trim();};
  const p=makeRecord(raw,fallback,url,brandId,text);p.cat=itemType(p.name);return p;
}
