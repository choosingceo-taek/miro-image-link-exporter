// Self-contained: executed inside the public product tab.
export async function readWhiteFoxMaterial(){
 if(!/(^|\.)whitefoxboutique\.com\.au$/.test(location.hostname))return {material:null,reason:'unsupported_host'};
 const visible=el=>!!el.getClientRects().length&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';
 const text=el=>(el.textContent||el.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim();
 const trigger=[...document.querySelectorAll('button,summary,[role="button"],[role="tab"]')].find(el=>visible(el)&&/^materials?\b/i.test(text(el)));
 const entry='\\d+(?:\\.\\d+)?\\s*%\\s*(?:(?:recycled|organic)\\s+)*(?:tencel(?:[™®])?(?:\\s+lyocell)?|nylon|polyamide|elastane|spandex|cotton|polyester|modal|viscose|rayon|lyocell|acrylic|wool|silk|linen|cashmere)\\b';
 function read(){
  const id=trigger?.getAttribute('aria-controls');
  const scopes=[id&&document.getElementById(id),trigger?.closest('details'),trigger?.parentElement,...document.querySelectorAll('[data-testid*="fabric" i],[id*="fabric" i]')].filter(Boolean);
  const lines=[];
  for(const scope of scopes){if(!visible(scope))continue;for(const el of scope.querySelectorAll('li,p,span,div')){if(!visible(el))continue;const value=text(el);if(value.length>1800)continue;const found=value.match(new RegExp(entry+'(?:\\s*(?:[,/&+]|and)?\\s*'+entry+')*','gi'));for(const blend of found||[])if(!lines.includes(blend))lines.push(blend);}}
  return lines.length?lines.join('; '):null;
 }
 let material=read();if(material)return {material};
 if(!trigger)return {material:null,reason:'white_fox_materials_button_not_found'};
 trigger.scrollIntoView?.({block:'center'});
 if(trigger.getAttribute('aria-expanded')!=='true'&&trigger.getAttribute('aria-selected')!=='true'&&!trigger.closest('details')?.open)trigger.click();
 for(let i=0;i<16;i++){await new Promise(resolve=>setTimeout(resolve,250));material=read();if(material)return {material};}
 return {material:null,reason:'white_fox_materials_composition_not_loaded'};
}
