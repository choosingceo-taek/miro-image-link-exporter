import test from 'node:test';import assert from 'node:assert/strict';import {readHollisterMaterial} from './hollister-material.mjs';
test('Abercrombie Details & Material opens once and captures bold Body plus Lining',async()=>{
 const prior={document:globalThis.document,location:globalThis.location,getComputedStyle:globalThis.getComputedStyle,setTimeout:globalThis.setTimeout};let open=false,clicks=0;
 const lines=[{textContent:'Body:89% Recycled Polyester, 11% Elastane'},{textContent:'Lining:100% Polyester'}];const scope={getClientRects:()=>open?[{}]:[],querySelectorAll:()=>lines};
 const trigger={textContent:'Details & Material',parentElement:scope,getClientRects:()=>[{}],getAttribute:key=>key==='aria-expanded'?String(open):key==='aria-controls'?'materials':null,click:()=>{open=true;clicks++;}};
 globalThis.location={hostname:'www.abercrombie.com'};globalThis.getComputedStyle=()=>({display:'block',visibility:'visible'});globalThis.setTimeout=fn=>fn();globalThis.document={getElementById:()=>scope,querySelectorAll:s=>s.startsWith('button')?[trigger]:[scope]};
 try{const result=await readHollisterMaterial();assert.equal(clicks,1);assert.equal(result.material,'Body:89% Recycled Polyester, 11% Elastane; Lining:100% Polyester');}finally{Object.assign(globalThis,prior);}
});
for(const text of ['BODY AND LINING: 95% COTTON, 5% ELASTANE','BODY AND POCKET BAG: 60% COTTON, 40% RECYCLED POLYESTER / RIB: 60% COTTON, 40% RECYCLED POLYESTER','95% Cotton, 5% Elastane'])test('variable bold fabric line: '+text,async()=>{
 const prior={document:globalThis.document,location:globalThis.location,getComputedStyle:globalThis.getComputedStyle};
 const lines=[{textContent:text,matches:()=>true},{textContent:'40% off cotton pants',matches:()=>true}];const scope={getClientRects:()=>[{}],querySelectorAll:()=>lines};globalThis.location={hostname:'www.abercrombie.com'};globalThis.getComputedStyle=()=>({display:'block',visibility:'visible',fontWeight:'700'});globalThis.document={querySelectorAll:s=>s.startsWith('button')?[]:[scope]};
 try{assert.equal((await readHollisterMaterial()).material,text);}finally{Object.assign(globalThis,prior);}
});
