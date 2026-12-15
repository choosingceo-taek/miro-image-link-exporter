import test from 'node:test';import assert from 'node:assert/strict';
import {ediktedMaterial} from './edikted.mjs';import {pickProduct,makeRecord} from './product-record.mjs';import {researchImage} from './image-quality.mjs';
test('Edikted variant inherits parent description and explicit fiber list overrides generic knit',()=>{
 const url='https://edikted.com/products/s27137_white';
 const group={'@type':'ProductGroup',url,name:'Mery pants',material:'Knit',description:'Pants\nCable knit fabric\nAcrylic, Nylon, Polyester\nModel wears size S',image:['https://edikted.com/cdn/shop/files/pants.jpg?v=12&width=160'],hasVariant:[{'@type':'Product',url,name:'Mery pants - White / XS'}]};
 const p=makeRecord(pickProduct([group],url),{},url,'edikted');assert.equal(p.material,'Acrylic, Nylon, Polyester');assert.equal(new URL(p.image_url).searchParams.get('width'),'1600');
});
test('percentages and HTML fiber lists retained, incidental fabric words ignored',()=>{assert.equal(ediktedMaterial('<ul><li>95% Cotton, 5% Spandex</li><li>Model wears S</li></ul>'),'95% Cotton, 5% Spandex');assert.equal(ediktedMaterial('Cotton look pants\nKnit fabric\nWash cotton separately'),null);});
test('Shopify legacy thumbnail sizes removed without dropping version or altering other hosts',()=>{assert.equal(researchImage('https://cdn.shopify.com/s/files/1/a_100x.jpg?v=4'),'https://cdn.shopify.com/s/files/1/a.jpg?v=4');assert.equal(researchImage('https://example.com/a_100x.jpg?width=100'),'https://example.com/a_100x.jpg?width=100');});
