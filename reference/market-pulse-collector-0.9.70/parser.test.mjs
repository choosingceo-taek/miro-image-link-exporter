import test from 'node:test';
import assert from 'node:assert/strict';
import {canonical,flatten,classify,itemType} from './parser.mjs';
test('only approved UO product URLs accepted; color variants deduplicated',()=>{
 assert.equal(canonical('https://www.urbanoutfitters.com/shop/knit-skirt?color=001'),'https://www.urbanoutfitters.com/shop/knit-skirt');
 for(const url of ['https://evil.com/shop/x','javascript:alert(1)','https://www.urbanoutfitters.com/account','https://www.urbanoutfitters.com.evil.com/shop/x'])assert.equal(canonical(url),null);
});
test('JSON-LD graph and mainEntity product containers supported',()=>{const p={'@type':'Product',name:'Jersey skirt'};assert.ok(flatten({'@graph':[{'@type':'WebPage',mainEntity:p}]}).includes(p));});
test('soft evidence required; forbidden fabrics override knit keywords',()=>{
 const base={name:'Jersey skirt',description:'Soft knit',image_url:'https://images.urbndata.com/a.jpg'};
 assert.equal(classify(base),null);
 assert.match(classify({...base,name:'Cargo knit pants'}),/^제외/);
 assert.match(classify({...base,name:'Cotton pants',description:'95% cotton, 5% elastane'}),/^검토/);
 assert.match(classify({...base,name:'Jersey top'}),/^검토/);
 assert.match(classify({...base,image_url:null}),/^검토/);
 assert.equal(itemType('Foldover mini skort'),'Skorts');
});
