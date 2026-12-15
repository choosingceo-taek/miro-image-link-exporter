export function readSettingsImport(data){
 if(!data||!Array.isArray(data.brands)||!data.brandSettings||typeof data.brandSettings!=='object')throw Error('Choose a Market Pulse settings export JSON.');
 const safe=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}};
 const ids=new Set(),brands=data.brands.map(b=>{if(!b||typeof b.id!=='string'||!/^[a-z0-9-]{1,100}$/.test(b.id)||ids.has(b.id)||typeof b.name!=='string'||!b.name.trim()||!safe(b.url))throw Error('Invalid brand in settings file.');ids.add(b.id);return {id:b.id,name:b.name.trim().slice(0,100),url:b.url};});
 if(!brands.length||brands.length>100)throw Error('Invalid brand count.');
 const brandSettings={},bannerSettings={};
 for(const b of brands){const list=data.brandSettings[b.id]||[],banners=data.bannerSettings?.[b.id]||[];if(!Array.isArray(list)||!Array.isArray(banners)||list.length>1000||banners.length>1000)throw Error('Invalid settings rows.');
  brandSettings[b.id]=list.map(m=>{if(typeof m.category!=='string'||!m.category.trim()||typeof m.subcategory!=='string'||!m.subcategory.trim()||(m.url&&!safe(m.url)))throw Error('Invalid category settings.');return {category:m.category,subcategory:m.subcategory,url:m.url||''};});
  bannerSettings[b.id]=banners.map(m=>{if(!safe(m.url))throw Error('Invalid banner URL.');return {id:typeof m.id==='string'?m.id:crypto.randomUUID(),name:String(m.name||'').slice(0,200),url:m.url};});
 }return {brands,brandSettings,bannerSettings};
}
