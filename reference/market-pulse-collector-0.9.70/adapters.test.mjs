import test from 'node:test';import assert from 'node:assert/strict';
import {adapterFor,productUrl} from './adapters.mjs';
import {pickProduct,makeRecord} from './product-record.mjs';
import {readiness} from './research-plan.mjs';
test('Hollister observed model gallery image takes precedence over structured product-only image',()=>{const url='https://www.hollisterco.com/shop/us/p/gilly-hicks-active-recharge-wide-leg-pants-57426319';const raw={name:'Wide-leg pants',image:'https://img.hollisterco.com/is/image/anf/KIC_519-4148-00115-900_prod1?policy=product-medium'};const model='https://img.hollisterco.com/is/image/anf/KIC_519-4148-00115-900_model1?policy=product-medium';assert.equal(makeRecord(raw,{model_image_url:model},url,'hollister').image_url,model);assert.equal(makeRecord(raw,{},url,'hollister').image_url,raw.image);});
const examples=[
 ['urban-outfitters','https://www.urbanoutfitters.com/shop/example-pants?color=01','Urban Outfitters'],
 ['garage','https://www.garageclothing.com/us/p/active-leggings/1001049708PV.html','Garage'],
 ['pull-and-bear','https://www.pullandbear.com/us/knit-pants-l07385349?cS=001&pelement=123','Pull&Bear'],
 ['bershka','https://www.bershka.com/us/lace-leggings-c0p241795646.html?colorId=800','Bershka'],
 ['edikted','https://edikted.co.uk/products/s27137_white?variant=123','Edikted'],
 ['cotton-on','https://cottonon.com/US/knit-skirt/6337452-02.html','Cotton On']
];
for(const [id,url,name]of examples)test(id+' recognizes product URL, attributes its own brand and enables a configured scope',()=>{
 assert.equal(adapterFor(url).id,id);assert.ok(productUrl(url,id));
 const record=makeRecord({name:'Jersey pants',image:'https://cdn.example.com/product.jpg',description:'Knitted pants',material:'95% cotton, 5% elastane',offers:{price:39,priceCurrency:'USD'}},{},url,id);
 assert.equal(record.brand,name);assert.equal(record.material,'95% cotton, 5% elastane');assert.equal(record.price,39);
 const row={brand:id,category:'bottoms',subcategory:'all'},settings={[id]:[{category:'bottoms',subcategory:'all',url:new URL(url).origin+'/category'}]};assert.equal(readiness(row,settings).ready,true);
});
test('category links, external sites and wrong-brand links are rejected',()=>{assert.equal(productUrl('https://www.bershka.com/us/h-woman.html','bershka'),null);assert.equal(productUrl('https://cottonon.com/US/women/','cotton-on'),null);assert.equal(productUrl(examples[0][1],'garage'),null);assert.equal(productUrl('https://evil.com/shop/a'),null);});
test('main product is preferred over unrelated structured products; ProductGroup supported',()=>{const main={name:'Main',url:examples[1][1],'@type':'Product'};assert.equal(pickProduct([{'@type':'Product',url:'https://example.com/other'},main],examples[1][1]),main);assert.equal(pickProduct([{'@type':'ProductGroup',hasVariant:[main]}],examples[1][1]),main);});
test('rendered fallback preserves unknown fields rather than inferring composition',()=>{const p=makeRecord({}, {name:'Knit skirt',image_url:'https://cdn.example.com/a.jpg',description:'A knitted mini skirt'},examples[5][1],'cotton-on');assert.equal(p.material,null);assert.equal(p.currency,null);assert.equal(p.extraction_basis,'rendered_product_fields');});
