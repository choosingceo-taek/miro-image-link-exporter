import {productUrl} from './adapters.mjs';
export function mergeManualList(previous,snapshot,row){
 const result=[...previous],keys=new Set(previous.map(p=>p.rowId+'|'+p.url));let count=previous.filter(p=>p.rowId===row.id).length;
 const limit=row.limit===''||row.limit==null?Infinity:Number(row.limit);
 for(const link of snapshot.links||[]){const url=productUrl(link.url,row.brand),key=row.id+'|'+url;if(!url||keys.has(key)||count>=limit)continue;keys.add(key);result.push({url,name:link.name||'',image_url:link.image_url||null,rowId:row.id,listing_rank:++count,source_category_url:link.source_category_url||snapshot.url});}
 return result;
}
