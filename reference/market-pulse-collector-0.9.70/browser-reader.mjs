import {readWhiteFoxMaterial} from './white-fox-material.mjs';
import {readCsbMaterial} from './csb-material.mjs';
import {readSkimsMaterial} from './skims-material.mjs';
import {readHollisterMaterial} from './hollister-material.mjs';
import {readAritziaComposition} from './aritzia-composition.mjs';
import {readStradivarius} from './stradivarius.mjs';
import {pickProduct} from './product-record.mjs';
import {snapshotMotel} from './motel-rocks.mjs';
import {snapshotColorOptions} from './color-options.mjs';
import {productUrl,snapshotProduct} from './adapters.mjs';
import {readBershkaComposition,formatComposition} from './bershka-composition.mjs';
import {snapshotCottonOn} from './cotton-on.mjs';
import {assetUrl} from './asset-url.mjs';
// Normal browser navigation, no altered identity or challenge solving.
export async function readProductPage(api,url,{cancelled=()=>false,pause=ms=>new Promise(r=>setTimeout(r,ms)),attempts=40,listing=null,slow=false}={}){
 const tab=await api.tabs.create({url,active:false});let keepOpen=false,compositionAttempts=0,savedMaterial=null,compositionReason=null,savedFeatures=null;
 let settled=false;if(slow)attempts=Math.max(attempts,80);
 try{for(let attempt=0;attempt<attempts;attempt++){
  if(cancelled())throw Error('사용자가 중지했습니다.');
  const state=await api.tabs.get(tab.id);
  if(state.status==='complete'){
   if(!productUrl(state.url))throw Error('상품 페이지가 아닌 곳으로 이동했습니다.');
   // Single-item Redo gives hydration an additional, cancellable settling window.
   if(slow&&!settled&&!/(^|\.)pacsun\.com$/.test(new URL(state.url).hostname)){for(let i=0;i<8;i++){if(cancelled())throw Error('사용자가 중지했습니다.');await pause(500);}settled=true;continue;}
   const [{result}]=await api.scripting.executeScript({target:{tabId:tab.id},func:snapshotProduct});
   if(result?.blocked){keepOpen=true;const e=Error('브라우저에서도 접속 확인이 필요해요. 열린 상품 탭을 확인한 뒤 다시 시도해주세요.');e.accessBlocked=true;throw e;}
   if(/(^|\.)aritzia\.com$/.test(new URL(state.url).hostname)){
    const [{result:pageState}]=await api.scripting.executeScript({target:{tabId:tab.id},func:()=>({title:document.title,text:document.querySelector('main,[role="main"]')?.innerText?.slice(0,1200)||''})});
    if(/404 error|page not found|link you followed may be broken/i.test((pageState?.title||'')+' '+(pageState?.text||'')))throw Error('Aritzia product unavailable at '+state.url+' · requested '+url+' · page not found or regional redirect.');
   }
   if(/(^|\.)pacsun\.com$/.test(new URL(state.url).hostname)){result.fallback||={};result.fallback.material=null;result.fallback.material_checked=true;result.fallback.composition_skipped=true;}
   if(/(^|\.)stradivarius\.com$/.test(new URL(state.url).hostname)&&compositionAttempts<2){const [{result:own}]=await api.scripting.executeScript({target:{tabId:tab.id},func:readStradivarius});compositionAttempts++;result.fallback||={};for(const [key,value]of Object.entries(own||{}))if(value)result.fallback[key]=value;if(own?.material)savedMaterial=own.material;else if(compositionAttempts<2){await pause(750);continue;}}
   if(/(^|\.)motelrocks\.com$/.test(new URL(state.url).hostname)){const [{result:own}]=await api.scripting.executeScript({target:{tabId:tab.id},func:snapshotMotel});result.fallback||={};for(const [key,value]of Object.entries(own||{}))if(value)result.fallback[key]=value;}
   if(/(^|\.)cottonon\.com$/.test(new URL(state.url).hostname)){
    if(attempt<4){await pause(750);continue;}
    const [{result:cotton}]=await api.scripting.executeScript({target:{tabId:tab.id},func:snapshotCottonOn});
    result.fallback||={};for(const [key,value]of Object.entries(cotton||{}))if(value)result.fallback[key]=value;
    if(cotton?.composition_warning)result.composition_warning=cotton.composition_warning;
   }
   if(!savedMaterial&&compositionAttempts<2&&/(^|\.)whitefoxboutique\.com\.au$/.test(new URL(state.url).hostname)){const [{result:composition}]=await api.scripting.executeScript({target:{tabId:tab.id},func:readWhiteFoxMaterial});compositionAttempts++;savedMaterial=formatComposition(composition);compositionReason=composition?.reason||null;if(!savedMaterial&&compositionAttempts<2){await pause(750);continue;}}
   if(!savedMaterial&&compositionAttempts<2&&/(^|\.)shopcsb\.com$/.test(new URL(state.url).hostname)){const [{result:composition}]=await api.scripting.executeScript({target:{tabId:tab.id},func:readCsbMaterial});compositionAttempts++;savedMaterial=formatComposition(composition);compositionReason=composition?.reason||null;if(!savedMaterial&&compositionAttempts<2){await pause(750);continue;}}
   if(!savedMaterial&&compositionAttempts<2&&/(^|\.)skims\.com$/.test(new URL(state.url).hostname)){const [{result:composition}]=await api.scripting.executeScript({target:{tabId:tab.id},func:readSkimsMaterial});compositionAttempts++;savedMaterial=formatComposition(composition);compositionReason=composition?.reason||null;if(!savedMaterial&&compositionAttempts<2){await pause(750);continue;}}
   if(!savedMaterial&&compositionAttempts<2&&/(^|\.)(hollisterco|abercrombie)\.com$/.test(new URL(state.url).hostname)){
    if(!result?.fallback?.name){await pause(750);continue;}
    const [{result:composition}]=await api.scripting.executeScript({target:{tabId:tab.id},func:readHollisterMaterial});compositionAttempts++;savedMaterial=formatComposition(composition);compositionReason=composition?.reason||null;
    if(!savedMaterial&&compositionAttempts<2){await pause(750);continue;}
   }
   if(!savedMaterial&&compositionAttempts<3&&/(^|\.)aritzia\.com$/.test(new URL(state.url).hostname)){if(!result?.fallback?.name){await pause(750);continue;}const [{result:composition}]=await api.scripting.executeScript({target:{tabId:tab.id},func:readAritziaComposition});compositionAttempts++;savedFeatures=composition?.features||savedFeatures;savedMaterial=formatComposition(composition);compositionReason=composition?.reason||null;if(!savedMaterial&&compositionAttempts<3){await pause(750);continue;}}
   if(!savedMaterial&&/(^|\.)(bershka|pullandbear)\.com$/.test(new URL(state.url).hostname))savedMaterial=formatComposition(result?.fallback?.material);
   if(!savedMaterial&&compositionAttempts<3&&/(^|\.)(bershka|pullandbear)\.com$/.test(new URL(state.url).hostname)){
    const hasProduct=result?.fallback?.name||result?.scripts?.some(s=>/"Product(?:Group)?"/.test(s));
    if(!hasProduct){await pause(750);continue;}
    const [{result:composition}]=await api.scripting.executeScript({target:{tabId:tab.id},func:readBershkaComposition});
    compositionAttempts++;savedMaterial=formatComposition(composition);compositionReason=composition?.reason||null;
    if(!savedMaterial&&compositionAttempts<3){await pause(750);continue;}
   }
   if(result?.fallback?.name||result?.scripts?.length){const [{result:colors}]=await api.scripting.executeScript({target:{tabId:tab.id},func:snapshotColorOptions});if(Array.isArray(colors)){result.fallback||={};result.fallback.color_options=colors;}}
   if(savedFeatures){result.fallback||={};result.fallback.features=savedFeatures;result.fallback.description=[result.fallback.description,'Features: '+savedFeatures].filter(Boolean).join(' ');}
   if(savedMaterial){result.fallback||={};result.fallback.material=savedMaterial;}
   if(compositionReason)result.composition_warning=compositionReason;
   const pacsun=/(^|\.)pacsun\.com$/.test(new URL(state.url).hostname);
   const listingImage=/(^|\.)(bershka|pacsun)\.com$/.test(new URL(state.url).hostname)?assetUrl(listing?.image_url,state.url):null;
   if(listingImage){result.fallback||={};result.fallback.listing_image_url=listingImage;if(listing?.name)result.fallback.listing_name=listing.name;
    if(pacsun){result.fallback.image_url=listingImage;if(!result.fallback.name&&listing?.name)result.fallback.name=listing.name;if(result.fallback.name)return result;}
    // Material reader has already completed its normal retry budget above.
    if((savedMaterial||compositionAttempts>=3)&&(result.fallback.name||result.scripts?.some(s=>/"Product(?:Group)?"/.test(s))))return result;
   }
   const nodes=(result?.scripts||[]).flatMap(s=>{try{const raw=JSON.parse(s);return Array.isArray(raw)?raw:raw['@graph']||[raw];}catch{return [];}});const raw=pickProduct(nodes,state.url);if(raw?.name&&(raw.image||result?.fallback?.image_url)&&(raw.description||result?.fallback?.description||attempt>=4))return result;
   if(attempt>=4&&result?.fallback?.name&&result?.fallback?.image_url&&(result?.fallback?.description||/(^|\.)pacsun\.com$/.test(new URL(state.url).hostname)))return result;
  }
  await pause(750);
 }throw Error('상품 정보 로딩 시간이 초과됐어요. 해당 상품을 직접 열어 확인해주세요.');
 }finally{if(!keepOpen)await api.tabs.remove(tab.id).catch(()=>{});}
}
