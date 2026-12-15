export function snapshotMotel(){
 if(!/(^|\.)motelrocks\.com$/.test(location.hostname))return {};
 const text=el=>el?.textContent?.replace(/\s+/g,' ').trim()||'';
 const panels=[...document.querySelectorAll('accordion-container')];
 const fabric=panels.find(el=>/fabric details|composition|materials?/i.test(text(el.querySelector('accordion-header'))));
 const details=panels.find(el=>/^(?:product\s*)?(?:details|description)$/i.test(text(el.querySelector('accordion-header'))));
 const material=text(fabric?.querySelector('.metafield-rich_text_field'))||null;
 return {name:text(document.querySelector('.product-main__details-heading,h1')),description:text(details?.querySelector('accordion-body')),material,image_url:document.querySelector('meta[property="og:image:secure_url"]')?.content||null};
}
