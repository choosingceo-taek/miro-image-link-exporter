// Extract explicit percentages only; never infer fibers from product names.
export function materialBlend(text){
 const fiber='(?:(?:recycled|reclaimed|organic|responsibly sourced)\\s+)*(?:cotton|polyester|nylon|viscose|rayon|polyamide|elastane|spandex|modal|acrylic|wool|silk|linen|lyocell|tencel(?:[™®])?(?:\\s+lyocell)?|cashmere|polyurethane)(?=\\b|\\d)';
 const entry='\\d+(?:\\.\\d+)?\\s*%\\s*'+fiber;
 const pattern=new RegExp(entry+'(?:\\s*(?:[,/&+]|and)?\\s*'+entry+')*','gi');
 const matches=String(text||'').match(pattern);
 return matches?[...new Set(matches)].join('; '):null;
}
