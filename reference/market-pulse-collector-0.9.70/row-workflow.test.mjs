import test from 'node:test';import assert from 'node:assert/strict';
import {editableRow,pendingForRow} from './row-workflow.mjs';
test('switching categories preserves completed scope and gives next scope an independent limit',()=>{
 const rows=[{id:'old',brand:'garage',category:'bottoms',subcategory:'skirt',sourceTabIds:[9]}];
 const next=editableRow(rows,'old',true,'next');next.subcategory='shorts';
 const products=Array.from({length:50},()=>({rowId:'old'})),processed=new Set(['old|https://example.com/a']);
 const pending=pendingForRow([{rowId:'old',url:'https://example.com/a'},{rowId:'next',url:'https://example.com/a'}],'next',{rows,products,processed});
 assert.equal(pending.length,1);assert.equal(rows[0].subcategory,'skirt');assert.equal(next.sourceTabIds,undefined);
});
test('collect only runs selected category and changing an empty row does not duplicate it',()=>{
 const rows=[{id:'a',brand:'garage',category:'bottoms'},{id:'b',brand:'bershka',category:'bottoms'}];
 assert.equal(editableRow(rows,'a',false,'unused'),rows[0]);assert.equal(rows.length,2);
 assert.equal(pendingForRow([{rowId:'a',url:'a'},{rowId:'b',url:'b'}],'b',{rows,products:[],processed:new Set()})[0].url,'b');
});
