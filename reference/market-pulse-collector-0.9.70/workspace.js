import {setupQueuePresets} from './preset-ui.mjs';
import {restorePresetRows,runBannerJobs} from './queue-presets.mjs';
import {collectBannerSource} from './banner-scan.mjs';
import {mergeBanners} from './banners.mjs';
import {sendToMarketPulse} from './send-market-pulse.mjs';
import {customProductUrl} from './custom-product.mjs';
import {openProductEditor} from './manual-edit.mjs';
import {mergeManualList} from './manual-list.mjs';
import {repairTargets,fillMissing,missingFields} from './repair.mjs';
import {needsCategoryScan,listingScanVersion,updateItemLimit} from './scan-state.mjs';
import {resumeCategoryTab} from './resume-reading.mjs';
import {mergeColorOptions} from './color-options.mjs';
import {setupBannerCollection} from './banner-ui.mjs';
import {scopeKey,scopeChoices} from './scope-key.mjs';
import {prepareCategory} from './queue.mjs';
import {scanCategory} from './pagination.mjs';
import {snapshotRunConfig} from './run-config.mjs';
import {canonical,parseDocument} from './parser.mjs';
import {applyRowRules} from './category-rules.mjs';
import {readProductPage} from './browser-reader.mjs';
import {brands,mergeBrandCatalog,categories,readiness,itemLimit,candidateKey,canProcess,restoreDraft} from './research-plan.mjs';
import {defaultMappings,mappingsFor,bottomSubcategories,routesFor,routeMatches} from './brand-settings.mjs';
import {conditionsFor,conditionLabel} from './conditions.mjs';
import {setupAdmin} from './admin-ui.js';
import {setupConditions} from './conditions-ui.js';
import {adapterFor,snapshotListing} from './adapters.mjs';
import {pendingForRow,editableRow} from './row-workflow.mjs';
import {sameDetectedProduct,listingRecord} from './detected-policy.mjs';
import {researchImage} from './image-quality.mjs';

const $=id=>document.getElementById(id);
const api=globalThis.chrome?.storage?.local?chrome:null;
const version=document.createElement('span');version.className='collector-version';version.textContent='v'+(api?.runtime?.getManifest?.().version||'0.9.70');document.querySelector('.topbar').append(version);
const sourceId=Number(new URL(location.href).searchParams.get('source'));
const stored=api?await api.storage.local.get(['draft','brandSettings','brandCatalog','researchFolders']):JSON.parse(localStorage.getItem('market-pulse-preview')||'{}');
let researchFolders=stored.researchFolders||[],researchId=stored.draft?.researchId||crypto.randomUUID();
if(stored.brandCatalog?.length)brands.splice(0,brands.length,...mergeBrandCatalog(stored.brandCatalog));
let settings=Object.fromEntries(brands.map(b=>[b.id,stored.brandSettings?.[b.id]??defaultMappings(b.id)]));
const restored=restoreDraft(stored.draft);
let {rows,candidates,products,reviews,processed,sources,activeRowId}=restored;let banners=stored.draft?.banners||[];let presetBanners=stored.draft?.presetBanners||[];
let manualGathering=false;let running=false,stop=false,queueRunning=false,queueStop=false,runConfig=null; const selectedRows=new Set(rows.filter(r=>r.queueSelected).map(r=>r.id));
const executionSettings=()=>runConfig?.settings||settings;
const executionBrand=id=>(runConfig?.brands||brands).find(b=>b.id===id);
$('title').value=restored.title;
const activeRow=()=>rows.find(row=>row.id===activeRowId)||rows[0];
const eligible=()=>pendingForRow(candidates,activeRowId,{rows,products,processed,settings:executionSettings()});
const persist=async()=>{const draft={researchId,presetBanners,rows,candidates,products,banners,reviews,processed:[...processed],sources,activeRowId,title:$('title').value};const folder=structuredClone({...draft,updatedAt:new Date().toISOString()});const index=researchFolders.findIndex(f=>f.researchId===researchId);if(index>=0)researchFolders[index]=folder;else researchFolders.push(folder);if(api)await api.storage.local.set({draft,brandCatalog:brands,researchFolders});else localStorage.setItem('market-pulse-preview',JSON.stringify({draft,brandSettings:settings,brandCatalog:brands,researchFolders}));drawFolderOptions();};
const folderPicker=document.createElement('select');folderPicker.id='researchFolders';folderPicker.setAttribute('aria-label','Saved research folders');$('reset').before(folderPicker);
const deleteResearch=document.createElement('button');deleteResearch.type='button';deleteResearch.className='text-button';deleteResearch.textContent='Delete';deleteResearch.title='Delete selected saved research';folderPicker.after(deleteResearch);
deleteResearch.onclick=async()=>{if(running||queueRunning)return;if(!confirm('Delete this saved research? Export JSON first if you need a backup.'))return;researchFolders=researchFolders.filter(f=>f.researchId!==researchId);const next=researchFolders[0];if(next){const data=restoreDraft(structuredClone(next));({rows,candidates,products,reviews,processed,sources,activeRowId}=data);banners=next.banners||[];presetBanners=next.presetBanners||[];researchId=next.researchId;$('title').value=next.title;}else{researchId=crypto.randomUUID();presetBanners=[];candidates=[];products=[];banners=[];reviews=[];processed=new Set();sources=[];$('title').value='Untitled Research';}await persist();render();};
const sendButton=document.createElement('button');sendButton.type='button';sendButton.className='export-button send-market-pulse';sendButton.textContent='Send to Market Pulse';$('save').after(sendButton);
sendButton.onclick=async()=>{if(running||queueRunning||!api)return;sendButton.disabled=true;try{await persist();await sendToMarketPulse(api,exportResearch());status('Research received · Confirm Save edition in Market Pulse.');}catch(error){status(error.message);}finally{render();}};
function drawFolderOptions(){folderPicker.replaceChildren(...researchFolders.map(f=>new Option((f.title||'Untitled Research')+' · '+f.products.length+' items · '+(f.banners?.length||0)+' banners',f.researchId)));folderPicker.value=researchId;}
folderPicker.onchange=async()=>{const id=folderPicker.value;await persist();const folder=researchFolders.find(f=>f.researchId===id);if(!folder)return;const data=restoreDraft(structuredClone(folder));({rows,candidates,products,reviews,processed,sources,activeRowId}=data);banners=folder.banners||[];presetBanners=folder.presetBanners||[];researchId=id;$('title').value=folder.title;selectedRows.clear();rows.filter(r=>r.queueSelected).forEach(r=>selectedRows.add(r.id));await persist();render();};
const hasRowData=id=>candidates.some(p=>p.rowId===id)||products.some(p=>p.rowId===id);
const openConditions=setupConditions({onSave:async(id,conditions)=>{const row=editableRow(rows,id,hasRowData(id),crypto.randomUUID());row.conditions=conditions;activeRowId=row.id;await persist();render();status('Conditions ready. Open this row’s category, then Read page.');}});
await setupAdmin({api,getSettings:()=>settings,getSourceTabId:()=>sourceId,isBrandUsed:id=>rows.some(r=>r.brand===id),onSave:async next=>{if(api)await api.storage.local.set({brandSettings:next});settings=next;await persist();render();}});
function status(text){$('status').textContent=text;}
function removeResultButton(label,onRemove){
 const button=document.createElement('button');button.type='button';button.className='result-remove';button.title=label;button.setAttribute('aria-label',label);button.disabled=running||queueRunning;
 const svg=icon('trash');svg.firstChild.setAttribute('d','M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7M14 10v7');button.append(svg);
 button.onpointerdown=event=>{event.preventDefault();event.stopPropagation();};
 button.onclick=async event=>{event.preventDefault();event.stopImmediatePropagation();if(running||queueRunning)return;try{await onRemove();}catch(e){status('Could not save removal: '+e.message);}};return button;
}
function icon(name){
 const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
 el.setAttribute('viewBox','0 0 24 24');el.setAttribute('fill','none');el.setAttribute('stroke','currentColor');el.setAttribute('stroke-width','1.5');el.setAttribute('stroke-linecap','round');el.setAttribute('stroke-linejoin','round');el.setAttribute('aria-hidden','true');
 const path=document.createElementNS(el.namespaceURI,'path');path.setAttribute('d',name==='close'?'M7 7l10 10M17 7L7 17':name==='arrow'?'M7 17L17 7M7 7h10v10':'M12 5v14M5 12h14');el.append(path);return el;
}
function drawRows(){
 $('brandRows').replaceChildren(...rows.map((row,index)=>{
  const el=document.createElement('div');el.className='brand-row'+(row.id===activeRowId?' is-active':'');
  const pick=document.createElement('input');pick.type='checkbox';pick.checked=selectedRows.has(row.id);pick.className='row-pick';pick.setAttribute('aria-label','Use brand row '+(index+1));pick.disabled=running||queueRunning;pick.onchange=async()=>{if(pick.checked)selectedRows.add(row.id);else selectedRows.delete(row.id);row.queueSelected=pick.checked;activeRowId=row.id;await persist();render();};
  const number=document.createElement('span');number.className='row-number';number.textContent=String(index+1).padStart(2,'0');
  const brand=document.createElement('select');brand.setAttribute('aria-label','Brand '+(index+1));brands.forEach(b=>brand.append(new Option(b.name,b.id)));brand.value=row.brand;
  const mappings=mappingsFor(settings,row.brand);
  if(!hasRowData(row.id)&&!running&&!queueRunning){const options=scopeChoices(mappings,row.category);if(!options.categories.includes(scopeKey(row.category)))row.category=options.categories[0]||'';const subs=scopeChoices(mappings,row.category).subcategories;if(!subs.includes(scopeKey(row.subcategory)))row.subcategory=subs[0]||'';}
  const options=scopeChoices(mappings,row.category);
  const category=document.createElement('select');category.setAttribute('aria-label','Category '+(index+1));options.categories.forEach(id=>category.append(new Option(categories.find(c=>c.id===id)?.name||id,id)));category.value=scopeKey(row.category);if(!options.categories.includes(scopeKey(row.category))){const missing=new Option('Select category','');missing.disabled=true;category.prepend(missing);category.value='';}
  const subcategory=document.createElement('select');subcategory.setAttribute('aria-label','Subcategory '+(index+1));
  const choices=options.subcategories;
  for(const id of choices){subcategory.append(new Option(bottomSubcategories.find(s=>s.id===id)?.name||id,id));}subcategory.value=scopeKey(row.subcategory);if(!choices.includes(scopeKey(row.subcategory))){const missing=new Option('Select subcategory','');missing.disabled=true;subcategory.prepend(missing);subcategory.value='';}
  // A row with captured data retains its original scope. Add a row for a new scope.
  const locked=running||queueRunning;brand.disabled=category.disabled=subcategory.disabled=locked;
  for(const [select,field] of [[brand,'brand'],[category,'category'],[subcategory,'subcategory']])select.onchange=async()=>{const target=editableRow(rows,row.id,hasRowData(row.id),crypto.randomUUID());target[field]=select.value;if(field!=='subcategory'){const available=mappingsFor(settings,target.brand);if(field==='brand')target.category=available.find(m=>m.url)?.category||available[0]?.category||'bottoms';target.subcategory=available.find(m=>m.category===target.category&&m.url)?.subcategory||available.find(m=>m.category===target.category)?.subcategory||'all';}delete target.sourceTabIds;activeRowId=target.id;await persist();render();status('Category ready. Use ↗ to open its page, then Read page. Previous results are preserved.');};
  const conditions=document.createElement('input');conditions.type='number';conditions.min='1';conditions.step='1';conditions.placeholder='All';conditions.value=row.limit??'';conditions.className='item-limit';conditions.setAttribute('aria-label','Top items limit '+(index+1));conditions.disabled=locked;conditions.oninput=()=>{if(!conditions.value||conditions.checkValidity()){updateItemLimit(row,conditions.value);const state=conditions.closest('.brand-row')?.querySelector('.row-state');if(state&&row.resumeAfterLimitChange)state.textContent='Ready to read more';persist();}};conditions.onchange=()=>{if(conditions.value&&!conditions.checkValidity())conditions.reportValidity();};
  const ready=readiness(row,settings);if(ready.ready&&row.queueState==='Error'&&/Set this category URL|Set category URL/i.test(row.queueError||'')){delete row.queueState;delete row.queueError;}
  const detected=candidates.filter(p=>p.rowId===row.id).length;const state=document.createElement('span');state.className='row-state'+(ready.ready?' ready':'');state.dataset.queueState=row.queueState||'ready';state.textContent=(row.queueState||ready.label)+(row.scanDone||detected?' · '+detected+' detected':'');if(row.queueError){state.title=row.queueError;state.textContent+=' · '+row.queueError;}
  const urls=[...new Set(routesFor(settings,row).map(m=>m.url))];
  const open=document.createElement('a');open.className='icon-button';open.href=urls[0]||brands.find(b=>b.id===row.brand).url;open.target='_blank';open.rel='noopener';open.setAttribute('aria-label','Open category '+(index+1));open.append(icon('arrow'));
  open.onclick=async e=>{if(!api)return;e.preventDefault();if(running||queueRunning)return;if(!urls.length){status('Set this category URL in Admin first.');return;}const tabs=[];for(const [i,url]of urls.entries())tabs.push(await api.tabs.create({url,active:i===0}));row.sourceTabIds=tabs.map(t=>t.id);await persist();};
  const remove=document.createElement('button');remove.className='icon-button';remove.type='button';remove.setAttribute('aria-label','Remove brand row '+(index+1));remove.append(icon('close'));remove.disabled=running||rows.length===1;
  remove.onclick=async()=>{
   if((candidates.some(p=>p.rowId===row.id)||products.some(p=>p.rowId===row.id))&&!confirm('Remove this row and its collected items? Export first to keep a copy.'))return;
   rows=rows.filter(r=>r.id!==row.id);candidates=candidates.filter(p=>p.rowId!==row.id);products=products.filter(p=>p.rowId!==row.id);reviews=reviews.filter(p=>p.rowId!==row.id);processed=new Set([...processed].filter(key=>!key.startsWith(row.id+'|')));if(activeRowId===row.id)activeRowId=rows[0].id;await persist();render();
  };
  el.append(pick,number,brand,category,subcategory,conditions,state,open,remove);return el;
 }));
}
function render(){
 drawRows();
 $('gatherList').disabled=!api||queueRunning||(running&&!manualGathering);$('gatherList').textContent=manualGathering?'Finish gathering':'Gather list';
 $('resumeReading').disabled=running||queueRunning||!api||!rows.some(r=>selectedRows.has(r.id));
 $('start').disabled=running||!api||!eligible().length;$('read').disabled=running||!api||!rows.some(r=>readiness(r,settings).ready);$('adminOpen').disabled=false;
 $('start').title=eligible().length?'Collect '+eligible().length+' pending products':!candidates.length?'Read a category page to find product links first':'No pending products. Check the status message or retry failed items.';
 $('addBrand').disabled=$('reset').disabled=running;$('retry').disabled=running||!api||!repairTargets(products,selectedRows.size?selectedRows:new Set([activeRowId])).length;$('stop').hidden=!running;$('save').disabled=running||!(products.length||banners.length);$('title').disabled=running;
 $('refreshMaterial').disabled=running||!api||!products.some(p=>p.rowId===activeRowId&&!p.material);
 $('runQueue').disabled=running||queueRunning||!api||!rows.some(r=>selectedRows.has(r.id));$('selectAllRows').disabled=running||queueRunning;
 folderPicker.disabled=deleteResearch.disabled=running||queueRunning;sendButton.disabled=running||queueRunning||!api||!(products.length||banners.length);document.querySelector('#collectedTitle').textContent=$('title').value.trim()||'Untitled Research';
 if(queueRunning){for(const id of ['read','start','addBrand','reset','retry','save','title','refreshMaterial'])$(id).disabled=true;$('stop').hidden=false;}
 $('itemCount').textContent=products.length+' items · '+banners.length+' banners';$('linkCount').textContent=candidates.length+' links';$('issueCount').textContent=reviews.length+' to review';$('empty').hidden=products.length>0||banners.length>0;
 $('results').replaceChildren(...products.map(p=>{
  const card=document.createElement('article');card.className='card';
  const a=document.createElement('a');a.href=p.url;a.target='_blank';a.rel='noopener';
  const img=document.createElement('img');if(p.image_url)img.src=p.image_url;img.referrerPolicy='no-referrer';img.loading='lazy';img.alt=p.name;img.onerror=()=>{p.image_error=true;img.removeAttribute('src');$('retry').disabled=running||!api||!repairTargets(products,selectedRows.size?selectedRows:new Set([activeRowId])).length;persist();};
  const brand=document.createElement('small');brand.className='card-brand';brand.textContent=p.brand;
  const name=document.createElement('h3');name.textContent=p.name;
  const note=document.createElement('p');note.title=p.detail_error||p.composition_warning||'';note.textContent=(p.material||('Composition unavailable'+(p.composition_warning?' · '+p.composition_warning:'')))+(p.color_options?.length?' · Colors: '+p.color_options.map(c=>c.name).join(', '):p.color?' · Color: '+p.color:'');
  const tag=document.createElement('span');tag.className='discovery';tag.textContent=p.discovery==='seen'?'Previously collected':'New find';
  const remove=removeResultButton('Remove '+p.name,async()=>{
   products=products.filter(item=>item!==p);
   // Keep processed URLs so collecting the same category does not restore a removed card.
   reviews=reviews.filter(item=>!(item.rowId===p.rowId&&item.url===p.url));
   await persist();render();status('Item removed from this research.');
  });
  const edit=document.createElement('button');edit.type='button';edit.className='result-edit';edit.title='Edit item';edit.setAttribute('aria-label','Edit '+p.name);edit.disabled=running||queueRunning;edit.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 5 5L9 20l-6 1 1-6L16 3ZM13 6l5 5"/></svg>';edit.onclick=e=>{e.preventDefault();e.stopPropagation();openProductEditor(p,{isBusy:()=>running||queueRunning,save:async patch=>{Object.assign(p,patch);p.detail_status=missingFields(p).length?'partial':'complete';p.detail_error=missingFields(p).length?'Still missing: '+missingFields(p).join(', '):null;await persist();render();status('Changes saved · included in JSON export.');}});};const redo=document.createElement('button');redo.type='button';redo.className='result-edit result-redo';redo.title='Redo · Read this item slowly';redo.setAttribute('aria-label','Redo '+p.name);redo.disabled=running||queueRunning||!api;redo.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7v5h-5M20 12a8 8 0 1 0-2.3 5.7M20 12l-3-4"/></svg>';redo.onclick=e=>{e.preventDefault();e.stopPropagation();void redoProduct(p);};a.append(img,brand,name);card.append(a,note,tag,remove,edit,redo);return card;
 }));
 for(const b of banners){const tile=document.createElement('article');tile.className='card banner-result';const im=document.createElement('img');im.src=b.image_url;im.alt=b.name||b.brand;im.loading='lazy';const title=document.createElement('h3');title.textContent=b.brand+' · '+(b.name||'Banner');const remove=removeResultButton('Remove '+(b.name||b.brand||'banner'),async()=>{banners=banners.filter(x=>x!==b);await persist();render();status('Banner removed from this research.');});const copy=document.createElement('p');copy.textContent=b.description||b.alt_text||'';tile.append(im,title,copy);for(const link of b.links||[]){const a=document.createElement('a');a.href=link.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=(link.label||'Open link')+' ↗';a.title=link.url;tile.append(a);}tile.append(remove);$('results').append(tile);}
 $('reviewCount').textContent='Review log · '+reviews.length;
 $('reviews').replaceChildren(...reviews.map(p=>{const li=document.createElement('li');const a=document.createElement('a');a.href=p.url;a.target='_blank';a.rel='noopener';a.textContent=p.name||p.url;const reason=document.createElement('span');reason.textContent=p.reason;li.append(a,reason);return li;}));
}
async function redoProduct(existing){
 if(running||queueRunning||!api)return;
 running=true;stop=false;render();status('Redo · Reading '+existing.name+' slowly…');
 try{
  const row=rows.find(r=>r.id===existing.rowId);if(!row)throw Error('Research row not found.');
  const known=candidates.find(c=>c.rowId===existing.rowId&&c.url===existing.url);
  const listing={...existing,name:missingFields(existing).includes('name')?known?.name:existing.name,image_url:missingFields(existing).includes('image_url')?known?.image_url:existing.image_url};
  const page=await readProductPage(api,existing.url,{slow:true,cancelled:()=>stop,listing});
  if(stop)throw Error('Redo stopped.');
  const doc=document.implementation.createHTMLDocument('Single product redo');
  for(const content of page.scripts||[]){const script=doc.createElement('script');script.type='application/ld+json';script.textContent=content;doc.body.append(script);}
  const fresh=parseDocument(doc,page.url,{brandId:row.brand,fallback:{...page.fallback,name:page.fallback?.name||listing.name,image_url:page.fallback?.image_url||listing.image_url}});
  const useModel=page.fallback?.model_image_url&&['hollister','abercrombie'].includes(existing.brand_id)&&!existing.manually_edited;Object.assign(existing,fillMissing(existing,fresh));if(useModel){existing.image_url=fresh.image_url;existing.image_error=false;}existing.composition_warning=existing.material?null:page.composition_warning||null;
  reviews=reviews.filter(r=>!(r.rowId===existing.rowId&&r.url===existing.url&&(r.retryable||r.repairOnly||r.compositionOnly)));
  if(missingFields(existing).length)reviews.push({rowId:existing.rowId,url:existing.url,name:existing.name,reason:existing.detail_error+(existing.composition_warning?' · '+existing.composition_warning:''),repairOnly:true});
  await persist();status(missingFields(existing).length?'Redo finished · Some details still missing. Check Review.':'Redo complete · Missing details filled.');
 }catch(error){reviews.push({rowId:existing.rowId,url:existing.url,name:existing.name,reason:'Redo: '+error.message,repairOnly:true});status('Redo · '+error.message);}
 finally{running=false;await persist();render();}
}
$('title').oninput=()=>{document.querySelector('#collectedTitle').textContent=$('title').value.trim()||'Untitled Research';persist();};
$('addBrand').onclick=async()=>{rows.push({id:crypto.randomUUID(),brand:brands[0].id,category:mappingsFor(settings,brands[0].id)[0]?.category||'bottoms',subcategory:mappingsFor(settings,brands[0].id)[0]?.subcategory||'all',conditions:conditionsFor()});activeRowId=rows.at(-1).id;await persist();render();};
$('read').onclick=async()=>{if(!queueRunning){await runSetupQueue(true);return;}try{
 const row=activeRow();if(!readiness(row,settings).ready)throw Error(readiness(row,settings).label);
 const routes=routesFor(settings,row);const ids=row.sourceTabIds?.length?row.sourceTabIds:[sourceId];
 const rank=new Map(candidates.map(p=>[candidateKey(p),p]));let rowRank=candidates.filter(p=>p.rowId===row.id).length;
 // Validate every source before merging any links, so partial mismatches do not mutate the draft.
 const pages=[];for(const id of ids){const tab=await api.tabs.get(id);if(!adapterFor(tab.url,row.brand))throw Error('Open this brand category using its ↗ button.');if(!routes.some(r=>routeMatches(tab.url,r.url)))throw Error('Source tab does not match this category. Use its ↗ button to open the saved URL.');const [{result}]=await api.scripting.executeScript({target:{tabId:id},func:snapshotListing});pages.push(result);}
 for(const result of pages){for(const link of result.links){const url=canonical(link.url,row.brand),key=row.id+'|'+url;if(url&&!rank.has(key))rank.set(key,{url,name:link.name,image_url:link.image_url,rowId:row.id,listing_rank:++rowRank,source_category_url:result.url});else if(url&&rank.has(key)){const old=rank.get(key);if(!old.name&&link.name)old.name=link.name;if(!old.image_url&&link.image_url)old.image_url=link.image_url;}}if(!sources.includes(result.url))sources.push(result.url);}
 candidates=[...rank.values()];await persist();render();const pending=eligible().filter(p=>p.rowId===row.id).length;status(rowRank===0?'No product links found. Scroll the category page to load products, then Read page again.':pending?`${rowRank} product links · ${pending} ready to collect`:`${rowRank} product links · already processed or row limit reached. Use Retry failed items or New research.`);
 }catch(e){status(e.message);if(queueRunning)throw e;}};
$('stop').onclick=()=>{manualGathering=false;stop=true;queueStop=true;status('Stopping…');};
$('refreshMaterial').onclick=async()=>{
 const missing=products.filter(p=>p.rowId===activeRowId&&!p.material);running=true;stop=false;render();let updated=0;
 try{for(const p of missing){if(stop)break;status(`Reading composition · ${updated}/${missing.length} updated`);
  try{const snapshot=await readProductPage(api,p.url,{cancelled:()=>stop,listing:p.image_error?null:p});if(snapshot.fallback?.image_url)p.image_url=researchImage(snapshot.fallback.image_url);const material=snapshot.fallback?.material;if(material){p.material=material;updated++;}else reviews.push({rowId:p.rowId,url:p.url,name:p.name,reason:'Composition: '+(snapshot.composition_warning||'No confirmed composition found'),compositionOnly:true});}
  catch(e){reviews.push({rowId:p.rowId,url:p.url,name:p.name,reason:e.message,compositionOnly:true});if(e.accessBlocked)stop=true;}
  await persist();if(!stop)await new Promise(r=>setTimeout(r,2000));
 }}finally{running=false;await persist();render();status(`${updated}/${missing.length} compositions updated. Existing items preserved.`);}
};
$('retry').onclick=async()=>{if(running||queueRunning)return;const scope=selectedRows.size?new Set(selectedRows):new Set([activeRowId]);const targets=repairTargets(products,scope);if(!targets.length){status('No missing details in selected rows.');return;}running=true;stop=false;render();let read=0,filled=0;try{for(const existing of targets){if(stop)break;status('Repairing missing details · '+(read+1)+'/'+targets.length);try{const row=rows.find(r=>r.id===existing.rowId);if(!row)continue;const known=candidates.find(c=>c.rowId===existing.rowId&&c.url===existing.url);const listing={...existing,name:missingFields(existing).includes('name')?known?.name:existing.name,image_url:missingFields(existing).includes('image_url')?known?.image_url:existing.image_url};const page=await readProductPage(api,existing.url,{cancelled:()=>stop,listing});const doc=document.implementation.createHTMLDocument('Product repair');for(const content of page.scripts||[]){const el=doc.createElement('script');el.type='application/ld+json';el.textContent=content;doc.body.append(el);}const fresh=parseDocument(doc,page.url,{brandId:row.brand,fallback:{...page.fallback,name:page.fallback?.name||listing.name,image_url:page.fallback?.image_url||listing.image_url}});const before=missingFields(existing).length;const result=fillMissing(existing,fresh);Object.assign(existing,result);existing.composition_warning=existing.material?null:page.composition_warning||null;if(missingFields(existing).length<before)filled++;reviews=reviews.filter(r=>!(r.rowId===existing.rowId&&r.url===existing.url&&(r.retryable||r.compositionOnly||r.repairOnly)));if(missingFields(existing).length)reviews.push({rowId:existing.rowId,url:existing.url,name:existing.name,reason:existing.detail_error,repairOnly:true});}catch(e){reviews.push({rowId:existing.rowId,url:existing.url,name:existing.name,reason:'Repair: '+e.message,repairOnly:true});if(e.accessBlocked)stop=true;}read++;await persist();render();}}finally{running=false;await persist();render();status('Repair '+(stop?'stopped':'complete')+' · '+filled+'/'+read+' items improved · existing data preserved.');}};
$('reset').onclick=async()=>{
 const researchName=prompt('New research edition name','');if(!researchName?.trim())return;await persist();researchId=crypto.randomUUID();rows=rows.map(r=>{const next={...r,id:crypto.randomUUID()};delete next.sourceTabIds;delete next.queueState;delete next.pagination;delete next.scanDone;return next;});activeRowId=rows[0].id;selectedRows.clear();rows.filter(r=>r.queueSelected).forEach(r=>selectedRows.add(r.id));candidates=[];products=[];banners=[];reviews=[];processed=new Set();sources=[];$('title').value=researchName.trim();await persist();render();status('Previous research saved. New research ready.');
};
$('start').onclick=async()=>{
 if(!queueRunning)runConfig=snapshotRunConfig(settings,brands);
 running=true;stop=false;render();
 const jobs=[...eligible()];let readCount=0,storedCount=0,duplicateCount=0,failedCount=0;
 const progress=label=>`${label} ${readCount}/${jobs.length} · Saved ${storedCount} · Duplicates ${duplicateCount} · Failed ${failedCount}`;
 try{const history=(await api.storage.local.get('seen')).seen||{};
 for(const candidate of jobs){
  if(stop)break;if(!canProcess(candidate,{rows,products,processed,settings:executionSettings()}))continue;
  const detailStarted=performance.now();status(progress('Reading'));
  try{
   const page=await readProductPage(api,candidate.url,{cancelled:()=>stop,listing:candidate});
   const doc=document.implementation.createHTMLDocument('Product data');
   for(const content of page.scripts){const el=doc.createElement('script');el.type='application/ld+json';el.textContent=content;doc.body.append(el);}
   const row=rows.find(r=>r.id===candidate.rowId);
   const p=parseDocument(doc,page.url,{brandId:row.brand,fallback:{...page.fallback,name:page.fallback?.name||candidate.name,image_url:page.fallback?.image_url||candidate.image_url}});
   p.composition_warning=page.composition_warning||null;if(!p.material&&page.composition_warning)reviews.push({...candidate,reason:'Composition: '+page.composition_warning,compositionOnly:true});
   p.description=p.description.split(/complete the look|pair (?:it|this|them) with|style (?:it|this|them) with/i)[0];
   p.rowId=row.id; const partialIndex=products.findIndex(x=>x.rowId===row.id&&x.url===p.url&&x.detail_status==='unavailable');if(partialIndex>=0)products.splice(partialIndex,1);
   if(row.category==='top')p.cat='Tops';else if(row.category==='dress')p.cat='Dresses';else if(row.category==='new-arrivals'&&!/pant|trouser|legging|skirt|skort|short|capri|jean|jogger/i.test(p.name))p.cat=/dress/i.test(p.name)?'Dresses':/top|shirt|tee|sweater|cardigan|hoodie|tank/i.test(p.name)?'Tops':'Other items';
   if(!products.some(x=>sameDetectedProduct(x,p))){
    Object.assign(p,{rowId:candidate.rowId,research_category:row.category,research_subcategory:row.subcategory,conditions:{softOnly:false,exclude:[]},source_category_url:candidate.source_category_url,listing_rank:candidate.listing_rank,collected_at:new Date().toISOString(),sort_verified:false,sort_basis:'source_listing_order_unverified',new_in_verified:false,discovery:history[p.url]?'seen':'new'});
    products.push(p);storedCount++;history[p.url]=new Date().toISOString();await api.storage.local.set({seen:history});
   }else{duplicateCount++;mergeColorOptions(products.find(x=>sameDetectedProduct(x,p)),p);reviews.push({...candidate,reason:'Duplicate style · color options merged',duplicate:true});}
   processed.add(candidateKey(candidate));
  }catch(e){failedCount++;reviews.push({...candidate,reason:e.message,retryable:true});const row=rows.find(r=>r.id===candidate.rowId);if(!stop&&!e.accessBlocked){const partial=listingRecord(candidate,row,e.message);partial.brand=executionBrand(row.brand).name;partial.image_url=researchImage(partial.image_url);if(!products.some(x=>sameDetectedProduct(x,partial))){products.push(partial);storedCount++;}else duplicateCount++;}processed.add(candidateKey(candidate));if(e.accessBlocked)stop=true;}
  readCount++;await persist();render();status(progress('Read')+' · Last item '+((performance.now()-detailStarted)/1000).toFixed(1)+'s');if(!stop)await new Promise(r=>setTimeout(r,750));
 }
 }catch(e){status(e.message);reviews.push({url:sources[0]||'https://www.urbanoutfitters.com/',reason:e.message});}
 finally{running=false;if(!queueRunning)runConfig=null;await persist();render();status(progress(stop?'Stopped':'Complete'));}
};
function exportResearch(){
 const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const data={schema_version:3,research_id:researchId,id:'research-extension-'+Date.now(),title:$('title').value.trim()||'Untitled Research',date,collector:'Chrome Extension',status:'partial',plan:rows,brandSettings:settings,products,banners,candidates:reviews,rejected:[],coverage:rows.map(row=>({brand:brands.find(b=>b.id===row.brand).name,category:row.category,subcategory:row.subcategory,conditions:row.conditions,count:products.filter(p=>p.rowId===row.id).length,status:readiness(row,settings).ready?'partial':readiness(row,settings).label,sort_verified:false,source_url:candidates.find(p=>p.rowId===row.id)?.source_category_url,errors:['Loaded links only. Listing order unverified; missing composition remains unknown.']})),metrics:{ai_calls:0,paid_api_calls:0},sources};
 return data;
}
$('save').onclick=()=>{const data=exportResearch();
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=data.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
};
$('selectAllRows').onclick=async()=>{const all=rows.every(r=>selectedRows.has(r.id));for(const row of rows){if(all)selectedRows.delete(row.id);else selectedRows.add(row.id);row.queueSelected=!all;}await persist();render();};
$('gatherList').onclick=async()=>{
 if(manualGathering){manualGathering=false;status('Finishing list capture…');return;}
 if(running||queueRunning)return;
 const chosen=rows.filter(r=>selectedRows.has(r.id));if(chosen.length!==1){status('Select one Bershka or Pull&Bear row to gather.');return;}
 const row=chosen[0];if(!['bershka','pull-and-bear'].includes(row.brand)){status('Gather list is for Bershka and Pull&Bear.');return;}
 const ready=readiness(row,settings);if(!ready.ready){status(ready.label);return;}
 const routes=routesFor(settings,row).map(r=>r.url);if(routes.length!==1){status('Gather one category URL at a time.');return;}
 const route=routes[0];let tab;manualGathering=true;running=true;stop=false;activeRowId=row.id;runConfig=snapshotRunConfig(settings,brands);render();
 try{
  tab=(await resumeCategoryTab(api,{route,tabIds:row.sourceTabIds||[],lastUrl:row.readingPositions?.[route]})).tab;
  await api.tabs.update(tab.id,{active:true});row.sourceTabIds=[tab.id];let captured=false;
  const capture=async()=>{const current=await api.tabs.get(tab.id);if(!routeMatches(current.url,route))throw Error('Category changed. Return to the saved category to gather more.');const [{result}]=await api.scripting.executeScript({target:{tabId:tab.id},func:snapshotListing,args:[{watch:true}]});
   const before=candidates.filter(p=>p.rowId===row.id).length;candidates=mergeManualList(candidates,result,row);const count=candidates.filter(p=>p.rowId===row.id).length;
   row.readingPositions||={};row.readingPositions[route]=result.url;if(!sources.includes(result.url))sources.push(result.url);
   row.queueState='Gathering';if(count!==before||!captured){await persist();render();captured=true;}
   const limit=row.limit===''||row.limit==null?Infinity:Number(row.limit);status('Gathering · '+count+(Number.isFinite(limit)?'/'+limit:'')+' items · Scroll the category, then Finish gathering.');
   if(count>=limit)manualGathering=false;
  };
  do{await capture();if(manualGathering)await new Promise(resolve=>setTimeout(resolve,1000));}while(manualGathering&&!stop);
  if(!stop)await capture();if(!candidates.some(p=>p.rowId===row.id))throw Error('No product links captured. Open the category and wait for product cards, then Gather list again.');row.manualGathered=true;row.manualScope=JSON.stringify([row.brand,row.category,row.subcategory,route]);row.scanDone=true;row.scanVersion=listingScanVersion;row.resumeAfterLimitChange=false;
  row.pagination=[{url:route,reason:'user_gathered_listing',complete:true,scope:'user_loaded_sample'}];row.queueState='Ready to collect';delete row.queueError;
  status('List saved · '+candidates.filter(p=>p.rowId===row.id).length+' items · Use Collect items for details.');
 }catch(e){row.queueState='Gather paused';row.queueError=e.message;status(e.message);}
 finally{if(tab)await api.scripting.executeScript({target:{tabId:tab.id},func:snapshotListing,args:[{stopWatch:true}]}).catch(()=>{});manualGathering=false;running=false;runConfig=null;await persist();render();}
};
async function runSetupQueue(readOnly=false,resume=false){
 if(queueRunning||running)return;const jobs=readOnly&&!resume?[...rows]:rows.filter(r=>selectedRows.has(r.id));runConfig=snapshotRunConfig(settings,brands);queueRunning=true;queueStop=false;
 for(const row of jobs){row.queueState='Waiting';delete row.queueError;}await persist();render();
 try{for(const row of jobs){if(queueStop)break;activeRowId=row.id;row.queueState='Opening';render();
  try{const ready=readiness(row,executionSettings());if(!ready.ready)throw Error(ready.label);
   const urls=[...new Set(routesFor(executionSettings(),row).map(m=>m.url))];const previousTabIds=[...(row.sourceTabIds||[])];row.sourceTabIds=[];const scanLimit=row.limit===''||row.limit==null?Infinity:Number(row.limit);const needsScan=(readOnly||!row.manualGathered||row.manualScope!==JSON.stringify([row.brand,row.category,row.subcategory,urls[0]]))&&needsCategoryScan(row,{readOnly,count:candidates.filter(p=>p.rowId===row.id).length,limit:scanLimit});
   if(needsScan)row.pagination=[];
   if(needsScan)for(const url of urls){if(queueStop||candidates.filter(p=>p.rowId===row.id).length>=scanLimit)break;const tab=(resume||row.resumeAfterLimitChange)?(await resumeCategoryTab(api,{route:url,tabIds:previousTabIds,lastUrl:row.readingPositions?.[url]})).tab:await api.tabs.create({url,active:false});row.sourceTabIds.push(tab.id);row.readingPositions||={};await persist();
    const report=await scanCategory(api,tab.id,row.brand,{cancelled:()=>queueStop,maxItems:scanLimit,initialUrls:candidates.filter(p=>p.rowId===row.id).map(p=>p.url),onPage:async(page,pageNumber)=>{
     const rank=new Map(candidates.map(p=>[candidateKey(p),p]));let position=candidates.filter(p=>p.rowId===row.id).length;
     for(const link of page.links){const key=canonical(link.url,row.brand);if(key&&!rank.has(row.id+'|'+key))rank.set(row.id+'|'+key,{url:key,name:link.name,image_url:link.image_url,rowId:row.id,listing_rank:++position,source_category_url:page.url});else if(key&&rank.has(row.id+'|'+key)){const old=rank.get(row.id+'|'+key);if(!old.name&&link.name)old.name=link.name;if(!old.image_url&&link.image_url)old.image_url=link.image_url;}}
     candidates=[...rank.values()];row.readingPositions[url]=page.url;if(!sources.includes(page.url))sources.push(page.url);row.queueState='Reading links';await persist();render();status(`${brands.find(b=>b.id===row.brand).name} · ${position}${Number.isFinite(scanLimit)?'/'+scanLimit:''} product links`);
    }});row.pagination.push({url,...report});
   }
   if(queueStop)break;
   row.scanDone=row.pagination.every(p=>p.complete);row.scanVersion=listingScanVersion;row.resumeAfterLimitChange=!row.scanDone;row.queueError=row.pagination.filter(p=>!p.complete).map(p=>p.reason+(p.observed_links?.length?' ['+p.observed_links.join(' | ')+']':'')).join(', ');if(readOnly){row.queueState=row.pagination.every(p=>p.complete)?'Ready':'Paused · Resume reading';await persist();render();continue;}
   const pending=eligible().length;if(!pending){row.queueState=candidates.some(p=>p.rowId===row.id)?'Completed':'No products';continue;}
   row.queueState='Collecting';render();await $('start').onclick();if(stop){queueStop=true;row.queueState='Stopped';}else{row.queueState=row.pagination.every(p=>p.complete)?'Completed':'Partial';row.queueError=row.pagination.filter(p=>!p.complete).map(p=>p.reason).join(', ');}
  }catch(e){row.queueState=queueStop?'Stopped':'Error';row.queueError=e.message;if(e.accessBlocked){queueStop=true;stop=true;}}
  await persist();render();
 }}finally{for(const row of jobs)if(['Waiting','Opening','Reading links'].includes(row.queueState))row.queueState='Pending';queueRunning=false;running=false;runConfig=null;await persist();render();status(queueStop?'Queue stopped · completed results saved':'Queue complete · results saved');}
}
$('runQueue').onclick=()=>runWithPresetBanners();
$('resumeReading').onclick=()=>runSetupQueue(true,true);
drawFolderOptions();render();status(api?'Ready':'Preview · open in Chrome to collect');








if(api?.storage?.onChanged)api.storage.onChanged.addListener((changes,area)=>{if(area!=='local')return;if(changes.brandSettings)settings=changes.brandSettings.newValue||{};if(changes.brandCatalog?.newValue?.length)brands.splice(0,brands.length,...mergeBrandCatalog(changes.brandCatalog.newValue));if(changes.brandSettings||changes.brandCatalog)render();});

async function collectCustomProduct(brandId,input){
 if(running||queueRunning)throw Error('Stop the current collection first.');
 const url=customProductUrl(input,brandId),canonicalUrl=canonical(url,brandId);
 running=true;stop=false;render();status('Custom · Reading item slowly…');
 try{
  const page=await readProductPage(api,url,{slow:true,cancelled:()=>stop});if(stop)throw Error('Collection stopped.');
  const doc=document.implementation.createHTMLDocument('Custom product');for(const content of page.scripts||[]){const script=doc.createElement('script');script.type='application/ld+json';script.textContent=content;doc.body.append(script);}
  const fresh=parseDocument(doc,page.url,{brandId,fallback:page.fallback});fresh.composition_warning=page.composition_warning||null;
  const existing=products.find(p=>p.brand_id===brandId&&p.url===canonicalUrl);
  if(existing){Object.assign(existing,fillMissing(existing,fresh));existing.composition_warning=existing.material?null:fresh.composition_warning;}
  else{let row=rows.find(r=>r.brand===brandId&&r.custom===true);if(!row){row={id:crypto.randomUUID(),brand:brandId,category:'new-arrivals',subcategory:'all',custom:true,conditions:{softOnly:false,exclude:[]},limit:''};rows.push(row);}Object.assign(fresh,{rowId:row.id,research_category:'custom',research_subcategory:'single-item',source_category_url:url,collected_at:new Date().toISOString(),discovery:history[fresh.url]?'seen':'new',sort_verified:false,sort_basis:'custom_product_url',detail_status:missingFields(fresh).length?'partial':'complete'});products.push(fresh);history[fresh.url]=new Date().toISOString();await api.storage.local.set({seen:history});}
  if(!sources.includes(url))sources.push(url);await persist();status('Custom item saved · JSON export ready.');
 }catch(error){reviews.push({url,name:'Custom item',reason:error.message,repairOnly:true});throw error;}
 finally{running=false;await persist();render();}
}
await setupBannerCollection({getResearchId:()=>researchId,collectCustom:collectCustomProduct,api,brands,getBanners:()=>banners,setBanners:async next=>{banners=next;await persist();render();},isBusy:()=>running||queueRunning,onBusy:value=>{running=value;render();}});

async function runWithPresetBanners(){
 if(running||queueRunning||!api)return;
 const selected=rows.filter(r=>selectedRows.has(r.id));if(!selected.length){status('Select category rows first.');return;}
 for(const row of selected){const ready=readiness(row,settings);if(!ready.ready){status(brands.find(b=>b.id===row.brand)?.name+' · '+ready.label);return;}}
 if(presetBanners.length){running=true;stop=false;queueStop=false;render();let complete=false;
 try{complete=await runBannerJobs(structuredClone(presetBanners),{cancelled:()=>stop||queueStop,onProgress:(job,index,total)=>status('Banners · '+index+'/'+total+' · '+(brands.find(b=>b.id===job.brand)?.name||job.brand)),collect:async job=>{
 const brand=brands.find(b=>b.id===job.brand);if(!brand)throw Error('Unknown banner brand');
 const report=await collectBannerSource(api,job.url,{cancelled:()=>stop||queueStop,onProgress:p=>status(brand.name+' · Banners · '+p.detected+' detected'),onSnapshot:async page=>{const incoming=(page.banners||[]).map(b=>({...b,brand:brand.name,brand_id:brand.id,image_url:researchImage(b.image_url),collected_at:new Date().toISOString()}));banners=mergeBanners(banners,incoming);if(!sources.includes(job.url))sources.push(job.url);await persist();render();}});
 if(!report.complete&&!stop&&!queueStop)reviews.push({url:job.url,name:brand.name+' banners',reason:'Banner scan incomplete: '+report.reason});
 },onError:async(job,error)=>{reviews.push({url:job.url,name:'Banners',reason:error.message});await persist();}});
 }catch(error){status(error.message);return;}finally{running=false;await persist();render();}
 if(!complete){status('Queue stopped · collected results saved');return;}}
 await runSetupQueue(false);
}
await setupQueuePresets({api,brands,isBusy:()=>running||queueRunning,getRows:()=>rows.map(row=>({...row,queueSelected:selectedRows.has(row.id)})),onRun:runWithPresetBanners,onLoad:async preset=>{
 if(running||queueRunning)throw Error('Stop collection before loading a preset.');
 for(const row of preset.rows)if(!routesFor(settings,row).length)throw Error('Set category URL in Admin first: '+(brands.find(b=>b.id===row.brand)?.name||row.brand)+' / '+row.category+' / '+row.subcategory);
 const fresh=restorePresetRows(preset);if(!fresh.length)throw Error('Preset has no category rows.');
 rows=fresh;presetBanners=structuredClone(preset.banners||[]);activeRowId=rows[0].id;selectedRows.clear();for(const row of rows)if(row.queueSelected)selectedRows.add(row.id);await persist();render();
}});
