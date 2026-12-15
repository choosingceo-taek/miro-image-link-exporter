import {prepareCategory} from './queue.mjs';
import {snapshotBanners} from './banners.mjs';
import {scrollCollection} from './pagination.mjs';
// Own only tabs created by this collection. Recover once if Chrome removes or
// replaces a tab; keep already-delivered snapshots and never retry access blocks.
export async function collectBannerSource(api,url,options={}){
 let resumeTab=options.tabId;
 for(let attempt=0;attempt<2;attempt++){
  if(options.cancelled?.())return {complete:false,reason:'stopped'};
  let tab;if(resumeTab){try{const candidate=await api.tabs.get(resumeTab);if(new URL(candidate.url).origin===new URL(url).origin)tab=candidate;}catch{}resumeTab=null;}
  tab||=await api.tabs.create({url,active:false});let keepOpen=!!options.keepOpen;
  try{await options.onTab?.(tab.id);return await scanBannerSource(api,tab.id,options);}
  catch(error){
   keepOpen=keepOpen||!!error.accessBlocked;
   const missing=/no tab with id|invalid tab id|tab (?:was |has been )?closed/i.test(error.message||'');
   if(!missing)throw error;
   if(options.cancelled?.())return {complete:false,reason:'stopped'};
   if(attempt===1)throw Error('Banner tab closed again. Collected banners are saved. Reopen the source page and try again.');
   await options.onRecovery?.();
  }finally{if(!keepOpen)await api.tabs.remove(tab.id).catch(()=>{});}
 }
}
export async function scanBannerSource(api,tabId,{cancelled=()=>false,onSnapshot=async()=>{},onProgress=async()=>{},pause=ms=>new Promise(r=>setTimeout(r,ms)),maxPasses=30}={}){
 const seen=new Set();let quiet=0;
 const passLimit=Math.min(Math.max(Number(maxPasses)||30,1),30);
 for(let pass=0;pass<passLimit;pass++){
  if(cancelled())return {complete:false,reason:'stopped'};
  try{await prepareCategory(api,tabId,{cancelled,pause,scrollSteps:0});}catch(error){if(cancelled())return {complete:false,reason:'stopped'};throw error;}
  const [{result}]=await api.scripting.executeScript({target:{tabId},func:snapshotBanners});
  let fresh=0;for(const b of result?.banners||[]){const key=b.video_url||b.image_url;if(!seen.has(key)){seen.add(key);fresh++;}}
  await onSnapshot(result||{});
  const [{result:scroll}]=await api.scripting.executeScript({target:{tabId},func:scrollCollection});
  await onProgress({pass:pass+1,detected:seen.size,atEnd:!!scroll?.atEnd});
  quiet=scroll?.atEnd&&!scroll?.moved&&!scroll?.loading&&!fresh?quiet+1:0;
  if(quiet>=4)return {complete:true,reason:'scroll_exhausted'};
  if(pass+1<passLimit)await pause(1500);
 }
 return {complete:false,reason:'pass_limit_reached',detected:seen.size};
}
