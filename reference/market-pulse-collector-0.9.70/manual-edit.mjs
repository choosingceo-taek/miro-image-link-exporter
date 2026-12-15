export function manualPatch(values){
 const text=key=>String(values[key]??'').trim();
 if(!text('name'))throw Error('Enter a product name.');
 const image=text('image_url');if(image){let url;try{url=new URL(image);}catch{throw Error('Use an HTTPS image address.');}if(url.protocol!=='https:'||url.username||url.password)throw Error('Use an HTTPS image address.');}
 const colors=[...new Set(text('colors').split(/\n/).map(s=>s.trim()).filter(Boolean))];
 return {name:text('name'),image_url:image||null,material:text('material')||null,price:text('price')||null,currency:text('currency')||null,color:colors[0]||null,color_options:colors.map(name=>({name})),description:text('description'),features:text('features')||null,manually_edited:true,edited_at:new Date().toISOString(),composition_warning:null,image_error:false};
}
export function openProductEditor(product,{save,isBusy=()=>false}){
 const dialog=document.createElement('dialog');dialog.className='manual-product-editor';
 const form=document.createElement('form'),heading=document.createElement('h2');heading.textContent='Edit item';form.append(heading);
 const fields=[['name','Product name'],['image_url','Image URL'],['material','Composition'],['price','Retail'],['currency','Currency'],['colors','Colors · one per line'],['features','Features'],['description','Description']];
 const inputs={};for(const [key,label]of fields){const wrapper=document.createElement('label');wrapper.textContent=label;const input=document.createElement(['material','colors','features','description'].includes(key)?'textarea':'input');input.name=key;input.maxLength=key==='description'?15000:5000;input.value=key==='colors'?(product.color_options?.map(c=>c.name).filter(Boolean).join('\n')||product.color||''):String(product[key]??'');if(key==='name')input.required=true;inputs[key]=input;wrapper.append(input);form.append(wrapper);}
 const hint=document.createElement('p');hint.textContent='Open the original product to copy details. For images: right-click → Copy image address.';
 const source=document.createElement('a');source.href=product.url;source.target='_blank';source.rel='noopener noreferrer';source.textContent='Original product ↗';
 const error=document.createElement('p');error.setAttribute('role','alert');const actions=document.createElement('div');const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Cancel';cancel.onclick=()=>dialog.close();const submit=document.createElement('button');submit.type='submit';submit.textContent='Save changes';actions.append(cancel,submit);form.append(hint,source,error,actions);dialog.append(form);document.body.append(dialog);dialog.onclose=()=>dialog.remove();
 form.onsubmit=async event=>{event.preventDefault();if(isBusy()){error.textContent='Stop collection before editing.';return;}try{const patch=manualPatch(Object.fromEntries(Object.entries(inputs).map(([key,input])=>[key,input.value])));submit.disabled=cancel.disabled=true;await save(patch);dialog.close();}catch(e){error.textContent=e.message;submit.disabled=cancel.disabled=false;}};
 dialog.showModal();inputs.name.focus();
}
