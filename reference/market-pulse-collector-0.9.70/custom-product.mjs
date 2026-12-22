import {productUrl,adapterFor} from './adapters.mjs';
export function customProductUrl(value,brand){const url=String(value||'').trim();if(!productUrl(url,brand)||adapterFor(url)?.id!==brand)throw Error('Paste a product URL matching the selected supported brand.');return url;}
