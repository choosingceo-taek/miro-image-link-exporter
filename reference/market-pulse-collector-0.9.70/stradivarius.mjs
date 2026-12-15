// Runs in an ordinary product page; bounded scrolling reveals below-fold sections.
export async function readStradivarius(){
 if(!/(^|\.)stradivarius\.com$/.test(location.hostname))return {};
 const all=selector=>{const roots=[document],found=[];for(let i=0;i<roots.length;i++){found.push(...roots[i].querySelectorAll(selector));for(const el of roots[i].querySelectorAll('*'))if(el.shadowRoot)roots.push(el.shadowRoot);}return found;};
 const visible=el=>!!el.getClientRects().length&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';
 const text=el=>(el?.innerText||el?.textContent||'').replace(/\s+/g,' ').trim();
 const read=()=>{const sections=all('[class*="composition" i],[data-testid*="composition" i],[data-qa-anchor*="composition" i],[role="dialog"],details[open]');
  for(const heading of all('h2,h3,h4,button,summary,[role="button"]'))if(/^composition(?:\s*(?:and|&)\s*care)?$/i.test(text(heading))){let parent=heading;for(let i=0;i<4;i++){parent=parent.parentElement||parent.getRootNode()?.host;if(!parent||/^(BODY|MAIN|HTML)$/.test(parent.tagName))break;sections.push(parent);}}
  const candidates=sections.filter(visible).map(text).filter(t=>t.length<10000&&/\d\s*%/.test(t)).map(t=>t.replace(/^composition\s*(?:(?:and|&)\s*care)?\s*/i,'').split(/\b(?:washing instructions|care instructions|do not wash|machine wash|hand wash|do not bleach)\b/i)[0].trim());
  return candidates.sort((a,b)=>a.length-b.length)[0]||null;};
 let material=read();
 for(let step=0;step<24&&!material;step++){
  const trigger=all('button,summary,[role="button"],a').find(el=>visible(el)&&/^composition\s*(?:and|&)\s*care$/i.test(text(el)));
  if(trigger){trigger.scrollIntoView({block:'center'});if(trigger.getAttribute('aria-expanded')!=='true')trigger.click();}
  else window.scrollBy(0,Math.max(500,innerHeight*.8));
  await new Promise(resolve=>setTimeout(resolve,350));material=read();
 }
 const heading=all('h1').find(visible),image=all('meta[property="og:image"]').map(el=>el.content).find(Boolean)||all('main img,[role="main"] img').find(el=>visible(el)&&el.naturalWidth>350)?.currentSrc;
 return {name:text(heading)||null,image_url:image||null,material,composition_warning:material?null:'stradivarius_composition_not_loaded'};
}
