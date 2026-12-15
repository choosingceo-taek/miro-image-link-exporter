// Self-contained function injected into normally loaded product tabs.
export async function readBershkaComposition(){
 if(!/(^|\.)(bershka|pullandbear)\.com$/.test(location.hostname))return {material:null,reason:'unsupported_host'};
 const visible=el=>!!el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden'&&getComputedStyle(el).display!=='none'&&!el.closest('[aria-hidden="true"]');
 function all(){const roots=[document],list=[];for(let i=0;i<roots.length;i++)for(const el of roots[i].querySelectorAll('*')){list.push(el);if(el.shadowRoot)roots.push(el.shadowRoot);}return list;}
 const label=el=>(el.innerText||el.textContent||'').replace(/\u00a0/g,' ').trim();
 const pattern=/materials?\s*,?\s*care\s*(?:and|&)\s*source|composition\s*(?:and|&)\s*care/i;
 function findTrigger(){const elements=all(),matches=elements.filter(el=>{const raw=(el.textContent||'').trim(),aria=el.getAttribute('aria-label')||'';return raw.length<180&&pattern.test(raw+' '+aria)&&visible(el);});
  const pullControl=/(^|\.)pullandbear\.com$/.test(location.hostname)?elements.find(el=>el.getAttribute('aria-controls')==='accordion-content-product-sustainability'&&el.matches('button,[role="button"],summary')&&visible(el)):null;
  return pullControl||matches.find(el=>el.matches('button,[role="button"],summary,a'))||matches.sort((a,b)=>label(a).length-label(b).length)[0];}
 let trigger=findTrigger();
 function collect(el){const lines=[];function walk(n){if(n.nodeType===3){const t=n.textContent.trim();if(t)lines.push(t);return;}if(n.nodeType!==1||n.matches('script,style,nav,footer'))return;
  // Slots and display:contents wrappers have no rectangles even when their
  // assigned content is visible. Test their children instead of dropping them.
  const style=getComputedStyle(n);if(style.display==='none'||style.visibility==='hidden'||n.closest('[aria-hidden="true"]'))return;
  if(n.tagName==='SLOT'){n.assignedNodes({flatten:true}).forEach(walk);return;}
  if(style.display!=='contents'&&!visible(n))return;
  [...(n.shadowRoot?n.shadowRoot.childNodes:n.childNodes)].forEach(walk);}walk(el);return lines.join('\n');}
 function read(){const scopes=[],controlled=trigger?.getAttribute('aria-controls');for(const el of all()){
  if(el.matches('html,body,main,header,nav,footer'))continue;
  const panel=el.matches('[role="dialog"],dialog[open],[class*="composition" i],[data-qa-anchor*="composition" i],[class*="material" i],[class*="sidebar" i],[class*="drawer" i],[class*="modal" i],[class*="panel" i]');
  const heading=el.childElementCount<=2&&/^composition(?:\s*(?:and|&)\s*care)?$/i.test((el.textContent||'').trim());
  const linked=controlled&&el.id===controlled;
  if(!(panel||heading||linked)||!visible(el))continue;
  if(panel||linked)scopes.push(el);
  if(heading){let parent=el;for(let i=0;i<5;i++){parent=parent.parentElement||parent.getRootNode()?.host;if(!parent||parent.matches('body,html,main'))break;scopes.push(parent);}}
 }
 const results=[];for(const scope of new Set(scopes)){const text=collect(scope);if(text.length>18000)continue;let start=text.search(/\bcomposition\b/i);
  // Some panels expose the heading outside the content container. Accept
  // labelled garment sections there, while rejecting unrelated percentage copy.
  if(start<0)start=text.search(/\b(?:outer shell|shell|exterior|main fabric|lining)\b/i);
  if(start<0)continue;const material=text.slice(start).replace(/^composition(?:\s*(?:and|&)\s*care)?\s*/i,'').split(/\n\s*(?:care|source|origin|traceability|washing instructions|certified materials)\s*(?:\n|$)/i)[0].trim();if(/\d\s*%/.test(material))results.push(material.slice(0,6000));}
 results.sort((a,b)=>{const score=s=>Number(/outer shell|exterior|main fabric/i.test(s))+Number(/lining/i.test(s));return score(b)-score(a)||a.length-b.length;});return results[0]||null;}
 const existing=read();if(existing)return {material:existing,reason:null};
 // A product name can render before the accordion's custom element hydrates.
 // Re-query new shadow roots; do not spend all three attempts in ~1.5 seconds.
 for(let i=0;!trigger&&i<24;i++){await new Promise(r=>setTimeout(r,250));const material=read();if(material)return {material,reason:null};trigger=findTrigger();}
 if(!trigger)return {material:null,reason:'composition_button_not_found'};
 const button=trigger.closest('button,[role="button"],summary,a')||trigger;button.scrollIntoView?.({block:'center'});if(button.getAttribute('aria-expanded')!=='true')button.click();
 const opened=read();if(opened)return {material:opened,reason:null};
 for(let i=0;i<24;i++){await new Promise(r=>setTimeout(r,250));const material=read();if(material)return {material,reason:null};}
 return {material:null,reason:button.getAttribute('aria-expanded')==='true'?'composition_open_but_content_missing':'composition_button_did_not_expand'};
}
export function formatComposition(value){const text=typeof value==='object'?value?.material:value;if(typeof text!=='string'||!/\d\s*%/.test(text))return null;return text.replace(/\r/g,'').split('\n').map(x=>x.trim()).filter(Boolean).join('; ');}
