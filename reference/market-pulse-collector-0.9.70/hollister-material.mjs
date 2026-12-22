export async function readHollisterMaterial(){
 if(!/(^|\.)(hollisterco|abercrombie)\.com$/.test(location.hostname))return {material:null,reason:'unsupported_host'};
 const visible=el=>!!el.getClientRects().length&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';
 const label=el=>(el.textContent||el.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim();
 const matches=text=>/^Details\s*(?:&|and)\s*Materials?$/i.test(text);
 const trigger=[...document.querySelectorAll('button,summary,[role="button"],[role="tab"]')].find(el=>visible(el)&&matches(label(el)));
 function read(){
  const scopes=[...document.querySelectorAll('[id*="details" i],[data-testid*="details" i],[class*="product-detail" i],[role="tabpanel"],[role="dialog"]')];
  const control=trigger?.getAttribute('aria-controls'),linked=control&&document.getElementById(control);if(linked)scopes.unshift(linked);
  if(trigger?.parentElement)scopes.push(trigger.parentElement);
  const materials=[];
  for(const scope of scopes){if(!visible(scope))continue;
   // Use leaf-ish garment composition lines, including bold headings.
   for(const el of scope.querySelectorAll('b,strong,h3,h4,p,li,div,span')){const text=label(el);if(text.length>1200)continue;
    const labelled=/^[a-z][a-z\s&/-]{0,90}:\s*\d/i.test(text);
    const bold=el.matches?.('b,strong,h3,h4')||Number.parseInt(getComputedStyle(el).fontWeight,10)>=600;
    // Garment part labels vary (BODY AND LINING, BODY AND POCKET BAG, RIB…).
    // Restrict percentages to fibre-bearing text inside the product detail scope.
    const fabric=/\b(?:cotton|polyester|elastane|spandex|nylon|polyamide|viscose|rayon|modal|lyocell|wool|acrylic|linen|silk|hemp|cashmere|elastomultiester)\b/i.test(text);
    if((labelled||bold)&&fabric&&/\d\s*%/.test(text)&&!/%\s*(?:off|discount|saving)/i.test(text)){
    const line=text.split(/\b(?:Care|Machine wash|Imported|Do not bleach)\b/i)[0].trim();if(line&&!materials.includes(line))materials.push(line);
   }}
  }return materials.length?materials.join('; ').slice(0,5000):null;
 }
 let material=read();if(material)return {material};
 if(!trigger)return {material:null,reason:'hollister_details_material_button_not_found'};
 trigger.scrollIntoView?.({block:'center'});
 if(trigger.getAttribute('aria-expanded')!=='true'&&trigger.getAttribute('aria-selected')!=='true')trigger.click();
 for(let i=0;i<16;i++){await new Promise(r=>setTimeout(r,250));material=read();if(material)return {material};}
 return {material:null,reason:'hollister_body_composition_not_found'};
}
