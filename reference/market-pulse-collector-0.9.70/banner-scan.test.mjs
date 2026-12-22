import test from 'node:test';import assert from 'node:assert/strict';
import {scanBannerSource,collectBannerSource} from './banner-scan.mjs';import {snapshotBanners} from './banners.mjs';import {scrollCollection} from './pagination.mjs';
test('read more uses the retained tab without reopening or resetting its scroll',async()=>{
 let created=0,removed=0,retained=null;const progress=[];
 const api={tabs:{create:async()=>{created++;return {id:9};},get:async()=>({id:9,url:'https://www.aritzia.com/us/en',status:'complete'}),remove:async()=>removed++},scripting:{executeScript:async({func,target})=>{assert.equal(target.tabId,9);return [{result:func===snapshotBanners?{banners:[{image_url:'https://example.com/a.jpg'}]}:func===scrollCollection?{atEnd:true,moved:false,loading:false}:{blocked:false}}];}}};
 await collectBannerSource(api,'https://www.aritzia.com/',{tabId:9,keepOpen:true,onTab:async id=>retained=id,onProgress:async p=>progress.push(p),pause:async()=>{}});
 assert.equal(created,0);assert.equal(removed,0);assert.equal(retained,9);assert.ok(progress.length>=4);assert.equal(progress.at(-1).detected,1);
});
test('stopping keeps the current tab and already-read banners available',async()=>{
 let stopped=false,removed=0,count=0;const api={tabs:{create:async()=>({id:4}),get:async()=>({status:'complete'}),remove:async()=>removed++},scripting:{executeScript:async({func})=>[{result:func===snapshotBanners?{banners:[{image_url:'https://example.com/a.jpg'}]}:func===scrollCollection?{atEnd:false,moved:true}:{blocked:false}}]}};
 const result=await collectBannerSource(api,'https://www.aritzia.com/',{keepOpen:true,cancelled:()=>stopped,onSnapshot:async p=>{count+=p.banners.length;stopped=true;},pause:async()=>{}});
 assert.equal(result.reason,'stopped');assert.equal(count,1);assert.equal(removed,0);
});
test('missing banner tab reopens once and preserves snapshots already delivered',async()=>{
 let created=0,recovered=0;const closed=[],images=[];
 const api={tabs:{create:async()=>({id:++created}),get:async id=>{if(id===1&&images.length)throw Error('No tab with id: 578791351.');return {status:'complete'};},remove:async id=>closed.push(id)},scripting:{executeScript:async({func,target})=>func===snapshotBanners?[{result:{banners:[{image_url:'https://example.com/'+target.tabId+'.jpg'}]}}]:[{result:func===scrollCollection?{atEnd:true,moved:false,loading:false}:{blocked:false}}]}};
 const result=await collectBannerSource(api,'https://www.aritzia.com/',{pause:async()=>{},onRecovery:async()=>recovered++,onSnapshot:async p=>images.push(...p.banners.map(b=>b.image_url))});
 assert.ok(result.complete);assert.equal(created,2);assert.equal(recovered,1);assert.ok(images.includes('https://example.com/1.jpg'));assert.ok(images.includes('https://example.com/2.jpg'));assert.deepEqual(closed,[1,2]);
});
test('repeated missing tab stops after one recovery instead of looping',async()=>{
 let created=0;const api={tabs:{create:async()=>({id:++created}),get:async()=>{throw Error('No tab with id: 123');},remove:async()=>{}}};
 await assert.rejects(collectBannerSource(api,'https://www.aritzia.com/'),/Collected banners are saved/);assert.equal(created,2);
});
test('access check keeps the banner tab open and never retries it',async()=>{
 let created=0;const closed=[];const api={tabs:{create:async()=>({id:++created}),get:async()=>({status:'complete'}),remove:async id=>closed.push(id)},scripting:{executeScript:async()=>[{result:{blocked:true}}]}};
 await assert.rejects(collectBannerSource(api,'https://www.aritzia.com/'),e=>e.accessBlocked);assert.equal(created,1);assert.deepEqual(closed,[]);
});
test('banner scan reaches below five passes and waits for delayed bottom campaigns',async()=>{
 let scrolls=0;const collected=new Set();const api={tabs:{get:async()=>({status:'complete'})},scripting:{executeScript:async({func})=>{if(func===snapshotBanners)return [{result:{banners:[{image_url:scrolls>=8?'https://example.com/bottom.jpg':'https://example.com/top.jpg'}]}}];if(func===scrollCollection){scrolls++;return [{result:{atEnd:scrolls>=7,moved:scrolls<=7,loading:false}}];}return [{result:{blocked:false}}];}}};
 const result=await scanBannerSource(api,1,{pause:async()=>{},onSnapshot:async p=>p.banners.forEach(b=>collected.add(b.image_url))});assert.ok(result.complete);assert.equal(collected.size,2);assert.ok(scrolls>=12);
});
test('banner reading stops at pass 30 and returns captured results without another wait',async()=>{let passes=0,waits=0;const api={tabs:{get:async()=>({status:'complete'})},scripting:{executeScript:async({func})=>{if(func===snapshotBanners){passes++;return [{result:{banners:[{image_url:'https://example.com/banner.jpg'}]}}];}if(func===scrollCollection)return [{result:{atEnd:false,moved:true,loading:true}}];return [{result:{blocked:false}}];}}};const result=await scanBannerSource(api,1,{maxPasses:100,pause:async()=>{waits++;}});assert.equal(passes,30);assert.equal(waits,29);assert.equal(result.reason,'pass_limit_reached');assert.equal(result.detected,1);});
