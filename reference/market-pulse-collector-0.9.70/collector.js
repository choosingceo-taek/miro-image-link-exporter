import {canonical,parseDocument,classify} from './parser.mjs';
import {readProductPage} from './browser-reader.mjs';
const $=id=>document.getElementById(id),sourceId=Number(new URL(location.href).searchParams.get('source'));
let candidates=[],products=[],reviews=[],processed=new Set(),running=false,stop=false,sources=[];
const restored=(await chrome.storage.local.get('draft')).draft;
if(restored){candidates=restored.candidates||[];products=restored.products||[];reviews=restored.reviews||[];processed=new Set(restored.processed||[]);sources=restored.sources||[];}
const persist=()=>chrome.storage.local.set({draft:{candidates,products,reviews,processed:[...processed],sources}});
function render(){
 $('start').disabled=running||!candidates.some(p=>!processed.has(p.url))||products.length>=50||processed.size>=200;$('read').disabled=running;$('reset').disabled=running;$('retry').disabled=running||!reviews.length;$('stop').disabled=!running;$('save').disabled=running||!products.length;
 $('results').replaceChildren(...products.map(p=>{const card=document.createElement('article');card.className='card';const img=document.createElement('img');img.src=p.image_url;img.loading='lazy';const a=document.createElement('a');a.href=p.url;a.target='_blank';a.rel='noopener';a.textContent=p.name;const note=document.createElement('small');note.textContent=(p.discovery==='seen'?'이전 수집 상품 · ':'새 상품 · ')+(p.material||'소재 미확인');card.append(img,a,note);return card;}));
 $('reviewCount').textContent=`검토 / 제외 / 오류 · ${reviews.length}`;$('reviews').replaceChildren(...reviews.map(p=>{const li=document.createElement('li');li.textContent=(p.name||p.url)+' — '+p.reason;return li;}));
}
$('read').onclick=async()=>{try{
 const tab=await chrome.tabs.get(sourceId);if(new URL(tab.url).hostname!=='www.urbanoutfitters.com')throw Error('첫 버전은 Urban Outfitters만 지원해요. UO 카테고리에서 확장 프로그램을 열어주세요.');
 const [{result}]=await chrome.scripting.executeScript({target:{tabId:sourceId},func:()=>({url:location.href,links:[...document.querySelectorAll('a[href*="/shop/"]')].map(a=>({url:a.href,name:a.textContent.trim()}))})});
 const rank=new Map(candidates.map(p=>[p.url,p]));for(const link of result.links){const url=canonical(link.url);if(url&&!rank.has(url))rank.set(url,{url,name:link.name,listing_rank:rank.size+1,source_category_url:result.url});}
 candidates=[...rank.values()];if(!sources.includes(result.url))sources.push(result.url);await persist();$('status').textContent=`${candidates.length}개 상품 링크 확인. 실제 상품 여부와 소재는 상세 수집에서 확인해요.`;render();
 }catch(e){$('status').textContent=e.message;}};
$('stop').onclick=()=>{stop=true;$('status').textContent='진행 중인 요청을 마친 뒤 중지합니다.';};
$('retry').onclick=async()=>{const failed=reviews.filter(p=>p.retryable||/접속 제한|HTTP |구조화 정보 없음|시간.*초과/.test(p.reason));for(const p of failed)processed.delete(p.url);reviews=reviews.filter(p=>!failed.includes(p));await persist();render();$('status').textContent=`오류 상품 ${failed.length}개를 다시 수집할 수 있어요. ‘상세 정보 수집’을 눌러주세요.`;};
$('reset').onclick=async()=>{if(products.length&&!confirm('저장하지 않은 현재 결과를 비우고 새 리서치를 시작할까요? 이전 수집 이력은 유지됩니다.'))return;candidates=[];products=[];reviews=[];processed=new Set();sources=[];await persist();render();$('status').textContent='새 리서치 준비 완료. 원래 UO 탭에서 원하는 카테고리를 선택해주세요.';};
$('start').onclick=async()=>{running=true;stop=false;render();
 try{const history=(await chrome.storage.local.get('seen')).seen||{};
 for(const candidate of candidates){if(stop||products.length>=50||processed.size>=200)break;if(processed.has(candidate.url))continue;
 $('status').textContent=`상세 확인 ${processed.size+1}/${Math.min(candidates.length,200)} · 조건 충족 ${products.length}/50`;
 try{
 const page=await readProductPage(chrome,candidate.url,{cancelled:()=>stop});
 const doc=document.implementation.createHTMLDocument('Product data');
 for(const content of page.scripts){const el=doc.createElement('script');el.type='application/ld+json';el.textContent=content;doc.body.append(el);}
 const p=parseDocument(doc,page.url);
 p.description=p.description.split(/complete the look|pair (?:it|this|them) with|style (?:it|this|them) with/i)[0];
 const reason=classify(p);if(reason)reviews.push({...candidate,reason});else {
 const order=$('ordering').value;
 Object.assign(p,{source_category_url:candidate.source_category_url,listing_rank:candidate.listing_rank,collected_at:new Date().toISOString(),sort_verified:false,sort_basis:order==='newest'?'user_selected_newest_not_independently_verified':order==='newin'?'user_selected_new_in_order_unverified':'unverified',ordering_declaration:order,new_in_verified:false,discovery:history[p.url]?'seen':'new'});
 products.push(p);history[p.url]=new Date().toISOString();await chrome.storage.local.set({seen:history});}
 processed.add(candidate.url);
 }catch(e){reviews.push({...candidate,reason:e.message,retryable:true});processed.add(candidate.url);if(e.accessBlocked)stop=true;}
 await persist();render();if(!stop)await new Promise(r=>setTimeout(r,2000));
 }
 }finally{running=false;await persist();render();$('status').textContent=`${stop?'중지':'수집 완료'} · 상품 ${products.length}개 · 검토/제외/오류 ${reviews.length}개. 저장 후 원래 사이트와 내용을 비교해주세요.`;}};
$('save').onclick=()=>{
 const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const data={schema_version:1,id:'soft-bottom-extension-'+Date.now(),title:$('title').value.trim()||'Soft Bottom Research',date,collector:'Chrome Extension',status:'partial',products,candidates:reviews,rejected:[],coverage:[{brand:'Urban Outfitters',count:products.length,status:'partial',sort_verified:false,source_url:sources[0],visited_categories:sources.map(url=>({url})),errors:['Loaded page links only; listing order declared by user, not independently verified. Structured product descriptions only; missing composition remains unknown.']}],metrics:{ai_calls:0,paid_api_calls:0},sources};
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=data.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
};
render();
