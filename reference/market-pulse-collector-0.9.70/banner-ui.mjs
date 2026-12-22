import {setupBannerQueue} from './banner-queue-ui.mjs';
export async function setupBannerCollection({api,brands,getBanners,setBanners,isBusy,onBusy,collectCustom,getResearchId}){
 const card=document.querySelector('.setup-card'),mode=document.createElement('div');mode.className='capture-mode';mode.innerHTML='<button type="button" class="active">Products</button><button type="button">Banners</button><button type="button">Custom</button>';card.before(mode);
 const productParts=[...card.children],pane=document.createElement('section');pane.className='banner-collector';pane.hidden=true;card.append(pane);
 const queue=await setupBannerQueue({pane,api,brands,getBanners,setBanners,isBusy,onBusy,getResearchId});let busy=false;
 const custom=document.createElement('section');custom.hidden=true;custom.className='custom-collector';custom.innerHTML='<form><label>Brand<select aria-label="Custom brand"></select></label><label>Product URL<input type="url" required placeholder="https://…" aria-label="Product URL"></label><button type="submit" class="primary">Collect item</button></form><p role="status"></p>';card.append(custom);
 const customSelect=custom.querySelector('select'),customStatus=custom.querySelector('[role=status]');
 const drawCustom=()=>{const previous=customSelect.value;customSelect.replaceChildren(...brands.map(b=>new Option(b.name,b.id)));if(brands.some(b=>b.id===previous))customSelect.value=previous;};drawCustom();
 custom.querySelector('form').onsubmit=async e=>{e.preventDefault();if(isBusy()||busy)return;custom.querySelectorAll('input,select,button').forEach(el=>el.disabled=true);customStatus.textContent='Reading item slowly…';try{await collectCustom(customSelect.value,custom.querySelector('input').value);customStatus.textContent='Saved to this research · Preview below.';}catch(error){customStatus.textContent=error.message;}finally{custom.querySelectorAll('input,select,button').forEach(el=>el.disabled=false);}};

 mode.querySelectorAll('button').forEach((button,index)=>button.onclick=async()=>{if(isBusy())return;mode.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===button));productParts.forEach(p=>p.hidden=index!==0);pane.hidden=index!==1;custom.hidden=index!==2;if(index===1)await queue.refresh();if(index===2)drawCustom();});
}
