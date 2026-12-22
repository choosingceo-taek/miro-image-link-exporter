// Read only explicit fiber lists; do not infer fibers from a style name or "knit".
export function ediktedMaterial(...sources){
 const fiber='(?:cotton|polyester|nylon|polyamide|acrylic|viscose|rayon|elastane|spandex|modal|wool|silk|linen|lyocell|tencel|cashmere|polyurethane)';
 const entry='(?:(?:\\d+(?:\\.\\d+)?\\s*%\\s*)?(?:(?:recycled|organic)\\s+)?'+fiber+')';
 const list=new RegExp('^'+entry+'(?:\\s*(?:,|/|&|and)\\s*'+entry+')*[.]?$','i');
 for(const source of sources){const lines=String(source||'').replace(/<\/(?:li|p|div)>|<br\s*\/?>/gi,'\n').replace(/<[^>]*>/g,' ').split(/[\r\n;]+/);
  const matches=lines.map(s=>s.replace(/^(?:composition|materials?|fabric content)\s*:\s*/i,'').trim()).filter(s=>list.test(s));
  if(matches.length)return [...new Set(matches)].join('; ');
 }return null;
}
