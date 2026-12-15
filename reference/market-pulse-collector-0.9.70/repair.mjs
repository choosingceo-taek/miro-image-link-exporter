import {mergeColorOptions} from './color-options.mjs';
export const missingValue=value=>value==null||value===''||/^(?:composition unavailable|product details unavailable|not available|unknown|소재 미확인)$/i.test(String(value).trim());
export function missingFields(p){return ['name','image_url','description','material'].filter(field=>missingValue(p[field])||(field==='image_url'&&p.image_error));}
export function repairTargets(products,rowIds){return products.filter(p=>rowIds.has(p.rowId)&&(p.detail_status==='unavailable'||missingFields(p).length));}
export function fillMissing(existing,fresh){
 const result={...existing};if((['princess-polly'].includes(fresh.brand_id)||(['hollister','abercrombie'].includes(fresh.brand_id)&&/[_-]model\d/i.test(fresh.image_url||'')))&&fresh.image_url&&!existing.manually_edited)result.image_url=fresh.image_url;for(const field of ['name','image_url','description','material','price','currency','color'])if((missingValue(result[field])||(field==='image_url'&&existing.image_error))&&!missingValue(fresh[field]))result[field]=fresh[field];
 if(!existing.manually_edited&&existing.material&&fresh.material&&fresh.material.toLowerCase().startsWith(existing.material.toLowerCase())&&(fresh.material.match(/%/g)||[]).length>(existing.material.match(/%/g)||[]).length)result.material=fresh.material;
 if(fresh.features&&!result.features){result.features=fresh.features;if(!String(result.description||'').includes(fresh.features))result.description=[result.description,'Features: '+fresh.features].filter(Boolean).join(' ');}
 mergeColorOptions(result,fresh);if(fresh.image_url)result.image_error=false;const gaps=missingFields(result);result.detail_status=gaps.length?'partial':'complete';result.detail_error=gaps.length?'Still missing: '+gaps.join(', '):null;result.repaired_at=new Date().toISOString();return result;
}
