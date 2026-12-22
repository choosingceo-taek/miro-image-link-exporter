export async function readAritziaComposition(){
 if(!/(^|\.)aritzia\.com$/.test(location.hostname))return {material:null,reason:'unsupported_host'};
 const visible=el=>!!el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden';
 const parse=value=>{const text=String(value||'').replace(/\u00a0/g,' ');const match=text.match(/\bContent\s*:\s*([\s\S]*?)(?=\b(?:Care|Origin|Country of origin|Size\s*&\s*Fit)\s*:|\bImported\b|$)/i);if(!match||!/\d\s*%/.test(match[1]))return null;return match[1].replace(/\s+/g,' ').trim().slice(0,3000);};
 function materialScopes(){const exact=[...document.querySelectorAll('[data-testid="materials-and-care-copy"]')];
  // Content can be split across spans/divs, not only a standalone li or p.
  const headings=[...document.querySelectorAll('h2,h3,h4,summary,[role="heading"]')].filter(el=>visible(el)&&/^Materials\s*(?:&|and)\s*Care$/i.test(el.textContent.trim()));
  for(const heading of headings){let parent=heading.parentElement;for(let i=0;parent&&i<3;i++,parent=parent.parentElement){if(parent.matches('main,body,html'))break;if(/\bContent\s*:/i.test(parent.textContent||'')){exact.push(parent);break;}}}
  return exact;
 }
 const read=()=>{for(const scope of materialScopes()){for(const el of scope.querySelectorAll('li,p')){const material=parse(el.textContent);if(material)return material;}const material=parse(scope.innerText||scope.textContent);if(material)return material;}return null;};
 function features(){const scopes=[...document.querySelectorAll('[data-testid="features-copy"],[data-testid="product-features"],[data-testid="materials-and-care-copy"],[role="dialog"],dialog[open]')];
  for(const heading of document.querySelectorAll('h2,h3,h4,summary,[role="heading"]'))if(/^Features$/i.test(heading.textContent.trim())){const parent=heading.parentElement;if(parent&&!parent.matches('main,body,html'))scopes.unshift(parent);}
  for(const scope of scopes){const content=scope.innerText||scope.textContent||'';const match=content.match(/\bFeatures\s*:?\s*([\s\S]*?)(?=Materials\s*(?:&|and)\s*Care|\bContent\s*:|\bCare\s*:|\bImported\b|$)/i);const value=match?.[1]?.replace(/\s+/g,' ').trim();if(value)return value.slice(0,5000);}return null;
 }
 const output=(material,reason=null)=>({material,features:features(),reason});
 const existing=read();if(existing)return output(existing);
 let opened=false,selected=false,found=false;
 for(let i=0;i<48;i++){
  const material=read();if(material)return output(material);
  // Cookie/location dialogs are not evidence that product Details is open.
  const panel=[...materialScopes(),...document.querySelectorAll('[role="dialog"],dialog[open]')].find(el=>visible(el)&&(/Materials\s*(?:&|and)\s*Care|\bContent\s*:/i.test(el.textContent||'')||el.querySelector?.('button#details')));
  const trigger=[...document.querySelectorAll('main button,[role="main"] button,button#details')].find(el=>visible(el)&&/^Details$/i.test(el.textContent.trim()));
  if(trigger)found=true;
  // A second click can close the drawer while Content is still loading.
  // Open only once; never toggle an already expanded/selected control.
  if(!panel&&!opened&&trigger){if(trigger.getAttribute('aria-expanded')!=='true'&&trigger.getAttribute('aria-selected')!=='true'){trigger.scrollIntoView?.({block:'center'});trigger.click();}opened=true;}
  const tab=document.querySelector('button#details');
  if(tab&&visible(tab)&&!selected&&tab.getAttribute('role')==='tab'){
   if(tab.getAttribute('aria-selected')==='false')tab.click();selected=true;
  }
  if(i<47)await new Promise(r=>setTimeout(r,250));
 }
 if(!found)return output(null,'aritzia_details_button_not_ready');
 return output(null,materialScopes().length?'aritzia_content_percentages_missing':'aritzia_materials_section_not_found');
}
