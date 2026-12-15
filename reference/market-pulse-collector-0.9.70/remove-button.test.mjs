import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';import vm from 'node:vm';
test('trash consumes click and pointer events and deletes once without link activation',async()=>{
 const source=await fs.readFile(new URL('./workspace.js',import.meta.url),'utf8');const code=source.slice(source.indexOf('function removeResultButton('),source.indexOf('\nfunction icon('));
 let removed=0,prevented=0,stopped=0;const context=vm.createContext({running:false,queueRunning:false,document:{createElement:()=>({setAttribute(){},append(){}})},icon:()=>({firstChild:{setAttribute(){}}}),status:()=>{}});
 vm.runInContext(code,context);const button=context.removeResultButton('Remove',async()=>removed++);const event={preventDefault:()=>prevented++,stopPropagation:()=>stopped++,stopImmediatePropagation:()=>stopped++};button.onpointerdown(event);await button.onclick(event);assert.equal(removed,1);assert.equal(prevented,2);assert.equal(stopped,2);context.running=true;await button.onclick(event);assert.equal(removed,1);assert.equal(prevented,3);
});
