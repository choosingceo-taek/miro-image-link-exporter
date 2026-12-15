import {classify,itemType} from './parser.mjs';
import {checkConditions} from './conditions.mjs';
export function applyRowRules(p,row){
 if(!p.name)return 'Review: product name unavailable';
 if(!p.image_url)return 'Review: product image unavailable';
 if(row.category==='bottoms'){
  const patterns={all:/\b(pants?|trousers?|leggings?|skirts?|skorts?|shorts?|capris?|jeans?|jorts?|sweatpants?|joggers?)\b/i,skirt:/\b(skirts?|skorts?)\b/i,leggings:/\bleggings?\b/i,shorts:/\b(shorts?|jorts?)\b/i,pants:/\b(pants?|trousers?|jeans?|sweatpants?|joggers?|capris?)\b/i};
  // User-mapped category URLs establish scope; names may be marketing names.
  p.cat=({skirt:'Skirts',leggings:'Leggings',shorts:'Shorts',pants:'Other pants'})[row.subcategory]||itemType(p.name); if(row.subcategory==='skirt'&&/skort/i.test(p.name))p.cat='Skorts';
 }else if(row.category==='new-arrivals'){
  const reason=applyCategory(p,'new-arrivals');if(reason)return reason;
 }else return 'Rules pending';
 return checkConditions(p,row.conditions);
}
export function applyCategory(p,category){
 if(category==='soft-bottom'){
  const reason=classify(p);
  return reason?({'제외: 대상 밖 소재 또는 스타일':'Excluded: fabric or style outside scope','검토: 바텀 상품인지 확인 필요':'Review: bottom item not confirmed','검토: 소프트 소재 구조 미확인':'Review: soft construction not confirmed','검토: 이미지 미확인':'Review: product image unavailable'}[reason]||reason):null;
 }
 if(category!=='new-arrivals')return 'Rules pending';
 if(!p.name)return 'Review: product name unavailable';
 if(!p.image_url)return 'Review: product image unavailable';
 const n=p.name;
 p.cat=/\bdress(?:es)?\b/i.test(n)?'Dresses':/\b(pants?|trousers?|leggings?|skirts?|skorts?|shorts?|capris?)\b/i.test(n)?itemType(n):/\b(tops?|tees?|shirts?|blouses?|sweaters?|cardigans?|hoodies?|sweatshirts?|tanks?|camis?)\b/i.test(n)?'Tops':/\b(jackets?|coats?|blazers?)\b/i.test(n)?'Outerwear':'Other items';
 return null;
}

