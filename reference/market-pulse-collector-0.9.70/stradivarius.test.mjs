import test from 'node:test';import assert from 'node:assert/strict';import {readStradivarius} from './stradivarius.mjs';
import {snapshotListing,productUrl} from './adapters.mjs';
for(const [brand,hostname,path]of [['bershka','www.bershka.com','/us/knit-skirt-c0p247654236.html'],['pull-and-bear','www.pullandbear.com','/us/knit-skirt-l09312345.html']])test(brand+' discovers public structured product links without rendered anchors',()=>{
 const prior={document:globalThis.document,location:globalThis.location};const url='https://'+hostname+path;
 globalThis.location={hostname,href:'https://'+hostname+'/us/'};globalThis.document={querySelector:()=>null,querySelectorAll:s=>s==='script[type="application/ld+json"]'?[{textContent:JSON.stringify({'@type':'ItemList',itemListElement:[{'@type':'ListItem',item:{'@type':'Product',url,name:'Knit skirt'}}]})}]:[]};
 try{const listing=snapshotListing();assert.equal(listing.links.length,1);assert.equal(productUrl(listing.links[0].url,brand),url);}finally{Object.assign(globalThis,prior);}
});
test('Stradivarius public ItemList URLs are discovered without regular card anchors',()=>{
 const prior={document:globalThis.document,location:globalThis.location};const url='https://www.stradivarius.com/us/softtouch-long-skirt-l04693913';
 globalThis.location={hostname:'www.stradivarius.com',href:'https://www.stradivarius.com/us/women/clothing/skirts-n1950'};
 globalThis.document={querySelector:()=>null,querySelectorAll:s=>s==='script[type="application/ld+json"]'?[{textContent:JSON.stringify({'@type':'ItemList',itemListElement:[{'@type':'ListItem',item:{'@type':'Product',url,name:'Soft-touch long skirt'}}]})}]:[]};
 try{const listing=snapshotListing();assert.equal(listing.links.length,1);assert.equal(productUrl(listing.links[0].url,'stradivarius'),url);}finally{Object.assign(globalThis,prior);}
});
test('composition reader preserves an already exposed below-fold composition',async()=>{
 const prior={document:globalThis.document,location:globalThis.location,getComputedStyle:globalThis.getComputedStyle};
 const section={textContent:'Composition and care OUTER SHELL 95% cotton 5% elastane',getClientRects:()=>[{}]};
 globalThis.location={hostname:'www.stradivarius.com'};globalThis.getComputedStyle=()=>({display:'block',visibility:'visible'});
 globalThis.document={querySelectorAll:s=>s.startsWith('[class*="composition"')?[section]:[]};
 try{assert.equal((await readStradivarius()).material,'OUTER SHELL 95% cotton 5% elastane');}finally{Object.assign(globalThis,prior);}
});
