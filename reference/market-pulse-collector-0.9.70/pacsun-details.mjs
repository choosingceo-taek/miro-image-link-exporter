// Product Details only. Do not search recommendations or the whole page for %.
export async function readPacsunDetails(){
 if(!/(^|\.)pacsun\.com$/.test(location.hostname))return {};
 const find=()=>{
  const scopes=[...document.querySelectorAll('[id="product-details"],[id="details"],[data-testid="product-details"],.product-details,.product-detail-description')];
  const headings=[...document.querySelectorAll('button,summary,h2,h3,[role="tab"]')].filter(el=>/^Details$/i.test((el.textContent||'').trim()));
  for(const h of headings){const id=h.getAttribute('aria-controls');const linked=id&&document.getElementById(id);if(linked)scopes.push(linked);let parent=h.parentElement;for(let i=0;parent&&i<3;i++,parent=parent.parentElement){if(parent.matches('main,body,html'))break;if(parent.querySelector('li')){scopes.push(parent);break;}}}
  for(const scope of scopes){const bullets=[...scope.querySelectorAll('li')].map(el=>el.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);if(bullets.length)return {description:bullets.join('\n'),material:bullets.filter(t=>/\d\s*%/.test(t)&&!/\d\s*%\s*(?:off|discount|saving)/i.test(t)).join('; ')||null,material_checked:true};}
  return null;
 };
 let result=find();if(result)return result;
 const trigger=[...document.querySelectorAll('button,summary,[role="tab"]')].find(el=>/^Details$/i.test((el.textContent||'').trim()));
 if(trigger&&trigger.getAttribute('aria-expanded')==='false')trigger.click();
 // A short hydration allowance only. Missing percentages do not cause retries.
 for(let i=0;i<4;i++){await new Promise(r=>setTimeout(r,500));result=find();if(result)return result;}
 return {description:null,material:null,material_checked:true};
}
