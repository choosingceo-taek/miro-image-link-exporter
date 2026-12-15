import test from 'node:test';import assert from 'node:assert/strict';
import {readAritziaComposition} from './aritzia-composition.mjs';
async function fixture(alreadyOpen){
 const prior={document:globalThis.document,location:globalThis.location,getComputedStyle:globalThis.getComputedStyle,setTimeout:globalThis.setTimeout};let ticks=0,open=alreadyOpen,clicks=0;
 const button={textContent:'Details',getClientRects:()=>[{}],getAttribute:k=>k==='aria-expanded'?String(open):null,click:()=>{open=!open;clicks++;}};
 const scope={getClientRects:()=>open?[{}]:[],querySelectorAll:()=>ticks>=32&&open?[{textContent:'Content: 88% nylon, 12% elastane'},{textContent:'Care: Machine wash cold'}]:[]};
 globalThis.location={hostname:'www.aritzia.com'};globalThis.getComputedStyle=()=>({visibility:'visible'});globalThis.setTimeout=fn=>{ticks++;fn();};
 globalThis.document={querySelector:()=>button,querySelectorAll:s=>s==='[data-testid="materials-and-care-copy"]'?(open?[scope]:[]):s.startsWith('[role="dialog"]')?(open?[scope]:[]):ticks>=2?[button]:[]};
 try{const result=await readAritziaComposition();assert.equal(result.material,'88% nylon, 12% elastane');assert.equal(clicks,alreadyOpen?0:1);assert.ok(ticks>=32);}finally{Object.assign(globalThis,prior);}
}
test('Details is clicked once and waits past six seconds for Materials & Care Content',()=>fixture(false));
test('already open Details stays open during repair retries until Content appears',()=>fixture(true));
test('Content in mixed div/span section excludes Features, Care and Imported',async()=>{
 const prior={document:globalThis.document,location:globalThis.location,getComputedStyle:globalThis.getComputedStyle};
 const section={textContent:'Features Seamless construction Materials & Care Content: 88% nylon, 12% elastane Care: Machine wash Imported',querySelectorAll:()=>[]};
 globalThis.location={hostname:'www.aritzia.com'};globalThis.document={querySelectorAll:s=>s.includes('[data-testid="materials-and-care-copy"]')?[section]:[]};
 try{const result=await readAritziaComposition();assert.equal(result.material,'88% nylon, 12% elastane');assert.equal(result.features,'Seamless construction');}finally{Object.assign(globalThis,prior);}
});
