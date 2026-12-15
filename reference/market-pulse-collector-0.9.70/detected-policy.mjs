export function sameDetectedProduct(a,b){
 const norm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
 return a.rowId===b.rowId&&(a.url===b.url||(a.name&&b.name&&a.name!=='Product details unavailable'&&norm(a.name)===norm(b.name)));
}
export function listingRecord(candidate,row,error){return {rowId:row.id,brand_id:row.brand,name:candidate.name||'Product details unavailable',url:candidate.url,product_id:candidate.url,image_url:candidate.image_url||null,material:null,color:null,price:null,currency:null,description:null,cat:({leggings:'Leggings',skirt:'Skirts',shorts:'Shorts',pants:'Other pants'})[row.subcategory]||'Other items',source_category_url:candidate.source_category_url,listing_rank:candidate.listing_rank,source_verified:false,sort_verified:false,detail_status:'unavailable',detail_error:error,research_category:row.category,research_subcategory:row.subcategory,collected_at:new Date().toISOString()};}
