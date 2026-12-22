import {materialBlend} from './material-blend.mjs';
import {assetUrl} from './asset-url.mjs';
import {colorOptions} from './color-options.mjs';
import {ediktedMaterial} from './edikted.mjs';
import {adapterFor,productUrl} from './adapters.mjs';
import {researchImage} from './image-quality.mjs';
export function pickProduct(nodes,url){
 const type=n=>[n?.['@type']].flat();
 const entries=nodes.flatMap(n=>type(n).includes('ProductGroup')?[...(n.hasVariant||[]),n]:[n]).filter(n=>type(n).some(t=>t==='Product'||t==='ProductGroup'));
 const selected=entries.find(n=>{try{return new URL(n.url,url).pathname===new URL(url).pathname;}catch{return false;}})||entries[0]||null;
 const group=nodes.find(n=>type(n).includes('ProductGroup')&&(n.hasVariant||[]).includes(selected));
 const variants=group?.hasVariant||selected?.hasVariant||[];const palette=variants.flatMap(v=>[v.color||[]].flat().filter(c=>typeof c==='string').map(name=>({name,url:v.url,image_url:typeof v.image==='string'?v.image:Array.isArray(v.image)?v.image[0]:v.image?.url})));
 const enriched=palette.length?{...selected,color_options:palette}:selected;
 return adapterFor(url)?.id==='edikted'&&group&&selected?{...group,...selected,description:selected.description||group.description,image:selected.image||group.image,material:selected.material||group.material,color_options:palette}:enriched;
}
export function makeRecord(raw={},fallback={},url,brandId,clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()){
 const adapter=adapterFor(url,brandId),canonical=productUrl(url,brandId);if(!adapter||!canonical)throw Error('Unsupported product URL.');
 const name=clean((adapter.id==='bershka'&&fallback.listing_name)||raw.name||fallback.name),description=[clean(raw.description),clean(fallback.description)].filter((s,i,a)=>s&&a.indexOf(s)===i).join(' ');
 const sourceImage=(['hollister','abercrombie'].includes(adapter.id)?[fallback.model_image_url]:['bershka','pacsun'].includes(adapter.id)?[fallback.listing_image_url]:['cotton-on','princess-polly'].includes(adapter.id)?[fallback.image_url]:[]).concat([raw.image].flat().map(x=>typeof x==='object'?x?.url||x?.contentUrl:x),fallback.image_url).map(x=>assetUrl(x,url)).find(Boolean);
 const image=sourceImage?researchImage(sourceImage,adapter.id):null;
 if(!name||!image)throw Error('Product name or image unavailable. Open the product and retry.');
 const offer=[raw.offers].flat().find(Boolean)||{};
 const material=adapter.id==='pacsun'&&fallback.material_checked?(clean(fallback.material)||null):(adapter.id==='edikted'?ediktedMaterial(raw.description,fallback.description,raw.material,fallback.material):null)||clean(['bershka','pull-and-bear','cotton-on','motel-rocks','aritzia','stradivarius','hollister','abercrombie','skims','csb','white-fox'].includes(adapter.id)&&fallback.material?fallback.material:Array.isArray(raw.material)?raw.material.join(', '):typeof raw.material==='string'?raw.material:fallback.material)||materialBlend(description)||description.match(/(?:fabric|materials?|composition|content)\s*:\s*([^.;]{1,400})/i)?.[1]||null;
 return {brand:adapter.name,brand_id:adapter.id,product_id:String(raw.productID||raw.sku||fallback.sku||canonical),name,url:canonical,image_url:image,material,features:clean(fallback.features)||null,color_options:colorOptions(raw.color_options,fallback.color_options,[raw.color].flat().filter(c=>typeof c==='string').map(name=>({name,url,image_url:image})),fallback.color?{name:fallback.color,url,image_url:image}:[]),color:typeof raw.color==='string'?raw.color:fallback.color||null,description,price:offer.price??offer.lowPrice??fallback.price??null,currency:offer.priceCurrency||fallback.currency||null,market:/\.co\.uk\//.test(url)?'UK':/\/us\//i.test(url)||adapter.id==='urban-outfitters'?'US':null,source_verified:true,extraction_basis:raw.name?'structured_product_data':'rendered_product_fields',construction_evidence:name+' '+description};
}
