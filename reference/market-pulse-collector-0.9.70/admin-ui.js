import {brands} from './research-plan.mjs';
import {readSettingsImport} from './settings-import.mjs';
import {categoryOptions,bottomSubcategories,mappingsFor,validateMappings,validBrandUrl} from './brand-settings.mjs';

export async function setupAdmin({api,getSettings,onSave,getSourceTabId,isBrandUsed=()=>false}){
 const $=id=>document.getElementById(id),dialog=$('adminDialog');
 const importButton=document.createElement('button');importButton.type='button';importButton.className='text-button';importButton.textContent='Import settings';$('exportMappings').after(importButton);
 const importFile=document.createElement('input');importFile.type='file';importFile.accept='.json,application/json';importFile.hidden=true;dialog.append(importFile);
 importButton.onclick=()=>{if(dirty){$('adminStatus').textContent='Save your changes before importing.';return;}importFile.click();};
 importFile.onchange=async()=>{const file=importFile.files?.[0];if(!file)return;importButton.disabled=true;try{
  if(file.size>2*1024*1024)throw Error('Settings file must be under 2MB.');const incoming=readSettingsImport(JSON.parse((await file.text()).replace(/^\uFEFF/,'')));
  // Merge supplied brands/settings; keep other brands and collected research.
  const catalog=brands.map(b=>({...b}));for(const b of incoming.brands){const index=catalog.findIndex(old=>old.id===b.id);if(index<0)catalog.push(b);else catalog[index]=b;}
  const next={...getSettings(),...incoming.brandSettings},nextBanners={...bannerSettings,...incoming.bannerSettings};
  if(api)await api.storage.local.set({brandSettings:next,bannerSettings:nextBanners,brandCatalog:catalog});else localStorage.setItem('mp-banner-settings',JSON.stringify(nextBanners));
  brands.splice(0,brands.length,...catalog);bannerSettings=nextBanners;await onSave(next);refillBrands();load();$('adminStatus').textContent='Imported · '+incoming.brands.length+' brands · research preserved.';
 }catch(error){$('adminStatus').textContent='Import failed: '+error.message;}finally{importButton.disabled=false;importFile.value='';}};
 let selectedBrand='urban-outfitters',draft=[],dirty=false,bannerDraft=[];
 let bannerSettings=api?(await api.storage.local.get('bannerSettings')).bannerSettings||{}:JSON.parse(localStorage.getItem('mp-banner-settings')||'{}');
 const bannerSection=document.createElement('section');bannerSection.className='banner-settings';
 bannerSection.innerHTML='<div class="banner-settings-heading"><h3>Banner sources</h3><button type="button" class="text-button" id="addBannerSource">+ Add banner URL</button></div><div class="banner-settings-labels"><span>NAME</span><span>PAGE URL</span></div><div id="bannerSourceRows"></div><p class="settings-note">Pages to collect campaign and banner images from.</p>';
 $('mappingRows').after(bannerSection);
 function drawBanners(){
  $('bannerSourceRows').replaceChildren(...bannerDraft.map((source,index)=>{const row=document.createElement('div');row.className='banner-source-row';
   const name=document.createElement('input');name.value=source.name||'';name.placeholder='Homepage / Campaign';name.setAttribute('aria-label','Banner source name '+(index+1));name.oninput=()=>{source.name=name.value;dirty=true;};
   const url=document.createElement('input');url.type='url';url.value=source.url||'';url.placeholder='https://…';url.setAttribute('aria-label','Banner page URL '+(index+1));url.oninput=()=>{source.url=url.value;dirty=true;};
   const capture=document.createElement('button');capture.type='button';capture.className='text-button';capture.textContent='Use source tab';capture.disabled=!api;capture.onclick=async()=>{try{const tab=await api.tabs.get(getSourceTabId());if(!validBrandUrl(tab.url,selectedBrand))throw Error('Open this brand page first.');source.url=tab.url;if(!source.name)source.name=tab.title||'Banner source';dirty=true;drawBanners();}catch(e){$('adminStatus').textContent=e.message;}};
   const remove=document.createElement('button');remove.type='button';remove.className='icon-button';remove.textContent='×';remove.setAttribute('aria-label','Remove banner source '+(index+1));remove.onclick=()=>{bannerDraft.splice(index,1);dirty=true;drawBanners();};
   const target=document.createElement('div');target.append(url,capture);row.append(name,target,remove);return row;}));
 }
 $('addBannerSource').onclick=()=>{bannerDraft.push({id:crypto.randomUUID(),name:'',url:''});dirty=true;drawBanners();};
 for(const b of brands)$('adminBrand').append(new Option(b.name,b.id));
 const tools=document.createElement('div');tools.className='brand-inline-editor';
 tools.innerHTML='<label>Brand name<input id="inlineBrandName" placeholder="Brand name"></label><label>Website<input id="inlineBrandUrl" type="url" placeholder="https://…"></label><div class="brand-inline-actions"><button id="newBrandInline" class="text-button" type="button">+ New brand</button><button id="deleteBrandInline" class="text-button" type="button">Delete brand</button></div>';
 $('adminBrand').closest('.admin-toolbar').after(tools);
 let addingBrand=false;
 const validWebsite=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}};
 function refillBrands(){ $('adminBrand').replaceChildren(...brands.map(b=>new Option(b.name,b.id)));$('adminBrand').value=selectedBrand; }
 for(const id of ['inlineBrandName','inlineBrandUrl'])$(id).oninput=()=>{dirty=true;};
 $('newBrandInline').onclick=()=>{
  if(dirty&&!confirm('Discard unsaved changes and create a new brand?'))return;
  addingBrand=true;draft=[];bannerDraft=[];$('inlineBrandName').value='';$('inlineBrandUrl').value='';dirty=true;draw();drawBanners();$('inlineBrandName').focus();$('adminStatus').textContent='Enter brand name and website, then Save settings.';
 };
 $('deleteBrandInline').onclick=async()=>{
  if(addingBrand){addingBrand=false;load();return;}
  if(brands.length===1){$('adminStatus').textContent='Keep at least one brand.';return;}
  if(isBrandUsed(selectedBrand)){$('adminStatus').textContent='Remove this brand’s research setup rows first.';return;}
  if(!confirm('Delete this brand and its settings?'))return;
  const next={...getSettings()};delete next[selectedBrand];delete bannerSettings[selectedBrand];brands.splice(brands.findIndex(b=>b.id===selectedBrand),1);selectedBrand=brands[0].id;
  if(api)await api.storage.local.set({bannerSettings});else localStorage.setItem('mp-banner-settings',JSON.stringify(bannerSettings));
  await onSave(next);refillBrands();load();
 };
 function load(){addingBrand=false;const b=brands.find(b=>b.id===selectedBrand)||brands[0];selectedBrand=b.id;$('inlineBrandName').value=b.name;$('inlineBrandUrl').value=b.url;draft=structuredClone(mappingsFor(getSettings(),selectedBrand));bannerDraft=structuredClone(bannerSettings[selectedBrand]||[]);dirty=false;draw();drawBanners();}
 function draw(){
  $('mappingRows').replaceChildren(...draft.map((mapping,index)=>{
   const row=document.createElement('div');row.className='mapping-row';
   const makeSelect=(choices,value,label)=>{const el=document.createElement('select');for(const c of choices)el.append(new Option(c.name,c.id));el.value=value;el.setAttribute('aria-label',label+' '+(index+1));return el;};
   const cat=document.createElement('input');cat.value=mapping.category;cat.setAttribute('aria-label','Mapping category '+(index+1));cat.placeholder='e.g. bottoms, activewear';
   const sub=document.createElement('input');sub.value=mapping.subcategory;sub.setAttribute('aria-label','Mapping subcategory '+(index+1));sub.placeholder='e.g. leggings, capri';
   cat.onchange=()=>{mapping.category=cat.value.trim();dirty=true;};sub.onchange=()=>{mapping.subcategory=sub.value;dirty=true;};
   const field=(name,placeholder,label)=>{const input=document.createElement('input');input.value=mapping[name]||'';input.placeholder=placeholder;input.setAttribute('aria-label',label+' '+(index+1));input.oninput=()=>{mapping[name]=input.value;dirty=true;};return input;};
   const url=field('url','https://…','Category URL');url.type='url';
   const capture=document.createElement('button');capture.type='button';capture.className='text-button';capture.textContent='Use source tab';capture.disabled=!api;
   capture.onclick=async()=>{try{const tab=await api.tabs.get(getSourceTabId());if(!validBrandUrl(tab.url,selectedBrand))throw Error('Open this brand category in your source tab first.');mapping.url=tab.url;if(!mapping.sitePath)mapping.sitePath=tab.title||'';dirty=true;draw();$('adminStatus').textContent='Category URL captured. Save to apply.';}catch(e){$('adminStatus').textContent=e.message;}};
   const remove=document.createElement('button');remove.type='button';remove.className='icon-button';remove.textContent='×';remove.setAttribute('aria-label','Remove mapping '+(index+1));remove.onclick=()=>{draft.splice(index,1);dirty=true;draw();};
   const scope=document.createElement('div');scope.className='mapping-scope';scope.append(cat,sub);
   const target=document.createElement('div');target.className='mapping-target';target.append(url,capture);
   row.append(scope,target,remove);return row;
  }));
 }
 $('adminOpen').onclick=()=>{ dialog.classList.add('is-locked');$('adminLogin').hidden=false;$('adminEditor').hidden=true;$('adminStatus').textContent='';$('adminLoginError').textContent='';$('adminPassword').value='';dialog.showModal();$('adminPassword').focus();};
 $('adminLoginForm').onsubmit=e=>{e.preventDefault();if($('adminPassword').value!=='0000'){$('adminLoginError').textContent='Incorrect password.';return;}$('adminPassword').value='';$('adminLoginError').textContent='';dialog.classList.remove('is-locked');$('adminLogin').hidden=true;$('adminEditor').hidden=false;$('adminBrand').value=selectedBrand;load();};
 $('adminClose').onclick=()=>{if(dirty&&!confirm('Discard unsaved category settings?'))return;dialog.close();};
 dialog.oncancel=e=>{if(dirty&&!confirm('Discard unsaved category settings?'))e.preventDefault();};
 dialog.onclose=()=>{$('adminPassword').value='';$('adminEditor').hidden=true;dirty=false;};
 $('adminBrand').onchange=()=>{if(dirty&&!confirm('Discard unsaved category settings?')){$('adminBrand').value=selectedBrand;return;}selectedBrand=$('adminBrand').value;$('adminStatus').textContent='';load();};
 $('addMapping').onclick=()=>{draft.push({id:crypto.randomUUID(),category:'bottoms',subcategory:'all',displayName:'All',sitePath:'',url:''});dirty=true;draw();};
 $('saveMappings').onclick=async()=>{
  const name=$('inlineBrandName').value.trim(),website=$('inlineBrandUrl').value.trim();
  if(!name||!validWebsite(website)){$('adminStatus').textContent='Enter a brand name and valid HTTPS website.';return;}
  const proposedId=addingBrand?'custom-'+crypto.randomUUID():selectedBrand;
  const previousBrand=addingBrand?null:structuredClone(brands.find(b=>b.id===selectedBrand));
  const proposed={id:proposedId,name,url:website};
  if(addingBrand)brands.push(proposed);else Object.assign(brands.find(b=>b.id===selectedBrand),proposed);
  const rollback=()=>{if(addingBrand)brands.splice(brands.findIndex(b=>b.id===proposedId),1);else Object.assign(brands.find(b=>b.id===proposedId),previousBrand);};
  const cleaned=draft.map(m=>({...m,category:m.category.trim(),subcategory:m.subcategory.trim(),url:m.url.trim()}));
  const error=validateMappings(cleaned,proposedId);if(error){rollback();$('adminStatus').textContent=error;return;}
  const banners=bannerDraft.map(b=>({...b,name:b.name.trim(),url:b.url.trim()}));
  if(banners.some(b=>!b.name||!validBrandUrl(b.url,proposedId))){rollback();$('adminStatus').textContent='Enter a name and valid brand page URL for each banner source.';return;}
  const nextBanners={...bannerSettings,[proposedId]:banners};
  try{if(api)await api.storage.local.set({bannerSettings:nextBanners});else localStorage.setItem('mp-banner-settings',JSON.stringify(nextBanners));await onSave({...getSettings(),[proposedId]:structuredClone(cleaned)});bannerSettings=nextBanners;selectedBrand=proposedId;addingBrand=false;refillBrands();draft=cleaned;dirty=false;$('adminStatus').textContent='Saved · '+name;}catch(e){rollback();$('adminStatus').textContent='Could not save: '+e.message;}
 };
 $('exportMappings').onclick=()=>{if(dirty){$('adminStatus').textContent='Save settings before exporting.';return;}const url=URL.createObjectURL(new Blob([JSON.stringify({version:3,brands:brands,brandSettings:getSettings(),bannerSettings},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='market-pulse-brand-settings.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);};
}


