import test from 'node:test';import assert from 'node:assert/strict';
import {restoreDraft,canProcess,readiness,itemLimit} from './research-plan.mjs';
import {applyCategory} from './category-rules.mjs';
test('existing drafts migrate without losing products or processed URLs',()=>{const d=restoreDraft({products:[{name:'Saved pants'}],processed:['https://www.urbanoutfitters.com/shop/pants']});assert.equal(d.products[0].rowId,'uo-default');assert.ok(d.processed.has('uo-default|https://www.urbanoutfitters.com/shop/pants'));});
test('pending rules and unconnected brands cannot accidentally run UO rules',()=>{assert.equal(readiness({brand:'unconnected-custom',category:'soft-bottom'}).ready,false);assert.equal(readiness({brand:'urban-outfitters',category:'dress'}).ready,true);assert.equal(readiness({brand:'urban-outfitters',category:'new-arrivals'}).ready,true);});
test('new arrivals keeps all types, including denim, without using soft-bottom exclusions',()=>{const p={name:'Denim jacket',image_url:'https://example.com/image.jpg'};assert.equal(applyCategory(p,'new-arrivals'),null);assert.equal(p.cat,'Outerwear');assert.match(applyCategory({...p},'soft-bottom'),/Excluded/);});
test('new arrivals examines first 100 listing positions; soft bottom has its own limit',()=>{const row={id:'a',brand:'urban-outfitters',category:'new-arrivals'},context={rows:[row],products:[],processed:new Set()};assert.ok(canProcess({rowId:'a',url:'u',listing_rank:100},context));assert.equal(canProcess({rowId:'a',url:'u',listing_rank:101},context),true);assert.equal(itemLimit(row),100);assert.equal(itemLimit({category:'soft-bottom'}),50);});


