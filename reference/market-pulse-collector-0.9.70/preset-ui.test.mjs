import test from 'node:test';import assert from 'node:assert/strict';import {setupQueuePresets} from './preset-ui.mjs';
test('preset toolbar initializes, opens naming popup and saves then deletes a single preset',async()=>{
 const keys=['document','Option','confirm'];const old=keys.map(k=>Object.getOwnPropertyDescriptor(globalThis,k));
 const node=()=>({value:'',children:[],disabled:false,append(...c){this.children.push(...c);},prepend(...c){this.children.unshift(...c);},before(){},replaceChildren(...c){this.children=c;},focus(){},showModal(){this.open=true;},close(){this.open=false;}});
 const picker=node(),buttons=Array.from({length:4},node),status=node(),bar=node(),dialog=node(),form=node(),input=node(),sources=node(),card=node(),mode=node();let saved=[],created=0;
 bar.querySelector=s=>s==='select'?picker:status;bar.querySelectorAll=()=>buttons;
 dialog.querySelector=s=>s==='input'?input:s==='form'?form:sources;dialog.querySelectorAll=()=>[];
 const api={storage:{local:{get:async key=>key==='queuePresets'?{queuePresets:[{id:'other',name:'Other',rows:[],banners:[]}]}:{bannerSettings:{}},set:async data=>{saved=structuredClone(data.queuePresets);}}}};
 try{globalThis.document={createElement:type=>{if(type==='dialog')return dialog;if(type==='div'&&created++===0)return bar;return node();},querySelector:s=>s==='.setup-card'?card:mode,body:node()};globalThis.Option=function(text,value){this.text=text;this.value=value;};globalThis.confirm=()=>true;
 await setupQueuePresets({api,brands:[{id:'garage',name:'Garage'}],isBusy:()=>false,getRows:()=>[{brand:'garage',category:'top',limit:20}],onLoad:async()=>{},onRun:async()=>{}});
 assert.equal(buttons[1].hidden,true);assert.equal(typeof buttons[0].onclick,'function');await buttons[0].onclick();assert.equal(dialog.open,true);input.value='New Arrivals';await form.onsubmit({preventDefault(){}});assert.equal(dialog.open,false);assert.equal(saved.length,2);assert.equal(saved.find(p=>p.name==='New Arrivals').rows[0].limit,20);assert.match(status.textContent,/Saved/);await buttons[3].onclick();assert.deepEqual(saved.map(p=>p.id),['other']);
 }finally{keys.forEach((key,i)=>old[i]?Object.defineProperty(globalThis,key,old[i]):delete globalThis[key]);}
});
