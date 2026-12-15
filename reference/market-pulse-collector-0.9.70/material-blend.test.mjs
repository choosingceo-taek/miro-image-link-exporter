import test from 'node:test';
import assert from 'node:assert/strict';
import {materialBlend} from './material-blend.mjs';
import {makeRecord} from './product-record.mjs';
import {fillMissing} from './repair.mjs';
test('complete blends with optional separators and no spaces after percent',()=>{
 for(const blend of ['90% Polyester 10%Elastane','90% Polyester, 10% Elastane','90% Polyester10%Elastane','88% nylon / 12% elastane','60% recycled cotton 35% polyester 5%spandex'])assert.equal(materialBlend('Soft top. '+blend+'. Cold wash'),blend);
 assert.equal(materialBlend('Save 20% today. Polyester feel'),null);
});
test('Princess Polly record keeps the entire description blend',()=>{
 const record=makeRecord({name:'Top',image:'https://cdn.shopify.com/s/files/1/top.jpg',description:'Long sleeve top. 90% Polyester 10%Elastane. Cold wash'}, {},'https://us.princesspolly.com/products/top','princess-polly');
 assert.equal(record.material,'90% Polyester 10%Elastane');
});
test('Redo expands a truncated blend but preserves manual changes',()=>{
 const original={material:'90% Polyester'};
 assert.equal(fillMissing(original,{material:'90% Polyester 10%Elastane'}).material,'90% Polyester 10%Elastane');
 assert.equal(fillMissing({...original,manually_edited:true},{material:'90% Polyester 10%Elastane'}).material,'90% Polyester');
});
test('Tencel Lyocell stays one fibre in complete blends',()=>{assert.equal(materialBlend('93% Tencel Lyocell, 7% Elastane'),'93% Tencel Lyocell, 7% Elastane');});
