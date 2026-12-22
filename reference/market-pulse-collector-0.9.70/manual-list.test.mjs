import test from 'node:test';import assert from 'node:assert/strict';import {mergeManualList} from './manual-list.mjs';import {snapshotListing} from './adapters.mjs';
const row={id:'r',brand:'bershka',limit:'3'},link=i=>({url:'https://www.bershka.com/us/skirt-c0p'+i+'.html',name:'Skirt '+i,image_url:'https://example.com/'+i+'.jpg'});
test('manual batches accumulate across replaced grids, deduplicate, and honor editable quota',()=>{const first=mergeManualList([],{url:'https://www.bershka.com/us/skirts',links:[link(1),link(2)]},row);const second=mergeManualList(first,{links:[link(2),link(3),link(4)]},row);assert.equal(second.length,3);assert.deepEqual(second.map(p=>p.listing_rank),[1,2,3]);assert.equal(mergeManualList(second,{links:[link(4)]},{...row,limit:'4'}).length,4);assert.equal(mergeManualList(second,{links:[link(4),link(5)]},{...row,limit:''}).length,5);assert.equal(first.length,2);});
test('manual list rejects wrong brands and category links',()=>{assert.equal(mergeManualList([],{links:[{url:'https://www.bershka.com/us/skirts-n3864.html'},{url:'https://www.pullandbear.com/us/skirt-l01234567.html'}]},row).length,0);});
test('in-page watcher retains earlier cards after DOM replacement and disconnects',()=>{
 const prior={document:globalThis.document,location:globalThis.location,MutationObserver:globalThis.MutationObserver};let current=1,disconnected=false;
 globalThis.location={hostname:'www.bershka.com',href:'https://www.bershka.com/us/skirts-n3864.html'};
 globalThis.MutationObserver=class{observe(){}disconnect(){disconnected=true;}};
 const anchor=()=>({href:link(current).url,textContent:'Skirt',closest:()=>null,querySelector:()=>null,getAttribute:()=>null});
 globalThis.document={documentElement:{},querySelector:()=>null,querySelectorAll:s=>s==='a[href]'?[anchor()]:[]};
 try{assert.equal(snapshotListing({watch:true}).links.length,1);current=2;assert.equal(snapshotListing({watch:true}).links.length,2);snapshotListing({stopWatch:true});assert.ok(disconnected);assert.equal(globalThis.__marketPulseListingWatch,undefined);}finally{Object.assign(globalThis,prior);}
});
