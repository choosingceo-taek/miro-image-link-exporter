import test from 'node:test';
import assert from 'node:assert/strict';
import {repairTargets,fillMissing} from './repair.mjs';
import {readAritziaComposition} from './aritzia-composition.mjs';
import {snapshotListing} from './adapters.mjs';
const healthy={rowId:'a',id:'keep-id',name:'Skirt',image_url:'https://example.com/a.jpg',description:'A skirt',material:'92% polyester, 8% elastane',price:68};
test('repair targets only missing products within selected rows',()=>{
 const missing={...healthy,material:null},broken={...healthy,image_error:true};
 assert.deepEqual(repairTargets([healthy,missing,broken,{...missing,rowId:'b'}],new Set(['a'])),[missing,broken]);
});
test('repair fills gaps without replacing successful fields or identity',()=>{
 const original={...healthy,material:'Composition unavailable'};
 const repaired=fillMissing(original,{name:'Changed',image_url:'https://example.com/new.jpg',material:healthy.material,price:99});
 assert.equal(repaired.material,healthy.material);assert.equal(repaired.name,healthy.name);assert.equal(repaired.image_url,healthy.image_url);assert.equal(repaired.price,68);assert.equal(repaired.id,'keep-id');assert.equal(original.material,'Composition unavailable');
 assert.equal(fillMissing(original,{material:null}).material,'Composition unavailable');
});
test('repair retains original description while adding separately captured Features',()=>{
 const repaired=fillMissing(healthy,{features:'Seamless construction'});assert.equal(repaired.features,'Seamless construction');assert.equal(repaired.description,'A skirt Features: Seamless construction');assert.equal(fillMissing(repaired,{features:'Seamless construction'}).description,repaired.description);
});
test('Aritzia reads exact Content and preserves lining rather than nearby care text',async()=>{
 const oldDoc=globalThis.document,oldLocation=globalThis.location;
 globalThis.location={hostname:'www.aritzia.com'};
 globalThis.document={querySelectorAll:s=>s==='[data-testid="materials-and-care-copy"]'?[{querySelectorAll:()=>[{textContent:'Dry clean only'},{textContent:'Content: 100% leather; Lining: 100% cupro'}]}]:[]};
 try{assert.equal((await readAritziaComposition()).material,'100% leather; Lining: 100% cupro');}finally{globalThis.document=oldDoc;globalThis.location=oldLocation;}
});
test('Motel empty live grid uses official noscript product list',()=>{
 const prior={document:globalThis.document,location:globalThis.location,DOMParser:globalThis.DOMParser};
 globalThis.location={hostname:'www.motelrocks.com',href:'https://www.motelrocks.com/collections/new-trousers?page=1'};
 const anchor={getAttribute:()=>'/products/real-pants',closest:()=>null};
 globalThis.DOMParser=class{parseFromString(){return {querySelector:()=>({getAttribute:()=> '17'}),querySelectorAll:()=>[anchor,anchor]};}};
 globalThis.document={querySelector:()=>null,querySelectorAll:s=>s==='noscript'?[{textContent:'<collection-main total="17">'}]:[]};
 try{const page=snapshotListing();assert.equal(page.links.length,1);assert.equal(page.links[0].url,'https://www.motelrocks.com/products/real-pants');assert.equal(page.productTotal,17);assert.equal(page.listingBasis,'official_noscript_listing');}finally{Object.assign(globalThis,prior);}
});
