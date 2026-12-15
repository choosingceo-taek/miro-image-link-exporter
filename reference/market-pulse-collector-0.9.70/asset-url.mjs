export function assetUrl(value,base){
 if(typeof value!=='string'||!value.trim())return null;
 try{const u=new URL(String(value||'').replace(/&amp;/g,'&'),base);if(u.username||u.password)return null;
 if(u.protocol==='http:'&&/(^|\.)(motelrocks\.com|shopify\.com|aritzia\.com|assets\.aritzia\.com)$/.test(u.hostname))u.protocol='https:';
 return u.protocol==='https:'?u.href:null;}catch{return null;}
}
