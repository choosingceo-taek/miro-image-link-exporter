import {scopeKey,scopeRoutes} from './scope-key.mjs';
import {conditionsFor} from './conditions.mjs';
import {adapters} from './adapters.mjs';
export const brands = [
 ['urban-outfitters','Urban Outfitters','https://www.urbanoutfitters.com/womens-bottoms'],
 ['garage','Garage','https://www.garageclothing.com/us/'],
 ['bershka','Bershka','https://www.bershka.com/us/h-woman.html'],
 ['pull-and-bear','Pull&Bear','https://www.pullandbear.com/us/'],
 ['aerie','Aerie','https://www.ae.com/intl/en/c/aerie/cat4840006'],
 ['american-eagle','American Eagle','https://www.ae.com/intl/en'],
 ['edikted','Edikted','https://edikted.co.uk/'],
 ['aritzia','Aritzia','https://www.aritzia.com/'],
 ['cotton-on','Cotton On','https://cottonon.com/US/'],
 ['stradivarius','Stradivarius','https://www.stradivarius.com/us/'],
 ['brandy-melville','Brandy Melville','https://us.brandymelville.com/'],
 ['motel-rocks','Motel Rocks','https://www.motelrocks.com/'],
 ['hollister','Hollister','https://www.hollisterco.com/shop/wd'],
 ['abercrombie','Abercrombie','https://www.abercrombie.com/shop/wd'],
 ['pacsun','Pacsun','https://www.pacsun.com/'],
 ['princess-polly','Princess Polly','https://us.princesspolly.com/'],
 ['subdued','Subdued','https://www.subdued.com/'],
 ['skims','SKIMS','https://skims.com/en-kr'],
 ['csb','CSB','https://shopcsb.com/'],
 ['white-fox','White Fox Boutique','https://whitefoxboutique.com.au/']
].map(([id,name,url])=>({id,name,url}));
export const categories=[{id:'bottoms',name:'Bottoms'},{id:'new-arrivals',name:'New Arrivals'},{id:'top',name:'Top'},{id:'dress',name:'Dress'}];
export const itemLimit=row=>row.category==='new-arrivals'?100:50;
export function readiness(row,settings){
 if(!row.category)return {ready:false,label:'Set category'};
 if(!adapters.some(a=>a.id===row.brand))return {ready:false,label:'Connection pending'};
 if(settings&&!scopeRoutes(settings[row.brand],row).length)return {ready:false,label:'Set category URL'};
 return {ready:true,label:'Ready'};
}
export const candidateKey=p=>(p.rowId||'uo-default')+'|'+p.url;
export function canProcess(p,{rows,products,processed,settings}){
 const row=rows.find(r=>r.id===p.rowId);
 const limit=row?.limit===''||row?.limit==null?Infinity:Number(row.limit);
 return !!row&&readiness(row,settings).ready&&!processed.has(candidateKey(p))&&(Number.isFinite(limit)?Number.isInteger(limit)&&limit>0&&p.listing_rank<=limit:true);
}
export function restoreDraft(draft={}){
 const previous=draft.rows?.length?draft.rows:[{id:'uo-default',brand:'urban-outfitters',category:'soft-bottom'}];
 const rows=previous.map(r=>({...r,category:r.category==='soft-bottom'?'bottoms':scopeKey(r.category),subcategory:scopeKey(r.subcategory||'all'),conditions:r.conditions||conditionsFor(r.category==='soft-bottom'?'soft-bottom':'all')}));
 const migrate=p=>({...p,rowId:p.rowId||rows[0].id});
 const candidates=(draft.candidates||[]).map(migrate),products=(draft.products||[]).map(migrate),reviews=(draft.reviews||[]).map(migrate);
 const processed=new Set((draft.processed||[]).map(key=>key.startsWith('https://')?rows[0].id+'|'+key:key));
 return {rows,candidates,products,reviews,processed,sources:draft.sources||[],title:draft.title||'Soft Bottom Research',activeRowId:rows.some(r=>r.id===draft.activeRowId)?draft.activeRowId:rows[0].id};
}

export function mergeBrandCatalog(saved,builtins=brands){const entries=Array.isArray(saved)&&saved.length?saved:builtins;return [...entries,...builtins.filter(b=>!entries.some(old=>old.id===b.id))].map(b=>({...b}));}
