export function scopeKey(value){
 const key=String(value||'').trim().toLowerCase().replace(/[\s_-]+/g,' ');
 return ({bottom:'bottoms',bottoms:'bottoms',top:'top',tops:'top',dress:'dress',dresses:'dress','new arrivals':'new-arrivals','new arrival':'new-arrivals',skirt:'skirt',skirts:'skirt',legging:'leggings',leggings:'leggings',short:'shorts',shorts:'shorts',pant:'pants',pants:'pants',all:'all'})[key]||key;
}
export function scopeRoutes(mappings,row){
 const category=scopeKey(row.category),sub=scopeKey(row.subcategory||'all');
 const candidates=(mappings||[]).filter(m=>scopeKey(m.category)===category&&m.url?.trim());
 const exact=candidates.filter(m=>scopeKey(m.subcategory||'all')===sub);
 return exact;
}
export function scopeChoices(mappings,category){
 const categories=[...new Set(mappings.map(m=>scopeKey(m.category)).filter(Boolean))];
 const subcategories=[...new Set(mappings.filter(m=>scopeKey(m.category)===scopeKey(category)).map(m=>scopeKey(m.subcategory)).filter(Boolean))];
 return {categories,subcategories};
}
