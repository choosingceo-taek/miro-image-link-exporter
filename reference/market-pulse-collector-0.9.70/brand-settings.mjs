import {scopeKey,scopeRoutes} from './scope-key.mjs';
import {brands} from './research-plan.mjs';
import {adapters} from './adapters.mjs';
export const categoryOptions=[{id:'bottoms',name:'Bottoms'},{id:'new-arrivals',name:'New Arrivals'},{id:'top',name:'Top'},{id:'dress',name:'Dress'}];
export const bottomSubcategories=[{id:'all',name:'All'},{id:'skirt',name:'Skirt'},{id:'leggings',name:'Leggings'},{id:'shorts',name:'Shorts'},{id:'pants',name:'Pants'}];
const uo='https://www.urbanoutfitters.com';
const baseRows=[
 ['bottoms','all','All',"Women's → Bottoms",uo+'/womens-bottoms'],
 ['bottoms','skirt','Skirt',"Women's → Skirts + Skorts",uo+'/skirts'],
 ['bottoms','leggings','Leggings',"Women's → Leggings",''],
 ['bottoms','shorts','Shorts',"Women's → Shorts",uo+'/womens-shorts'],
 ['bottoms','pants','Pants',"Women's → Pants",uo+'/womens-pants'],
 ['new-arrivals','all','New Arrivals',"Women's → New Arrivals",''],
 ['top','all','Top',"Women's → Tops",''],
 ['dress','all','Dress',"Women's → Dresses",'']
];
export function defaultMappings(brand){return baseRows.map(([category,subcategory,displayName,sitePath,url],i)=>({id:brand+'-route-'+i,category,subcategory,displayName,sitePath:brand==='urban-outfitters'?sitePath:'',url:brand==='urban-outfitters'?url:''}));}
export function mappingsFor(settings,brand){return (settings?.[brand]??defaultMappings(brand)).map(m=>({...m,category:scopeKey(m.category),subcategory:scopeKey(m.subcategory||'all')}));}
export function routesFor(settings,row){return scopeRoutes(mappingsFor(settings,row.brand),row);}
export function validBrandUrl(value,brand){
 try{const u=new URL(value),known=new URL(brands.find(b=>b.id===brand).url).hostname.replace(/^www\./,'');
 const hosts=[known,...(adapters.find(a=>a.id===brand)?.hosts||[])].map(h=>h.replace(/^www\./,''));
 return u.protocol==='https:'&&!u.username&&!u.password&&hosts.some(h=>u.hostname===h||u.hostname==='www.'+h);
 }catch{return false;}
}
export function validateMappings(list,brand){
 for(const [index,m] of list.entries()){
  if(!m.category?.trim())return `Row ${index+1}: enter a category.`;
  if(!m.subcategory?.trim())return `Row ${index+1}: enter a subcategory.`;
  if(m.url&&!validBrandUrl(m.url.trim(),brand))return `Row ${index+1}: Use an HTTPS URL matching ${brands.find(b=>b.id===brand)?.name||brand}. Check the selected brand and Website.`;
 }
 return null;
}
export function routeMatches(pageUrl,routeUrl){
 try{const page=new URL(pageUrl),route=new URL(routeUrl);return page.origin===route.origin&&page.pathname.replace(/\/$/,'')===route.pathname.replace(/\/$/,'')&&[...route.searchParams].every(([k,v])=>['sort','order','page'].includes(k)||page.searchParams.get(k)===v);}catch{return false;}
}
